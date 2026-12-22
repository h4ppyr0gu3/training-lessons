import React from 'react';
import {Easing, interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, font, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

/* ================================================================== */
/* Shared pieces for the Computer Basics lessons (1-01 … 1-04).       */
/* Other topic-1 lessons may import these from './1-01'.              */
/* ================================================================== */

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
export const YELLOW = '#F5C518';
export const LED_ON = '#3BE36E';

/** Eased tween between key frames (clamped). */
export const tw = (f: number, inp: number[], out: number[]) =>
	interpolate(f, inp, out, {...clamp, easing: Easing.inOut(Easing.cubic)});

/**
 * Speech-relative cue: frame (within the beat) at which fraction p of the
 * beat's narration is being spoken. Narration starts 6 frames into a beat
 * and the beat is 18 frames longer than its audio.
 */
export const cueAt = (beats: {dur: number}[], beat: number) => {
	const speech = Math.max(20, beats[beat].dur - 18);
	return (p: number) => 6 + p * speech;
};

/** 0 → 1 → 0: a key pressed at frame t for len frames. */
export const tap = (f: number, t: number, len = 9) => interpolate(f, [t - 3, t, t + len, t + len + 4], [0, 1, 1, 0], clamp);
/** 0 → 1 between t0 and t1 (a held key). */
export const hold = (f: number, t0: number, t1: number) => interpolate(f, [t0 - 3, t0, t1, t1 + 4], [0, 1, 1, 0], clamp);
/** Part of a string typed between frames f0 and f1. */
export const typed = (s: string, f: number, f0: number, f1: number) =>
	s.slice(0, Math.round(interpolate(f, [f0, f1], [0, s.length], clamp)));

/** The stage: a fixed 1700 × 640 box; children are positioned absolutely. */
export const Stage: React.FC<{children: React.ReactNode; h?: number}> = ({children, h = 640}) => (
	<div style={{position: 'relative', width: 1700, height: h, margin: '0 auto'}}>{children}</div>
);

/** Mouse pointer. (x, y) is the tip of the arrow, or the centre of the other shapes. */
export const Pointer: React.FC<{x: number; y: number; shape?: 'arrow' | 'resize' | 'ibeam'; size?: number; opacity?: number}> = ({
	x,
	y,
	shape = 'arrow',
	size = 1.7,
	opacity = 1,
}) => {
	if (shape === 'resize') {
		const s = 26 * size;
		return (
			<svg width={s * 2} height={s * 2} viewBox="-26 -26 52 52" style={{position: 'absolute', left: x - s, top: y - s, opacity, zIndex: 50}}>
				<path
					d="M-18 -18 L-4 -18 L-9 -13 L13 9 L18 4 L18 18 L4 18 L9 13 L-13 -9 L-18 -4 Z"
					fill="white"
					stroke="#111"
					strokeWidth={2.5}
					strokeLinejoin="round"
				/>
			</svg>
		);
	}
	if (shape === 'ibeam') {
		const s = 22 * size;
		return (
			<svg width={s} height={s * 2} viewBox="-11 -22 22 44" style={{position: 'absolute', left: x - s / 2, top: y - s, opacity, zIndex: 50}}>
				<path d="M-7 -19 L7 -19 M0 -19 L0 19 M-7 19 L7 19" stroke="white" strokeWidth={6} strokeLinecap="round" />
				<path d="M-7 -19 L7 -19 M0 -19 L0 19 M-7 19 L7 19" stroke="#111" strokeWidth={2.6} strokeLinecap="round" />
			</svg>
		);
	}
	return (
		<svg
			width={28 * size}
			height={40 * size}
			viewBox="-2 -2 28 40"
			style={{position: 'absolute', left: x - 2 * size, top: y - 2 * size, opacity, zIndex: 50, filter: 'drop-shadow(2px 3px 2px rgba(0,0,0,0.25))'}}
		>
			<path d="M0 0 L0 30 L8 23 L13 34 L18 32 L13 21 L23 21 Z" fill="white" stroke="#111" strokeWidth={2.2} strokeLinejoin="round" />
		</svg>
	);
};

/** Yellow click ripple; t = frame of the click. */
export const Ripple: React.FC<{x: number; y: number; f: number; t: number; big?: boolean}> = ({x, y, f, t, big}) => {
	const k = f - t;
	if (k < 0 || k > 22) return null;
	const r = interpolate(k, [0, 22], [10, big ? 90 : 60]);
	const o = interpolate(k, [0, 4, 22], [0, 1, 0]);
	return (
		<div
			style={{
				position: 'absolute',
				left: x - r,
				top: y - r,
				width: r * 2,
				height: r * 2,
				borderRadius: '50%',
				border: `8px solid ${YELLOW}`,
				background: 'rgba(245,197,24,0.25)',
				opacity: o,
				zIndex: 49,
			}}
		/>
	);
};

/** A keyboard key. down/glow are 0..1; led: null = no light, else 0 (off) .. 1 (on). */
export const Keycap: React.FC<{
	label: React.ReactNode;
	w?: number;
	h?: number;
	down?: number;
	glow?: number;
	led?: number | null;
	size?: number;
	top?: string;
	dim?: boolean;
}> = ({label, w = 110, h = 100, down = 0, glow = 0, led = null, size, top, dim}) => {
	const topic = useTopic();
	const fs = size ?? (typeof label === 'string' && label.length > 2 ? 34 : 46);
	return (
		<div
			style={{
				position: 'relative',
				width: w,
				height: h,
				borderRadius: 16,
				background: down > 0.5 ? topic.soft : 'white',
				border: `4px solid ${glow > 0.01 ? topic.accent : '#CFC6B4'}`,
				boxShadow: `0 ${8 - 6 * down}px 0 #C9C0AE${glow > 0.01 ? `, 0 0 0 ${10 * glow}px ${topic.soft}` : ''}`,
				transform: `translateY(${6 * down}px)`,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontSize: fs,
				fontWeight: 800,
				color: colors.ink,
				fontFamily: font,
				flexShrink: 0,
				opacity: dim ? 0.45 : 1,
			}}
		>
			{top ? <div style={{position: 'absolute', top: 4, left: 12, fontSize: fs * 0.62, color: BLUE}}>{top}</div> : null}
			{led !== null ? (
				<div
					style={{
						position: 'absolute',
						top: Math.round(h * 0.09),
						right: Math.round(h * 0.1),
						width: Math.max(10, Math.round(h * 0.15)),
						height: Math.max(10, Math.round(h * 0.15)),
						borderRadius: 10,
						background: interpolate(led, [0, 1], [0, 1]) > 0.5 ? LED_ON : '#C9C2B4',
						boxShadow: led > 0.5 ? `0 0 ${14 + 10 * led}px ${LED_ON}` : 'none',
					}}
				/>
			) : null}
			<span style={{marginTop: top ? 22 : 0}}>{label}</span>
		</div>
	);
};

/** The power symbol, drawn (fonts often lack ⏻). */
export const PowerIcon: React.FC<{size: number; color: string; stroke?: number}> = ({size, color, stroke = 9}) => (
	<svg width={size} height={size} viewBox="0 0 100 100">
		<path d="M30 28 A32 32 0 1 0 70 28" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
		<path d="M50 12 L50 50" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
	</svg>
);

/** A label pill with the topic border. */
export const Label: React.FC<{x: number; y: number; text: React.ReactNode; a: number; size?: number; tone?: 'good' | 'bad'; anchor?: 'left' | 'center' | 'right'}> = ({
	x,
	y,
	text,
	a,
	size = 46,
	tone,
	anchor = 'center',
}) => {
	const topic = useTopic();
	const c = tone === 'good' ? colors.good : tone === 'bad' ? colors.bad : topic.accent;
	const shift = anchor === 'center' ? '-50%' : anchor === 'right' ? '-100%' : '0%';
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: `translate(${shift}, -50%) scale(${0.85 + 0.15 * a})`,
				opacity: a,
				background: 'white',
				border: `5px solid ${c}`,
				color: tone ? c : colors.ink,
				borderRadius: 20,
				padding: '6px 24px',
				fontSize: size,
				fontWeight: 800,
				whiteSpace: 'nowrap',
				zIndex: 40,
				boxShadow: `0 8px 0 ${tone === 'bad' ? '#F6D5D0' : tone === 'good' ? '#D3EEDD' : topic.soft}`,
			}}
		>
			{text}
		</div>
	);
};

/** Spinner arc that turns with the frame. */
export const Spinner: React.FC<{f: number; size: number; color?: string}> = ({f, size, color = 'white'}) => (
	<svg width={size} height={size} viewBox="0 0 100 100" style={{transform: `rotate(${f * 9}deg)`}}>
		<circle cx={50} cy={50} r={38} fill="none" stroke={color} strokeOpacity={0.25} strokeWidth={10} />
		<path d="M50 12 A38 38 0 0 1 88 50" fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" />
	</svg>
);

/** Windows-style start logo. */
export const StartLogo: React.FC<{size: number; color?: string}> = ({size, color = '#3A8DDE'}) => (
	<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: size * 0.08, width: size, height: size}}>
		{[0, 1, 2, 3].map((i) => (
			<div key={i} style={{background: color, borderRadius: 2}} />
		))}
	</div>
);

/** Soft green desktop wallpaper. */
export const wallpaper = 'linear-gradient(160deg, #A9D8B8 0%, #5DAE7E 55%, #2E7D4F 100%)';

/* ================================================================== */
/* LaptopParts: screen, keyboard, mouse; power button; wake up (cow)  */
/* props.modes[beat]: parts | power | wait                            */
/* ================================================================== */

const LID = {x: 420, y: 10, w: 720, h: 430};
const DECK = {top: 446, bottom: 612, tl: 420, tr: 1140, bl: 340, br: 1220};
const deckX = (y: number, u: number) => {
	const t = (y - DECK.top) / (DECK.bottom - DECK.top);
	const l = DECK.tl + (DECK.bl - DECK.tl) * t;
	const r = DECK.tr + (DECK.br - DECK.tr) * t;
	return l + (r - l) * u;
};
const POWER = {x: deckX(463, 0.93), y: 463};
const MOUSE = {x: 1420, y: 520};

const Laptop: React.FC<{screen: React.ReactNode; glowScreen: number; glowKeys: number; glowPower: number; pressPower: number}> = ({
	screen,
	glowScreen,
	glowKeys,
	glowPower,
	pressPower,
}) => {
	const topic = useTopic();
	// keyboard: 4 rows of keys between y 470 and 560, plus a space bar row
	const rows = [
		{y0: 474, y1: 494, n: 13},
		{y0: 498, y1: 518, n: 13},
		{y0: 522, y1: 542, n: 12},
		{y0: 546, y1: 566, n: 11},
	];
	const keys: React.ReactNode[] = [];
	rows.forEach((r, ri) => {
		for (let i = 0; i < r.n; i++) {
			const pad = 0.07 + ri * 0.012;
			const u0 = pad + ((1 - 2 * pad) * i) / r.n + 0.004;
			const u1 = pad + ((1 - 2 * pad) * (i + 1)) / r.n - 0.004;
			keys.push(
				<polygon
					key={`${ri}-${i}`}
					points={`${deckX(r.y0, u0)},${r.y0} ${deckX(r.y0, u1)},${r.y0} ${deckX(r.y1, u1)},${r.y1} ${deckX(r.y1, u0)},${r.y1}`}
					fill={glowKeys > 0.5 ? topic.soft : '#F4F1EA'}
					stroke="#9C978C"
					strokeWidth={1.5}
				/>,
			);
		}
	});
	const sy0 = 570;
	const sy1 = 588;
	keys.push(
		<polygon
			key="space"
			points={`${deckX(sy0, 0.33)},${sy0} ${deckX(sy0, 0.67)},${sy0} ${deckX(sy1, 0.67)},${sy1} ${deckX(sy1, 0.33)},${sy1}`}
			fill={glowKeys > 0.5 ? topic.soft : '#F4F1EA'}
			stroke="#9C978C"
			strokeWidth={1.5}
		/>,
	);
	return (
		<>
			<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}>
				{/* lid */}
				<rect x={LID.x} y={LID.y} width={LID.w} height={LID.h} rx={26} fill="#2B2F2C" />
				<rect
					x={LID.x - 10}
					y={LID.y - 10}
					width={LID.w + 20}
					height={LID.h + 20}
					rx={34}
					fill="none"
					stroke={topic.accent}
					strokeWidth={10}
					opacity={glowScreen}
				/>
				{/* deck */}
				<polygon
					points={`${DECK.tl},${DECK.top} ${DECK.tr},${DECK.top} ${DECK.br},${DECK.bottom} ${DECK.bl},${DECK.bottom}`}
					fill="#D9D4C8"
					stroke="#9C978C"
					strokeWidth={3}
					strokeLinejoin="round"
				/>
				<polygon
					points={`${DECK.bl},${DECK.bottom} ${DECK.br},${DECK.bottom} ${DECK.br - 6},${DECK.bottom + 14} ${DECK.bl + 6},${DECK.bottom + 14}`}
					fill="#B8B2A5"
				/>
				{keys}
				{/* touchpad */}
				<polygon
					points={`${deckX(592, 0.4)},592 ${deckX(592, 0.6)},592 ${deckX(608, 0.6)},608 ${deckX(608, 0.4)},608`}
					fill="#CBC5B8"
					stroke="#9C978C"
				/>
				<polygon
					points={`${deckX(DECK.top + 18, 0.04)},${DECK.top + 18} ${deckX(DECK.top + 18, 0.96)},${DECK.top + 18} ${deckX(572, 0.98)},572 ${deckX(572, 0.02)},572`}
					fill="none"
					stroke={topic.accent}
					strokeWidth={8}
					strokeLinejoin="round"
					opacity={glowKeys}
				/>
				{/* power button */}
				<circle cx={POWER.x} cy={POWER.y + 2 * pressPower} r={11} fill={glowPower > 0.3 ? topic.accent : '#6B675F'} stroke="#3A3833" strokeWidth={2} />
				<circle cx={POWER.x} cy={POWER.y} r={11 + 18 * glowPower} fill="none" stroke={YELLOW} strokeWidth={5} opacity={glowPower} />
				{/* mouse cable */}
				<path d={`M${DECK.br - 8},${DECK.bottom - 30} C 1290 560, 1330 430, ${MOUSE.x},${MOUSE.y - 80}`} fill="none" stroke="#6B675F" strokeWidth={6} />
			</svg>
			<div
				style={{
					position: 'absolute',
					left: LID.x + 22,
					top: LID.y + 22,
					width: LID.w - 44,
					height: LID.h - 44,
					borderRadius: 8,
					overflow: 'hidden',
					background: '#000',
				}}
			>
				{screen}
			</div>
		</>
	);
};

export const MouseShape: React.FC<{x: number; y: number; glow: number; scale?: number; left?: number; right?: number; wheel?: number}> = ({
	x,
	y,
	glow,
	scale = 1,
	left = 0,
	right = 0,
	wheel = 0,
}) => {
	const topic = useTopic();
	const W = 120;
	const H = 180;
	return (
		<svg
			width={W + 40}
			height={H + 40}
			viewBox={`-20 -20 ${W + 40} ${H + 40}`}
			style={{position: 'absolute', left: x - (W / 2 + 20), top: y - (H / 2 + 20), transform: `scale(${scale})`, overflow: 'visible'}}
		>
			<rect x={-12} y={-12} width={W + 24} height={H + 24} rx={70} fill="none" stroke={topic.accent} strokeWidth={9} opacity={glow} />
			<rect x={0} y={0} width={W} height={H} rx={58} fill="#F4F1EA" stroke="#6B675F" strokeWidth={4} />
			<path d={`M2 70 L${W / 2 - 2} 70 L${W / 2 - 2} 2 A58 58 0 0 0 2 58 Z`} fill={left > 0 ? YELLOW : 'transparent'} opacity={left} />
			<path d={`M${W - 2} 70 L${W / 2 + 2} 70 L${W / 2 + 2} 2 A58 58 0 0 1 ${W - 2} 58 Z`} fill={right > 0 ? YELLOW : 'transparent'} opacity={right} />
			<line x1={W / 2} y1={0} x2={W / 2} y2={70} stroke="#6B675F" strokeWidth={3} />
			<line x1={0} y1={70} x2={W} y2={70} stroke="#6B675F" strokeWidth={3} />
			<rect x={W / 2 - 9} y={18} width={18} height={36} rx={9} fill={wheel > 0 ? YELLOW : '#8A857A'} />
		</svg>
	);
};

export const Desktop: React.FC<{px?: number; py?: number; showPointer?: boolean}> = ({px = 330, py = 190, showPointer = true}) => (
	<div style={{position: 'absolute', inset: 0, background: wallpaper}}>
		<div style={{position: 'absolute', left: 30, top: 24, fontSize: 54, lineHeight: 1.5}}>
			📁
			<br />
			🗑️
		</div>
		<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 44, background: 'rgba(20,30,25,0.8)'}} />
		{showPointer ? <Pointer x={px} y={py} size={1.4} /> : null}
	</div>
);

export const LaptopParts: Visual = ({beat, beatFrame: f, beats, modes = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const mode = (modes as string[])[beat] ?? 'parts';
	const at = cueAt(beats, beat);

	if (mode === 'parts') {
		const gS = appear(f, at(0), 10);
		const gK = appear(f, at(0.27), 10);
		const gM = appear(f, at(0.52), 10);
		const move = f > at(0.7) ? Math.sin((f - at(0.7)) / 9) : 0;
		const moveAmt = interpolate(f, [at(0.7), at(0.78)], [0, 1], clamp);
		return (
			<Stage>
				<Laptop
					screen={<Desktop px={330 + move * 160 * moveAmt} py={190 + move * 40 * moveAmt} />}
					glowScreen={gS * (f < at(0.27) ? 1 : 0.35)}
					glowKeys={gK * (f < at(0.52) ? 1 : 0.35)}
					glowPower={0}
					pressPower={0}
				/>
				<MouseShape x={MOUSE.x + move * 50 * moveAmt} y={MOUSE.y + move * 12 * moveAmt} glow={gM} />
				<Label x={220} y={190} text="🖥️ Screen" a={gS} anchor="center" />
				<Label x={180} y={520} text="⌨️ Keyboard" a={gK} anchor="center" />
				<Label x={1500} y={300} text="🖱️ Mouse" a={gM} anchor="center" />
				{moveAmt > 0 ? (
					<div style={{position: 'absolute', left: 1420, top: 380, transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontSize: 38, fontWeight: 800, color: topic.accent, opacity: moveAmt}}>
						↔ move it: the arrow moves
					</div>
				) : null}
			</Stage>
		);
	}

	if (mode === 'power') {
		const black = interpolate(f, [0, 10], [0, 1], clamp);
		const gP = appear(f, at(0.05), 10) * (0.75 + 0.25 * Math.sin(f / 4));
		const sym = pop(f, fps, at(0.4));
		const click = at(0.62);
		const one = pop(f, fps, click + 8);
		const wake = interpolate(f, [click + 10, click + 40], [0, 1], clamp);
		return (
			<Stage>
				<Laptop
					screen={
						<div style={{position: 'absolute', inset: 0, background: '#000'}}>
							<div style={{position: 'absolute', inset: 0, background: wallpaper, opacity: 1 - black}} />
							<div
								style={{
									position: 'absolute',
									inset: 0,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									opacity: wake,
								}}
							>
								<div style={{width: 90, height: 90, borderRadius: 24, background: topic.accent}} />
							</div>
						</div>
					}
					glowScreen={0}
					glowKeys={0}
					glowPower={gP}
					pressPower={tap(f, click, 8)}
				/>
				<MouseShape x={MOUSE.x} y={MOUSE.y} glow={0} />
				<Ripple x={POWER.x} y={POWER.y} f={f} t={click} big />
				{/* zoomed symbol */}
				<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0, opacity: sym}}>
					<line x1={POWER.x + 14} y1={POWER.y - 10} x2={1290} y2={220} stroke={topic.accent} strokeWidth={4} strokeDasharray="10 8" />
				</svg>
				<div
					style={{
						position: 'absolute',
						left: 1290,
						top: 70,
						width: 260,
						height: 260,
						borderRadius: 130,
						background: 'white',
						border: `8px solid ${topic.accent}`,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						transform: `scale(${sym})`,
						boxShadow: `0 14px 0 ${topic.soft}`,
					}}
				>
					<PowerIcon size={170} color={colors.ink} stroke={10} />
				</div>
				<div
					style={{
						position: 'absolute',
						left: 1330,
						top: 380,
						fontSize: 110,
						fontWeight: 800,
						color: BLUE,
						transform: `scale(${one})`,
					}}
				>
					1×
				</div>
				<Label x={180} y={300} text="Power button" a={appear(f, at(0.02), 10)} />
			</Stage>
		);
	}

	// wait: screen logo + spinner; the cow wakes up slowly
	const stand = spring({frame: f - at(0.3), fps, config: {damping: 18, stiffness: 40}});
	const zzz = 1 - stand;
	const no = appear(f, at(0.68), 12);
	return (
		<Stage>
			<Laptop
				screen={
					<div
						style={{
							position: 'absolute',
							inset: 0,
							background: '#0D1210',
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							gap: 40,
						}}
					>
						<div style={{width: 90, height: 90, borderRadius: 24, background: topic.accent}} />
						<Spinner f={f} size={80} />
					</div>
				}
				glowScreen={0}
				glowKeys={0}
				glowPower={0}
				pressPower={0}
			/>
			<MouseShape x={MOUSE.x} y={MOUSE.y} glow={0} />
			{/* cow */}
			<div
				style={{
					position: 'absolute',
					left: 80,
					top: 280,
					width: 260,
					textAlign: 'center',
				}}
			>
				<div
					style={{
						fontSize: 170,
						transformOrigin: 'bottom center',
						transform: `scaleY(${0.62 + 0.38 * stand}) rotate(${-8 * zzz}deg)`,
					}}
				>
					🐄
				</div>
				<div style={{fontSize: 40, fontWeight: 800, color: colors.muted}}>{stand > 0.6 ? 'awake ☀️' : 'waking up…'}</div>
			</div>
			<div
				style={{
					position: 'absolute',
					left: 230,
					top: 210 - (f % 60),
					fontSize: 60,
					opacity: zzz * interpolate(f % 60, [0, 10, 50, 60], [0, 1, 1, 0]),
				}}
			>
				💤
			</div>
			{/* do not press again and again */}
			<div style={{position: 'absolute', left: 1270, top: 70, width: 400, textAlign: 'center', opacity: no, transform: `scale(${0.8 + 0.2 * no})`}}>
				<div style={{position: 'relative', display: 'inline-block'}}>
					<div style={{display: 'flex', gap: 10, justifyContent: 'center'}}>
						{[0, 1, 2].map((i) => (
							<div key={i} style={{width: 100, height: 100, borderRadius: 50, background: 'white', border: `5px solid ${colors.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
								<PowerIcon size={64} color={colors.muted} />
							</div>
						))}
					</div>
					<svg width={340} height={120} style={{position: 'absolute', left: 0, top: -10}}>
						<line x1={10} y1={10} x2={330} y2={110} stroke={colors.bad} strokeWidth={12} strokeLinecap="round" />
					</svg>
				</div>
				<div style={{fontSize: 42, fontWeight: 800, color: colors.bad, marginTop: 16}}>✗ Not again and again</div>
			</div>
		</Stage>
	);
};

/* ================================================================== */
/* LoginScreen: click your name, type password, Enter; Caps Lock fix   */
/* ================================================================== */

const LS = {x: 40, y: 10, w: 1080, h: 610};

export const LoginScreen: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(beats, beat);
	const nameXY = {x: LS.w / 2, y: 290};
	let px = 820;
	let py = 520;
	let clickT = -100;
	let dots = 0;
	let boxA = 0;
	let enterDown = 0;
	let capsLed = 1;
	let capsDown = 0;
	let capsGlow = 0;
	let msg: 'none' | 'bad' | 'good' = 'none';
	let msgA = 0;
	let desk = 0;
	let shake = 0;
	if (beat === 0) {
		const t = at(0.3);
		px = tw(f, [at(0.05), t - 4], [820, nameXY.x + 20]);
		py = tw(f, [at(0.05), t - 4], [520, nameXY.y]);
		clickT = t;
		boxA = appear(f, t + 4, 10);
		dots = Math.floor(interpolate(f, [at(0.42), at(0.68)], [0, 8], clamp));
		enterDown = tap(f, at(0.88), 10);
		const fail = at(0.88) + 14;
		msg = f > fail ? 'bad' : 'none';
		msgA = appear(f, fail, 8);
		shake = f > fail ? Math.sin((f - fail) * 1.6) * interpolate(f, [fail, fail + 20], [16, 0], clamp) : 0;
		px = f > t ? tw(f, [t + 6, t + 30], [nameXY.x + 20, 900]) : px;
		py = f > t ? tw(f, [t + 6, t + 30], [nameXY.y, 560]) : py;
	} else {
		boxA = 1;
		const pressT = at(0.62);
		capsGlow = appear(f, at(0.2), 10) * (f < pressT + 30 ? 1 : 0.4);
		capsDown = tap(f, pressT, 10);
		capsLed = f < pressT + 2 ? 1 : 0;
		const retype0 = at(0.84);
		dots = f < retype0 ? 8 : Math.floor(interpolate(f, [retype0, retype0 + 14], [0, 8], clamp));
		const enterT = retype0 + 20;
		enterDown = tap(f, enterT, 10);
		const ok = enterT + 12;
		msg = f < retype0 ? 'bad' : f > ok ? 'good' : 'none';
		msgA = f < retype0 ? 1 : appear(f, ok, 8);
		desk = interpolate(f, [ok + 24, ok + 40], [0, 1], clamp);
		px = 900;
		py = 560;
	}
	const zoom = beat === 1 ? 1 + 0.18 * capsGlow * (f < at(0.62) + 30 ? 1 : 0) : 1;
	return (
		<Stage>
			{/* monitor */}
			<div
				style={{
					position: 'absolute',
					left: LS.x - 18,
					top: LS.y - 10,
					width: LS.w + 36,
					height: LS.h + 20,
					borderRadius: 30,
					background: '#2B2F2C',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: LS.x,
					top: LS.y,
					width: LS.w,
					height: LS.h,
					borderRadius: 14,
					overflow: 'hidden',
					background: 'linear-gradient(170deg, #173326 0%, #2E7D4F 100%)',
					color: 'white',
				}}
			>
				<div style={{position: 'absolute', top: 24, left: 0, right: 0, textAlign: 'center', fontSize: 40, fontWeight: 700, opacity: 0.85}}>
					08:30
				</div>
				{/* user */}
				<div style={{position: 'absolute', left: 0, right: 0, top: 110, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
					<div
						style={{
							width: 150,
							height: 150,
							borderRadius: 75,
							background: '#DCEFE3',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: 100,
							boxShadow: f > clickT && beat === 0 ? `0 0 0 8px ${YELLOW}` : 'none',
						}}
					>
						👩🏾
					</div>
					<div style={{fontSize: 46, fontWeight: 800, marginTop: 14}}>learner</div>
					<div
						style={{
							marginTop: 26,
							width: 480,
							height: 84,
							borderRadius: 16,
							background: 'white',
							color: colors.ink,
							display: 'flex',
							alignItems: 'center',
							padding: '0 26px',
							fontSize: 54,
							letterSpacing: 8,
							opacity: boxA,
							transform: `translateX(${shake}px)`,
							border: `5px solid ${msg === 'bad' ? colors.bad : msg === 'good' ? colors.good : 'white'}`,
						}}
					>
						{dots === 0 ? <span style={{fontSize: 34, letterSpacing: 0, color: colors.muted}}>Password</span> : '●'.repeat(dots)}
						<span style={{flex: 1}} />
						<span style={{fontSize: 40, letterSpacing: 0, color: topic.accent}}>➜</span>
					</div>
					<div
						style={{
							marginTop: 20,
							fontSize: 44,
							fontWeight: 800,
							background: 'white',
							borderRadius: 14,
							padding: '4px 22px',
							color: msg === 'good' ? colors.good : colors.bad,
							opacity: msg === 'none' ? 0 : msgA,
						}}
					>
						{msg === 'good' ? '✓ Welcome!' : '✗ Wrong password'}
					</div>
				</div>
				{/* desktop after success */}
				<div style={{position: 'absolute', inset: 0, opacity: desk}}>
					<Desktop showPointer={false} />
				</div>
			</div>
			<Pointer x={LS.x + px} y={LS.y + py} />
			<Ripple x={LS.x + nameXY.x} y={LS.y + nameXY.y - 60} f={f} t={clickT} big />
			{/* keys on the right */}
			<div style={{position: 'absolute', left: 1200, top: 60, width: 480, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 50}}>
				<div style={{transform: `scale(${zoom})`, transformOrigin: 'center'}}>
					<Keycap label="Caps Lock" w={320} h={120} size={44} led={capsLed} down={capsDown} glow={capsGlow} />
				</div>
				<div
					style={{
						fontSize: 40,
						fontWeight: 800,
						color: capsLed ? colors.bad : colors.good,
						opacity: beat === 1 ? appear(f, at(0.25), 10) : 0,
						height: 50,
					}}
				>
					{capsLed ? 'Light ON → ABC' : 'Light OFF ✓'}
				</div>
				<Keycap label="Enter ↵" w={260} h={120} size={44} down={enterDown} glow={enterDown} />
			</div>
		</Stage>
	);
};

/* ================================================================== */
/* ShutDown: Windows Start → ⏻ → Shut down; Ubuntu ⏻ → Power Off;      */
/* never pull the plug. props.modes[beat]: windows | ubuntu | plug     */
/* ================================================================== */

const SL = {x: 350, y: 0, w: 1000, h: 560};
const SI = {x: 24, y: 24, w: 952, h: 512}; // inner screen, relative to lid

const MenuItem: React.FC<{text: React.ReactNode; hot?: boolean; size?: number}> = ({text, hot, size = 34}) => {
	const topic = useTopic();
	return (
		<div
			style={{
				padding: '10px 22px',
				fontSize: size,
				fontWeight: 700,
				borderRadius: 10,
				background: hot ? topic.accent : 'transparent',
				color: hot ? 'white' : colors.ink,
				display: 'flex',
				alignItems: 'center',
				gap: 14,
			}}
		>
			{text}
		</div>
	);
};

export const ShutDown: Visual = ({beat, beatFrame: f, beats, modes = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const mode = (modes as string[])[beat] ?? 'windows';
	const at = cueAt(beats, beat);

	if (mode === 'plug') {
		const pull = tw(f, [at(0.05), at(0.2)], [0, 1]);
		const cross = pop(f, fps, at(0.2));
		const fall = interpolate(f, [at(0.38), at(0.58)], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
		const broken = f > at(0.58);
		const split = spring({frame: f - at(0.58), fps, config: {damping: 14}});
		const inside = appear(f, at(0.78), 12);
		return (
			<Stage>
				{/* socket + plug */}
				<div style={{position: 'absolute', left: 60, top: 120, width: 200, height: 240, borderRadius: 30, background: 'white', border: `5px solid ${colors.line}`}}>
					<div style={{position: 'absolute', left: 60, top: 80, width: 22, height: 50, borderRadius: 6, background: '#3A3833'}} />
					<div style={{position: 'absolute', left: 118, top: 80, width: 22, height: 50, borderRadius: 6, background: '#3A3833'}} />
				</div>
				<div style={{position: 'absolute', left: 250 + pull * 180, top: 150, transform: `rotate(${pull * -12}deg)`}}>
					<div style={{width: 150, height: 170, borderRadius: 24, background: '#3A3833'}} />
					<div style={{position: 'absolute', left: 150, top: 76, width: 260, height: 18, background: '#3A3833', borderRadius: 9}} />
				</div>
				<div style={{position: 'absolute', left: 260 + pull * 150, top: 60, fontSize: 60, opacity: pull > 0.2 ? 1 - pull * 0.3 : 0}}>✋🏾</div>
				<div
					style={{
						position: 'absolute',
						left: 140,
						top: 80,
						fontSize: 260,
						lineHeight: 1,
						color: colors.bad,
						fontWeight: 800,
						transform: `scale(${cross})`,
						textShadow: '0 0 20px white',
					}}
				>
					✗
				</div>
				<div style={{position: 'absolute', left: 60, top: 450, fontSize: 52, fontWeight: 800, color: colors.bad, opacity: cross}}>
					Never pull the plug
				</div>
				{/* water pot */}
				<div style={{position: 'absolute', left: 900, top: 0, width: 700, height: 600}}>
					<div style={{position: 'absolute', left: 0, right: 0, top: 470, height: 16, borderRadius: 8, background: colors.line}} />
					{/* the pot falls, then lies on its side with a crack and spilt water */}
					<div
						style={{
							position: 'absolute',
							left: 260,
							top: broken ? 330 : interpolate(fall, [0, 1], [20, 300]),
							fontSize: 170,
							lineHeight: 1,
							transformOrigin: 'center bottom',
							transform: `rotate(${broken ? 90 : fall * 80}deg)`,
						}}
					>
						🏺
					</div>
					{broken ? (
						<>
							<div
								style={{
									position: 'absolute',
									left: 330 - 200 * split,
									top: 468 - 12 * split,
									width: 400 * split + 20,
									height: 26 * split + 4,
									borderRadius: '50%',
									background: '#7FB8E8',
									opacity: 0.8,
								}}
							/>
							<svg width={200} height={200} style={{position: 'absolute', left: 300, top: 300, opacity: split}}>
								<path d="M100 10 L80 60 L112 90 L84 140 L104 190" fill="none" stroke={colors.ink} strokeWidth={8} strokeLinejoin="round" />
							</svg>
							{[-1, 0, 1].map((d) => (
								<div key={d} style={{position: 'absolute', left: 330 + d * 170 * split, top: 400 - 140 * Math.sin(split * Math.PI * 0.9), fontSize: 56, opacity: 1 - split * 0.5}}>
									💧
								</div>
							))}
						</>
					) : null}
					<div style={{position: 'absolute', left: 0, right: 0, top: 540, textAlign: 'center', fontSize: 50, fontWeight: 800, color: colors.bad, opacity: inside}}>
						Things can break inside
					</div>
				</div>
			</Stage>
		);
	}

	let screen: React.ReactNode;
	let px = 600;
	let py = 300;
	const clicks: number[] = [];
	let black = 0;
	let lid = 0;
	if (mode === 'windows') {
		const c1 = at(0.55);
		const c2 = at(0.74);
		const c3 = at(0.95);
		clicks.push(c1, c2, c3);
		px = tw(f, [at(0.3), c1 - 3, c1 + 6, c2 - 3, c2 + 6, c3 - 3], [600, 40, 40, 46, 46, 120]);
		py = tw(f, [at(0.3), c1 - 3, c1 + 6, c2 - 3, c2 + 6, c3 - 3], [300, 488, 488, 410, 410, 300]);
		const menu = f > c1;
		const sub = f > c2;
		const off = interpolate(f, [c3 + 10, c3 + 50], [0, 1], clamp);
		screen = (
			<div style={{position: 'absolute', inset: 0, background: wallpaper}}>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 56, background: 'rgba(20,30,25,0.88)', display: 'flex', alignItems: 'center', paddingLeft: 18}}>
					<div style={{padding: 6, borderRadius: 8, background: menu ? 'rgba(255,255,255,0.2)' : 'transparent'}}>
						<StartLogo size={32} />
					</div>
				</div>
				{menu ? (
					<div
						style={{
							position: 'absolute',
							left: 8,
							bottom: 64,
							width: 400,
							height: 400,
							borderRadius: 16,
							background: '#F7F5F0',
							boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
							transform: `scale(${pop(f, fps, c1)})`,
							transformOrigin: 'bottom left',
							padding: 14,
						}}
					>
						<MenuItem text="📝 Writer" />
						<MenuItem text="🧮 Calculator" />
						<MenuItem text="📁 Files" />
						<div style={{position: 'absolute', left: 14, bottom: 14, width: 64, height: 64, borderRadius: 12, background: sub ? topic.soft : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `3px solid ${sub || f > c2 - 20 ? topic.accent : 'transparent'}`}}>
							<PowerIcon size={44} color={colors.ink} />
						</div>
						{sub ? (
							<div
								style={{
									position: 'absolute',
									left: 30,
									bottom: 90,
									width: 300,
									borderRadius: 14,
									background: 'white',
									boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
									padding: 10,
									transform: `scale(${pop(f, fps, c2)})`,
									transformOrigin: 'bottom left',
								}}
							>
								<MenuItem text="Sleep" />
								<MenuItem text="Shut down" hot={f > c3 - 12} />
								<MenuItem text="Restart" />
							</div>
						) : null}
					</div>
				) : null}
				<div style={{position: 'absolute', inset: 0, background: '#0D1210', opacity: off, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30, color: 'white', fontSize: 44, fontWeight: 700}}>
					<Spinner f={f} size={80} />
					Shutting down…
				</div>
			</div>
		);
	} else {
		// ubuntu
		const c1 = at(0.06);
		const c2 = at(0.22);
		const c3 = at(0.36);
		clicks.push(c1, c2, c3);
		px = tw(f, [0, c1 - 3, c1 + 6, c2 - 3, c2 + 6, c3 - 3, c3 + 10, c3 + 30], [600, 920, 920, 800, 800, 600, 600, 700]);
		py = tw(f, [0, c1 - 3, c1 + 6, c2 - 3, c2 + 6, c3 - 3, c3 + 10, c3 + 30], [300, 14, 14, 240, 240, 330, 330, 420]);
		black = interpolate(f, [at(0.46), at(0.62)], [0, 1], clamp);
		lid = interpolate(f, [at(0.82), at(0.98)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
		screen = (
			<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(150deg, #E95420 0%, #77216F 100%)'}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 36, background: '#1D1D1D', color: 'white', fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					08:30
					<div style={{position: 'absolute', right: 12, top: 4, width: 28, height: 28, borderRadius: 6, background: f > c1 ? 'rgba(255,255,255,0.25)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
						<PowerIcon size={24} color="white" stroke={11} />
					</div>
				</div>
				{f > c1 && f < c2 + 4 ? (
					<div style={{position: 'absolute', right: 8, top: 44, width: 340, borderRadius: 14, background: '#2B2B2B', padding: 10, transform: `scale(${pop(f, fps, c1)})`, transformOrigin: 'top right'}}>
						<div style={{color: 'white', fontSize: 30, padding: '8px 16px', opacity: 0.6}}>🔊 ─────●──</div>
						<div style={{color: 'white', fontSize: 32, fontWeight: 700, padding: '10px 16px', borderRadius: 10, background: f > c2 - 14 ? '#E95420' : 'transparent', display: 'flex', gap: 12, alignItems: 'center'}}>
							<PowerIcon size={30} color="white" stroke={11} /> Power Off…
						</div>
					</div>
				) : null}
				{f >= c2 + 4 ? (
					<div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
						<div style={{width: 480, borderRadius: 18, background: '#2B2B2B', color: 'white', padding: 30, textAlign: 'center', transform: `scale(${pop(f, fps, c2 + 4)})`}}>
							<div style={{fontSize: 38, fontWeight: 800}}>Power Off</div>
							<div style={{display: 'flex', gap: 16, marginTop: 30, justifyContent: 'center'}}>
								<div style={{fontSize: 30, padding: '10px 24px', borderRadius: 10, background: '#444'}}>Cancel</div>
								<div style={{fontSize: 30, fontWeight: 800, padding: '10px 24px', borderRadius: 10, background: '#C7162B', boxShadow: f > c3 - 12 ? `0 0 0 5px ${YELLOW}` : 'none'}}>Power Off</div>
							</div>
						</div>
					</div>
				) : null}
				<div style={{position: 'absolute', inset: 0, background: '#000', opacity: black}} />
			</div>
		);
	}
	const lidScale = 1 - lid * 0.96;
	return (
		<Stage>
			{/* lid (closes towards the base) */}
			<div
				style={{
					position: 'absolute',
					left: SL.x,
					top: SL.y,
					width: SL.w,
					height: SL.h,
					transformOrigin: 'bottom center',
					transform: `scaleY(${lidScale})`,
				}}
			>
				<div style={{position: 'absolute', inset: 0, borderRadius: 30, background: lid > 0.5 ? '#5A5F5B' : '#2B2F2C'}} />
				<div style={{position: 'absolute', left: SI.x, top: SI.y, width: SI.w, height: SI.h, borderRadius: 10, overflow: 'hidden', opacity: 1 - lid}}>
					{screen}
				</div>
				{f < (clicks[2] ?? 0) + 40 && black < 0.5 ? <Pointer x={SI.x + px} y={SI.y + py} /> : null}
				{clicks.map((c, i) => (
					<Ripple key={i} x={SI.x + px} y={SI.y + py} f={f} t={c} />
				))}
			</div>
			{/* base */}
			<div style={{position: 'absolute', left: SL.x - 60, top: SL.y + SL.h, width: SL.w + 120, height: 34, borderRadius: '0 0 24px 24px', background: '#B8B2A5'}} />
			{mode === 'ubuntu' ? (
				<>
					<Label x={180} y={80} text="Ubuntu" a={appear(f, 0, 10)} size={40} />
					<Label x={1520} y={260} text="Wait… black" a={appear(f, at(0.5), 10) * (1 - lid)} size={40} />
					<Label x={850} y={380} text="Now close the lid ✓" a={appear(f, at(0.9), 10)} tone="good" />
				</>
			) : (
				<Label x={180} y={80} text="Windows" a={appear(f, 0, 10)} size={40} />
			)}
		</Stage>
	);
};

export const visuals = {LaptopParts, LoginScreen, ShutDown};

