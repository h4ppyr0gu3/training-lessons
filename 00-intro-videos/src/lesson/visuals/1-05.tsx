import React from 'react';
import {Easing, interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

/* ================================================================== */
/* Shared kit for topic 1 keyboard / desktop lessons (1-05 … 1-08).   */
/* Other 1-0x visuals files import these.                             */
/* ================================================================== */

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
export const KEY_EDGE = '#D3CBBB';
export const W = 1700;
export const H = 640;

/** Frame inside the beat at which a fraction `f` of the narration is reached. */
export const clock = (beats: {dur: number}[], beat: number) => {
	const dur = beats[beat]?.dur ?? 200;
	return (f: number) => 6 + f * Math.max(40, dur - 24);
};

/** 0→1→0 key tap starting at `at`. */
export const tap = (frame: number, at: number, hold = 8) =>
	interpolate(frame, [at, at + 3, at + 3 + Math.max(1, hold), at + 7 + Math.max(1, hold)], [0, 1, 1, 0], clamp);

/** 0→1 eased move between two frames. */
export const ease = (frame: number, a: number, b: number) =>
	b <= a ? (frame >= b ? 1 : 0) : interpolate(frame, [a, b], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});

/** Piecewise path for a pointer: [[frame, x, y], ...]. */
export const glide = (frame: number, pts: [number, number, number][]) => {
	if (frame <= pts[0][0]) return {x: pts[0][1], y: pts[0][2]};
	for (let i = 1; i < pts.length; i++) {
		const [f1, x1, y1] = pts[i];
		const [f0, x0, y0] = pts[i - 1];
		if (frame <= f1) {
			const t = ease(frame, f0, f1);
			return {x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t};
		}
	}
	const l = pts[pts.length - 1];
	return {x: l[1], y: l[2]};
};

/* ---------------- keycap ---------------- */

export const Keycap: React.FC<{
	label: string;
	size?: number;
	w?: number;
	down?: number;
	glow?: boolean;
	tone?: 'good' | 'bad';
	sub?: string;
	style?: React.CSSProperties;
}> = ({label, size = 110, w, down = 0, glow = false, tone, sub, style}) => {
	const topic = useTopic();
	const width = w ?? Math.max(size, label.length * size * 0.34 + size * 0.5);
	const edge = tone === 'good' ? colors.good : tone === 'bad' ? colors.bad : glow ? topic.accent : KEY_EDGE;
	const lift = size * 0.07;
	return (
		<div
			style={{
				position: 'relative',
				width,
				height: size,
				flexShrink: 0,
				borderRadius: size * 0.16,
				background: glow ? topic.accent : 'white',
				color: glow ? 'white' : colors.ink,
				border: `${Math.max(3, size * 0.035)}px solid ${edge}`,
				boxShadow: `0 ${lift * (1 - down)}px 0 ${glow ? '#1E5636' : KEY_EDGE}${glow ? `, 0 0 0 ${size * 0.1}px ${topic.soft}` : ''}`,
				transform: `translateY(${lift * down}px)`,
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				fontWeight: 800,
				fontSize: label.length > 4 ? size * 0.3 : size * 0.4,
				fontFamily: label.length <= 2 ? mono : undefined,
				lineHeight: 1,
				...style,
			}}
		>
			{label}
			{sub ? <div style={{fontSize: size * 0.22, fontWeight: 700, opacity: 0.75, marginTop: size * 0.06}}>{sub}</div> : null}
		</div>
	);
};

/** "Keys pressed" overlay: keycaps joined by +, shown from `at` for `len` frames. */
export const KeysOverlay: React.FC<{
	keys: string[];
	frame: number;
	at: number;
	len?: number;
	style?: React.CSSProperties;
	size?: number;
}> = ({keys, frame, at, len = 50, style, size = 78}) => {
	const a = interpolate(frame, [at - 4, at + 4, at + len, at + len + 8], [0, 1, 1, 0], clamp);
	if (a <= 0) return null;
	return (
		<div
			style={{
				position: 'absolute',
				right: 0,
				bottom: 0,
				display: 'flex',
				alignItems: 'center',
				gap: 14,
				background: 'rgba(31,42,36,0.9)',
				padding: '16px 22px',
				borderRadius: 24,
				opacity: a,
				transform: `scale(${0.85 + 0.15 * a})`,
				zIndex: 50,
				...style,
			}}
		>
			<span style={{fontSize: 40}}>⌨️</span>
			{keys.map((k, i) => (
				<React.Fragment key={i}>
					{i > 0 ? <span style={{color: 'white', fontSize: 44, fontWeight: 800}}>+</span> : null}
					<Keycap label={k} size={size} down={tap(frame, at + i * 4, len - 14)} />
				</React.Fragment>
			))}
		</div>
	);
};

/* ---------------- pointer and click ripple ---------------- */

export const Pointer: React.FC<{x: number; y: number; size?: number; hand?: boolean}> = ({x, y, size = 54, hand}) => (
	<div style={{position: 'absolute', left: x, top: y, zIndex: 60, pointerEvents: 'none'}}>
		{hand ? (
			<div style={{fontSize: size, transform: 'translate(-30%, -10%)'}}>👆</div>
		) : (
			<svg width={size} height={size * 1.45} viewBox="0 0 28 41" style={{filter: 'drop-shadow(0 3px 3px rgba(0,0,0,0.3))'}}>
				<path d="M1,1 L1,33 L9,26 L15,39 L21,36 L15,23 L26,23 Z" fill="white" stroke={colors.ink} strokeWidth={2.2} strokeLinejoin="round" />
			</svg>
		)}
	</div>
);

/** Yellow click ripple centred on x, y, starting at `at`. */
export const Ripple: React.FC<{x: number; y: number; frame: number; at: number; double?: boolean}> = ({x, y, frame, at, double}) => {
	const rings = double ? [at, at + 7] : [at];
	return (
		<>
			{rings.map((r, i) => {
				const p = interpolate(frame, [r, r + 18], [0, 1], clamp);
				if (frame < r || p >= 1) return null;
				const s = 20 + p * 90;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x - s / 2,
							top: y - s / 2,
							width: s,
							height: s,
							borderRadius: '50%',
							border: `8px solid #F2C230`,
							background: 'rgba(242,194,48,0.25)',
							opacity: 1 - p,
							zIndex: 59,
						}}
					/>
				);
			})}
		</>
	);
};

/* ---------------- mock window ---------------- */

export const MockWindow: React.FC<{
	x: number;
	y: number;
	w: number;
	h: number;
	title: string;
	icon?: string;
	menu?: string[];
	opacity?: number;
	scale?: number;
	children?: React.ReactNode;
	style?: React.CSSProperties;
}> = ({x, y, w, h, title, icon = '📝', menu, opacity = 1, scale = 1, children, style}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: w,
			height: h,
			background: 'white',
			borderRadius: 20,
			overflow: 'hidden',
			boxShadow: '0 14px 0 rgba(0,0,0,0.07), 0 0 0 3px #CFC6B4',
			opacity,
			transform: `scale(${scale})`,
			display: 'flex',
			flexDirection: 'column',
			...style,
		}}
	>
		<div
			style={{
				height: 64,
				background: '#2F3A34',
				color: 'white',
				display: 'flex',
				alignItems: 'center',
				gap: 14,
				padding: '0 22px',
				fontSize: 34,
				fontWeight: 700,
				flexShrink: 0,
			}}
		>
			<span>{icon}</span>
			<span style={{flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{title}</span>
			<span style={{opacity: 0.7, letterSpacing: 10}}>– ☐ ✕</span>
		</div>
		{menu ? (
			<div style={{display: 'flex', gap: 34, padding: '8px 24px', fontSize: 36, background: '#F1EEE6', borderBottom: '2px solid #E1DACB', flexShrink: 0}}>
				{menu.map((m) => (
					<span key={m}>{m}</span>
				))}
			</div>
		) : null}
		<div style={{position: 'relative', flex: 1}}>{children}</div>
	</div>
);

/* ---------------- keyboard ---------------- */

type K = {l: string; id?: string; w?: number; gap?: number; sub?: string};
const letters = (s: string): K[] => s.split('').map((l) => ({l, id: l.toLowerCase()}));

const FROW: K[] = [
	{l: 'Esc', id: 'esc'},
	...Array.from({length: 12}, (_, i) => ({l: `F${i + 1}`, id: `f${i + 1}`, gap: i % 4 === 0 ? 0.5 : 0})),
];
const MAIN: K[][] = [
	[...letters('`1234567890-='), {l: '⌫', id: 'bs', w: 2}],
	[{l: 'Tab', id: 'tab', w: 1.5}, ...letters('QWERTYUIOP[]'), {l: '\\', w: 1.5}],
	[{l: 'Caps', id: 'caps', w: 1.75}, ...letters("ASDFGHJKL;'"), {l: 'Enter', id: 'enter', w: 2.25}],
	[{l: 'Shift', id: 'shift', w: 2.25}, ...letters('ZXCVBNM,./'), {l: 'Shift', id: 'shift', w: 2.75}],
	[
		{l: 'Ctrl', id: 'ctrl', w: 1.5},
		{l: '⊞', id: 'super', w: 1.25},
		{l: 'Alt', id: 'alt', w: 1.5},
		{l: '', id: 'space', w: 6.5},
		{l: 'Alt', id: 'alt', w: 1.5},
		{l: '⊞', id: 'super', w: 1.25},
		{l: 'Ctrl', id: 'ctrl', w: 1.5},
	],
];
const PAD: K[][] = [
	[{l: 'Num', id: 'num'}, {l: '/', id: 'p/'}, {l: '*', id: 'p*'}, {l: '-', id: 'p-'}],
	[{l: '7', id: 'p7'}, {l: '8', id: 'p8'}, {l: '9', id: 'p9'}, {l: '+', id: 'p+'}],
	[{l: '4', id: 'p4'}, {l: '5', id: 'p5'}, {l: '6', id: 'p6'}, {l: '', id: 'pe'}],
	[{l: '1', id: 'p1'}, {l: '2', id: 'p2'}, {l: '3', id: 'p3'}, {l: '⏎', id: 'pent'}],
	[{l: '0', id: 'p0', w: 2}, {l: '.', id: 'p.'}, {l: '', id: 'pe2'}],
];

export type PlacedKey = K & {x: number; y: number; width: number; height: number};

export const layoutKeyboard = (U: number, opts: {fRow?: boolean; pad?: boolean} = {}) => {
	const keys: PlacedKey[] = [];
	const fRow = opts.fRow ?? true;
	const fGap = U * 0.25;
	let y = 0;
	if (fRow) {
		let x = 0;
		for (const k of FROW) {
			x += (k.gap ?? 0) * U;
			keys.push({...k, x, y, width: U, height: U});
			x += U;
		}
		y += U + fGap;
	}
	const mainTop = y;
	for (const row of MAIN) {
		let x = 0;
		for (const k of row) {
			const w = (k.w ?? 1) * U;
			keys.push({...k, x, y, width: w, height: U});
			x += w;
		}
		y += U;
	}
	let width = 15 * U;
	if (opts.pad) {
		const px = 15.6 * U;
		let py = mainTop;
		for (const row of PAD) {
			let x = px;
			for (const k of row) {
				const w = (k.w ?? 1) * U;
				keys.push({...k, x, y: py, width: w, height: U});
				x += w;
			}
			py += U;
		}
		width = px + 4 * U;
	}
	return {keys, width, height: y};
};

export const Keyboard: React.FC<{
	U: number;
	active?: string[];
	fRow?: boolean;
	pad?: boolean;
	dimOthers?: boolean;
	pulse?: number;
	keyFont?: number;
	extra?: (k: PlacedKey) => React.ReactNode;
	override?: (k: PlacedKey) => React.CSSProperties | undefined;
	style?: React.CSSProperties;
}> = ({U, active = [], fRow, pad, dimOthers, pulse = 1, keyFont, extra, override, style}) => {
	const topic = useTopic();
	const {keys, width, height} = layoutKeyboard(U, {fRow, pad});
	const g = Math.max(2, U * 0.09);
	const P = U * 0.35;
	return (
		<div
			style={{
				position: 'relative',
				width: width + 2 * P,
				height: height + 2 * P,
				background: '#E9E2D3',
				borderRadius: U * 0.4,
				flexShrink: 0,
				...style,
			}}
		>
			{keys.map((k, i) => {
				const on = k.id !== undefined && active.includes(k.id);
				const o = override?.(k);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: P + k.x + g / 2,
							top: P + k.y + g / 2,
							width: k.width - g,
							height: k.height - g,
							borderRadius: U * 0.16,
							background: on ? topic.accent : 'white',
							color: on ? 'white' : colors.ink,
							border: `${Math.max(1.5, U * 0.03)}px solid ${on ? topic.accent : KEY_EDGE}`,
							boxShadow: on ? `0 0 0 ${U * 0.12 * pulse}px ${topic.accent}55` : `0 ${U * 0.06}px 0 ${KEY_EDGE}`,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: keyFont ?? U * (k.l.length > 3 ? 0.28 : 0.38),
							fontWeight: 700,
							opacity: dimOthers && !on ? 0.45 : 1,
							zIndex: on ? 2 : 1,
							...o,
						}}
					>
						{k.l}
						{extra?.(k)}
					</div>
				);
			})}
		</div>
	);
};

/* ================================================================== */
/* ControlKeys (lesson 1.5): one beat per special key.                */
/* Left: where the key lives (mini keyboard) + the key, big.          */
/* Right: the key doing its job.                                       */
/* ================================================================== */

const F_ALL = Array.from({length: 12}, (_, i) => `f${i + 1}`);
const PAD_ALL = PAD.flat().map((k) => k.id!);

const LEFT: {ids: string[]; caps: string[]; job: string}[] = [
	{ids: ['esc'], caps: ['Esc'], job: 'get out'},
	{ids: ['tab'], caps: ['Tab'], job: 'next box'},
	{ids: F_ALL, caps: ['F1', 'F12'], job: 'function keys'},
	{ids: ['ctrl', 'alt'], caps: ['Ctrl', 'Alt'], job: 'helpers'},
	{ids: ['super'], caps: ['⊞'], job: 'all programs'},
	{ids: PAD_ALL, caps: ['Num'], job: 'number pad'},
];

const RX = 690; // right panel left edge
const RW = W - RX;

export const ControlKeys: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = clock(beats, beat);
	const f = beatFrame;
	const L = LEFT[beat] ?? LEFT[0];
	const pulse = 0.6 + Math.sin(f / 5) * 0.4;

	// when does the big left key get pressed this beat?
	const presses: number[] =
		beat === 0 ? [t(0.57), t(0.88)] : beat === 1 ? [t(0.12), t(0.45)] : beat === 4 ? [t(0.14)] : beat === 5 ? [t(0.24), t(0.55)] : [];
	const down = Math.max(0, ...presses.map((p) => tap(f, p)));

	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
			{/* ---------- left: where it is + the key ---------- */}
			<div style={{position: 'absolute', left: 0, top: 10, width: 640, opacity: appear(f, 0, 10)}}>
				<div style={{fontSize: 34, fontWeight: 700, color: colors.muted, marginBottom: 12}}>Where is it?</div>
				<Keyboard U={30} pad active={L.ids} dimOthers pulse={pulse} keyFont={0} />
				<div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 46, transform: `scale(${pop(f, fps, 4)})`, transformOrigin: 'left center'}}>
					{L.caps.map((c, i) => (
						<React.Fragment key={c}>
							{i > 0 ? <span style={{fontSize: 56, fontWeight: 800, color: colors.muted}}>{beat === 2 ? '…' : '·'}</span> : null}
							<Keycap label={c} size={130} glow down={down} />
						</React.Fragment>
					))}
				</div>
				<div style={{fontSize: 60, fontWeight: 800, color: topic.accent, marginTop: 26, opacity: appear(f, 12)}}>= {L.job}</div>
			</div>
			{/* ---------- right: the demo ---------- */}
			{beat === 0 ? <EscDemo f={f} t={t} /> : null}
			{beat === 1 ? <TabDemo f={f} t={t} /> : null}
			{beat === 2 ? <FKeysDemo f={f} t={t} /> : null}
			{beat === 3 ? <HelpersDemo f={f} t={t} /> : null}
			{beat === 4 ? <SuperDemo f={f} t={t} /> : null}
			{beat === 5 ? <NumLockDemo f={f} t={t} /> : null}
		</div>
	);
};

type DemoProps = {f: number; t: (x: number) => number};

const EscDemo: React.FC<DemoProps> = ({f, t}) => {
	const {fps} = useVideoConfig();
	const menuAt = t(0.3);
	const esc1 = t(0.57);
	const fullAt = t(0.66);
	const esc2 = t(0.88);
	const menuA = f < esc1 ? appear(f, menuAt, 6) : 1 - appear(f, esc1 + 2, 6);
	const full = f < esc2 ? pop(f, fps, fullAt) : 1 - appear(f, esc2 + 2, 10);
	const p = glide(f, [
		[0, RX + 620, 420],
		[menuAt - 22, RX + 620, 420],
		[menuAt - 4, RX + 60, 92],
		[fullAt - 20, RX + 60, 92],
		[fullAt - 4, RX + 520, 330],
	]);
	// video box grows from a thumbnail on the page to the whole right panel
	const vx = interpolate(full, [0, 1], [RX + 420, RX - 10]);
	const vy = interpolate(full, [0, 1], [230, -10]);
	const vw = interpolate(full, [0, 1], [300, RW + 20]);
	const vh = interpolate(full, [0, 1], [190, H + 10]);
	return (
		<>
			<MockWindow x={RX} y={20} w={RW} h={560} title="Untitled 1 – Writer" menu={['File', 'Edit', 'View', 'Insert', 'Format']}>
				<div style={{position: 'absolute', left: 60, top: 40, right: 60, bottom: 0, background: '#FBFAF7', boxShadow: '0 0 0 2px #EEE8DC'}}>
					{[0, 1, 2].map((i) => (
						<div key={i} style={{height: 18, background: '#E6E0D3', borderRadius: 9, margin: '36px 40px 0', width: i === 2 ? 220 : 540}} />
					))}
				</div>
				{menuA > 0 ? (
					<div
						style={{
							position: 'absolute',
							left: 14,
							top: 0,
							width: 330,
							background: 'white',
							border: '3px solid #CFC6B4',
							borderRadius: 14,
							boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
							opacity: menuA,
							transform: `translateY(${(1 - menuA) * -16}px)`,
							padding: '8px 0',
							zIndex: 5,
						}}
					>
						{['New', 'Open…', 'Save', 'Print…', 'Exit'].map((m, i) => (
							<div key={m} style={{fontSize: 36, padding: '10px 26px', background: i === 1 ? '#EAF3EE' : 'white'}}>
								{m}
							</div>
						))}
					</div>
				) : null}
			</MockWindow>
			{/* "File" highlight while the menu is open */}
			{menuA > 0 ? (
				<div style={{position: 'absolute', left: RX + 12, top: 86, width: 86, height: 52, borderRadius: 10, border: `3px solid ${colors.good}`, opacity: menuA}} />
			) : null}
			{/* the video */}
			<div
				style={{
					position: 'absolute',
					left: vx,
					top: vy,
					width: vw,
					height: vh,
					background: '#1E2420',
					borderRadius: 18,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					zIndex: 20,
					overflow: 'hidden',
				}}
			>
				<div style={{fontSize: 60 + 120 * full}}>🐐</div>
				<div style={{color: 'white', fontSize: 34, fontWeight: 700, opacity: 0.5 + full * 0.5}}>{full > 0.5 ? 'Full screen' : 'Video'}</div>
			</div>
			<Ripple x={RX + 62} y={96} frame={f} at={menuAt - 2} />
			<Ripple x={RX + 540} y={330} frame={f} at={fullAt - 2} double />
			<Pointer x={p.x} y={p.y} />
			<KeysOverlay keys={['Esc']} frame={f} at={esc1} len={34} />
			<KeysOverlay keys={['Esc']} frame={f} at={esc2} len={34} style={{zIndex: 70}} />
		</>
	);
};

const TabDemo: React.FC<DemoProps> = ({f, t}) => {
	const topic = useTopic();
	const tab1 = t(0.12);
	const tab2 = t(0.45);
	const active = f < tab1 ? 0 : f < tab2 ? 1 : 2;
	const values = ['Amina', '0712 345 678', 'Lela'];
	const typed = [
		values[0].length,
		Math.floor(interpolate(f, [tab1 + 10, tab1 + 50], [0, values[1].length], clamp)),
		Math.floor(interpolate(f, [tab2 + 10, tab2 + 30], [0, values[2].length], clamp)),
	];
	const labels = ['Name', 'Phone', 'Village'];
	const regA = appear(f, t(0.55), 14);
	return (
		<>
			<div
				style={{
					position: 'absolute',
					left: RX,
					top: 10,
					width: RW,
					background: 'white',
					borderRadius: 24,
					boxShadow: '0 0 0 3px #CFC6B4',
					padding: '22px 40px',
				}}
			>
				<div style={{fontSize: 40, fontWeight: 800, marginBottom: 10}}>📋 Join the co-op</div>
				{labels.map((l, i) => {
					const on = i === active;
					const caret = on && Math.floor(f / 8) % 2 === 0;
					return (
						<div key={l} style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 14}}>
							<div style={{width: 170, fontSize: 40, fontWeight: 700}}>{l}</div>
							<div
								style={{
									flex: 1,
									height: 74,
									borderRadius: 14,
									border: `4px solid ${on ? topic.accent : '#CFC6B4'}`,
									boxShadow: on ? `0 0 0 8px ${topic.soft}` : 'none',
									display: 'flex',
									alignItems: 'center',
									padding: '0 20px',
									fontSize: 42,
									fontWeight: 700,
									color: i === 1 ? BLUE : colors.ink,
									fontFamily: i === 1 ? mono : undefined,
								}}
							>
								{values[i].slice(0, typed[i])}
								{caret ? <span style={{color: colors.ink, fontWeight: 400}}>|</span> : null}
							</div>
						</div>
					);
				})}
			</div>
			{/* the register book: same move, next column */}
			<div style={{position: 'absolute', left: RX, top: 400, width: RW, opacity: regA, transform: `translateY(${(1 - regA) * 20}px)`}}>
				<div style={{fontSize: 36, fontWeight: 700, color: colors.muted, marginBottom: 8}}>📒 Like a register book: next column</div>
				<div style={{display: 'flex', background: '#FFF9E8', border: '3px solid #D9C58F', borderRadius: 14, overflow: 'hidden'}}>
					{labels.map((l, i) => (
						<div
							key={l}
							style={{
								flex: i === 1 ? 1.4 : 1,
								borderLeft: i ? '3px solid #D9C58F' : 'none',
								background: i === active ? topic.soft : 'transparent',
								padding: '8px 18px',
							}}
						>
							<div style={{fontSize: 34, fontWeight: 800, color: colors.muted}}>{l}</div>
							<div style={{fontSize: 36, fontWeight: 700, height: 44, color: i === 1 ? BLUE : colors.ink}}>{values[i].slice(0, typed[i])}</div>
						</div>
					))}
				</div>
			</div>
			<KeysOverlay keys={['Tab']} frame={f} at={tab1} len={30} style={{bottom: 210}} />
			<KeysOverlay keys={['Tab']} frame={f} at={tab2} len={30} style={{bottom: 210}} />
		</>
	);
};

const FKeysDemo: React.FC<DemoProps> = ({f, t}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const kw = 72;
	const step = 80;
	const keyX = (i: number) => i * step + Math.floor(i / 4) * 28;
	const rowW = keyX(11) + kw;
	const x0 = RX + Math.max(0, (RW - rowW) / 2);
	const sweepEnd = t(0.24);
	const picks = [
		{i: 0, at: t(0.36), job: 'help', emoji: '❓'},
		{i: 4, at: t(0.5), job: 'load again', emoji: '🔄'},
		{i: 10, at: t(0.68), job: 'full screen', emoji: '🖥️'},
	];
	const fnAt = t(0.82);
	const cardW = 320;
	const cardX = (n: number) => RX + n * ((RW - cardW) / 2);
	return (
		<>
			<div style={{position: 'absolute', left: x0, top: 4, fontSize: 36, fontWeight: 700, color: colors.muted}}>The top row</div>
			{Array.from({length: 12}).map((_, i) => {
				const lit = f > (i / 12) * sweepEnd && f < sweepEnd + 20;
				const picked = picks.find((p) => p.i === i && f >= p.at);
				return (
					<div key={i} style={{position: 'absolute', left: x0 + keyX(i), top: 60}}>
						<Keycap label={`F${i + 1}`} size={kw} w={kw} glow={lit || !!picked} style={{fontSize: 30}} />
					</div>
				);
			})}
			<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
				{picks.map((p, n) => {
					const s = interpolate(f, [p.at, p.at + 10], [0, 1], clamp);
					const x1 = x0 + keyX(p.i) + kw / 2;
					const x2 = cardX(n) + cardW / 2;
					return s > 0 ? (
						<line key={n} x1={x1} y1={146} x2={x1 + (x2 - x1) * s} y2={146 + 84 * s} stroke={topic.accent} strokeWidth={5} strokeLinecap="round" />
					) : null;
				})}
			</svg>
			{picks.map((p, n) => {
				const s = pop(f, fps, p.at + 6);
				return (
					<div
						key={n}
						style={{
							position: 'absolute',
							left: cardX(n),
							top: 230,
							width: cardW,
							height: 240,
							background: 'white',
							border: `5px solid ${topic.accent}`,
							borderRadius: 28,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							gap: 16,
							transform: `scale(${s})`,
							boxShadow: `0 12px 0 ${topic.soft}`,
						}}
					>
						<Keycap label={`F${p.i + 1}`} size={96} glow down={tap(f, p.at + 10)} />
						<div style={{fontSize: 44, fontWeight: 800, whiteSpace: 'nowrap'}}>
							{p.emoji} {p.job}
						</div>
					</div>
				);
			})}
			<div
				style={{
					position: 'absolute',
					left: RX + 40,
					top: 500,
					display: 'flex',
					alignItems: 'center',
					gap: 22,
					opacity: appear(f, fnAt - 4),
				}}
			>
				<Keycap label="Fn" size={90} glow={Math.floor((f - fnAt) / 10) % 2 === 0} />
				<span style={{fontSize: 40, fontWeight: 700}}>
					<b>Some laptops:</b> hold Fn too
				</span>
			</div>
		</>
	);
};

const HelpersDemo: React.FC<DemoProps> = ({f, t}) => {
	const topic = useTopic();
	const alone1 = t(0.06);
	const alone2 = t(0.18);
	const linkAt = t(0.42);
	const holdAt = t(0.55);
	const nextAt = t(0.8);
	const rows = [
		{k: 'Ctrl', y: 40, alone: alone1},
		{k: 'Alt', y: 290, alone: alone2},
	];
	return (
		<>
			{rows.map((r, i) => {
				const nothing = interpolate(f, [r.alone + 4, r.alone + 10, r.alone + 40, r.alone + 48], [0, 1, 1, 0], clamp);
				const line = interpolate(f, [linkAt + i * 10, linkAt + i * 10 + 24], [0, 1], clamp);
				const held = f > holdAt + i * 40 && f < holdAt + i * 40 + 36 ? 1 : tap(f, r.alone, 14);
				const qTap = tap(f, holdAt + i * 40 + 12, 10);
				return (
					<React.Fragment key={r.k}>
						<div style={{position: 'absolute', left: RX + 30, top: r.y}}>
							<Keycap label={r.k} size={170} w={260} glow down={held} />
						</div>
						{/* nothing happens */}
						<div
							style={{
								position: 'absolute',
								left: RX + 320,
								top: r.y + 30,
								fontSize: 46,
								fontWeight: 800,
								color: colors.muted,
								background: 'white',
								border: `3px dashed ${KEY_EDGE}`,
								borderRadius: 24,
								padding: '14px 26px',
								opacity: nothing,
							}}
						>
							alone… nothing 💤
						</div>
						{/* dotted link to a mystery key */}
						<div
							style={{
								position: 'absolute',
								left: RX + 300,
								top: r.y + 84,
								width: 420 * line,
								borderTop: `8px dotted ${topic.accent}`,
							}}
						/>
						<div style={{position: 'absolute', left: RX + 470, top: r.y + 30, fontSize: 70, fontWeight: 800, color: topic.accent, opacity: line}}>+</div>
						<div style={{position: 'absolute', left: RX + 740, top: r.y + 10, opacity: line, transform: `scale(${0.6 + 0.4 * line})`}}>
							<Keycap label="?" size={170} down={qTap} style={{color: topic.accent, fontSize: 100}} />
						</div>
					</React.Fragment>
				);
			})}
			<div
				style={{
					position: 'absolute',
					left: RX + 30,
					top: 530,
					fontSize: 44,
					fontWeight: 800,
					color: topic.accent,
					opacity: appear(f, nextAt),
				}}
			>
				Hold + tap = a shortcut → next videos
			</div>
		</>
	);
};

const APPS = [
	{e: '📝', n: 'Writer'},
	{e: '📊', n: 'Calc'},
	{e: '🌐', n: 'Firefox'},
	{e: '📁', n: 'Files'},
	{e: '⚙️', n: 'Settings'},
	{e: '🎵', n: 'Music'},
];

const SuperDemo: React.FC<DemoProps> = ({f, t}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const openAt = t(0.14);
	const typeAt = t(0.6);
	const enterAt = t(0.86);
	const open = pop(f, fps, openAt);
	const query = 'Writer'.slice(0, Math.floor(interpolate(f, [typeAt, typeAt + 24], [0, 6], clamp)));
	const shown = APPS.filter((a) => a.n.toLowerCase().startsWith(query.toLowerCase()));
	const launched = pop(f, fps, enterAt + 8);
	return (
		<>
			<div
				style={{
					position: 'absolute',
					left: RX,
					top: 10,
					width: RW,
					height: 600,
					borderRadius: 22,
					background: 'linear-gradient(160deg, #3E7C5A, #285A40)',
					overflow: 'hidden',
					boxShadow: '0 0 0 3px #CFC6B4',
				}}
			>
				{/* taskbar */}
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 74, background: 'rgba(20,28,24,0.85)', display: 'flex', alignItems: 'center', gap: 22, padding: '0 20px'}}>
					<div
						style={{
							width: 56,
							height: 56,
							borderRadius: 12,
							background: open > 0.1 ? topic.accent : 'transparent',
							color: 'white',
							fontSize: 40,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
						}}
					>
						⊞
					</div>
					<span style={{fontSize: 38}}>📁</span>
					<span style={{fontSize: 38}}>🌐</span>
				</div>
				{/* apps menu */}
				<div
					style={{
						position: 'absolute',
						left: 20,
						bottom: 90,
						width: 700,
						height: 480 * open,
						background: 'rgba(250,248,243,0.97)',
						borderRadius: 22,
						overflow: 'hidden',
						padding: open > 0.05 ? '22px 26px' : 0,
					}}
				>
					<div
						style={{
							height: 70,
							borderRadius: 35,
							border: `4px solid ${query ? topic.accent : '#CFC6B4'}`,
							display: 'flex',
							alignItems: 'center',
							padding: '0 26px',
							fontSize: 40,
							color: query ? colors.ink : colors.muted,
							background: 'white',
						}}
					>
						🔍&nbsp;{query || 'Type to search'}
						{query && query.length < 6 ? <span>|</span> : null}
					</div>
					<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginTop: 26}}>
						{shown.map((a) => {
							const sel = query.length > 0 && a.n === 'Writer';
							return (
								<div
									key={a.n}
									style={{
										textAlign: 'center',
										padding: '12px 0',
										borderRadius: 18,
										background: sel ? topic.soft : 'transparent',
										border: `4px solid ${sel ? topic.accent : 'transparent'}`,
									}}
								>
									<div style={{fontSize: 70}}>{a.e}</div>
									<div style={{fontSize: 34, fontWeight: 700}}>{a.n}</div>
								</div>
							);
						})}
					</div>
				</div>
				{/* Writer opens */}
				{f > enterAt + 8 ? (
					<MockWindow x={300} y={60} w={680} h={420} title="Writer" scale={launched} style={{transformOrigin: '20% 80%'}}>
						<div style={{position: 'absolute', inset: 40, background: '#FBFAF7', boxShadow: '0 0 0 2px #EEE8DC'}} />
					</MockWindow>
				) : null}
			</div>
			<KeysOverlay keys={['⊞']} frame={f} at={openAt} len={40} />
			<KeysOverlay keys={['Enter']} frame={f} at={enterAt} len={40} />
		</>
	);
};

const NumLockDemo: React.FC<DemoProps> = ({f, t}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const onAt = t(0.24);
	const typeFrom = t(0.33);
	const offAt = t(0.55);
	const moveFrom = t(0.62);
	const laptopAt = t(0.76);
	const lightOn = f >= onAt + 3 && f < offAt + 3;
	const off = f >= offAt + 3;
	const digitTaps = [0, 1, 2].map((i) => typeFrom + i * 14);
	const typed = digitTaps.filter((d) => f >= d + 3).length;
	const moveTaps = [moveFrom, moveFrom + 16];
	const moved = moveTaps.filter((d) => f >= d + 3).length;
	const caretPos = typed - moved; // characters before the caret
	const U = 92;
	const pad: {l: string; sub?: string; id?: string}[][] = [
		[{l: 'Num', id: 'num'}, {l: '/'}, {l: '*'}, {l: '−'}],
		[{l: '7', sub: 'Home', id: '7'}, {l: '8', sub: '↑', id: '8'}, {l: '9', sub: 'PgUp', id: '9'}, {l: '+'}],
		[{l: '4', sub: '←', id: '4'}, {l: '5', id: '5'}, {l: '6', sub: '→', id: '6'}, {l: ''}],
		[{l: '1', sub: 'End'}, {l: '2', sub: '↓'}, {l: '3', sub: 'PgDn'}, {l: '⏎'}],
	];
	const keyDown = (id?: string) => {
		if (id === 'num') return Math.max(tap(f, onAt), tap(f, offAt));
		if (id === '7') return tap(f, digitTaps[0]);
		if (id === '8') return tap(f, digitTaps[1]);
		if (id === '9') return tap(f, digitTaps[2]);
		if (id === '4') return Math.max(tap(f, moveTaps[0]), tap(f, moveTaps[1]));
		return 0;
	};
	const padIn = pop(f, fps, 2);
	const lap = pop(f, fps, laptopAt);
	const text = '789';
	return (
		<>
			{/* number pad */}
			<div
				style={{
					position: 'absolute',
					left: RX,
					top: 70,
					padding: 20,
					background: '#E9E2D3',
					borderRadius: 26,
					transform: `scale(${padIn})`,
					transformOrigin: 'top left',
				}}
			>
				{/* light */}
				<div style={{position: 'absolute', left: 20, top: -56, display: 'flex', alignItems: 'center', gap: 12}}>
					<div
						style={{
							width: 34,
							height: 34,
							borderRadius: 17,
							background: lightOn ? '#3DDC6E' : '#9AA39D',
							boxShadow: lightOn ? '0 0 22px 8px #3DDC6E88' : 'none',
							border: '3px solid #5B6660',
						}}
					/>
					<span style={{fontSize: 36, fontWeight: 800, color: lightOn ? colors.good : colors.muted}}>
						Num Lock light {lightOn ? 'ON' : 'OFF'}
					</span>
				</div>
				{pad.map((row, r) => (
					<div key={r} style={{display: 'flex', gap: 8, marginBottom: 8}}>
						{row.map((k, i) => {
							const isNum = k.id === 'num';
							const showSub = off && k.sub;
							return (
								<Keycap
									key={i}
									label={showSub ? k.sub! : k.l}
									size={U}
									w={U}
									glow={isNum ? lightOn : !!(showSub && (k.sub === '←' || k.sub === '→' || k.sub === '↑' || k.sub === '↓'))}
									down={keyDown(k.id)}
									style={{
										fontSize: showSub ? (k.sub!.length > 1 ? 30 : 46) : isNum ? 30 : 42,
										color: !isNum && !showSub && /\d/.test(k.l) && lightOn ? BLUE : undefined,
									}}
								/>
							);
						})}
					</div>
				))}
			</div>
			{/* text box showing what the keys do */}
			<div style={{position: 'absolute', left: RX + 470, top: 60, width: RW - 470, opacity: appear(f, onAt - 10)}}>
				<div style={{fontSize: 36, fontWeight: 700, color: colors.muted, marginBottom: 10}}>What you get</div>
				<div
					style={{
						height: 110,
						background: 'white',
						border: `4px solid ${topic.accent}`,
						borderRadius: 18,
						display: 'flex',
						alignItems: 'center',
						padding: '0 28px',
						fontFamily: mono,
						fontSize: 72,
						fontWeight: 700,
						color: BLUE,
					}}
				>
					{text.slice(0, caretPos)}
					<span style={{color: colors.ink, fontWeight: 400, opacity: Math.floor(f / 8) % 2 ? 0.2 : 1}}>|</span>
					{text.slice(caretPos, typed)}
				</div>
				<div style={{fontSize: 40, fontWeight: 800, marginTop: 14, height: 56, color: off ? colors.ink : colors.good}}>
					{f < typeFrom ? '' : off ? (f >= moveFrom ? '← the cursor moves' : '') : 'numbers ✓'}
				</div>
			</div>
			{/* laptop: no pad is fine */}
			<div
				style={{
					position: 'absolute',
					left: RX + 470,
					top: 330,
					width: RW - 470,
					display: 'flex',
					alignItems: 'center',
					gap: 24,
					background: 'white',
					border: `5px solid ${colors.good}`,
					borderRadius: 26,
					padding: '20px 26px',
					transform: `scale(${lap})`,
					opacity: lap > 0.01 ? 1 : 0,
				}}
			>
				<span style={{fontSize: 96}}>💻</span>
				<span style={{fontSize: 42, fontWeight: 800, lineHeight: 1.2}}>
					No number pad?
					<br />
					<span style={{color: colors.good}}>That is fine ✓</span>
				</span>
			</div>
		</>
	);
};

export const visuals = {ControlKeys};
