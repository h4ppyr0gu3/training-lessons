import React from 'react';
import {Easing, interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, font, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

/*
 * Lesson 1.13 "What the cursor is telling you", plus the shared toolkit for
 * the Computer Basics videos 1.13-1.16 (and reusable by later topics):
 *
 *   CursorShape / Cursor   real-looking pointer shapes drawn in SVG
 *   Ripple                 the yellow click ripple
 *   Keycap / KeyCombo      keycaps and the "keys pressed" overlay
 *   Tip                    a tooltip box
 *   Desktop, DesktopIcon   a simple desktop with taskbar
 *   BrowserWindow          a simple browser (tabs, address bar, status box)
 *   MockWindow             a LibreOffice Writer window (menus, toolbars, page,
 *                          status bar), with writerGeom() for coordinates
 *   Menu, Dialog, Btn, Field, FileIcon
 *   layoutDoc / DocWords   measured text layout for the Writer page
 *   CursorGallery          the lesson visual (steps: arrow, hand, ibeam, busy,
 *                          resize, notallowed, hover, or "grid")
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
export const LINK = '#1A5FD0';
export const SEL = '#A9CBF2';
export const UI = '"Ubuntu Sans", "Ubuntu", "Noto Color Emoji", sans-serif';
export const SERIF = '"Liberation Serif", "DejaVu Serif", serif';

/* ------------------------------------------------------------------ */
/* timing helpers                                                      */
/* ------------------------------------------------------------------ */

/** Keyframes [frame, value][], eased in-out between neighbours, clamped. */
export const kf = (f: number, pts: [number, number][]) => {
	const xs: number[] = [];
	pts.forEach(([x], i) => xs.push(i > 0 && x <= xs[i - 1] ? xs[i - 1] + 0.01 : x));
	return interpolate(
		f,
		xs,
		pts.map((p) => p[1]),
		{...clamp, easing: Easing.inOut(Easing.cubic)},
	);
};

/** Glide through [frame, x, y][] points. */
export const glide = (f: number, pts: [number, number, number][]) => ({
	x: kf(f, pts.map((p) => [p[0], p[1]] as [number, number])),
	y: kf(f, pts.map((p) => [p[0], p[2]] as [number, number])),
});

/** Frame at which fraction p of this beat's narration is being spoken. */
export const beatClock = (beats: {from: number; dur: number}[], beat: number) => {
	const dur = beats[beat]?.dur ?? 300;
	return (p: number) => 6 + p * Math.max(60, dur - 22);
};

/** Fade a thing in at a and out at b. */
export const window01 = (f: number, a: number, b: number, len = 10) =>
	interpolate(f, [a, a + len, Math.max(a + len + 0.01, b - len), Math.max(a + len + 0.02, b)], [0, 1, 1, 0], clamp);

/* ------------------------------------------------------------------ */
/* text measuring                                                      */
/* ------------------------------------------------------------------ */

let ctx2d: CanvasRenderingContext2D | null = null;
const mcache = new Map<string, number>();
export const measure = (text: string, size: number, family = SERIF, weight = 400, italic = false) => {
	const k = `${text}|${size}|${family}|${weight}|${italic}`;
	const c = mcache.get(k);
	if (c !== undefined) return c;
	if (!ctx2d && typeof document !== 'undefined') ctx2d = document.createElement('canvas').getContext('2d');
	if (!ctx2d) return text.length * size * 0.5;
	ctx2d.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${family}`;
	const w = ctx2d.measureText(text).width;
	mcache.set(k, w);
	return w;
};

/* ------------------------------------------------------------------ */
/* cursor shapes                                                       */
/* ------------------------------------------------------------------ */

export type CursorKind =
	| 'arrow'
	| 'hand'
	| 'ibeam'
	| 'busy'
	| 'resize-h'
	| 'resize-v'
	| 'resize-d1'
	| 'resize-d2'
	| 'move'
	| 'notallowed';

/** Hotspot of each shape inside its 32 × 32 box. */
const HOT: Record<CursorKind, [number, number]> = {
	arrow: [5, 3],
	hand: [12.5, 2.5],
	ibeam: [16, 16],
	busy: [16, 16],
	'resize-h': [16, 16],
	'resize-v': [16, 16],
	'resize-d1': [16, 16],
	'resize-d2': [16, 16],
	move: [16, 16],
	notallowed: [16, 16],
};

const OUT = {stroke: 'white', strokeWidth: 1.7, strokeLinejoin: 'round' as const};
const DOUBLE = 'M2.5 16 L8.5 10 L8.5 13.8 L23.5 13.8 L23.5 10 L29.5 16 L23.5 22 L23.5 18.2 L8.5 18.2 L8.5 22 Z';

/** One pointer shape, drawn the way desktop cursors look (black with a white edge). */
export const CursorShape: React.FC<{kind: CursorKind; size?: number; spin?: number}> = ({kind, size = 48, spin = 0}) => {
	let body: React.ReactNode = null;
	switch (kind) {
		case 'arrow':
			body = <path d="M5 3 L5 25 L10.4 19.9 L14 28 L17.8 26.4 L14.3 18.5 L21.6 18.5 Z" fill="#111" {...OUT} />;
			break;
		case 'hand':
			body = (
				<g>
					<path
						d="M10.6 15.5 L10.6 4.6 C10.6 2.3 14.4 2.3 14.4 4.6 L14.4 11.6 C14.4 9.7 18 9.7 18 11.8 L18 12.6 C18 10.8 21.5 10.8 21.5 12.8 L21.5 13.7 C21.5 12.1 25 12.1 25 14 L25 21.2 C25 25.4 22.6 29.3 18.6 29.3 L14.4 29.3 C11.9 29.3 10.4 27.8 8.9 25.9 L4.9 20.4 C4 19.1 4.5 17.6 5.8 17.1 C7 16.6 8 17.2 8.8 18.2 Z"
						fill="white"
						stroke="#111"
						strokeWidth={1.6}
						strokeLinejoin="round"
					/>
					<path d="M14.4 11.6 L14.4 17 M18 12.6 L18 17 M21.5 13.7 L21.5 17.2" stroke="#111" strokeWidth={1.3} strokeLinecap="round" />
				</g>
			);
			break;
		case 'ibeam': {
			const d = 'M11.5 4.5 C14 4.5 16 5 16 7.2 C16 5 18 4.5 20.5 4.5 M16 7.2 L16 24.8 M11.5 27.5 C14 27.5 16 27 16 24.8 C16 27 18 27.5 20.5 27.5 M13 16 L19 16';
			body = (
				<g fill="none" strokeLinecap="round">
					<path d={d} stroke="white" strokeWidth={4.4} />
					<path d={d} stroke="#111" strokeWidth={2} />
				</g>
			);
			break;
		}
		case 'busy':
			body = (
				<g>
					<circle cx={16} cy={16} r={11} fill="none" stroke="white" strokeWidth={6.5} />
					<circle cx={16} cy={16} r={11} fill="none" stroke="#C9D3DD" strokeWidth={4} />
					<circle
						cx={16}
						cy={16}
						r={11}
						fill="none"
						stroke="#1F7BD8"
						strokeWidth={4}
						strokeLinecap="round"
						strokeDasharray={`${2 * Math.PI * 11 * 0.3} ${2 * Math.PI * 11}`}
						transform={`rotate(${spin} 16 16)`}
					/>
				</g>
			);
			break;
		case 'resize-h':
		case 'resize-v':
		case 'resize-d1':
		case 'resize-d2': {
			const rot = {'resize-h': 0, 'resize-v': 90, 'resize-d1': 45, 'resize-d2': -45}[kind];
			body = <path d={DOUBLE} fill="#111" {...OUT} transform={`rotate(${rot} 16 16)`} />;
			break;
		}
		case 'move':
			body = (
				<path
					d="M16 1.5 L21.5 7 L18 7 L18 14 L25 14 L25 10.5 L30.5 16 L25 21.5 L25 18 L18 18 L18 25 L21.5 25 L16 30.5 L10.5 25 L14 25 L14 18 L7 18 L7 21.5 L1.5 16 L7 10.5 L7 14 L14 14 L14 7 L10.5 7 Z"
					fill="#111"
					{...OUT}
				/>
			);
			break;
		case 'notallowed':
			body = (
				<g>
					<circle cx={16} cy={16} r={11.5} fill="white" stroke="white" strokeWidth={3} />
					<circle cx={16} cy={16} r={10.5} fill="none" stroke="#D32F2F" strokeWidth={3.6} />
					<path d="M8.6 8.6 L23.4 23.4" stroke="#D32F2F" strokeWidth={3.6} strokeLinecap="round" />
				</g>
			);
			break;
	}
	return (
		<svg width={size} height={size} viewBox="0 0 32 32" style={{overflow: 'visible', filter: 'drop-shadow(1px 2px 1.5px rgba(0,0,0,0.4))'}}>
			{body}
		</svg>
	);
};

/** A pointer placed so that its hotspot is at (x, y). */
export const Cursor: React.FC<{x: number; y: number; kind?: CursorKind; size?: number; spin?: number; opacity?: number}> = ({
	x,
	y,
	kind = 'arrow',
	size = 54,
	spin = 0,
	opacity = 1,
}) => {
	const [hx, hy] = HOT[kind];
	const s = size / 32;
	return (
		<div style={{position: 'absolute', left: x - hx * s, top: y - hy * s, opacity, zIndex: 50, pointerEvents: 'none'}}>
			<CursorShape kind={kind} size={size} spin={spin} />
		</div>
	);
};

/** Yellow click ripple at (x, y), one ring per time in `at`. */
export const Ripple: React.FC<{x: number; y: number; f: number; at: number | number[]; color?: string}> = ({
	x,
	y,
	f,
	at,
	color = '#F2B705',
}) => {
	const times = Array.isArray(at) ? at : [at];
	return (
		<>
			{times.map((t, i) => {
				const p = (f - t) / 18;
				if (p < 0 || p > 1) return null;
				const r = 10 + p * 42;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x - r,
							top: y - r,
							width: r * 2,
							height: r * 2,
							borderRadius: '50%',
							background: 'rgba(255, 214, 10, 0.35)',
							border: `5px solid ${color}`,
							opacity: 1 - p,
							zIndex: 49,
						}}
					/>
				);
			})}
		</>
	);
};

/* ------------------------------------------------------------------ */
/* keycaps                                                             */
/* ------------------------------------------------------------------ */

export const Keycap: React.FC<{label: string; down?: number; size?: number}> = ({label, down = 0, size = 46}) => (
	<div
		style={{
			minWidth: size * 1.5,
			height: size * 1.6,
			padding: `0 ${size * 0.35}px`,
			borderRadius: size * 0.28,
			background: 'white',
			border: '3px solid #B9B0A0',
			boxShadow: `0 ${8 * (1 - down)}px 0 #B9B0A0`,
			transform: `translateY(${8 * down}px)`,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			fontSize: size,
			fontWeight: 800,
			fontFamily: font,
			color: colors.ink,
			boxSizing: 'border-box',
		}}
	>
		{label}
	</div>
);

/** The "keys pressed" overlay: keycaps pop in at `at`, press, and fade after `hold`. */
export const KeyCombo: React.FC<{keys: string[]; f: number; at: number; hold?: number; x?: number; y?: number; size?: number}> = ({
	keys,
	f,
	at,
	hold = 45,
	x,
	y,
	size = 46,
}) => {
	const {fps} = useVideoConfig();
	hold = Math.max(hold, 24);
	if (f < at - 2 || f > at + hold + 12) return null;
	const o = interpolate(f, [at - 2, at + 4, at + hold, at + hold + 12], [0, 1, 1, 0], clamp);
	const down = interpolate(f, [at + 8, at + 12, at + hold - 8, at + hold], [0, 1, 1, 0], clamp);
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				right: x === undefined ? 20 : undefined,
				bottom: y === undefined ? 20 : undefined,
				display: 'flex',
				alignItems: 'center',
				gap: 14,
				padding: '14px 20px 22px',
				background: 'rgba(31,42,36,0.82)',
				borderRadius: 22,
				opacity: o,
				transform: `scale(${0.8 + 0.2 * pop(f, fps, at - 2)})`,
				zIndex: 60,
			}}
		>
			{keys.map((k, i) => (
				<React.Fragment key={i}>
					{i > 0 ? <div style={{color: 'white', fontSize: size * 0.9, fontWeight: 800}}>+</div> : null}
					<Keycap label={k} down={down} size={size} />
				</React.Fragment>
			))}
		</div>
	);
};

/** Tooltip box. */
export const Tip: React.FC<{x: number; y: number; text: string; opacity?: number; size?: number}> = ({x, y, text, opacity = 1, size = 30}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			background: '#FFFDF0',
			border: '2px solid #8A8577',
			borderRadius: 6,
			padding: '6px 14px',
			fontSize: size,
			fontFamily: UI,
			color: '#222',
			whiteSpace: 'nowrap',
			boxShadow: '0 6px 14px rgba(0,0,0,0.25)',
			opacity,
			zIndex: 55,
		}}
	>
		{text}
	</div>
);

/** A label with an arrow pointing at (tx, ty) from the label at (x, y). */
export const Callout: React.FC<{x: number; y: number; tx: number; ty: number; text: string; opacity?: number; color?: string; size?: number}> = ({
	x,
	y,
	tx,
	ty,
	text,
	opacity = 1,
	color,
	size = 38,
}) => {
	const topic = useTopic();
	const c = color ?? topic.accent;
	const ang = Math.atan2(ty - y, tx - x);
	const len = Math.hypot(tx - x, ty - y);
	return (
		<div style={{position: 'absolute', left: 0, top: 0, opacity, zIndex: 58}}>
			<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
				<line x1={x} y1={y} x2={tx - Math.cos(ang) * 14} y2={ty - Math.sin(ang) * 14} stroke={c} strokeWidth={6} strokeLinecap="round" />
				<path
					d={`M ${tx} ${ty} l ${-Math.cos(ang - 0.45) * 26} ${-Math.sin(ang - 0.45) * 26} M ${tx} ${ty} l ${-Math.cos(ang + 0.45) * 26} ${-Math.sin(ang + 0.45) * 26}`}
					stroke={c}
					strokeWidth={6}
					strokeLinecap="round"
					opacity={len > 20 ? 1 : 0}
				/>
			</svg>
			<div
				style={{
					position: 'absolute',
					left: x,
					top: y,
					transform: 'translate(-50%, -50%)',
					background: c,
					color: 'white',
					fontWeight: 800,
					fontSize: size,
					padding: '6px 20px',
					borderRadius: 16,
					whiteSpace: 'nowrap',
					fontFamily: font,
				}}
			>
				{text}
			</div>
		</div>
	);
};

/** Big round badge: ✓ or ✗. */
export const Mark: React.FC<{x: number; y: number; ok: boolean; s?: number; size?: number}> = ({x, y, ok, s = 1, size = 110}) => (
	<div
		style={{
			position: 'absolute',
			left: x - size / 2,
			top: y - size / 2,
			width: size,
			height: size,
			borderRadius: '50%',
			background: ok ? colors.good : colors.bad,
			color: 'white',
			fontSize: size * 0.62,
			fontWeight: 900,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			transform: `scale(${s})`,
			boxShadow: '0 8px 0 rgba(0,0,0,0.12)',
			zIndex: 57,
		}}
	>
		{ok ? '✓' : '✗'}
	</div>
);

/* ------------------------------------------------------------------ */
/* desktop                                                             */
/* ------------------------------------------------------------------ */

export const DocGlyph: React.FC<{size: number; band: string; label?: string}> = ({size, band, label}) => (
	<svg width={size} height={size} viewBox="0 0 48 48">
		<path d="M10 3 H30 L40 13 V45 H10 Z" fill="white" stroke="#8A9199" strokeWidth={1.5} />
		<path d="M30 3 V13 H40" fill="#E3E6EA" stroke="#8A9199" strokeWidth={1.5} />
		<rect x={14} y={18} width={20} height={2.2} fill="#B8BEC6" />
		<rect x={14} y={23} width={22} height={2.2} fill="#B8BEC6" />
		<rect x={14} y={28} width={18} height={2.2} fill="#B8BEC6" />
		<rect x={10} y={33} width={30} height={12} fill={band} />
		{label ? (
			<text x={25} y={42.5} textAnchor="middle" fontSize={8.5} fontWeight={800} fill="white" fontFamily={UI}>
				{label}
			</text>
		) : null}
	</svg>
);

export const FolderGlyph: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 48 48">
		<path d="M4 10 H18 L22 14 H44 V40 H4 Z" fill="#D9A23A" />
		<path d="M4 17 H44 V40 H4 Z" fill="#F2C14E" />
	</svg>
);

export const TrashGlyph: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 48 48">
		<rect x={10} y={12} width={28} height={4} rx={2} fill="#C9CED3" />
		<rect x={20} y={8} width={8} height={4} rx={1} fill="#C9CED3" />
		<path d="M13 17 H35 L33 42 H15 Z" fill="#E6E9EC" stroke="#9AA1A8" strokeWidth={1.5} />
		<path d="M19 21 V38 M24 21 V38 M29 21 V38" stroke="#9AA1A8" strokeWidth={1.5} />
	</svg>
);

/** Writer's app icon (our own drawing): a page with a blue corner. */
export const WriterGlyph: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 48 48">
		<path d="M9 3 H30 L40 13 V45 H9 Z" fill="white" stroke="#2A6FB8" strokeWidth={2} />
		<path d="M30 3 V13 H40 Z" fill="#2A6FB8" />
		<rect x={14} y={19} width={21} height={2.6} fill="#2A6FB8" />
		<rect x={14} y={25} width={21} height={2.6} fill="#2A6FB8" />
		<rect x={14} y={31} width={21} height={2.6} fill="#2A6FB8" />
		<rect x={14} y={37} width={13} height={2.6} fill="#2A6FB8" />
	</svg>
);

export type IconKind = 'folder' | 'writer' | 'trash' | 'odt' | 'pdf' | 'docx' | 'html';

export const Glyph: React.FC<{kind: IconKind; size: number}> = ({kind, size}) => {
	if (kind === 'folder') return <FolderGlyph size={size} />;
	if (kind === 'trash') return <TrashGlyph size={size} />;
	if (kind === 'writer') return <WriterGlyph size={size} />;
	if (kind === 'pdf') return <DocGlyph size={size} band="#D93025" label="PDF" />;
	if (kind === 'docx') return <DocGlyph size={size} band="#2B4C8C" label="DOCX" />;
	if (kind === 'html') return <DocGlyph size={size} band="#E07A1F" label="HTML" />;
	return <DocGlyph size={size} band="#2A6FB8" label="ODT" />;
};

export const DesktopIcon: React.FC<{x: number; y: number; kind: IconKind; label: string; selected?: boolean; opacity?: number; dark?: boolean; z?: number}> = ({
	x,
	y,
	kind,
	label,
	selected,
	opacity = 1,
	dark,
	z,
}) => (
	<div
		style={{
			position: 'absolute',
			zIndex: z,
			left: x - 80,
			top: y - 50,
			width: 160,
			textAlign: 'center',
			opacity,
			padding: '6px 0',
			borderRadius: 12,
			background: selected ? 'rgba(255,255,255,0.28)' : 'transparent',
		}}
	>
		<div style={{display: 'flex', justifyContent: 'center'}}>
			<Glyph kind={kind} size={86} />
		</div>
		<div
			style={{
				fontSize: 26,
				fontFamily: UI,
				fontWeight: 600,
				color: dark ? colors.ink : 'white',
				textShadow: dark ? 'none' : '0 2px 4px rgba(0,0,0,0.6)',
				whiteSpace: 'nowrap',
			}}
		>
			{label}
		</div>
	</div>
);

export const TASKBAR_H = 58;

export const Desktop: React.FC<{w: number; h: number; children?: React.ReactNode; taskbarTint?: number}> = ({w, h, children, taskbarTint = 0}) => (
	<div
		style={{
			position: 'absolute',
			left: 0,
			top: 0,
			width: w,
			height: h,
			borderRadius: 22,
			overflow: 'hidden',
			background: 'linear-gradient(160deg, #3C7F63 0%, #23586A 100%)',
			boxShadow: '0 14px 0 rgba(0,0,0,0.08)',
		}}
	>
		<svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
			<path d={`M0 ${h * 0.72} C ${w * 0.25} ${h * 0.6}, ${w * 0.5} ${h * 0.8}, ${w} ${h * 0.62} L ${w} ${h} L 0 ${h} Z`} fill="rgba(255,255,255,0.07)" />
			<path d={`M0 ${h * 0.82} C ${w * 0.3} ${h * 0.74}, ${w * 0.7} ${h * 0.9}, ${w} ${h * 0.78} L ${w} ${h} L 0 ${h} Z`} fill="rgba(255,255,255,0.06)" />
		</svg>
		{children}
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				bottom: 0,
				height: TASKBAR_H,
				background: taskbarTint > 0 ? `rgba(${Math.round(20 + 120 * taskbarTint)},24,22,0.92)` : 'rgba(20,24,22,0.9)',
				display: 'flex',
				alignItems: 'center',
				gap: 14,
				padding: '0 18px',
				zIndex: 20,
			}}
		>
			<div style={{width: 40, height: 40, borderRadius: 10, background: 'rgba(255,255,255,0.15)', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: 8, gap: 3, boxSizing: 'border-box'}}>
				{Array.from({length: 9}).map((_, i) => (
					<div key={i} style={{background: 'white', borderRadius: 2}} />
				))}
			</div>
			<FolderGlyph size={44} />
			<WriterGlyph size={44} />
			<div style={{flex: 1}} />
			<div style={{color: 'white', fontSize: 26, fontFamily: UI, fontWeight: 600}}>10:24</div>
		</div>
	</div>
);

/* ------------------------------------------------------------------ */
/* window frame, menus, dialogs                                        */
/* ------------------------------------------------------------------ */

export const TITLE_H = 42;

export const TitleBar: React.FC<{title: string; w: number}> = ({title, w}) => (
	<div
		style={{
			height: TITLE_H,
			width: w,
			background: '#E9E7E4',
			borderBottom: '1px solid #CFCBC5',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			position: 'relative',
			fontFamily: UI,
			fontSize: 21,
			fontWeight: 700,
			color: '#333',
			boxSizing: 'border-box',
			whiteSpace: 'nowrap',
			overflow: 'hidden',
		}}
	>
		{title}
		<div style={{position: 'absolute', right: 12, top: 8, display: 'flex', gap: 10}}>
			{['–', '□', '×'].map((c) => (
				<div
					key={c}
					style={{
						width: 26,
						height: 26,
						borderRadius: 13,
						background: '#D6D3CF',
						fontSize: 18,
						lineHeight: '26px',
						textAlign: 'center',
						color: '#333',
					}}
				>
					{c}
				</div>
			))}
		</div>
	</div>
);

export const MENU_FS = 23;
export const MENU_ROW = 42;

/** A drop-down menu box; items may be '-' for a separator, or end with ' ›' for a submenu. */
export const Menu: React.FC<{x: number; y: number; items: string[]; active?: number; w?: number; opacity?: number}> = ({
	x,
	y,
	items,
	active = -1,
	w = 330,
	opacity = 1,
}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: w,
			background: 'white',
			border: '1px solid #BDB8B0',
			borderRadius: 8,
			boxShadow: '0 10px 24px rgba(0,0,0,0.25)',
			padding: '6px 0',
			fontFamily: UI,
			fontSize: MENU_FS,
			color: '#222',
			opacity,
			zIndex: 40,
		}}
	>
		{items.map((it, i) =>
			it === '-' ? (
				<div key={i} style={{height: 1, background: '#DDD', margin: '5px 0'}} />
			) : (
				<div
					key={i}
					style={{
						height: MENU_ROW,
						lineHeight: `${MENU_ROW}px`,
						padding: '0 18px',
						background: i === active ? '#3584E4' : 'transparent',
						color: i === active ? 'white' : '#222',
						display: 'flex',
						justifyContent: 'space-between',
						whiteSpace: 'nowrap',
					}}
				>
					<span>{it.replace(/ ›$/, '')}</span>
					{it.endsWith(' ›') ? <span>›</span> : null}
				</div>
			),
		)}
	</div>
);

/** y of the centre of menu row i (counting separators as 11 px), relative to the menu top. */
export const menuRowY = (items: string[], i: number) => {
	let y = 6;
	for (let k = 0; k < i; k++) y += items[k] === '-' ? 11 : MENU_ROW;
	return y + MENU_ROW / 2;
};

export const Btn: React.FC<{label: string; primary?: boolean; hot?: number; w?: number}> = ({label, primary, hot = 0, w}) => (
	<div
		style={{
			minWidth: w ?? 120,
			height: 48,
			padding: '0 22px',
			boxSizing: 'border-box',
			borderRadius: 8,
			background: primary ? '#3584E4' : '#F0EEEC',
			border: `2px solid ${primary ? '#2A6FC4' : '#C6C1BA'}`,
			color: primary ? 'white' : '#222',
			fontFamily: UI,
			fontWeight: 700,
			fontSize: 24,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			boxShadow: hot > 0 ? `0 0 0 ${6 * hot}px rgba(242,183,5,0.6)` : 'none',
		}}
	>
		{label}
	</div>
);

export const Field: React.FC<{value: string; w: number; caret?: boolean; mono?: boolean; selected?: boolean}> = ({value, w, caret, mono, selected}) => (
	<div
		style={{
			width: w,
			height: 46,
			boxSizing: 'border-box',
			border: '2px solid #3584E4',
			borderRadius: 6,
			background: 'white',
			display: 'flex',
			alignItems: 'center',
			padding: '0 12px',
			fontFamily: mono ? '"Ubuntu Mono", monospace' : UI,
			fontSize: 24,
			color: '#222',
			whiteSpace: 'nowrap',
			overflow: 'hidden',
		}}
	>
		<span style={{background: selected ? SEL : 'transparent'}}>{value}</span>
		{caret ? <span style={{width: 2, height: 28, background: '#222', marginLeft: 1}} /> : null}
	</div>
);

export const Dialog: React.FC<{x: number; y: number; w: number; h: number; title: string; children?: React.ReactNode; opacity?: number; scale?: number}> = ({
	x,
	y,
	w,
	h,
	title,
	children,
	opacity = 1,
	scale = 1,
}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: w,
			height: h,
			background: '#F6F5F4',
			borderRadius: 12,
			border: '1px solid #B9B4AC',
			boxShadow: '0 24px 50px rgba(0,0,0,0.35)',
			overflow: 'hidden',
			opacity,
			transform: `scale(${scale})`,
			zIndex: 45,
			fontFamily: UI,
			color: '#222',
		}}
	>
		<TitleBar title={title} w={w} />
		<div style={{position: 'relative', width: w, height: h - TITLE_H}}>{children}</div>
	</div>
);

/* ------------------------------------------------------------------ */
/* MockWindow: LibreOffice Writer (our own simplified drawing)          */
/* ------------------------------------------------------------------ */

export const WRITER_MENUS = ['File', 'Edit', 'View', 'Insert', 'Format', 'Styles', 'Table', 'Form', 'Tools', 'Window', 'Help'];
const TB1 = ['new', 'open', 'save', '|', 'pdf', 'print', 'preview', '|', 'cut', 'copy', 'paste', '|', 'undo', 'redo', '|', 'find', 'spell', '|', 'table', 'image', 'chart', '|', 'special', 'link'];
const TB2 = ['@style', '@font', '@size', '|', 'bold', 'italic', 'underline', 'strike', '|', 'alignL', 'alignC', 'alignR', 'justify', '|', 'bullets', 'numbers', '|', 'color', 'highlight'];
const DROP_W: Record<string, number> = {'@style': 250, '@font': 196, '@size': 78};
const MENU_H = 38;
const TB_H = 46;
const RULER_H = 26;
const STATUS_H = 34;
const BTN = 38;

export const WRITER = {TITLE_H, MENU_H, TB_H, RULER_H, STATUS_H, TOP: TITLE_H + MENU_H + TB_H * 2 + RULER_H};

export type WriterGeom = {
	menu: Record<string, {x: number; w: number}>;
	btn: Record<string, {x: number; y: number}>;
	page: {x: number; y: number; w: number};
	text: {x: number; y: number; w: number};
	/** Top-left of the drop-down for a menu, in window coordinates. */
	dropdown: (name: string) => {x: number; y: number};
};

/** Coordinates of the parts of a MockWindow of size w × h. */
export const writerGeom = (w: number, h: number, pageW?: number): WriterGeom => {
	const menu: Record<string, {x: number; w: number}> = {};
	let x = 10;
	for (const m of WRITER_MENUS) {
		const mw = measure(m, 22, UI, 400) + 24;
		menu[m] = {x, w: mw};
		x += mw;
	}
	const btn: Record<string, {x: number; y: number}> = {};
	const place = (list: string[], y: number) => {
		let bx = 10;
		for (const id of list) {
			if (id === '|') {
				bx += 14;
				continue;
			}
			const bw = DROP_W[id] ?? BTN;
			btn[id] = {x: bx + bw / 2, y};
			bx += bw + 3;
		}
	};
	place(TB1, TITLE_H + MENU_H + TB_H / 2);
	place(TB2, TITLE_H + MENU_H + TB_H + TB_H / 2);
	const pw = pageW ?? Math.min(w - 110, 1000);
	const page = {x: (w - pw) / 2, y: WRITER.TOP + 18, w: pw};
	const margin = Math.round(pw * 0.075);
	const text = {x: page.x + margin, y: page.y + 46, w: pw - margin * 2};
	return {menu, btn, page, text, dropdown: (name) => ({x: (menu[name]?.x ?? 0) - 2, y: TITLE_H + MENU_H - 2})};
};

const Ico: React.FC<{id: string}> = ({id}) => {
	const s = {fill: 'none', stroke: '#4A4F55', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
	const page = <path d="M6 3 H14 L18 7 V21 H6 Z" fill="white" stroke="#4A4F55" strokeWidth={1.4} />;
	let g: React.ReactNode = null;
	switch (id) {
		case 'new':
			g = (
				<>
					{page}
					<path d="M14 3 V7 H18" {...s} />
				</>
			);
			break;
		case 'open':
			g = (
				<>
					<path d="M2 6 H9 L11 8 H21 V19 H2 Z" fill="#E8B84A" stroke="#9A7420" strokeWidth={1.2} />
				</>
			);
			break;
		case 'save':
			g = (
				<>
					<rect x={3} y={3} width={18} height={18} rx={2} fill="#3D6FB6" />
					<rect x={7} y={3} width={10} height={6} fill="white" />
					<rect x={6} y={13} width={12} height={8} fill="#DDE7F4" />
				</>
			);
			break;
		case 'pdf':
			g = (
				<>
					{page}
					<rect x={4} y={12} width={16} height={7} rx={1} fill="#D93025" />
					<text x={12} y={17.6} textAnchor="middle" fontSize={5.6} fontWeight={800} fill="white" fontFamily={UI}>
						PDF
					</text>
				</>
			);
			break;
		case 'print':
			g = (
				<>
					<rect x={7} y={3} width={10} height={6} fill="white" stroke="#4A4F55" strokeWidth={1.4} />
					<rect x={3} y={9} width={18} height={8} rx={2} fill="#6B7178" />
					<rect x={7} y={14} width={10} height={7} fill="white" stroke="#4A4F55" strokeWidth={1.4} />
				</>
			);
			break;
		case 'preview':
			g = (
				<>
					{page}
					<circle cx={13} cy={13} r={4} {...s} fill="white" />
					<path d="M16 16 L20 20" {...s} strokeWidth={2.2} />
				</>
			);
			break;
		case 'cut':
			g = (
				<>
					<circle cx={7} cy={18} r={3} {...s} />
					<circle cx={17} cy={18} r={3} {...s} />
					<path d="M9 16 L17 3 M15 16 L7 3" {...s} />
				</>
			);
			break;
		case 'copy':
			g = (
				<>
					<rect x={4} y={3} width={11} height={14} fill="white" stroke="#4A4F55" strokeWidth={1.4} />
					<rect x={9} y={7} width={11} height={14} fill="white" stroke="#4A4F55" strokeWidth={1.4} />
				</>
			);
			break;
		case 'paste':
			g = (
				<>
					<rect x={4} y={4} width={16} height={17} rx={2} fill="#B98C52" />
					<rect x={7} y={7} width={10} height={12} fill="white" />
					<rect x={9} y={2.5} width={6} height={3.5} rx={1} fill="#6B7178" />
				</>
			);
			break;
		case 'undo':
			g = <path d="M8 6 L4 10 L8 14 M4 10 H14 A5 5 0 0 1 14 20 H10" {...s} strokeWidth={2} />;
			break;
		case 'redo':
			g = <path d="M16 6 L20 10 L16 14 M20 10 H10 A5 5 0 0 0 10 20 H14" {...s} strokeWidth={2} />;
			break;
		case 'find':
			g = (
				<>
					<circle cx={10} cy={10} r={6} {...s} strokeWidth={2} />
					<path d="M14.5 14.5 L20 20" {...s} strokeWidth={2.4} />
				</>
			);
			break;
		case 'spell':
			g = (
				<>
					<text x={12} y={13} textAnchor="middle" fontSize={9} fontWeight={800} fill="#4A4F55" fontFamily={UI}>
						ABC
					</text>
					<path d="M3 17 q1.5 -2 3 0 t3 0 t3 0 t3 0 t3 0 t3 0" stroke="#D32F2F" strokeWidth={1.5} fill="none" />
				</>
			);
			break;
		case 'table':
			g = (
				<>
					<rect x={3} y={4} width={18} height={16} fill="white" stroke="#4A4F55" strokeWidth={1.4} />
					<rect x={3} y={4} width={18} height={4} fill="#7FA7D9" />
					<path d="M3 12 H21 M3 16 H21 M9 4 V20 M15 4 V20" stroke="#4A4F55" strokeWidth={1.2} />
				</>
			);
			break;
		case 'image':
			g = (
				<>
					<rect x={3} y={4} width={18} height={16} rx={1} fill="#CFE6F7" stroke="#4A4F55" strokeWidth={1.4} />
					<path d="M3 18 L9 11 L13 15 L16 12 L21 18 V20 H3 Z" fill="#4C9A5B" />
					<circle cx={16} cy={8} r={2} fill="#F2B705" />
				</>
			);
			break;
		case 'chart':
			g = (
				<>
					<rect x={4} y={12} width={4} height={8} fill="#3D6FB6" />
					<rect x={10} y={6} width={4} height={14} fill="#E07A1F" />
					<rect x={16} y={9} width={4} height={11} fill="#4C9A5B" />
				</>
			);
			break;
		case 'special':
			g = (
				<text x={12} y={18} textAnchor="middle" fontSize={17} fill="#4A4F55" fontFamily={SERIF}>
					Ω
				</text>
			);
			break;
		case 'link':
			g = (
				<>
					<rect x={2.5} y={9} width={10} height={6} rx={3} {...s} strokeWidth={2} transform="rotate(-35 7.5 12)" />
					<rect x={11.5} y={9} width={10} height={6} rx={3} {...s} strokeWidth={2} transform="rotate(-35 16.5 12)" />
				</>
			);
			break;
		case 'bold':
			g = (
				<text x={12} y={18.5} textAnchor="middle" fontSize={18} fontWeight={900} fill="#2B2F33" fontFamily={UI}>
					B
				</text>
			);
			break;
		case 'italic':
			g = (
				<text x={12} y={18.5} textAnchor="middle" fontSize={18} fontStyle="italic" fill="#2B2F33" fontFamily={SERIF}>
					I
				</text>
			);
			break;
		case 'underline':
			g = (
				<>
					<text x={12} y={16} textAnchor="middle" fontSize={15} fill="#2B2F33" fontFamily={UI}>
						U
					</text>
					<path d="M6 20 H18" stroke="#2B2F33" strokeWidth={1.6} />
				</>
			);
			break;
		case 'strike':
			g = (
				<>
					<text x={12} y={18} textAnchor="middle" fontSize={16} fill="#2B2F33" fontFamily={UI}>
						S
					</text>
					<path d="M5 12.5 H19" stroke="#2B2F33" strokeWidth={1.6} />
				</>
			);
			break;
		case 'alignL':
		case 'alignC':
		case 'alignR':
		case 'justify': {
			const lens = [16, 11, 16, 9];
			g = (
				<>
					{lens.map((l, i) => {
						const len = id === 'justify' ? 16 : l;
						const x0 = id === 'alignL' || id === 'justify' ? 4 : id === 'alignR' ? 20 - len : 12 - len / 2;
						return <path key={i} d={`M${x0} ${5 + i * 4.5} h${len}`} stroke="#4A4F55" strokeWidth={1.6} />;
					})}
				</>
			);
			break;
		}
		case 'bullets':
			g = (
				<>
					{[6, 12, 18].map((y) => (
						<React.Fragment key={y}>
							<circle cx={5} cy={y} r={1.8} fill="#2B2F33" />
							<path d={`M9 ${y} H20`} stroke="#4A4F55" strokeWidth={1.6} />
						</React.Fragment>
					))}
				</>
			);
			break;
		case 'numbers':
			g = (
				<>
					{[6, 12, 18].map((y, i) => (
						<React.Fragment key={y}>
							<text x={5} y={y + 2.5} textAnchor="middle" fontSize={7} fontWeight={800} fill="#2B2F33" fontFamily={UI}>
								{i + 1}
							</text>
							<path d={`M9 ${y} H20`} stroke="#4A4F55" strokeWidth={1.6} />
						</React.Fragment>
					))}
				</>
			);
			break;
		case 'color':
			g = (
				<>
					<text x={12} y={15} textAnchor="middle" fontSize={14} fontWeight={700} fill="#2B2F33" fontFamily={UI}>
						A
					</text>
					<rect x={4} y={18} width={16} height={3.5} fill="#D32F2F" />
				</>
			);
			break;
		case 'highlight':
			g = (
				<>
					<text x={12} y={15} textAnchor="middle" fontSize={11} fontWeight={700} fill="#2B2F33" fontFamily={UI}>
						ab
					</text>
					<rect x={4} y={18} width={16} height={3.5} fill="#F7E733" />
				</>
			);
			break;
	}
	return (
		<svg width={24} height={24} viewBox="0 0 24 24">
			{g}
		</svg>
	);
};

export type MockWindowProps = {
	w: number;
	h: number;
	title?: string;
	/** 0..1 glow on menu bar, toolbars or page. */
	glow?: {menu?: number; toolbar?: number; page?: number};
	/** Menu name shown pressed (its drop-down is drawn by the caller with <Menu/>). */
	activeMenu?: string;
	hoverBtn?: string;
	/** Toolbar buttons shown switched on (e.g. bold). */
	onBtns?: string[];
	styleName?: string;
	status?: string;
	pageW?: number;
	/** Height of the white page (default: runs past the bottom). */
	pageH?: number;
	/** Shift the page up (scrolling). */
	scroll?: number;
	/** Drawn inside the page's text area (origin = top-left of the text area). */
	children?: React.ReactNode;
	/** Replaces the grey work area and page (e.g. print preview). */
	workspace?: React.ReactNode;
	/** Drawn on top, in window coordinates. */
	overlay?: React.ReactNode;
};

/** A LibreOffice Writer window, simplified but recognisable. Drawn from scratch. */
export const MockWindow: React.FC<MockWindowProps> = ({
	w,
	h,
	title = 'Untitled 1 — LibreOffice Writer',
	glow = {},
	activeMenu,
	hoverBtn,
	onBtns = [],
	styleName = 'Default Paragraph Style',
	status = 'Page 1 of 1   ·   0 words, 0 characters',
	pageW,
	pageH,
	scroll = 0,
	children,
	workspace,
	overlay,
}) => {
	const topic = useTopic();
	const g = writerGeom(w, h, pageW);
	const ring = (v?: number) => (v && v > 0 ? `inset 0 0 0 ${5 * v}px ${topic.accent}` : 'none');
	const tint = (v?: number) => (v && v > 0 ? `rgba(46,125,79,${0.16 * v})` : 'transparent');
	const toolbar = (list: string[], y: number) => (
		<div
			style={{
				position: 'absolute',
				left: 0,
				top: y,
				width: w,
				height: TB_H,
				background: '#F5F4F2',
				borderBottom: '1px solid #DCD8D2',
				boxSizing: 'border-box',
			}}
		>
			{list.map((id, i) => {
				if (id === '|') return null;
				const b = g.btn[id];
				const bw = DROP_W[id] ?? BTN;
				if (id.startsWith('@')) {
					const txt = id === '@style' ? styleName : id === '@font' ? 'Liberation Serif' : id === '@size' ? '12 pt' : '';
					return (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: b.x - bw / 2,
								top: 6,
								width: bw,
								height: TB_H - 12,
								boxSizing: 'border-box',
								background: 'white',
								border: '1px solid #BDB8B0',
								borderRadius: 5,
								fontFamily: UI,
								fontSize: 19,
								lineHeight: `${TB_H - 14}px`,
								padding: '0 26px 0 8px',
								whiteSpace: 'nowrap',
								overflow: 'hidden',
								color: '#222',
							}}
						>
							{txt}
							<span style={{position: 'absolute', right: 8, top: 0, fontSize: 14, color: '#666'}}>▾</span>
						</div>
					);
				}
				const on = onBtns.includes(id);
				const hv = hoverBtn === id;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: b.x - BTN / 2,
							top: (TB_H - BTN) / 2,
							width: BTN,
							height: BTN,
							borderRadius: 6,
							background: on ? '#CFE0F5' : hv ? '#E1DED9' : 'transparent',
							border: on ? '1px solid #7FA7D9' : hv ? '1px solid #BDB8B0' : '1px solid transparent',
							boxSizing: 'border-box',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
						}}
					>
						<Ico id={id} />
					</div>
				);
			})}
			{list.map((id, i) => {
				if (id !== '|') return null;
				const prev = list[i - 1];
				const b = g.btn[prev];
				const bw = DROP_W[prev] ?? BTN;
				return <div key={`s${i}`} style={{position: 'absolute', left: b.x + bw / 2 + 8, top: 10, width: 1, height: TB_H - 20, background: '#CFCBC5'}} />;
			})}
		</div>
	);
	const top = WRITER.TOP;
	const ph = pageH ?? h;
	return (
		<div
			style={{
				position: 'relative',
				width: w,
				height: h,
				borderRadius: 12,
				overflow: 'hidden',
				background: '#F5F4F2',
				boxShadow: '0 18px 44px rgba(0,0,0,0.28)',
				border: '1px solid #B9B4AC',
				fontFamily: UI,
			}}
		>
			<TitleBar title={title} w={w} />
			{/* menu bar */}
			<div style={{position: 'absolute', left: 0, top: TITLE_H, width: w, height: MENU_H, background: tint(glow.menu), boxShadow: ring(glow.menu)}}>
				{WRITER_MENUS.map((m) => (
					<div
						key={m}
						style={{
							position: 'absolute',
							left: g.menu[m].x,
							top: 4,
							width: g.menu[m].w,
							height: MENU_H - 8,
							lineHeight: `${MENU_H - 8}px`,
							textAlign: 'center',
							fontSize: 22,
							borderRadius: 5,
							color: activeMenu === m ? 'white' : '#222',
							background: activeMenu === m ? '#3584E4' : 'transparent',
						}}
					>
						{m}
					</div>
				))}
			</div>
			{toolbar(TB1, TITLE_H + MENU_H)}
			{toolbar(TB2, TITLE_H + MENU_H + TB_H)}
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: TITLE_H + MENU_H,
					width: w,
					height: TB_H * 2,
					background: tint(glow.toolbar),
					boxShadow: ring(glow.toolbar),
					pointerEvents: 'none',
				}}
			/>
			{workspace ?? (
				<>
					{/* ruler */}
					<div style={{position: 'absolute', left: 0, top: top - RULER_H, width: w, height: RULER_H, background: '#ECEAE6', borderBottom: '1px solid #D5D1CB'}}>
						<div style={{position: 'absolute', left: g.page.x, top: 4, width: g.page.w, height: RULER_H - 8, background: 'white'}}>
							{Array.from({length: Math.floor(g.page.w / 20)}).map((_, i) => (
								<div
									key={i}
									style={{position: 'absolute', left: i * 20, bottom: 0, width: 1, height: i % 5 === 0 ? 10 : 5, background: '#999'}}
								/>
							))}
						</div>
					</div>
					{/* grey work area + page */}
					<div style={{position: 'absolute', left: 0, top, width: w, height: h - top - STATUS_H, background: '#D9D7D3', overflow: 'hidden'}}>
						<div
							style={{
								position: 'absolute',
								left: g.page.x,
								top: 18 - scroll,
								width: g.page.w,
								height: ph,
								background: 'white',
								boxShadow: `0 2px 8px rgba(0,0,0,0.2)${glow.page ? `, 0 0 0 ${6 * glow.page}px ${topic.accent}` : ''}`,
							}}
						>
							<div style={{position: 'absolute', left: g.text.x - g.page.x, top: g.text.y - g.page.y, width: g.text.w}}>{children}</div>
						</div>
					</div>
				</>
			)}
			{/* status bar */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					bottom: 0,
					width: w,
					height: STATUS_H,
					background: '#ECEAE6',
					borderTop: '1px solid #D5D1CB',
					fontSize: 18,
					color: '#444',
					display: 'flex',
					alignItems: 'center',
					padding: '0 14px',
					boxSizing: 'border-box',
					whiteSpace: 'nowrap',
				}}
			>
				<span style={{flex: 1}}>{status}</span>
				<span style={{marginRight: 18}}>English (UK)</span>
				<span style={{width: 120, height: 4, background: '#BBB', borderRadius: 2, marginRight: 10, position: 'relative'}}>
					<span style={{position: 'absolute', left: 56, top: -5, width: 6, height: 14, background: '#666', borderRadius: 2}} />
				</span>
				<span>100%</span>
			</div>
			{overlay}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* text layout for the Writer page                                     */
/* ------------------------------------------------------------------ */

export type Word = {t: string; b?: boolean; i?: boolean; u?: boolean; color?: string; wavy?: boolean};
export type Para = {words: Word[] | string; size?: number; bold?: boolean; bullet?: boolean; after?: number; family?: string; color?: string};
export type Placed = Word & {x: number; y: number; w: number; size: number; line: number; para: number; space: number; family: string; lineH: number};
export type DocLayout = {words: Placed[]; height: number; paraTop: number[]; paraLineH: number[]};

const toWords = (w: Word[] | string): Word[] => (typeof w === 'string' ? w.split(/\s+/).filter(Boolean).map((t) => ({t})) : w);

/** Lay paragraphs out in a box `width` wide, measuring real glyph widths. */
export const layoutDoc = (paras: Para[], width: number, base = 30): DocLayout => {
	const out: Placed[] = [];
	let y = 0;
	let line = 0;
	const paraTop: number[] = [];
	const paraLineH: number[] = [];
	paras.forEach((p, pi) => {
		const size = p.size ?? base;
		const fam = p.family ?? SERIF;
		const lh = Math.round(size * 1.38);
		const indent = p.bullet ? size * 1.3 : 0;
		let x = indent;
		paraTop.push(y);
		paraLineH.push(lh);
		const ws = toWords(p.words);
		ws.forEach((wd, wi) => {
			const bold = wd.b ?? p.bold ?? false;
			const ww = measure(wd.t, size, fam, bold ? 700 : 400, wd.i);
			const sp = measure(' ', size, fam, bold ? 700 : 400);
			if (x + ww > width && x > indent) {
				x = indent;
				y += lh;
				line++;
			}
			out.push({...wd, b: bold, color: wd.color ?? p.color, x, y, w: ww, size, line, para: pi, space: wi < ws.length - 1 ? sp : 0, family: fam, lineH: lh});
			x += ww + sp;
		});
		y += lh + (p.after ?? size * 0.45);
		line++;
	});
	return {words: out, height: y, paraTop, paraLineH};
};

/** Index of the nth word whose text (without punctuation) equals `t`. */
export const wordIdx = (L: DocLayout, t: string, nth = 0) => {
	let n = 0;
	for (let i = 0; i < L.words.length; i++) {
		if (L.words[i].t.replace(/[.,:;!?'"]+$/, '') === t || L.words[i].t === t) {
			if (n === nth) return i;
			n++;
		}
	}
	return 0;
};

/** Centre of word i (in text-area coordinates). */
export const wordAt = (L: DocLayout, i: number, frac = 0.5) => {
	const w = L.words[i];
	return {x: w.x + w.w * frac, y: w.y + w.lineH * 0.5};
};

/**
 * Draw a laid-out document. `limit`: only the first `limit` characters are
 * shown (typing). `sel(i)`: word i is selected. `caret`: draw a blinking
 * caret after the last shown character (or at {x,y}).
 */
export const DocWords: React.FC<{
	L: DocLayout;
	limit?: number;
	sel?: (i: number) => boolean;
	caret?: boolean | {x: number; y: number; h: number};
	f?: number;
	paras?: Para[];
}> = ({L, limit = Infinity, sel, caret, f = 0, paras}) => {
	let left = limit;
	let caretPos: {x: number; y: number; h: number} | null = null;
	const nodes: React.ReactNode[] = [];
	const rects: React.ReactNode[] = [];
	const bullets = new Set<number>();
	L.words.forEach((w, i) => {
		const isLastInPara = i === L.words.length - 1 || L.words[i + 1].para !== w.para;
		if (left <= 0) return;
		const shown = w.t.slice(0, Math.max(0, Math.floor(left)));
		left -= w.t.length + 1;
		if (paras?.[w.para]?.bullet && !bullets.has(w.para)) {
			bullets.add(w.para);
			nodes.push(
				<div key={`b${w.para}`} style={{position: 'absolute', left: w.size * 0.25, top: w.y, fontSize: w.size, lineHeight: `${w.lineH}px`, fontFamily: w.family}}>
					•
				</div>,
			);
		}
		if (sel?.(i)) {
			const next = L.words[i + 1];
			const ext = next && next.line === w.line && sel(i + 1) ? w.space : 0;
			rects.push(<div key={`s${i}`} style={{position: 'absolute', left: w.x, top: w.y + 2, width: w.w + ext, height: w.lineH - 2, background: SEL}} />);
		}
		const ww = shown.length === w.t.length ? w.w : measure(shown, w.size, w.family, w.b ? 700 : 400, w.i);
		nodes.push(
			<div
				key={i}
				style={{
					position: 'absolute',
					left: w.x,
					top: w.y,
					fontSize: w.size,
					lineHeight: `${w.lineH}px`,
					fontFamily: w.family,
					fontWeight: w.b ? 700 : 400,
					fontStyle: w.i ? 'italic' : 'normal',
					color: w.color ?? '#111',
					textDecoration: w.u ? 'underline' : 'none',
					whiteSpace: 'pre',
				}}
			>
				{shown}
				{w.wavy && shown.length === w.t.length ? (
					<svg style={{position: 'absolute', left: 0, top: w.lineH * 0.86, overflow: 'visible'}} width={w.w} height={8}>
						<path
							d={`M0 3 ${Array.from({length: Math.ceil(w.w / 8)})
								.map((_, k) => `q2 -4 4 0 q2 4 4 0`)
								.join(' ')}`}
							stroke="#E01B24"
							strokeWidth={2}
							fill="none"
						/>
					</svg>
				) : null}
			</div>,
		);
		caretPos = {x: w.x + ww + (left > 0 && left < 1 && !isLastInPara ? w.space : 0), y: w.y, h: w.lineH};
	});
	const blink = Math.floor(f / 15) % 2 === 0;
	const cp = typeof caret === 'object' ? caret : caretPos;
	return (
		<>
			{rects}
			{nodes}
			{caret && cp && blink ? (
				<div style={{position: 'absolute', left: (cp as {x: number}).x, top: (cp as {y: number}).y + 4, width: 3, height: (cp as {h: number}).h - 8, background: '#111'}} />
			) : null}
		</>
	);
};

/* ------------------------------------------------------------------ */
/* BrowserWindow                                                       */
/* ------------------------------------------------------------------ */

export const BROWSER = {TABS_H: 50, BAR_H: 58, get TOP() {
	return this.TABS_H + this.BAR_H;
}};

export type Tab = {title: string; active?: boolean; glow?: number; scale?: number};

/** A simple browser: tabs, back/forward/reload, address bar, page, and the bottom-left status box. */
export const BrowserWindow: React.FC<{
	w: number;
	h: number;
	url: string;
	tabs?: Tab[];
	status?: string;
	statusOpacity?: number;
	/** 0..1 yellow ring around the status box. */
	statusGlow?: number;
	children?: React.ReactNode;
	overlay?: React.ReactNode;
}> = ({w, h, url, tabs = [{title: 'New Tab', active: true}], status = '', statusOpacity = 0, statusGlow = 0, children, overlay}) => {
	const topic = useTopic();
	return (
		<div
			style={{
				position: 'relative',
				width: w,
				height: h,
				borderRadius: 12,
				overflow: 'hidden',
				background: 'white',
				boxShadow: '0 18px 44px rgba(0,0,0,0.28)',
				border: '1px solid #B9B4AC',
				fontFamily: UI,
			}}
		>
			<div style={{position: 'absolute', left: 0, top: 0, width: w, height: BROWSER.TABS_H, background: '#DCDFE3'}}>
				{tabs.map((t, i) => (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: 12 + i * 290,
							top: 8,
							width: 280,
							height: BROWSER.TABS_H - 8,
							borderRadius: '10px 10px 0 0',
							background: t.active ? 'white' : '#EEF0F2',
							boxShadow: t.glow ? `0 0 0 ${5 * t.glow}px ${topic.accent}` : 'none',
							display: 'flex',
							alignItems: 'center',
							padding: '0 14px',
							gap: 10,
							fontSize: 21,
							color: '#333',
							whiteSpace: 'nowrap',
							overflow: 'hidden',
							transform: `scale(${t.scale ?? 1})`,
							transformOrigin: 'bottom center',
							boxSizing: 'border-box',
						}}
					>
						<div style={{width: 18, height: 18, borderRadius: 4, background: '#8FB3E0', flexShrink: 0}} />
						<span style={{overflow: 'hidden', textOverflow: 'ellipsis'}}>{t.title}</span>
						<span style={{marginLeft: 'auto', color: '#888'}}>×</span>
					</div>
				))}
				<div style={{position: 'absolute', left: 12 + tabs.length * 290 + 6, top: 14, fontSize: 28, color: '#555'}}>+</div>
			</div>
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: BROWSER.TABS_H,
					width: w,
					height: BROWSER.BAR_H,
					background: 'white',
					borderBottom: '1px solid #DDD',
					display: 'flex',
					alignItems: 'center',
					gap: 18,
					padding: '0 18px',
					boxSizing: 'border-box',
				}}
			>
				{['←', '→', '⟳'].map((c) => (
					<div key={c} style={{fontSize: 28, color: c === '→' ? '#BBB' : '#444', width: 28, textAlign: 'center'}}>
						{c}
					</div>
				))}
				<div
					style={{
						flex: 1,
						height: 40,
						borderRadius: 20,
						background: '#F0F2F4',
						display: 'flex',
						alignItems: 'center',
						padding: '0 18px',
						fontSize: 22,
						color: '#333',
						whiteSpace: 'nowrap',
						overflow: 'hidden',
					}}
				>
					{url}
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, top: BROWSER.TOP, width: w, height: h - BROWSER.TOP}}>{children}</div>
			{status ? (
				<div
					style={{
						position: 'absolute',
						left: 0,
						bottom: 0,
						background: '#F1F3F4',
						border: '1px solid #C4C7CA',
						borderRadius: '0 8px 0 0',
						padding: '6px 16px',
						fontSize: 30,
						color: '#222',
						opacity: statusOpacity,
						boxShadow: statusGlow > 0 ? `0 0 0 ${6 * statusGlow}px #F2B705` : 'none',
						whiteSpace: 'nowrap',
					}}
				>
					{status}
				</div>
			) : null}
			{overlay}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* CursorGallery                                                       */
/* ------------------------------------------------------------------ */

type CardInfo = {kinds: CursorKind[]; name: string; means: string};
const CARDS: Record<string, CardInfo> = {
	arrow: {kinds: ['arrow'], name: 'Arrow', means: 'point and choose'},
	hand: {kinds: ['hand'], name: 'Hand', means: 'you can click'},
	ibeam: {kinds: ['ibeam'], name: 'I-beam', means: 'type here'},
	busy: {kinds: ['busy'], name: 'Busy', means: 'wait'},
	resize: {kinds: ['resize-h', 'move'], name: 'Resize · Move', means: 'drag to change'},
	notallowed: {kinds: ['notallowed'], name: 'Not allowed', means: 'you can’t drop here'},
	hover: {kinds: ['arrow'], name: 'Hover', means: 'rest, don’t click'},
};

const SW = 1170;
const SH = 610;

type StepOut = {stage: React.ReactNode; cardKind?: CursorKind};
type StepFn = (f: number, T: (p: number) => number, spin: number) => StepOut;

/** The Writer window on the desktop, scaled. */
const SmallWriter: React.FC<{x: number; y: number; s: number; w?: number; h?: number; o?: number; children?: React.ReactNode; title?: string}> = ({
	x,
	y,
	s,
	w = 1000,
	h = 640,
	o = 1,
	children,
	title,
}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `scale(${s})`, transformOrigin: 'top left', opacity: o}}>
		<MockWindow w={w} h={h} title={title}>
			{children}
		</MockWindow>
	</div>
);

const stepArrow: StepFn = (f, T) => {
	const p = glide(f, [
		[T(0), 240, 520],
		[T(0.35), 640, 220],
		[T(0.7), 900, 380],
		[T(0.95), 820, 300],
	]);
	return {
		stage: (
			<Desktop w={SW} h={SH}>
				<DesktopIcon x={100} y={90} kind="folder" label="Practice" />
				<DesktopIcon x={100} y={250} kind="writer" label="Writer" />
				<DesktopIcon x={100} y={410} kind="trash" label="Trash" />
				<Cursor x={p.x} y={p.y} kind="arrow" size={64} />
			</Desktop>
		),
	};
};

const stepHand: StepFn = (f, T) => {
	const bx = 200;
	const by = 40;
	// link and button centres, in stage coordinates
	const link = {x: bx + 60 + 180, y: by + BROWSER.TOP + 200};
	const button = {x: bx + 60 + 110, y: by + BROWSER.TOP + 310};
	const p = glide(f, [
		[T(0), 1080, 560],
		[T(0.12), 700, 260],
		[T(0.3), link.x, link.y + 4],
		[T(0.6), link.x + 40, link.y + 4],
		[T(0.78), button.x, button.y],
	]);
	const onLink = Math.abs(p.y - link.y) < 26 && p.x > link.x - 180 && p.x < link.x + 190;
	const onBtn = Math.abs(p.y - button.y) < 30 && p.x > button.x - 110 && p.x < button.x + 110;
	const kind: CursorKind = onLink || onBtn ? 'hand' : 'arrow';
	return {
		stage: (
			<Desktop w={SW} h={SH}>
				<div style={{position: 'absolute', left: bx, top: by}}>
					<BrowserWindow w={820} h={480} url="market-news.example/today" tabs={[{title: 'Market news', active: true}]}>
						<div style={{padding: '30px 60px', fontFamily: UI, color: '#222'}}>
							<div style={{fontSize: 40, fontWeight: 800}}>Market news</div>
							<div style={{fontSize: 30, color: '#555', marginTop: 14}}>Rain is expected on Friday.</div>
							<div
								style={{
									fontSize: 34,
									color: onLink ? '#0B3F9C' : LINK,
									textDecoration: 'underline',
									marginTop: 30,
									display: 'inline-block',
								}}
							>
								Today’s maize prices
							</div>
							<div
								style={{
									marginTop: 40,
									width: 220,
									height: 64,
									borderRadius: 12,
									background: onBtn ? '#23663F' : '#2E7D4F',
									color: 'white',
									fontSize: 30,
									fontWeight: 700,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
								}}
							>
								Read more
							</div>
						</div>
					</BrowserWindow>
				</div>
				<Cursor x={p.x} y={p.y} kind={kind} size={64} />
			</Desktop>
		),
		cardKind: kind === 'hand' || f > T(0.3) ? 'hand' : 'arrow',
	};
};

const stepIbeam: StepFn = (f, T) => {
	const W = SW;
	const H = SH;
	const g = writerGeom(W, H);
	const click = T(0.42);
	const p = glide(f, [
		[T(0), 900, 110],
		[T(0.18), 820, 150],
		[T(0.36), 560, 330],
		[T(0.62), 560, 330],
		[T(0.74), 700, 400],
	]);
	const kind: CursorKind = p.y > WRITER.TOP + 18 ? 'ibeam' : 'arrow';
	const caretOn = f > click + 4;
	const typed = Math.floor(interpolate(f, [T(0.86), T(0.98)], [0, 5], clamp));
	const word = 'Hello'.slice(0, typed);
	const blink = Math.floor((f - click) / 15) % 2 === 0 || typed > 0;
	const cx = g.text.x + measure(word, 34) + 2;
	const cy = g.text.y + 4;
	const labels = appear(f, T(0.66), 14);
	return {
		stage: (
			<div style={{position: 'absolute', left: 0, top: 0}}>
				<MockWindow w={W} h={H} status={`Page 1 of 1   ·   ${typed ? 1 : 0} words, ${typed} characters`}>
					<div style={{position: 'absolute', left: 0, top: 0, fontFamily: SERIF, fontSize: 34, lineHeight: '46px'}}>{word}</div>
				</MockWindow>
				{caretOn && blink ? (
					<div style={{position: 'absolute', left: cx, top: cy, width: 3, height: 40, background: '#111', zIndex: 30}} />
				) : null}
				<Ripple x={p.x} y={p.y} f={f} at={click} />
				<Cursor x={p.x} y={p.y} kind={kind} size={64} />
				<Callout x={p.x + 250} y={p.y + 110} tx={p.x + 30} ty={p.y + 20} text="your mouse" opacity={labels} />
				<Callout x={cx + 330} y={cy + 150} tx={cx + 14} ty={cy + 30} text="your letters" opacity={labels} color={BLUE} />
			</div>
		),
		cardKind: kind,
	};
};

const stepBusy: StepFn = (f, T, spin) => {
	const icon = {x: 100, y: 250};
	const first = T(0.06);
	const spinning = f > first + 8;
	const p = glide(f, [
		[T(0), 600, 420],
		[T(0.05), icon.x + 10, icon.y - 10],
		[T(0.28), icon.x + 10, icon.y - 10],
		[T(0.62), icon.x + 10, icon.y - 10],
		[T(0.66), 560, 330],
	]);
	// impatient clicks
	const bad = [T(0.3), T(0.36), T(0.42)];
	const rewind = T(0.58);
	const rw = interpolate(f, [rewind, rewind + 16], [0, 1], clamp);
	const calmOpen = T(0.9);
	const extra = bad.map((t, i) => {
		const s = spring({frame: f - t - 20, fps: 30, config: {damping: 14}}) * (1 - rw);
		return s > 0.01 ? <SmallWriter key={i} x={260 + i * 70} y={30 + i * 34} s={0.62 * s} o={s} /> : null;
	});
	const calm = spring({frame: f - calmOpen, fps: 30, config: {damping: 14}});
	const firstWin = spring({frame: f - (T(0.3) + 20), fps: 30, config: {damping: 14}}) * (1 - rw);
	const cursorKind: CursorKind = spinning && f < calmOpen ? 'busy' : 'arrow';
	const bigX = f > bad[2] + 26 && rw < 1;
	const waitO = appear(f, T(0.64), 12) * (1 - appear(f, calmOpen, 8));
	return {
		stage: (
			<Desktop w={SW} h={SH}>
				<DesktopIcon x={100} y={90} kind="folder" label="Practice" />
				<DesktopIcon x={icon.x} y={icon.y} kind="writer" label="Writer" selected={f > first} />
				<DesktopIcon x={100} y={410} kind="trash" label="Trash" />
				{firstWin > 0.01 ? <SmallWriter x={200} y={14} s={0.62 * firstWin} o={firstWin} /> : null}
				{extra}
				{calm > 0.01 ? <SmallWriter x={260} y={30} s={0.62 * calm} o={calm} title="Untitled 1 — LibreOffice Writer" /> : null}
				<Ripple x={p.x} y={p.y} f={f} at={[first, first + 5, ...bad]} />
				<Cursor x={p.x} y={p.y} kind={cursorKind} size={64} spin={spin} />
				{bigX ? <Mark x={1000} y={130} ok={false} s={pop(f, 30, bad[2] + 26)} /> : null}
				{f > rewind && f < rewind + 30 ? (
					<div style={{position: 'absolute', left: 900, top: 330, fontSize: 110, opacity: window01(f, rewind, rewind + 30, 6)}}>⏪</div>
				) : null}
				<div
					style={{
						position: 'absolute',
						left: 640,
						top: 250,
						fontSize: 54,
						fontWeight: 800,
						color: 'white',
						background: 'rgba(0,0,0,0.35)',
						padding: '10px 28px',
						borderRadius: 18,
						opacity: waitO,
						fontFamily: font,
					}}
				>
					Wait…
				</div>
				{f > calmOpen + 14 ? <Mark x={1000} y={130} ok s={pop(f, 30, calmOpen + 14)} /> : null}
			</Desktop>
		),
		cardKind: 'busy',
	};
};

const stepResize: StepFn = (f, T) => {
	const wx = 40;
	const wy = 30;
	const s = 0.72;
	const w0 = 760;
	const grow = kf(f, [
		[T(0.22), 0],
		[T(0.42), 1],
	]);
	const ww = w0 + grow * 600;
	const edgeX = wx + ww * s;
	const p0 = glide(f, [
		[T(0), 700, 520],
		[T(0.15), wx + w0 * s, 260],
		[T(0.22), wx + w0 * s, 260],
	]);
	const pic0 = {x: 200, y: 0};
	const move = kf(f, [
		[T(0.72), 0],
		[T(0.92), 1],
	]);
	const g = writerGeom(ww, 640);
	// picture position in stage coords
	const picW = 300;
	const picH = 200;
	const picX = pic0.x + move * 280;
	const picStageX = wx + (g.text.x + picX + picW / 2) * s;
	const picStageY = wy + (g.text.y + 40 + picH / 2) * s;
	let p = p0;
	if (f >= T(0.22) && f < T(0.5)) p = {x: edgeX, y: 260};
	if (f >= T(0.5)) {
		const q = glide(f, [
			[T(0.5), edgeX, 260],
			[T(0.66), wx + (g.text.x + pic0.x + picW / 2) * s, picStageY],
		]);
		p = f < T(0.72) ? q : {x: picStageX, y: picStageY};
	}
	const onEdge = Math.abs(p.x - edgeX) < 8 && f < T(0.52);
	const onPic = f > T(0.64);
	const kind: CursorKind = onEdge ? 'resize-h' : onPic ? 'move' : 'arrow';
	const dragging = (f > T(0.22) && f < T(0.42)) || (f > T(0.72) && f < T(0.92));
	return {
		stage: (
			<Desktop w={SW} h={SH}>
				<div style={{position: 'absolute', left: wx, top: wy, transform: `scale(${s})`, transformOrigin: 'top left'}}>
					<MockWindow w={ww} h={640}>
						<div style={{position: 'absolute', left: 0, top: 0, fontFamily: SERIF, fontSize: 30, color: '#111'}}>Our maize this year</div>
						<div
							style={{
								position: 'absolute',
								left: picX,
								top: 40,
								width: picW,
								height: picH,
								outline: onPic ? '2px solid #3584E4' : 'none',
							}}
						>
							<MaizePhoto w={picW} h={picH} />
						</div>
					</MockWindow>
				</div>
				{dragging ? <div style={{position: 'absolute', left: p.x - 8, top: p.y - 8, width: 16, height: 16, borderRadius: 8, background: 'rgba(242,183,5,0.8)'}} /> : null}
				<Cursor x={p.x} y={p.y} kind={kind} size={64} />
			</Desktop>
		),
		cardKind: kind === 'move' || f > T(0.6) ? 'move' : 'resize-h',
	};
};

/** A simple drawn "photo" of a maize field. */
export const MaizePhoto: React.FC<{w: number; h: number}> = ({w, h}) => (
	<svg width={w} height={h} viewBox="0 0 300 200" preserveAspectRatio="none" style={{display: 'block'}}>
		<rect width={300} height={200} fill="#9FD3F5" />
		<circle cx={240} cy={45} r={22} fill="#FFD54A" />
		<path d="M0 120 C 80 95, 160 135, 300 105 L300 200 L0 200 Z" fill="#7DB65A" />
		<path d="M0 150 C 90 130, 200 165, 300 140 L300 200 L0 200 Z" fill="#5E9A43" />
		{Array.from({length: 9}).map((_, i) => {
			const x = 20 + i * 33;
			const y = 140 + (i % 2) * 10;
			return (
				<g key={i}>
					<path d={`M${x} ${y + 50} L${x} ${y - 30}`} stroke="#3F7A2C" strokeWidth={4} />
					<path d={`M${x} ${y} q -18 -10 -26 -2 M${x} ${y - 12} q 18 -10 26 -2`} stroke="#4E9136" strokeWidth={4} fill="none" />
					<ellipse cx={x + 6} cy={y - 18} rx={5} ry={12} fill="#F2C14E" />
				</g>
			);
		})}
	</svg>
);

const stepNotAllowed: StepFn = (f, T) => {
	const home = {x: 100, y: 250};
	const target = {x: 700, y: SH - TASKBAR_H / 2};
	const grab = T(0.02);
	const esc = T(0.64);
	const back = spring({frame: f - (esc + 14), fps: 30, config: {damping: 15}});
	const drag = glide(f, [
		[T(0), 420, 300],
		[grab, home.x, home.y - 20],
		[T(0.12), home.x, home.y - 20],
		[T(0.32), target.x, target.y],
	]);
	const held = f > T(0.12) && f < esc + 14;
	const iconPos = held
		? {x: drag.x, y: drag.y + 20}
		: f >= esc + 14
			? {x: interpolate(back, [0, 1], [target.x, home.x]), y: interpolate(back, [0, 1], [target.y + 20, home.y])}
			: home;
	const over = drag.y > SH - TASKBAR_H - 10 && held;
	const kind: CursorKind = over ? 'notallowed' : 'arrow';
	const p = f >= esc + 14 ? {x: target.x, y: target.y - 60} : drag;
	return {
		stage: (
			<Desktop w={SW} h={SH} taskbarTint={over ? 0.6 + 0.3 * Math.sin(f / 4) : 0}>
				<DesktopIcon x={100} y={90} kind="folder" label="Practice" />
				<DesktopIcon x={100} y={410} kind="trash" label="Trash" />
				{held ? <DesktopIcon x={home.x} y={home.y} kind="odt" label="letter.odt" opacity={0.3} /> : null}
				<DesktopIcon x={iconPos.x} y={iconPos.y} kind="odt" label="letter.odt" opacity={held ? 0.8 : 1} z={30} />
				<Cursor x={p.x} y={p.y} kind={kind} size={over ? 80 : 64} />
				<KeyCombo keys={['Esc']} f={f} at={esc} hold={50} x={860} y={60} size={56} />
			</Desktop>
		),
		cardKind: 'notallowed',
	};
};

const stepHover: StepFn = (f, T) => {
	const W = SW;
	const H = SH;
	const g = writerGeom(W, H);
	const b = g.btn.bold;
	const z = kf(f, [
		[T(0), 1],
		[T(0.18), 1.9],
	]);
	const ox = b.x;
	const oy = b.y;
	const p = glide(f, [
		[T(0), 700, 420],
		[T(0.3), b.x + 2, b.y + 4],
	]);
	const rest = T(0.3);
	const waitP = interpolate(f, [rest, rest + 26], [0, 1], clamp);
	const tipO = appear(f, rest + 26, 8);
	const S = (x: number, y: number) => ({x: ox + (x - ox) * z, y: oy + (y - oy) * z});
	const cp = S(p.x, p.y);
	const shift = {x: 450 - ox, y: 250 - oy};
	const rel = (q: {x: number; y: number}) => ({x: q.x + shift.x * Math.min(1, (z - 1) / 0.9), y: q.y + shift.y * Math.min(1, (z - 1) / 0.9)});
	const c = rel(cp);
	const sx = shift.x * Math.min(1, (z - 1) / 0.9);
	const sy = shift.y * Math.min(1, (z - 1) / 0.9);
	return {
		stage: (
			<div style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH, overflow: 'hidden', borderRadius: 22}}>
				<div style={{position: 'absolute', left: sx, top: sy, transform: `scale(${z})`, transformOrigin: `${ox}px ${oy}px`}}>
					<MockWindow w={W} h={H} hoverBtn={f > rest - 4 ? 'bold' : undefined} />
				</div>
				{waitP > 0 && waitP < 1 ? (
					<svg style={{position: 'absolute', left: c.x + 50, top: c.y - 70}} width={56} height={56}>
						<circle cx={28} cy={28} r={22} fill="white" stroke={colors.line} strokeWidth={6} />
						<circle
							cx={28}
							cy={28}
							r={22}
							fill="none"
							stroke="#2E7D4F"
							strokeWidth={6}
							strokeDasharray={`${2 * Math.PI * 22 * waitP} 999`}
							transform="rotate(-90 28 28)"
						/>
					</svg>
				) : null}
				<Tip x={c.x + 10} y={c.y + 60} text="Bold (Ctrl+B)" opacity={tipO} size={44} />
				<Cursor x={c.x} y={c.y} kind="arrow" size={70} />
			</div>
		),
		cardKind: 'arrow',
	};
};

const STEPS: Record<string, StepFn> = {
	arrow: stepArrow,
	hand: stepHand,
	ibeam: stepIbeam,
	busy: stepBusy,
	resize: stepResize,
	notallowed: stepNotAllowed,
	hover: stepHover,
};

/** All the shapes on cards, popping in one by one (for reuse: steps ["grid"]). */
const GALLERY: {kind: CursorKind; name: string; means: string}[] = [
	{kind: 'arrow', name: 'Arrow', means: 'point'},
	{kind: 'hand', name: 'Hand', means: 'click'},
	{kind: 'ibeam', name: 'I-beam', means: 'type'},
	{kind: 'busy', name: 'Busy', means: 'wait'},
	{kind: 'resize-h', name: 'Resize', means: 'drag edge'},
	{kind: 'move', name: 'Move', means: 'drag thing'},
	{kind: 'notallowed', name: 'Not allowed', means: 'no'},
];

const Grid: React.FC<{f: number}> = ({f}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	return (
		<div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 30, height: '100%', alignContent: 'center'}}>
			{GALLERY.map((g, i) => (
				<div
					key={g.kind}
					style={{
						background: 'white',
						border: `5px solid ${topic.accent}`,
						borderRadius: 28,
						padding: '22px 10px',
						textAlign: 'center',
						transform: `scale(${pop(f, fps, 6 + i * 8)})`,
					}}
				>
					<CursorShape kind={g.kind} size={110} spin={f * 10} />
					<div style={{fontSize: 42, fontWeight: 800, marginTop: 8}}>{g.name}</div>
					<div style={{fontSize: 34, color: colors.muted}}>{g.means}</div>
				</div>
			))}
		</div>
	);
};

/**
 * CursorGallery: props.steps[beat] is one of arrow | hand | ibeam | busy |
 * resize | notallowed | hover (a short animated demo on a desktop, browser or
 * Writer window, with the shape's card at the side), or "grid" (all shapes).
 */
export const CursorGallery: Visual = ({beat, beatFrame, beats, steps = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const list = steps as string[];
	const step = list[beat] ?? 'arrow';
	if (step === 'grid') return <Grid f={beatFrame} />;
	const T = beatClock(beats, beat);
	const fn = STEPS[step] ?? stepArrow;
	const out = fn(beatFrame, T, beatFrame * 14);
	const info = CARDS[step] ?? CARDS.arrow;
	const shown = info.kinds.length > 1 && out.cardKind ? [out.cardKind] : info.kinds;
	const seen = list.slice(0, beat).filter((s) => s !== 'grid' && s !== 'hover');
	const cardIn = pop(beatFrame, fps, 4);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: SW, height: SH}}>{out.stage}</div>
			<div style={{position: 'absolute', left: SW + 40, top: 0, width: 1700 - SW - 40}}>
				<div
					style={{
						background: 'white',
						border: `6px solid ${topic.accent}`,
						borderRadius: 30,
						padding: '26px 20px 24px',
						textAlign: 'center',
						transform: `scale(${cardIn})`,
						boxShadow: `0 14px 0 ${topic.soft}`,
					}}
				>
					<div style={{height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>
						{shown.map((k) => (
							<CursorShape key={k} kind={k} size={140} spin={beatFrame * 14} />
						))}
						{step === 'hover' ? (
							<div style={{background: '#FFFDF0', border: '2px solid #8A8577', borderRadius: 6, padding: '4px 12px', fontSize: 28, fontFamily: UI, whiteSpace: 'nowrap', alignSelf: 'flex-end', marginBottom: 6}}>
								Bold (Ctrl+B)
							</div>
						) : null}
					</div>
					<div style={{fontSize: 56, fontWeight: 800, marginTop: 12}}>{info.name}</div>
					<div style={{fontSize: 40, color: topic.accent, fontWeight: 700, marginTop: 4}}>{info.means}</div>
				</div>
				{seen.length ? (
					<div style={{marginTop: 34, display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', opacity: appear(beatFrame, 10)}}>
						{seen.flatMap((s) => CARDS[s]?.kinds ?? []).map((k) => (
							<div
								key={k}
								style={{width: 92, height: 92, borderRadius: 20, background: 'white', border: `3px solid ${colors.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}
							>
								<CursorShape kind={k} size={60} spin={30} />
							</div>
						))}
					</div>
				) : null}
			</div>
		</div>
	);
};

export const visuals = {CursorGallery};
