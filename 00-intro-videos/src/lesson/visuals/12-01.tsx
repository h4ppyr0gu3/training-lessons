import React from 'react';
import {Easing, interpolate, useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

/*
 * Shared drawing kit for Topic 12 (import from './12-01'). Everything is SVG:
 * put the pieces inside <Stage> (1700 x 640 units) or your own <svg>.
 *   DroneTop      quadcopter from above, nose up; x, y = centre, about 440 units wide at s=1
 *                 rot turns it, spins = blade angles per motor [FL, FR, BL, BR], pairs colours ↻ / ↺
 *   DroneSide     level view, about 400 units wide; view 'side' (nose to the right), 'back' or 'front';
 *                 tilt in degrees (+ = right side down), air = length of the push arrows [left, right]
 *   Controller    two sticks; left / right = [x, y] from -1 to 1 (y up); centres of the sticks at x ± STICK_DX
 *   Person        simple figure, feet at x, y, about 300 units tall; view, arms [angle, bend], lean, nod
 *   Battery, Tree, Hut, Maize, Bubble, Pill, Mark (✓ / ✗), Arr (arrow), Em (emoji), TickList
 *   tween, linear, cueAt, spinTo (blade angle when the speed changes)
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
export const CW = '#1F6FB2';
export const CCW = '#D9771A';
export const YEL = '#F2B632';

/** 0 → 1 between two frames, eased. Safe when b <= a. */
export const tween = (f: number, a: number, b: number) =>
	interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
export const linear = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(a + 1, b)], [0, 1], clamp);
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
/** props.cues[beat][i] = fraction of the beat; gives the frame of cue i. */
export const cueAt = (cues: unknown, beat: number, dur: number) => (i: number, fallback = 1) =>
	((cues as number[][] | undefined)?.[beat]?.[i] ?? fallback) * dur;
/** 1 between frames a and b, with soft edges. */
export const during = (f: number, a: number, b: number, e = 10) => Math.min(linear(f, a, a + e), 1 - linear(f, b, b + e));
/** Blade angle at frame f when speed(t) (0 to 1) changes: no jumps. */
export const spinTo = (f: number, speed: (t: number) => number) => {
	let a = 0;
	for (let t = 0; t < f; t++) a += 9 + speed(t) * 38;
	return a;
};

export const Stage: React.FC<{children: React.ReactNode; w?: number; h?: number; vb?: string}> = ({children, w = 1700, h = 640, vb}) => (
	<svg width="100%" height="100%" viewBox={vb ?? `0 0 ${w} ${h}`} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>{children}</svg>
);

export const Txt: React.FC<{x: number; y: number; size?: number; color?: string; o?: number; anchor?: 'start' | 'middle' | 'end'; w?: number; children: React.ReactNode}> = ({x, y, size = 38, color = colors.ink, o = 1, anchor = 'middle', w = 800, children}) => (
	<text x={x} y={y} fontSize={size} fontWeight={w} fill={color} opacity={o} textAnchor={anchor}>{children}</text>
);

/** Emoji centred on x, y. */
export const Em: React.FC<{x: number; y: number; size?: number; o?: number; s?: number; r?: number; flip?: boolean; children: string}> = ({x, y, size = 90, o = 1, s = 1, r = 0, flip, children}) => (
	<g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`} opacity={o}>
		<text fontSize={size} textAnchor="middle" y={size * 0.35}>{children}</text>
	</g>
);

export const Pill: React.FC<{x: number; y: number; text: string; size?: number; bg?: string; color?: string; stroke?: string; s?: number; o?: number}> = ({x, y, text, size = 38, bg = 'white', color = colors.ink, stroke, s = 1, o = 1}) => {
	const w = text.length * size * 0.54 + size * 1.1;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
			<rect x={-w / 2} y={-size * 0.8} width={w} height={size * 1.6} rx={size * 0.8} fill={bg} stroke={stroke ?? color} strokeWidth={4} />
			<text fontSize={size} fontWeight={800} fill={color} textAnchor="middle" y={size * 0.35}>{text}</text>
		</g>
	);
};

export const Mark: React.FC<{x: number; y: number; ok: boolean; s?: number; r?: number}> = ({x, y, ok, s = 1, r = 44}) => (
	<g transform={`translate(${x} ${y}) scale(${(s * r) / 44})`}>
		<circle r={44} fill={ok ? colors.good : colors.bad} stroke="white" strokeWidth={6} />
		<path d={ok ? 'M -20 2 L -6 17 L 21 -15' : 'M -16 -16 L 16 16 M 16 -16 L -16 16'} fill="none" stroke="white" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
	</g>
);

/** Straight arrow drawn from x1,y1 to x2,y2 as p goes 0 → 1. */
export const Arr: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; o?: number}> = ({x1, y1, x2, y2, p = 1, color = colors.ink, w = 12, o = 1}) => {
	if (p <= 0.02) return null;
	const ang = Math.atan2(y2 - y1, x2 - x1);
	const len = Math.hypot(x2 - x1, y2 - y1) * p;
	if (len < w * 1.5) return null;
	const head = Math.min(len, w * 2.4);
	return (
		<g transform={`translate(${x1} ${y1}) rotate(${(ang * 180) / Math.PI})`} opacity={o}>
			<line x1={0} y1={0} x2={Math.max(0, len - head)} y2={0} stroke={color} strokeWidth={w} strokeLinecap="round" />
			<path d={`M ${len - head} ${-head * 0.62} L ${len} 0 L ${len - head} ${head * 0.62} Z`} fill={color} stroke={color} strokeWidth={w * 0.3} strokeLinejoin="round" />
		</g>
	);
};

/** Curved arrow round a centre. from / sweep in degrees (0 = right, + = clockwise). */
export const Turn: React.FC<{x: number; y: number; r: number; from?: number; sweep: number; color?: string; w?: number; o?: number}> = ({x, y, r, from = -90, sweep, color = colors.ink, w = 10, o = 1}) => {
	if (Math.abs(sweep) < 3) return null;
	const pt = (d: number): [number, number] => [r * Math.cos((d * Math.PI) / 180), r * Math.sin((d * Math.PI) / 180)];
	const [ax, ay] = pt(from);
	const [bx, by] = pt(from + sweep);
	const dir = Math.sign(sweep);
	return (
		<g transform={`translate(${x} ${y})`} opacity={o}>
			<path d={`M ${ax} ${ay} A ${r} ${r} 0 ${Math.abs(sweep) > 180 ? 1 : 0} ${dir > 0 ? 1 : 0} ${bx} ${by}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" />
			<path d={`M ${-w * 0.4} ${-w * 1.5} L ${w * 2.1} 0 L ${-w * 0.4} ${w * 1.5} Z`} fill={color} transform={`translate(${bx} ${by}) rotate(${from + sweep + 90 * dir})`} />
		</g>
	);
};

export const Bubble: React.FC<{x: number; y: number; w: number; h?: number; text: string; size?: number; s?: number; tail: [number, number]; color?: string; bg?: string}> = ({x, y, w, h = 90, text, size = 44, s = 1, tail, color = colors.ink, bg = 'white'}) => {
	const dx = tail[0] - x;
	const side = tail[1] > y ? 1 : -1;
	const bx = Math.max(-w / 2 + 50, Math.min(w / 2 - 50, dx * 0.7));
	return (
		<g transform={`translate(${tail[0]} ${tail[1]}) scale(${s}) translate(${-tail[0]} ${-tail[1]})`}>
			<rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h * 0.36} fill={bg} stroke={color} strokeWidth={6} />
			<path d={`M ${x + bx - 20} ${y + side * (h / 2 - 3)} L ${tail[0]} ${tail[1]} L ${x + bx + 20} ${y + side * (h / 2 - 3)}`} fill={bg} stroke={color} strokeWidth={6} strokeLinejoin="round" />
			<line x1={x + bx - 16} x2={x + bx + 16} y1={y + side * (h / 2 - 4)} y2={y + side * (h / 2 - 4)} stroke={bg} strokeWidth={9} />
			<text x={x} y={y + size * 0.35} fontSize={size} fontWeight={800} fill={bg === 'white' ? color : 'white'} textAnchor="middle">{text}</text>
		</g>
	);
};

/* ------------------------------ the drone ------------------------------ */

const DARK = '#33413B';
/** Motor order everywhere: front-left, front-right, back-left, back-right. */
export const MOTOR_XY: [number, number][] = [[-130, -125], [130, -125], [-130, 125], [130, 125]];
/** +1 = clockwise seen from above. Same diagonal, same way. */
export const MOTOR_DIR = [1, -1, -1, 1];

export const Prop: React.FC<{angle: number; r?: number; color?: string; still?: boolean; crack?: boolean}> = ({angle, r = 88, color = '#6F8F88', still, crack}) => (
	<g>
		{still ? null : <circle r={r} fill={color} opacity={0.16} />}
		<g transform={`rotate(${angle})`}>
			{[0, 180].map((a) => (
				<path key={a} transform={`rotate(${a})`} d={`M 0 -7 C ${r * 0.3} -20 ${r * 0.8} -17 ${r} -5 C ${r} 5 ${r * 0.5} 11 0 7 Z`} fill={color} opacity={still ? 1 : 0.85} />
			))}
			{crack ? <path d={`M ${r * 0.62} -17 l 6 12 l -9 5 l 7 13`} stroke={colors.bad} strokeWidth={5} fill="none" /> : null}
		</g>
	</g>
);

export const DroneTop: React.FC<{
	x: number; y: number; s?: number; rot?: number; f?: number;
	spins?: number[]; pairs?: boolean; still?: boolean; guards?: boolean; arrows?: number; glow?: number[]; chip?: number; children?: React.ReactNode;
}> = ({x, y, s = 1, rot = 0, f = 0, spins, pairs, still, guards, arrows = 0, glow, chip = 0, children}) => {
	const topic = useTopic();
	return (
		<g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
			{MOTOR_XY.map(([mx, my], i) => <line key={i} x1={mx * 0.2} y1={my * 0.35} x2={mx} y2={my} stroke={DARK} strokeWidth={26} strokeLinecap="round" />)}
			<path d="M -46 -92 Q 0 -124 46 -92 L 56 0 L 48 88 Q 0 108 -48 88 L -56 0 Z" fill={topic.accent} stroke={DARK} strokeWidth={7} strokeLinejoin="round" />
			<path d="M -30 -84 Q 0 -101 30 -84 L 32 -58 L -32 -58 Z" fill="#DCEEFF" />
			<circle cy={-104} r={13} fill="#16211C" stroke="#9FC3E8" strokeWidth={4} />
			<rect x={-31} y={-20} width={62} height={56} rx={9} fill={chip ? '#FFD76A' : DARK} stroke={chip ? '#B07A06' : 'none'} strokeWidth={4} />
			{chip ? <circle cy={8} r={48 + chip * 18} fill="none" stroke="#FFD76A" strokeWidth={8} opacity={0.8 - chip * 0.5} /> : null}
			<circle cx={-28} cy={76} r={7} fill="#FF5B4D" /><circle cx={28} cy={76} r={7} fill="#FF5B4D" />
			{MOTOR_XY.map(([mx, my], i) => {
				const col = pairs ? (MOTOR_DIR[i] > 0 ? CW : CCW) : '#6F8F88';
				return (
					<g key={i} transform={`translate(${mx} ${my})`}>
						{glow?.[i] ? <circle r={104} fill={YEL} opacity={0.5 * glow[i]} /> : null}
						{guards ? <circle r={96} fill="none" stroke={DARK} strokeWidth={8} /> : null}
						<circle r={27} fill={DARK} />
						<Prop angle={MOTOR_DIR[i] * (spins?.[i] ?? (still ? 25 : f * 31 + i * 40))} color={col} still={still} />
						<circle r={10} fill="white" />
						{arrows ? <Turn x={0} y={0} r={104} from={MOTOR_DIR[i] > 0 ? 200 : -20} sweep={MOTOR_DIR[i] * 140 * arrows} color={col} w={11} /> : null}
					</g>
				);
			})}
			{children}
		</g>
	);
};

export const DroneSide: React.FC<{
	x: number; y: number; s?: number; f?: number; tilt?: number; view?: 'side' | 'back' | 'front'; still?: boolean;
	air?: [number, number]; guards?: boolean; flip?: boolean; children?: React.ReactNode;
}> = ({x, y, s = 1, f = 0, tilt = 0, view = 'side', still, air, guards, flip, children}) => {
	const topic = useTopic();
	const w = (i: number) => (still ? 1 : 0.35 + 0.65 * Math.abs(Math.cos(f * 0.9 + i)));
	const bw = view === 'side' ? 100 : 62;
	return (
		<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${tilt})`}>
			{[-1, 1].map((d, i) => air?.[i] ? (
				<g key={d} transform={`translate(${d * 140} -20)`}>
					{[-46, 0, 46].map((dx, k) => {
						const t = ((f * 0.045 + k * 0.33) % 1);
						return <Arr key={dx} x1={dx} y1={24 + t * 26} x2={dx} y2={24 + t * 26 + air[i]} color="#5AA9D6" w={9} o={0.9 - t * 0.5} />;
					})}
				</g>
			) : null)}
			{[-1, 1].map((d) => (
				<g key={d}>
					<path d={`M ${d * bw * 0.5} 4 L ${d * 140} -18`} stroke={DARK} strokeWidth={17} strokeLinecap="round" />
					<rect x={d * 140 - 15} y={-44} width={30} height={40} rx={7} fill={DARK} />
					<path d={`M ${d * bw * 0.62} 20 L ${d * (bw * 0.62 + 16)} 56`} stroke={DARK} strokeWidth={9} strokeLinecap="round" />
					{still ? null : <ellipse cx={d * 140} cy={-50} rx={84} ry={9} fill="#6F8F88" opacity={0.25} />}
					<ellipse cx={d * 140} cy={-50} rx={84 * w(d)} ry={6} fill="#4F6C66" />
					{guards ? <rect x={d * 140 - 94} y={-60} width={188} height={20} rx={10} fill="none" stroke={DARK} strokeWidth={6} /> : null}
				</g>
			))}
			<rect x={-bw} y={-27} width={bw * 2} height={56} rx={25} fill={topic.accent} stroke={DARK} strokeWidth={7} />
			{view === 'side' ? (
				<>
					<path d={`M ${bw - 36} -19 Q ${bw - 8} -16 ${bw - 6} 0 L ${bw - 36} 0 Z`} fill="#DCEEFF" />
					<circle cx={bw - 4} cy={20} r={15} fill="#16211C" stroke="#9FC3E8" strokeWidth={5} />
					<circle cx={-bw + 12} cy={0} r={7} fill="#FF5B4D" />
				</>
			) : view === 'front' ? (
				<>
					<rect x={-42} y={-17} width={84} height={17} rx={8} fill="#DCEEFF" />
					<circle cy={16} r={18} fill="#16211C" stroke="#9FC3E8" strokeWidth={6} /><circle cx={5} cy={11} r={5} fill="white" />
				</>
			) : (
				<>
					<rect x={-26} y={-11} width={52} height={24} rx={6} fill={DARK} />
					<circle cx={-43} cy={2} r={9} fill="#FF5B4D" /><circle cx={43} cy={2} r={9} fill="#FF5B4D" />
				</>
			)}
			{children}
		</g>
	);
};

/* ----------------------------- the controller ----------------------------- */

export const STICK_DX = 170;
/** About 640 x 330 units at s=1, centred on x, y. hi = which stick glows. */
export const Controller: React.FC<{x: number; y: number; s?: number; left?: [number, number]; right?: [number, number]; hi?: 'left' | 'right' | 'both' | null; children?: React.ReactNode}> = ({x, y, s = 1, left = [0, 0], right = [0, 0], hi, children}) => {
	const topic = useTopic();
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<line x1={0} y1={-130} x2={0} y2={-196} stroke={DARK} strokeWidth={14} strokeLinecap="round" />
			<path d="M -215 -142 L 215 -142 Q 298 -142 312 -60 L 326 92 Q 326 166 262 162 Q 214 158 192 120 L -192 120 Q -214 158 -262 162 Q -326 166 -326 92 L -312 -60 Q -298 -142 -215 -142 Z" fill="#46544D" stroke="#28332E" strokeWidth={8} strokeLinejoin="round" />
			<rect x={-38} y={18} width={76} height={62} rx={10} fill="#BFE3F7" /><circle cy={-86} r={9} fill="#7FE08A" />
			{([[-STICK_DX, left, 'left'], [STICK_DX, right, 'right']] as const).map(([cx, v, name]) => {
				const on = hi === name || hi === 'both';
				const kx = v[0] * 46;
				const ky = -v[1] * 46;
				return (
					<g key={name} transform={`translate(${cx} -10)`}>
						<circle r={104} fill={on ? '#FFD76A' : '#5E6E66'} />
						<circle r={92} fill="#28332E" />
						{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M 72 -9 L 85 0 L 72 9 Z" fill="#8FA199" />)}
						<line x1={0} y1={0} x2={kx} y2={ky} stroke="#93A29B" strokeWidth={30} strokeLinecap="round" />
						<circle cx={kx} cy={ky} r={39} fill={on ? YEL : '#D8DFDB'} stroke="white" strokeWidth={5} />
						<circle cx={kx} cy={ky} r={22} fill="none" stroke={on ? '#8A5F00' : topic.accent} strokeWidth={5} />
					</g>
				);
			})}
			{children}
		</g>
	);
};

/* ------------------------------ people, places ------------------------------ */

type Arm = [number, number];
/**
 * legs='none' hides the legs (draw a sitting figure's legs yourself).
 * arms: [upper, bend] in degrees. 0 = straight down, 90 = out to the side (or forward in
 * the side view), 180 = up. armL is the arm on the left of the picture.
 */
export const Person: React.FC<{
	x: number; y: number; s?: number; view?: 'front' | 'back' | 'side'; shirt?: string; legs?: string; skin?: string; scarf?: string; hat?: boolean;
	armL?: Arm; armR?: Arm; lean?: number; nod?: number; turn?: number; walk?: number; flip?: boolean; hold?: React.ReactNode; o?: number; mouth?: 'smile' | 'sad' | 'open';
}> = ({x, y, s = 1, view = 'front', shirt = '#D9771A', legs = '#3B4A63', skin = '#6B4226', scarf, hat, armL = [14, 0], armR = [14, 0], lean = 0, nod = 0, turn = 0, walk = 0, flip, hold, o = 1, mouth = 'smile'}) => {
	const side = view === 'side';
	const hx = side ? 0 : 45;
	const arm = (d: number, [a, b]: Arm) => {
		const r1 = (a * Math.PI) / 180;
		const r2 = ((a + b) * Math.PI) / 180;
		const ex = d * hx + d * Math.sin(r1) * 52;
		const ey = -208 + Math.cos(r1) * 52;
		const px = ex + d * Math.sin(r2) * 54;
		const py = ey + Math.cos(r2) * 54;
		return (
			<g>
				<path d={`M ${ex} ${ey} L ${px} ${py}`} stroke={skin} strokeWidth={20} strokeLinecap="round" />
				<path d={`M ${d * (hx - 4)} -208 L ${ex} ${ey}`} stroke={shirt} strokeWidth={27} strokeLinecap="round" />
				<circle cx={px} cy={py} r={13} fill={skin} />
			</g>
		);
	};
	const swing = Math.sin(walk) * 20;
	const hair = '#1E1712';
	return (
		<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean})`} opacity={o}>
			{(legs === 'none' ? [] : [-1, 1]).map((d) => (
				<g key={d} transform={`rotate(${d * swing} ${side ? 0 : d * 20} -110)`}>
					<path d={`M ${side ? 0 : d * 20} -110 L ${side ? 0 : d * 21} -14`} stroke={legs} strokeWidth={31} strokeLinecap="round" />
					<ellipse cx={(side ? 0 : d * 21) + (side ? 9 : d * 3)} cy={-5} rx={21} ry={10} fill="#2A2320" />
				</g>
			))}
			{side ? arm(1, armL) : view === 'back' ? <>{arm(-1, armL)}{arm(1, armR)}</> : null}
			{view === 'back' ? hold : null}
			<rect x={side ? -31 : -45} y={-226} width={side ? 62 : 90} height={128} rx={27} fill={shirt} />
			<rect x={-11} y={-240} width={22} height={24} fill={skin} />
			<g transform={`rotate(${nod} 0 -232)`}>
				<circle cy={-268} r={37} fill={view === 'back' && !scarf && !turn ? hair : skin} />
				{view === 'back' && !scarf && turn ? <circle cx={-turn * 13} cy={-271} r={37 - Math.abs(turn) * 5} fill={hair} /> : null}
				{view === 'front' ? (
					<>
						<circle cx={-13 + turn * 14} cy={-268} r={4.5} fill="#1E1712" /><circle cx={13 + turn * 14} cy={-268} r={4.5} fill="#1E1712" />
						<path d={mouth === 'smile' ? `M ${-11 + turn * 14} -252 q 11 10 22 0` : mouth === 'sad' ? `M ${-11 + turn * 14} -246 q 11 -10 22 0` : `M ${-8 + turn * 14} -252 q 8 -4 16 0 q -2 13 -8 13 q -6 0 -8 -13`} fill={mouth === 'open' ? '#3a1512' : 'none'} stroke="#1E1712" strokeWidth={4} strokeLinecap="round" />
					</>
				) : null}
				{side ? <><path d="M 32 -276 l 14 13 l -14 5 Z" fill={skin} /><circle cx={19} cy={-272} r={4.5} fill="#1E1712" /><path d="M 18 -251 q 8 3 13 -2" stroke="#1E1712" strokeWidth={4} fill="none" strokeLinecap="round" /></> : null}
				{view === 'back' && Math.abs(turn) > 0.15 ? <path d={`M ${turn * 34} -278 l ${turn * 19} 14 l ${-turn * 19} 7 Z`} fill={skin} /> : null}
				{scarf ? <path d={view === 'back' ? 'M -39 -262 A 39 39 0 1 1 39 -262 L 26 -238 L -26 -238 Z' : side ? 'M 22 -298 A 39 39 0 1 0 -26 -238 L -4 -266 Z' : 'M -39 -264 A 39 39 0 0 1 39 -264 L 34 -284 Q 0 -298 -34 -284 Z'} fill={scarf} />
					: view === 'back' ? null : <path d={side ? 'M 28 -294 A 38 38 0 1 0 -32 -246 L -18 -276 Q 4 -290 28 -294 Z' : 'M -37 -270 A 37 37 0 0 1 37 -270 Q 22 -290 0 -288 Q -22 -290 -37 -270 Z'} fill={hair} />}
				{hat ? <><ellipse cy={-290} rx={64} ry={13} fill="#D9B36A" /><path d="M -31 -291 Q -27 -326 0 -326 Q 27 -326 31 -291 Z" fill="#E6C583" /><path d="M -31 -294 L 31 -294" stroke="#A5552F" strokeWidth={8} /></> : null}
			</g>
			{side ? arm(1, armR) : view === 'front' ? <>{arm(-1, armL)}{arm(1, armR)}</> : null}
			{view !== 'back' ? hold : null}
		</g>
	);
};

/** Arms for holding a controller in front (front view), and the small controller itself at hand height. */
export const HOLD_ARMS: {armL: Arm; armR: Arm} = {armL: [22, -100], armR: [22, -100]};
export const HeldController: React.FC<{y?: number; x?: number}> = ({y = -166, x = 0}) => <Controller x={x} y={y} s={0.16} />;

export const Tree: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
		<path d="M -15 0 L -10 -170 L 10 -170 L 15 0 Z" fill="#7A5230" />
		<path d="M 0 -110 L 50 -160 M 0 -120 L -44 -168" stroke="#7A5230" strokeWidth={13} strokeLinecap="round" />
		{[[-72, -205, 62], [70, -205, 62], [0, -260, 80], [0, -190, 66]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i === 2 ? '#4E9A55' : '#3F8547'} />)}
	</g>
);

export const Hut: React.FC<{x: number; y: number; s?: number; wall?: string; roof?: string}> = ({x, y, s = 1, wall = '#EFD6A6', roof = '#A5552F'}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-110} y={-130} width={220} height={130} fill={wall} stroke="#8C6A3A" strokeWidth={5} />
		<path d="M -142 -122 L 0 -222 L 142 -122 Z" fill={roof} stroke="#7D3E20" strokeWidth={6} strokeLinejoin="round" />
		<rect x={-24} y={-84} width={50} height={84} fill="#7A5230" /><rect x={-88} y={-92} width={42} height={42} fill="#BFE3F7" stroke="#8C6A3A" strokeWidth={5} /><rect x={48} y={-92} width={42} height={42} fill="#BFE3F7" stroke="#8C6A3A" strokeWidth={5} />
	</g>
);

export const Maize: React.FC<{x: number; y: number; s?: number; sway?: number}> = ({x, y, s = 1, sway = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`}>
		<path d="M 0 0 L 0 -120" stroke="#4C8B3B" strokeWidth={9} strokeLinecap="round" />
		<path d="M 0 -30 Q -38 -62 -52 -36 M 0 -48 Q 38 -84 54 -54 M 0 -78 Q -32 -112 -46 -86 M 0 -96 Q 26 -126 40 -104" stroke="#5FA34A" strokeWidth={10} fill="none" strokeLinecap="round" />
		<ellipse cx={12} cy={-72} rx={9} ry={21} fill="#F2C53D" transform="rotate(16 12 -72)" /><path d="M 0 -120 l -9 -20 M 0 -120 l 0 -25 M 0 -120 l 9 -20" stroke="#C9A24A" strokeWidth={5} strokeLinecap="round" />
	</g>
);

/** Flat drone battery, about 300 x 90. puff 0 → 1 swells it; xray 0 → 1 shows the layers; bad = hot layer. */
export const Battery: React.FC<{x: number; y: number; s?: number; puff?: number; xray?: number; bad?: number; label?: string; rot?: number; wires?: boolean}> = ({x, y, s = 1, puff = 0, xray = 0, bad = 0, label = 'LiPo', rot = 0, wires = true}) => {
	const b = puff * 74;
	const d = `M -140 -45 Q 0 ${-45 - b * 2} 140 -45 Q ${150 + puff * 16} 0 140 45 Q 0 ${45 + b * 2} -140 45 Q ${-150 - puff * 16} 0 -140 -45 Z`;
	return (
		<g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
			{wires ? <>
				<path d="M 140 -14 C 190 -20 196 -34 232 -30" fill="none" stroke="#D23B2E" strokeWidth={10} strokeLinecap="round" />
				<path d="M 140 14 C 190 18 196 -4 232 -8" fill="none" stroke="#1E1E1E" strokeWidth={10} strokeLinecap="round" />
				<rect x={228} y={-46} width={44} height={52} rx={8} fill="#F0C330" stroke="#9A7A10" strokeWidth={4} />
			</> : null}
			<path d={d} fill="#3E6FB8" stroke="#24446F" strokeWidth={7} strokeLinejoin="round" opacity={1 - xray * 0.86} />
			{xray > 0 ? (
				<g opacity={xray}>
					<path d={d} fill="#EAF4FF" stroke="#24446F" strokeWidth={6} opacity={0.7} />
					{[-3, -2, -1, 0, 1, 2, 3].map((k) => {
						const yy = k * 11.5;
						const q = (k / 3.6) * b * 1.7;
						const hot = k === 0 ? bad : 0;
						return <path key={k} d={`M -126 ${yy} Q 0 ${yy + q} 126 ${yy}`} fill="none" stroke={hot ? colors.bad : k % 2 ? '#C98B4E' : '#6D7B84'} strokeWidth={hot ? 9 : 6} />;
					})}
					{bad ? <><circle r={34 * bad} fill="#FF7A3D" opacity={0.45} /><path d="M -14 -26 l 14 18 l -12 10 l 18 24" stroke={colors.bad} strokeWidth={8} fill="none" strokeLinecap="round" opacity={bad} /></> : null}
				</g>
			) : null}
			<g opacity={1 - xray}>
				<rect x={-96} y={-25} width={130} height={50} rx={9} fill="white" opacity={0.94} />
				<text x={-31} y={13} fontSize={36} fontWeight={800} textAnchor="middle" fill="#24446F">{label}</text>
				<path d="M 82 -24 L 62 4 L 80 4 L 72 26 L 98 -6 L 80 -6 L 90 -24 Z" fill="#FFD76A" />
			</g>
		</g>
	);
};

/** A paper checklist. rows[i] is ticked when f passes at[i]; now = the row being read. */
export const TickList: React.FC<{x: number; y: number; w: number; rows: string[]; at: number[]; f: number; rowH?: number; size?: number; title?: string}> = ({x, y, w, rows, at, f, rowH = 82, size = 40, title}) => {
	const top = title ? 78 : 22;
	const now = at.reduce((n, a, i) => (f >= a ? i : n), -1);
	return (
		<g transform={`translate(${x} ${y})`}>
			<rect x={8} y={12} width={w} height={top + rows.length * rowH + 20} rx={24} fill="rgba(0,0,0,0.07)" />
			<rect width={w} height={top + rows.length * rowH + 20} rx={24} fill="#FFFDF6" stroke="#CFC4AE" strokeWidth={5} />
			{title ? <text x={34} y={54} fontSize={38} fontWeight={800} fill={colors.muted}>{title}</text> : null}
			{rows.map((r, i) => {
				const on = f >= at[i];
				const p = tween(f, at[i] + 10, at[i] + 24);
				const cy = top + (i + 0.5) * rowH;
				return (
					<g key={i} transform={`translate(0 ${cy})`}>
						{i === now ? <rect x={12} y={-rowH / 2 + 3} width={w - 24} height={rowH - 6} rx={14} fill="#FCE9A8" opacity={linear(f, at[i], at[i] + 6)} /> : null}
						<rect x={32} y={-23} width={46} height={46} rx={9} fill="white" stroke={p > 0 ? colors.good : '#9A927F'} strokeWidth={5} />
						<path d="M 40 0 L 53 14 L 82 -24" fill="none" stroke={colors.good} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1.5" strokeDashoffset={1 - p} opacity={p > 0 ? 1 : 0} />
						<text x={104} y={size * 0.35} fontSize={size} fontWeight={700} fill={on ? colors.ink : '#A79F8D'}>{r}</text>
					</g>
				);
			})}
		</g>
	);
};

export const Sky: React.FC<{x?: number; y?: number; w?: number; h?: number; ground?: number; r?: number}> = ({x = 0, y = 0, w = 1700, h = 640, ground = 100, r = 30}) => (
	<g>
		<rect x={x} y={y} width={w} height={h} rx={r} fill="#D9EDF9" />
		<path d={`M ${x} ${y + h - ground} H ${x + w} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} Z`} fill="#BFD99A" />
	</g>
);

/* ================================ 12.1 ================================ */

/* hook: the goat on the road, the drone in the sky */
export const RoadAndSky: Visual = ({beatFrame: f, beats, cues}) => {
	const at = cueAt(cues, 0, beats[0].dur);
	const goat = tween(f, at(0, 0.15), at(1, 0.25) + 20);
	const brake = tween(f, at(1, 0.25), at(2, 0.4) + 12);
	const alarm = pop(f, 30, at(2, 0.4));
	const sky = tween(f, at(3, 0.55), at(3, 0.55) + 20);
	const join = tween(f, at(4, 0.75), at(4, 0.75) + 40);
	return (
		<Stage w={760} h={460}>
			<g opacity={mix(0.25, 1, sky)}>
				<rect width={760} height={206} rx={28} fill="#D9EDF9" />
				<path d="M 90 190 H 700" stroke="white" strokeWidth={6} strokeDasharray="34 24" />
				<ellipse cx={200} cy={46} rx={70} ry={17} fill="white" /><ellipse cx={610} cy={160} rx={60} ry={13} fill="white" />
			</g>
			<Em x={mix(790, 560, linear(f, at(3, 0.55), beats[0].dur))} y={62} size={92} r={-135} o={sky}>✈️</Em>
			<g opacity={sky}><DroneSide x={215} y={126 + Math.sin(f / 9) * 5} s={0.42} f={f} /></g>
			<rect y={236} width={760} height={224} rx={28} fill="#BFD99A" />
			<rect y={296} width={760} height={120} fill="#7C7F80" /><path d="M 10 356 H 750" stroke="white" strokeWidth={8} strokeDasharray="46 32" />
						<defs><clipPath id="hookroad"><rect y={210} width={760} height={250} rx={28} /></clipPath></defs>
			<g clipPath="url(#hookroad)"><Em x={mix(-60, 215, goat)} y={326 - Math.abs(Math.sin(goat * 22)) * 7} size={104} flip>🐐</Em><Em x={mix(870, 540, brake)} y={328} size={160}>🚚</Em></g>
			<g transform={`translate(368 322) scale(${alarm})`}><path d="M 0 -56 L 56 42 L -56 42 Z" fill="#FFD23F" stroke={colors.bad} strokeWidth={9} strokeLinejoin="round" /><text y={32} fontSize={72} fontWeight={800} textAnchor="middle" fill={colors.bad}>!</text></g>
			<line x1={215} y1={268} x2={215} y2={mix(268, 166, join)} stroke={colors.bad} strokeWidth={9} strokeDasharray="4 17" strokeLinecap="round" opacity={join > 0 ? 1 : 0} />
		</Stage>
	);
};

/* who makes the rules; registration */
export const RuleOffice: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	if (beat === 0) {
		const sign = tween(f, at(1), at(1) + 25);
		const line = tween(f, at(2), at(3));
		const flip = f >= at(4) ? f - at(4) : -1;
		const page = flip < 0 ? 0 : Math.floor(flip / 26);
		const turn = flip < 0 ? 0 : (flip % 26) / 26;
		const wave = (k: number) => Math.sin(f / 7 + k) * 8;
		return (
			<Stage>
				<g transform={`translate(560 590) scale(${pop(f, fps, 4)})`}>
					<rect x={-430} y={-16} width={860} height={34} rx={8} fill="#CDBF9F" />
					<rect x={-390} y={-280} width={780} height={264} fill="#F5E7C8" stroke="#A98F5F" strokeWidth={6} />
					<path d="M -420 -280 L 0 -415 L 420 -280 Z" fill="#E3CC9A" stroke="#A98F5F" strokeWidth={6} strokeLinejoin="round" />
					{[-330, -205, 205, 330].map((cx) => <rect key={cx} x={cx - 21} y={-166} width={42} height={150} fill="white" stroke="#A98F5F" strokeWidth={5} />)}
					<rect x={-62} y={-146} width={124} height={130} rx={8} fill="#8A5B34" /><circle cx={38} cy={-78} r={7} fill={YEL} />
					<line x1={0} x2={0} y1={-415} y2={-562} stroke="#6B6B6B" strokeWidth={9} />
					<path d={`M 4 -560 Q 50 ${-572 + wave(0)} 95 ${-556 + wave(1)} T 190 ${-556 + wave(2)} L 190 ${-476 + wave(2)} Q 140 ${-462 + wave(1.6)} 95 ${-476 + wave(1)} T 4 -480 Z`} fill="#5DB4E8" stroke="#2F7FB0" strokeWidth={4} />
					<g opacity={sign}>
						<rect x={-352} y={-268} width={704} height={86} rx={14} fill={topic.accent} />
						<text y={-210} fontSize={52} fontWeight={800} fill="white" textAnchor="middle">Civil aviation authority</text>
					</g>
				</g>
				<g opacity={tween(f, at(0), at(0) + 15)}><Em x={1010} y={110} size={90} r={-135}>✈️</Em><DroneSide x={1000} y={235} s={0.42} f={f} /></g>
				<g opacity={appear(f, at(2) - 8)}>
					<rect x={1090} y={40} width={590} height={212} rx={24} fill="white" stroke={topic.accent} strokeWidth={6} />
					<Txt x={1385} y={104} size={40} color={colors.muted}>Its name in our country:</Txt>
					<line x1={1140} x2={mix(1140, 1630, line)} y1={204} y2={204} stroke={BLUE} strokeWidth={8} strokeLinecap="round" />
					<Em x={mix(1140, 1630, line) + 26} y={168 + (line > 0 && line < 1 ? Math.sin(f) * 4 : 0)} size={76} flip>✏️</Em>
				</g>
				<g opacity={appear(f, at(3) - 4)} transform="translate(1235 455)">
					<rect x={-125} y={-140} width={250} height={264} rx={18} fill="white" stroke="#9A927F" strokeWidth={6} />
					<rect x={-125} y={-140} width={250} height={62} rx={18} fill={colors.bad} />
					<Txt x={0} y={-96} size={38} color="white">RULES</Txt>
					<Txt x={0} y={62} size={110} color={BLUE}>{['1', '2', '3', '4', '5', '6', '7'][Math.min(6, page)]}</Txt>
					{flip >= 0 && page < 6 ? <g transform={`translate(0 -78) scale(1 ${1 - turn})`} opacity={1 - turn * 0.6}><rect x={-122} y={0} width={244} height={198} fill="#FFFDF6" stroke="#CFC4AE" strokeWidth={4} /></g> : null}
				</g>
				<g opacity={appear(f, at(3))}><Txt x={1535} y={430} size={48} color={topic.accent}>Check first</Txt></g>
				<g opacity={appear(f, at(4) + 6)}><Txt x={1535} y={500} size={48} color={colors.bad}>Rules change</Txt></g>
			</Stage>
		);
	}
	const rows = [['Register yourself?', at(0)], ['Register the drone?', at(1)], ['Pilot certificate?', at(2)]] as const;
	const ys = [215, 335, 455];
	const seg = rows.reduce((n, r, i) => (f >= r[1] - 8 ? i : n), 0);
	const my = seg === 0 ? ys[0] : mix(ys[seg - 1], ys[seg], tween(f, rows[seg][1] - 8, rows[seg][1] + 12));
	const end = tween(f, at(3) - 6, at(3) + 14);
	return (
		<Stage>
			<g transform={`translate(0 ${(1 - pop(f, fps, 2)) * 60})`}>
				<rect x={210} y={36} width={1280} height={500} rx={36} fill="white" stroke={topic.accent} strokeWidth={8} />
				<rect x={210} y={36} width={1280} height={92} rx={36} fill={topic.accent} /><rect x={210} y={90} width={1280} height={40} fill={topic.accent} />
				<Txt x={850} y={102} size={50} color="white">Before you fly</Txt>
				<rect x={262} y={176} width={400} height={312} rx={26} fill={topic.soft} />
				<DroneTop x={462} y={332} s={0.68} f={f} still />
			</g>
			{rows.map(([t, a], i) => (
				<g key={t} opacity={mix(0.3, 1, appear(f, a - 6))}>
					<rect x={740} y={ys[i] - 34} width={68} height={68} rx={12} fill="white" stroke={colors.ink} strokeWidth={7} />
					<Txt x={850} y={ys[i] + 18} size={56} anchor="start">{t}</Txt>
				</g>
			))}
			<g transform={`translate(${mix(774, 1330, end)} ${mix(my, 455, end)}) rotate(${Math.sin(f / 16) * 4})`} opacity={1 - end}>
				<circle r={62} fill="#BFE3F7" opacity={0.35} /><circle r={62} fill="none" stroke={colors.ink} strokeWidth={13} /><line x1={46} y1={46} x2={100} y2={100} stroke="#8A5B34" strokeWidth={24} strokeLinecap="round" />
			</g>
			<Pill x={850} y={590} text="Ask: what does our country need?" size={46} bg={YEL} stroke="#B07A06" s={pop(f, fps, at(3))} />
		</Stage>
	);
};

/* the village map */
const RedZone: React.FC<{x: number; y: number; r: number; p: number; f: number}> = ({x, y, r, p, f}) => (
	<g transform={`translate(${x} ${y}) scale(${p})`}>
		<circle r={r} fill={colors.bad} opacity={0.24 + Math.sin(f / 10) * 0.04} />
		<circle r={r} fill="none" stroke={colors.bad} strokeWidth={10} />
	</g>
);
const Tag: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
	<g><rect x={x - t.length * 9.8 - 14} y={y - 25} width={t.length * 19.6 + 28} height={48} rx={12} fill="white" opacity={0.92} /><text x={x} y={y + 11} fontSize={34} fontWeight={800} textAnchor="middle" fill={colors.ink}>{t}</text></g>
);
const Players: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => (
	<g>{Array.from({length: 10}).map((_, i) => <circle key={i} cx={x - 100 + ((i * 53) % 200) + Math.sin(f / 13 + i * 2) * 11} cy={y - 48 + ((i * 37) % 96) + Math.cos(f / 15 + i) * 9} r={9} fill={i % 2 ? '#E0402F' : '#2C5FC9'} stroke="white" strokeWidth={3} />)}
		<circle cx={x + Math.sin(f / 18) * 90} cy={y + Math.cos(f / 11) * 40} r={6} fill="white" stroke="#222" strokeWidth={2} /></g>
);
export const VillageGround: React.FC<{f: number; labels?: boolean}> = ({f, labels = true}) => (
	<g>
		<rect width={1700} height={640} rx={30} fill="#CFE3AC" />
		<path d="M 640 0 C 600 130 720 230 660 360 S 560 540 610 640" fill="none" stroke="#7DBCE0" strokeWidth={46} />
		<path d="M 0 330 H 1700" stroke="#B9AE97" strokeWidth={48} /><path d="M 20 330 H 1690" stroke="white" strokeWidth={5} strokeDasharray="30 26" />
		{/* airstrip */}
		<g transform="translate(265 150)"><rect x={-205} y={-34} width={410} height={68} rx={8} fill="#777C7E" /><path d="M -175 0 H 175" stroke="white" strokeWidth={8} strokeDasharray="38 24" /><Em x={95} y={-6} size={84} r={45}>✈️</Em></g>
		{/* substation */}
		<g transform="translate(860 145)"><rect x={-100} y={-72} width={200} height={144} fill="#E3DED2" stroke="#6B6B6B" strokeWidth={7} strokeDasharray="12 7" /><rect x={-72} y={-20} width={56} height={62} fill="#8E9A9F" /><rect x={14} y={-20} width={56} height={62} fill="#8E9A9F" /><path d="M -44 -20 V -48 H 42 V -20" fill="none" stroke="#555" strokeWidth={7} /><path d="M 6 -30 L -14 6 L 2 6 L -6 36 L 20 -4 L 4 -4 L 14 -30 Z" fill="#FFC629" stroke="#8A5F00" strokeWidth={3} /></g>
		{/* market */}
		<g transform="translate(290 500)">{[[-90, -34, '#E0402F'], [0, -44, '#2C82C9'], [88, -30, '#E8A317'], [-46, 40, '#3E9B57'], [54, 44, '#8E5CC4']].map(([a, b, c], i) => <g key={i} transform={`translate(${a} ${b})`}><rect x={-36} y={-25} width={72} height={50} fill={c as string} rx={5} /><path d="M -12 -25 V 25 M 12 -25 V 25" stroke="white" strokeWidth={9} opacity={0.8} /></g>)}
			{Array.from({length: 12}).map((_, i) => <circle key={i} cx={-120 + ((i * 71) % 240) + Math.sin(f / 21 + i) * 7} cy={-4 + ((i * 29) % 34) * 0.6} r={9} fill={['#6B4226', '#8A5B34', '#4A2C18'][i % 3]} stroke="white" strokeWidth={2.5} />)}</g>
		{/* football */}
		<g transform="translate(870 500)"><rect x={-128} y={-78} width={256} height={156} fill="#6DB35A" stroke="white" strokeWidth={6} /><path d="M 0 -78 V 78" stroke="white" strokeWidth={5} /><circle r={28} fill="none" stroke="white" strokeWidth={5} /></g>
		<Players x={870} y={500} f={f} />
		{/* fields */}
		{[[1390, 140, 480, 200], [1430, 505, 400, 210]].map(([cx, cy, w, h], k) => <g key={k}><rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={14} fill="#A9CC6E" stroke="#7FA548" strokeWidth={5} />{[0, 1, 2, 3, 4].map((r) => <path key={r} d={`M ${cx - w / 2 + 20} ${cy - h / 2 + 26 + r * (h - 52) / 4} H ${cx + w / 2 - 20}`} stroke="#5F9440" strokeWidth={15} strokeDasharray="13 11" />)}</g>)}
		{/* houses and school */}
		{[[1070, 210], [1090, 90], [1120, 420], [505, 500]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><rect x={-30} y={-26} width={60} height={52} fill="#B5633A" stroke="#7D3E20" strokeWidth={4} /><path d="M -30 0 H 30" stroke="#7D3E20" strokeWidth={4} /></g>)}
		<g transform="translate(545 212)"><rect x={-62} y={-30} width={124} height={58} fill="#4E86C6" stroke="#2F5C8E" strokeWidth={5} /><path d="M -62 -1 H 62" stroke="#2F5C8E" strokeWidth={4} /></g>
		{labels ? <VillageTags /> : null}
	</g>
);
const VillageTags: React.FC = () => <><Tag x={265} y={248} t="Airstrip" /><Tag x={860} y={262} t="Power station" /><Tag x={290} y={606} t="Market" /><Tag x={870} y={610} t="Football match" /><Tag x={1390} y={140} t="Maize field" /><Tag x={1430} y={505} t="Bean field" /><Tag x={545} y={276} t="School" /></>;

export const FlyZoneMap: Visual = ({beat, beatFrame: f, beats, cues, mode = 'zones'}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	if (mode === 'try') {
		const reds: [number, number][] = [[265, 150], [860, 145], [545, 205], [290, 495], [870, 500]];
		const greens: [number, number][] = [[1390, 140], [1430, 505]];
		const t0 = at(0, 0.45);
		const step = (at(1, 0.8) - t0) / 5;
		return (
			<Stage>
				<VillageGround f={f} labels={false} />
				{[...reds, ...greens].map(([x, y], i) => {
					const s = i < 5 ? t0 + i * step : at(1, 0.8) + (i - 5) * 14;
					const d = tween(f, s, s + 12);
					return <g key={i} opacity={d > 0 ? 1 : 0} transform={`translate(${x} ${y - (1 - d) * 160})`}><circle r={62} fill={i < 5 ? colors.bad : colors.good} stroke="white" strokeWidth={10} /><path d={i < 5 ? 'M -22 -22 L 22 22 M 22 -22 L -22 22' : 'M -26 2 L -8 22 L 28 -20'} stroke="white" strokeWidth={14} fill="none" strokeLinecap="round" /></g>;
				})}
			</Stage>
		);
	}
	const z = (b: number, i: number) => (beat > b ? 1 : beat === b ? Math.min(1.06, pop(f, fps, at(i))) : 0);
	const small = (b: number, i: number) => (beat === b ? pop(f, fps, at(i)) : 0);
	return (
		<Stage>
			<VillageGround f={f + beats[beat].from} labels={false} />
			<RedZone x={265} y={160} r={150} p={z(0, 1)} f={f} />
			<RedZone x={860} y={155} r={146} p={z(1, 0)} f={f} />
			<RedZone x={290} y={502} r={146} p={z(2, 1)} f={f} />
			<RedZone x={870} y={505} r={158} p={z(2, 2)} f={f} />
			<VillageTags />
			{/* a funeral gathering appears near the houses */}
			<g transform={`translate(1160 555) scale(${beat === 2 ? pop(f, fps, at(3) - 6) : 0})`}>
				{Array.from({length: 11}).map((_, i) => <circle key={i} cx={Math.cos(i * 0.57) * 38} cy={Math.sin(i * 0.57) * 28 - 18} r={10} fill={i % 2 ? '#2B2B2B' : '#5A3A22'} stroke="white" strokeWidth={3} />)}
				<circle cy={-6} r={76} fill={colors.bad} opacity={0.22} /><circle cy={-6} r={76} fill="none" stroke={colors.bad} strokeWidth={9} />
				<Tag x={0} y={44} t="Funeral" />
			</g>
			<Pill x={1385} y={330} text="RED = no fly" size={50} bg={colors.bad} color="white" stroke="white" s={beat > 0 ? 1 : pop(f, fps, at(0))} />
			{beat === 1 ? (
				<g>
					<Pill x={1330} y={58} text="Prison" size={42} color={colors.bad} s={small(1, 1)} />
					<Pill x={1330} y={138} text="Military area" size={42} color={colors.bad} s={small(1, 2)} />
					<Pill x={1330} y={218} text="Power station" size={42} color={colors.bad} s={small(1, 3)} />
					<g transform={`translate(1430 515) scale(${small(1, 4)}) rotate(-2)`}>
						<rect x={-235} y={-105} width={470} height={210} rx={12} fill="#FFFDF6" stroke="#CFC4AE" strokeWidth={6} />
						<Txt x={0} y={-42} size={40}>Only with</Txt><Txt x={0} y={12} size={44} color={BLUE}>written permission</Txt>
						<path d="M -130 66 q 20 -38 36 -4 t 40 -8 t 44 6 t 50 -6" stroke={BLUE} strokeWidth={6} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tween(f, at(4) + 14, at(4) + 40)} />
					</g>
				</g>
			) : null}
		</Stage>
	);
};

/* line of sight */
export const SightLine: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	if (beat === 0) {
		const lost = tween(f, at(1), at(2) + 10);
		const hill = (x: number) => 520 - 250 * Math.exp(-Math.pow((x - 1130) / 210, 2));
		const cx = mix(930, 1300, lost);
		return (
			<Stage>
				<rect width={1700} height={640} rx={30} fill="#D9EDF9" /><circle cx={1500} cy={95} r={52} fill="#FFD76A" />
				{/* the cow that goes over the hill is drawn behind it */}
				<Em x={cx} y={hill(cx) - 44 + (lost > 0.5 ? (lost - 0.5) * 210 : 0)} size={120} flip o={1 - linear(lost, 0.6, 0.72)}>🐄</Em>
				<path d={`M 0 530 L ${Array.from({length: 60}).map((_, i) => `${i * 28.8} ${hill(i * 28.8) + 10}`).join(' L ')} L 1700 530 V 610 Q 1700 640 1670 640 H 30 Q 0 640 0 610 Z`} fill="#A9CC7C" />
				{/* what the herder can see */}
				<path d="M 262 305 L 850 210 L 850 560 Z" fill={YEL} opacity={0.3 * (1 - lost * 0.2)} />
				<path d={`M 262 305 L 1130 262`} stroke={colors.bad} strokeWidth={8} strokeDasharray="5 18" strokeLinecap="round" opacity={appear(f, at(2))} />
				<Person x={210} y={590} s={0.95} view="side" shirt="#8E3FB0" hat armR={[62, -10]} hold={<line x1={100} y1={-250} x2={88} y2={0} stroke="#7A5230" strokeWidth={11} strokeLinecap="round" />} />
				{[[480, 545, 0], [640, 575, 2], [770, 535, 4]].map(([x, y, k]) => <Em key={x} x={x + Math.sin(f / 30 + k) * 14} y={y - 30} size={130} flip={k === 2}>{'🐄'}</Em>)}
				<g transform={`translate(1410 380) scale(${pop(f, fps, at(2))})`}><circle r={70} fill="white" stroke={colors.bad} strokeWidth={9} /><text y={36} fontSize={104} fontWeight={800} fill={colors.bad} textAnchor="middle">?</text></g>
				<Pill x={600} y={80} text="Keep them where you can see them" size={46} s={pop(f, fps, at(0))} />
				<Pill x={1330} y={590} text="You cannot see the danger" size={44} bg={colors.bad} color="white" stroke="white" s={pop(f, fps, at(2) + 8)} />
			</Stage>
		);
	}
	// drone: visible → behind the tree → back
	const hide = tween(f, 0, at(0) - 6);
	const back = tween(f, at(1) + 20, at(1) + 58);
	const hidden = hide > 0.8 && back < 0.35;
	const dx = mix(mix(860, 1330, hide), 900, back) + Math.sin(f / 25) * 8;
	const dy = mix(mix(210, 330, hide), 200, back) + Math.sin(f / 11) * 6;
	const coneCol = hidden ? colors.bad : YEL;
	const tipX = hidden ? 1180 : dx + 60;
	const ang = Math.atan2(dy - 292, dx - 250);
	const spread = 0.13;
	const R = (tipX - 250) / Math.cos(ang);
	const phone = during(f, at(2) - 6, at(3) - 6);
	return (
		<Stage>
			<Sky ground={90} />
			<path d={`M 250 292 L ${250 + R * Math.cos(ang - spread)} ${292 + R * Math.sin(ang - spread)} L ${250 + R * Math.cos(ang + spread)} ${292 + R * Math.sin(ang + spread)} Z`} fill={coneCol} opacity={0.42} />
			<g opacity={hidden ? 0.35 : 1}><DroneSide x={dx} y={dy} s={0.5} f={f} tilt={hide < 1 ? 6 * Math.sin(hide * Math.PI) : -7 * Math.sin(back * Math.PI)} view="side" /></g>
			<Tree x={1330} y={590} s={1.5} />
			<Person x={210} y={590} s={1} view="side" armR={[40, 48]} armL={[30, 60]} nod={hidden ? 0 : -8} hold={<HeldController x={82} y={-206} />} />
			<Mark x={1330} y={130} ok={false} r={60} s={hidden ? pop(f, fps, at(0) - 8) : 0} />
			<Mark x={dx} y={dy - 98} ok r={46} s={pop(f, fps, at(1) + 54)} />
			<g opacity={phone} transform={`translate(570 455) rotate(-6)`}>
				<rect x={-150} y={-84} width={300} height={168} rx={24} fill="#222B27" /><rect x={-132} y={-68} width={264} height={136} rx={10} fill="#9FD3EE" />
				<path d="M -132 40 h 264 v 18 q 0 10 -10 10 h -244 q -10 0 -10 -10 Z" fill="#A9CC7C" /><DroneSide x={0} y={-14} s={0.3} f={f} />
				<Mark x={150} y={-80} ok={false} r={38} />
			</g>
			<Txt x={570} y={600} size={42} o={phone} color={colors.bad}>Not only the screen</Txt>
			<Pill x={700} y={545} text="Visual line of sight" size={62} bg={YEL} stroke="#B07A06" s={pop(f, fps, at(3))} />
		</Stage>
	);
};

/* privacy */
export const PrivacyView: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const first = beat === 0;
	const go = first ? 0 : tween(f, at(0) - 6, at(0) + 34);
	const ask = first ? 0 : tween(f, at(2) - 8, at(2) + 12);
	const dx = mix(720, 1080, go);
	const dy = 118 + Math.sin(f / 12) * 6;
	const look = mix(147, 90, go); // camera direction, degrees
	const L = mix(520, 400, go);
	const ray = (d: number, l = L) => `${dx + Math.cos((d * Math.PI) / 180) * l} ${dy + 34 + Math.sin((d * Math.PI) / 180) * l}`;
	const no = first ? pop(f, fps, at(3)) : 1 - go;
	const cone = first ? tween(f, at(0), at(0) + 26) : 1;
	const film = first && f > at(1);
	const face = first ? tween(f, at(1), at(1) + 14) : 1;
	return (
		<Stage>
			<Sky ground={92} />
			<Hut x={270} y={560} s={1.15} />
			<Person x={450} y={582} s={0.62} scarf="#E8A317" shirt="#8E3FB0" mouth={first && f > at(1) ? 'sad' : 'smile'} armR={first && f > at(2) ? [150, 20] : [14, 0]} />
			<Person x={530} y={584} s={0.42} shirt="#2C82C9" mouth={first && f > at(1) ? 'sad' : 'smile'} />
			{/* wall */}
			<rect x={596} y={386} width={48} height={192} fill="#C8906A" stroke="#8C5B3A" strokeWidth={5} />{[-1, 0, 1, 2, 3].map((i) => <path key={i} d={`M 596 ${450 + i * 32} h 48`} stroke="#8C5B3A" strokeWidth={4} />)}
			{Array.from({length: 12}).map((_, i) => <Maize key={i} x={790 + i * 72} y={i % 2 ? 612 : 578} s={0.95} sway={Math.sin(f / 22 + i) * 3} />)}
			<path d={`M ${dx} ${dy + 34} L ${ray(look - 17)} L ${ray(look + 17)} Z`} fill={first ? colors.bad : go > 0.6 ? colors.good : colors.bad} opacity={0.26 * cone} />
			<DroneSide x={dx} y={dy} s={0.62} f={f} view="back" tilt={go > 0 && go < 1 ? 8 : 0}>
				<g transform={`translate(0 46) rotate(${look - 90})`}><rect x={-24} y={-14} width={48} height={36} rx={8} fill="#16211C" /><circle cy={26} r={18} fill="#16211C" stroke="#9FC3E8" strokeWidth={6} /></g>
			</DroneSide>
			{film ? <g opacity={face}><circle cx={870} cy={70} r={15} fill={Math.floor(f / 14) % 2 ? colors.bad : '#E8A59E'} /><Txt x={898} y={86} size={46} anchor="start" color={colors.bad}>filming</Txt></g> : null}
			{first ? <Bubble x={300} y={210} w={510} text="How would you feel?" size={46} s={pop(f, fps, at(2))} tail={[440, 380]} color={colors.bad} /> : null}
			<Mark x={270} y={440} ok={false} r={86} s={no} />
			{!first ? <Mark x={1080} y={395} ok r={62} s={pop(f, fps, at(0) + 36)} /> : null}
			{!first ? <Mark x={270} y={440} ok={false} r={66} s={pop(f, fps, at(1))} /> : null}
			{!first ? (
				<g opacity={ask} transform={`translate(${(1 - ask) * 120} 0)`}>
					<Person x={1420} y={592} s={0.85} view="side" flip hat shirt="#3E9B57" armR={f > at(2) + 40 ? [115, 20] : [20, 0]} />
					<Person x={1230} y={592} s={0.85} view="side" armR={[70, 30]} />
					<Bubble x={1225} y={230} w={390} text="May I fly here?" size={44} s={pop(f, fps, at(2) + 4)} tail={[1240, 330]} color={BLUE} />
					<Bubble x={1560} y={230} w={200} text="Yes!" size={46} s={pop(f, fps, at(2) + 40)} tail={[1440, 312]} color={colors.good} />
				</g>
			) : null}
		</Stage>
	);
};

/* quiz: the uncle's field beside a match */
export const FieldAndMatch: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const r = cueAt(cues, 0, beats[0].dur)(0, 0.6);
	const on = pop(f, fps, r);
	return (
		<Stage w={1500} h={240}>
			<rect width={730} height={240} rx={22} fill="#BFD99A" />{Array.from({length: 9}).map((_, i) => <Maize key={i} x={205 + i * 60} y={i % 2 ? 232 : 214} s={0.92} sway={Math.sin(f / 20 + i) * 3} />)}
			<DroneSide x={92} y={202} s={0.4} f={f} still />
			<rect x={770} width={730} height={240} rx={22} fill="#6DB35A" stroke="white" strokeWidth={6} /><path d="M 1135 0 V 240" stroke="white" strokeWidth={5} /><circle cx={1135} cy={120} r={50} fill="none" stroke="white" strokeWidth={5} />
			{Array.from({length: 24}).map((_, i) => <circle key={i} cx={790 + i * 30} cy={i % 2 ? 18 : 224} r={13} fill={['#6B4226', '#8A5B34', '#4A2C18'][i % 3]} stroke="white" strokeWidth={3} />)}
			<g transform="translate(-160 -330) scale(1.49 0.9)"><Players x={870} y={500} f={f} /></g>
			<rect x={770} width={730} height={240} rx={22} fill={colors.bad} opacity={0.3 * Math.min(1, on)} />
			<Pill x={1135} y={120} text="A crowd" size={58} bg={colors.bad} color="white" stroke="white" s={on} />
			<Pill x={365} y={190} text="Wait" size={50} bg={YEL} stroke="#B07A06" s={pop(f, fps, r + 12)} />
		</Stage>
	);
};

export const visuals = {RoadAndSky, RuleOffice, FlyZoneMap, SightLine, PrivacyView, FieldAndMatch};
