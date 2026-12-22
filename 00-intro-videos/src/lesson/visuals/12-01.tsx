import React from 'react';
import {Easing, interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Lesson} from '../types';
import lessonJson from '../../lessons/12-01.json';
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
 *   PyPanel (Python shell), Building, says (frame at which a phrase is spoken), answerAt (quiz reveal)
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

/* ================================ timing by phrase, code panel ================================ */

const spokenText = (t: string) => t.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1');
const weigh = (s: string) => {
	let n = 0;
	for (const c of s) n += /[.?!:]/.test(c) ? 6 : c === ',' ? 3 : 1;
	return n;
};
const place = (text: string, len: number, from: number) => (phrase: string) => {
	const t = spokenText(text);
	const i = t.toLowerCase().indexOf(phrase.toLowerCase());
	if (i < 0) throw new Error(`Cue "${phrase}" is not in: ${t}`);
	return from + (weigh(t.slice(0, i)) / Math.max(1, weigh(t))) * len;
};
/** Scene frame at which a quiz shows its answer. */
export const answerAt = (lesson: unknown, dur: number) => {
	const q = (lesson as Lesson).scenes.find((s) => s.kind === 'quiz');
	if (!q || q.kind !== 'quiz') return dur * 0.6;
	const cd = (q.seconds ?? 5) * 30;
	const a = weigh(spokenText(q.narration));
	const b = weigh(spokenText(q.reveal));
	return 25 + ((dur - cd - 81) * a) / (a + b) + cd + 8;
};
/** says(lesson, 'file/Visual', beat, beats)('phrase as spoken') = frame when the phrase starts. */
export const says = (lesson: unknown, visual: string, beat: number, beats: {dur: number}[]) => {
	const dur = beats[beat].dur;
	for (const s of (lesson as Lesson).scenes) {
		if (s.kind === 'show' && s.visual === visual) return place(s.beats[beat].narration, Math.max(30, dur - 18), 6);
		if ('picture' in s && s.picture?.visual === visual) {
			if (s.kind === 'hook') return place(s.narration, dur - 65, 20);
			if (s.kind === 'try') return place(s.narration, dur - 50 - s.seconds * 30, 15);
			if (s.kind === 'quiz') return place(s.narration, answerAt(lesson, dur) - 31 - (s.seconds ?? 5) * 30, 15);
		}
	}
	throw new Error(`No scene uses ${visual}`);
};

/** Python shell panel. lines: [text, frame, kind]; 'in' lines are typed after >>>, 'out' lines pop in blue. */
export const PyPanel: React.FC<{x: number; y: number; w: number; f: number; lines: [string, number, 'in' | 'out'][]; size?: number; h?: number}> = ({x, y, w, f, lines, size = 38, h}) => {
	const rh = size * 1.45;
	return (
		<g transform={`translate(${x} ${y})`}>
			<rect width={w} height={h ?? 62 + lines.length * rh + 16} rx={20} fill="#1E2723" />
			<rect width={w} height={48} rx={20} fill="#33413B" /><rect y={26} width={w} height={22} fill="#33413B" />
			{['#FF5B4D', '#F2B632', '#7FE08A'].map((c, i) => <circle key={c} cx={30 + i * 30} cy={24} r={9} fill={c} />)}
			<text x={w - 24} y={34} fontSize={28} fontWeight={700} textAnchor="end" fill="#C9D6D0">Python</text>
			{lines.map(([t, a, kind], i) => {
				const n = kind === 'in' ? Math.floor(linear(f, a, a + t.length * 1.1) * t.length) : t.length;
				if (f < a) return null;
				return (
					<text key={i} x={26} y={62 + (i + 0.72) * rh} fontSize={size} fontWeight={700} fontFamily={mono} fill={kind === 'in' ? '#F4F7F5' : '#8FD0FF'} style={{whiteSpace: 'pre'}} opacity={kind === 'in' ? 1 : appear(f, a, 8)}>
						{kind === 'in' ? <tspan fill="#F2B632">{'>>> '}</tspan> : null}{t.slice(0, n)}
					</text>
				);
			})}
		</g>
	);
};

/** Building with windows; x = centre, y = ground. */
export const Building: React.FC<{x: number; y: number; w?: number; h?: number; wall?: string; glass?: string}> = ({x, y, w = 200, h = 300, wall = '#C9B8A4', glass = '#A9D3EA'}) => {
	const cols = Math.max(1, Math.floor((w - 20) / 58));
	const rows = Math.max(1, Math.floor((h - 60) / 66));
	const gx = (w - cols * 36) / (cols + 1);
	return (
		<g transform={`translate(${x - w / 2} ${y - h})`}>
			<rect width={w} height={h} fill={wall} stroke="#6F6254" strokeWidth={6} /><rect x={-8} y={-10} width={w + 16} height={18} fill="#6F6254" />
			{Array.from({length: rows * cols}).map((_, i) => <rect key={i} x={gx + (i % cols) * (36 + gx)} y={28 + Math.floor(i / cols) * 66} width={36} height={42} fill={glass} stroke="#6F6254" strokeWidth={4} />)}
			<rect x={w / 2 - 19} y={h - 52} width={38} height={52} fill="#6B4A33" />
		</g>
	);
};

/* ================================ 12.1 ================================ */

/* hook: a falling drone, worked out in Python */
export const FallSpeed: Visual = ({beatFrame: f, beats}) => {
	const cue = says(lessonJson, '12-01/FallSpeed', 0, beats);
	const drop = cue('It falls');
	const py = cue('How fast');
	const p = linear(f, drop, py + 20);
	const hit = p >= 1;
	const dy = mix(74, 402, p * p); // constant acceleration
	return (
		<Stage w={760} h={460}>
			<rect width={210} height={460} rx={24} fill="#D9EDF9" /><path d="M 0 418 H 210 V 436 Q 210 460 186 460 H 24 Q 0 460 0 436 Z" fill="#9AA5A0" />
			<path d="M 176 60 V 418 M 162 60 H 190 M 162 418 H 190" stroke={BLUE} strokeWidth={6} />
			<g transform="translate(168 240) rotate(-90)"><rect x={-54} y={-26} width={108} height={46} rx={10} fill="white" /><Txt x={0} y={12} size={40} color={BLUE}>50 m</Txt></g>
			<DroneSide x={86} y={dy} s={0.36} f={f} still={f > drop} tilt={p > 0 ? p * 24 : 0} />
			<Txt x={86} y={34} size={34}>1 kg</Txt>
			{hit ? <path d="M 30 420 l -16 -26 M 60 408 l -4 -30 M 122 408 l 6 -30 M 146 420 l 16 -26" stroke={colors.bad} strokeWidth={8} strokeLinecap="round" opacity={1 - linear(f, py + 40, py + 70)} /> : null}
			<PyPanel x={234} y={0} w={526} h={300} size={28} f={f} lines={[
				['v = (2 * 9.8 * 50) ** 0.5', py - 8, 'in'],
				['round(v, 1)', cue('Python says') - 14, 'in'],
				['31.3', cue('thirty-one'), 'out'],
				['round(v * 3.6)', cue('That is about') - 6, 'in'],
				['113', cue('one hundred and'), 'out'],
			]} />
			<g opacity={appear(f, cue('thirty-one'))}><Txt x={360} y={392} size={52} color={BLUE}>31.3 m/s</Txt></g>
			<g opacity={appear(f, cue('one hundred and'))}><Txt x={620} y={392} size={52} color={colors.bad}>113 km/h</Txt></g>
			<Txt x={497} y={446} size={34} w={700} color={colors.muted} o={appear(f, cue('Air resistance'))}>before air resistance</Txt>
		</Stage>
	);
};

/* airspace: shared, controlled, with a height limit */
const Office: React.FC<{x: number; y: number; s?: number; f: number; sign: number}> = ({x, y, s = 1, f, sign}) => {
	const topic = useTopic();
	const wave = (k: number) => Math.sin(f / 7 + k) * 8;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<rect x={-430} y={-16} width={860} height={34} rx={8} fill="#CDBF9F" />
			<rect x={-390} y={-280} width={780} height={264} fill="#F5E7C8" stroke="#A98F5F" strokeWidth={6} />
			<path d="M -420 -280 L 0 -415 L 420 -280 Z" fill="#E3CC9A" stroke="#A98F5F" strokeWidth={6} strokeLinejoin="round" />
			{[-330, -205, 205, 330].map((cx) => <rect key={cx} x={cx - 21} y={-166} width={42} height={150} fill="white" stroke="#A98F5F" strokeWidth={5} />)}
			<rect x={-62} y={-146} width={124} height={130} rx={8} fill="#8A5B34" /><circle cx={38} cy={-78} r={7} fill={YEL} />
			<line x1={0} x2={0} y1={-415} y2={-562} stroke="#6B6B6B" strokeWidth={9} />
			<path d={`M 4 -560 Q 50 ${-572 + wave(0)} 95 ${-556 + wave(1)} T 190 ${-556 + wave(2)} L 190 ${-476 + wave(2)} Q 140 ${-462 + wave(1.6)} 95 ${-476 + wave(1)} T 4 -480 Z`} fill="#5DB4E8" stroke="#2F7FB0" strokeWidth={4} />
			<g opacity={sign}><rect x={-352} y={-268} width={704} height={86} rx={14} fill={topic.accent} /><text y={-210} fontSize={52} fontWeight={800} fill="white" textAnchor="middle">Civil aviation authority</text></g>
		</g>
	);
};
export const Airspace: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = says(lessonJson, '12-01/Airspace', beat, beats);
	const D = beats[beat].dur;
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	if (beat === 1) {
		const site = cue('Find its name');
		const line = tween(f, site, site + 36);
		return (
			<Stage>
				<Office x={520} y={600} f={f} sign={tween(f, cue('the civil'), cue('the civil') + 14)} />
				<g opacity={appear(f, site - 8)}>
					<rect x={1040} y={70} width={620} height={220} rx={24} fill="white" stroke={topic.accent} strokeWidth={6} />
					<Txt x={1350} y={134} size={42} color={colors.muted}>Its name in our country:</Txt>
					<line x1={1090} x2={mix(1090, 1610, line)} y1={236} y2={236} stroke={BLUE} strokeWidth={8} strokeLinecap="round" />
					<Em x={mix(1090, 1610, line) + 20} y={200} size={76} flip>✏️</Em>
				</g>
				<g transform={`translate(1350 460) scale(${p(cue('website'))})`}>
					<rect x={-310} y={-120} width={620} height={240} rx={24} fill="white" stroke={topic.accent} strokeWidth={6} /><rect x={-310} y={-120} width={620} height={58} rx={24} fill={topic.accent} />
					<rect x={-240} y={-108} width={480} height={34} rx={17} fill="white" />
					<Em x={-220} y={30} size={110}>🌐</Em><Txt x={-140} y={18} size={44} anchor="start">Its official website</Txt><Txt x={-140} y={72} size={38} anchor="start" w={600} color={colors.muted}>the rules for today</Txt>
				</g>
			</Stage>
		);
	}
	const first = beat === 0;
	const Y = (m: number) => 560 - m * 1.55;
	const lim = first ? 0 : tween(f, cue('height limit'), cue('height limit') + 24);
	const heli = first ? p(cue('helicopters')) : 1;
	const dr = first ? p(cue('and drones')) : 1;
	const port = first ? tween(f, cue('Near an airport'), cue('Near an airport') + 14) : 1;
	const land = first ? linear(f, cue('Near an airport'), D) : 0.35;
	const climb = first ? 0 : tween(f, 10, cue('height limit') + 20);
	return (
		<Stage>
			<clipPath id="airsp"><rect width={1700} height={636} rx={30} /></clipPath>
			<g clipPath="url(#airsp)">
				<rect width={1700} height={636} fill="#D3E9F7" /><rect y={Y(120)} width={1700} height={400} fill="#E6F4FB" />
				<rect y={560} width={1700} height={80} fill="#BFD99A" />
				{[[330, 130, 150], [470, 170, 100], [600, 120, 190]].map(([x, w, h]) => <Building key={x} x={x} y={562} w={w} h={h} />)}
				<g opacity={port}><rect x={1200} y={566} width={470} height={26} fill="#777C7E" /><path d="M 1220 579 H 1660" stroke="white" strokeWidth={6} strokeDasharray="30 20" /></g>
				<path d="M 1050 200 L 1500 545" stroke={colors.bad} strokeWidth={7} strokeDasharray="4 18" strokeLinecap="round" opacity={port} />
				<Em x={mix(1050, 1470, land)} y={mix(200, 520, land)} size={110} r={82} o={port}>✈️</Em>
				<Em x={mix(200, 1250, linear(f, 0, D))} y={62} size={120} r={45} o={first ? 1 : 0}>✈️</Em>
				<g transform={`translate(${800 + Math.sin(f / 30) * 20} 190) scale(${heli})`}><Em x={0} y={0} size={120}>🚁</Em></g>
				<g transform={`translate(850 ${first ? 420 : mix(500, Y(120) + 64, climb)}) scale(${dr})`}><DroneSide x={0} y={0} s={0.5} f={f} /></g>
				<Pill x={1090} y={596} text="Airport" size={36} o={port} />
				{lim > 0 ? <><path d={`M 0 ${Y(120)} H ${1700 * lim}`} stroke={colors.bad} strokeWidth={9} strokeDasharray="34 18" /><g opacity={lim}><Pill x={280} y={Y(120) - 46} text="about 120 m" size={50} color={BLUE} /></g></> : null}
			</g>
			<rect width={1700} height={636} rx={30} fill="none" stroke="#9BB9CC" strokeWidth={6} />
			{first ? <><Pill x={1090} y={190} text="Helicopters" size={40} s={p(cue('helicopters'))} /><Pill x={170} y={60} text="Aeroplanes" size={40} s={p(cue('Aeroplanes'))} /><Pill x={1040} y={430} text="Drones" size={40} s={p(cue('and drones'))} /><Pill x={1450} y={300} text="low here!" size={44} color={colors.bad} s={p(cue('aeroplanes fly'))} /></>
				: <><Pill x={850} y={70} text="Some countries are different" size={48} s={p(cue('Some countries'))} /><Pill x={850} y={520} text="Check your own authority" size={60} bg={YEL} stroke="#B07A06" s={p(cue('So check'))} /></>}
		</Stage>
	);
};

/* registration */
export const BeforeYouFly: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = says(lessonJson, '12-01/BeforeYouFly', 0, beats);
	const rows: [string, number][] = [['Register yourself?', cue('yourself')], ['Register the drone?', cue('or the drone')], ['Pilot certificate?', cue('or get a pilot')]];
	return (
		<Stage>
			<g transform={`translate(0 ${(1 - pop(f, fps, 2)) * 60})`}>
				<rect x={210} y={36} width={1280} height={470} rx={36} fill="white" stroke={topic.accent} strokeWidth={8} />
				<rect x={210} y={36} width={1280} height={92} rx={36} fill={topic.accent} /><rect x={210} y={90} width={1280} height={40} fill={topic.accent} />
				<Txt x={850} y={102} size={50} color="white">Before you fly</Txt>
				<rect x={262} y={166} width={400} height={302} rx={26} fill={topic.soft} />
				<DroneTop x={462} y={317} s={0.68} f={f} still />
			</g>
			{rows.map(([t, a], i) => (
				<g key={t} opacity={mix(0.3, 1, appear(f, a - 6))}>
					<rect x={740} y={181 + i * 110} width={68} height={68} rx={12} fill={f >= a ? '#FFF3C9' : 'white'} stroke={colors.ink} strokeWidth={7} />
					{f >= a ? <Txt x={774} y={233 + i * 110} size={52} color={BLUE}>?</Txt> : null}
					<Txt x={850} y={233 + i * 110} size={56} anchor="start">{t}</Txt>
				</g>
			))}
			<Pill x={850} y={584} text="Check what your country asks" size={50} bg={YEL} stroke="#B07A06" s={f >= cue('Check what') ? pop(f, fps, cue('Check what')) : 0} />
		</Stage>
	);
};

/* the no-fly map */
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
export const TownGround: React.FC<{f: number; labels?: boolean}> = ({f, labels = true}) => (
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
		<g><rect x={1230} y={400} width={400} height={210} rx={14} fill="#D9C7A3" stroke="#9A8763" strokeWidth={5} />{[[1290, 445], [1400, 440], [1540, 450], [1300, 565], [1560, 565]].map(([a, b]) => <rect key={`${a}${b}`} x={a - 36} y={b - 22} width={72} height={44} fill="#B9BEC0" stroke="#7D8588" strokeWidth={5} />)}<path d="M 1470 430 V 590 M 1420 570 H 1560" stroke="#E0A512" strokeWidth={10} strokeLinecap="round" /></g>
		{[[1390, 140, 480, 200]].map(([cx, cy, w, h], k) => <g key={k}><rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={14} fill="#A9CC6E" stroke="#7FA548" strokeWidth={5} />{[0, 1, 2, 3, 4].map((r) => <path key={r} d={`M ${cx - w / 2 + 20} ${cy - h / 2 + 26 + r * (h - 52) / 4} H ${cx + w / 2 - 20}`} stroke="#5F9440" strokeWidth={15} strokeDasharray="13 11" />)}</g>)}
		{/* houses and school */}
		{[[1070, 210], [1090, 90], [1120, 420], [505, 500]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><rect x={-30} y={-26} width={60} height={52} fill="#B5633A" stroke="#7D3E20" strokeWidth={4} /><path d="M -30 0 H 30" stroke="#7D3E20" strokeWidth={4} /></g>)}
		<g transform="translate(545 212)"><rect x={-62} y={-30} width={124} height={58} fill="#4E86C6" stroke="#2F5C8E" strokeWidth={5} /><path d="M -62 -1 H 62" stroke="#2F5C8E" strokeWidth={4} /></g>
		{labels ? <TownTags /> : null}
	</g>
);
const TownTags: React.FC = () => <><Tag x={265} y={248} t="Airstrip" /><Tag x={860} y={262} t="Power station" /><Tag x={290} y={606} t="Market" /><Tag x={870} y={610} t="Football match" /><Tag x={1390} y={140} t="Open field" /><Tag x={1430} y={505} t="Building site" /><Tag x={545} y={276} t="School" /></>;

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
				<TownGround f={f} labels={false} />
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
			<TownGround f={f + beats[beat].from} labels={false} />
			<RedZone x={265} y={160} r={150} p={z(0, 1)} f={f} />
			<RedZone x={860} y={155} r={146} p={z(1, 0)} f={f} />
			<RedZone x={290} y={502} r={146} p={z(2, 1)} f={f} />
			<RedZone x={870} y={505} r={158} p={z(2, 2)} f={f} />
			<TownTags />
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
export const SightLine: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = says(lessonJson, '12-01/SightLine', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const pilot = (nod: number) => <Person x={210} y={590} s={1} view="side" armR={[40, 48]} armL={[30, 60]} nod={nod} hold={<HeldController x={82} y={-206} />} />;
	const cone = (dx: number, dy: number, tipX: number, col: string) => {
		const ang = Math.atan2(dy - 292, dx - 250);
		const R = (tipX - 250) / Math.cos(ang);
		return <path d={`M 250 292 L ${250 + R * Math.cos(ang - 0.13)} ${292 + R * Math.sin(ang - 0.13)} L ${250 + R * Math.cos(ang + 0.13)} ${292 + R * Math.sin(ang + 0.13)} Z`} fill={col} opacity={0.42} />;
	};
	if (beat === 0) {
		const eyes = cue('your own eyes');
		const ph = cue('not only');
		const dx = 1000 + Math.sin(f / 25) * 60;
		const dy = 220 + Math.sin(f / 11) * 6;
		return (
			<Stage>
				<Sky ground={90} />{f >= eyes - 6 ? cone(dx, dy, dx + 60, YEL) : null}
				<DroneSide x={dx} y={dy} s={0.6} f={f} />{pilot(-8)}
				<Mark x={dx} y={dy - 108} ok r={46} s={p(eyes + 8)} />
				<g transform={`translate(1410 420) rotate(5) scale(${p(ph)})`}>
					<rect x={-170} y={-95} width={340} height={190} rx={26} fill="#222B27" /><rect x={-150} y={-78} width={300} height={156} rx={10} fill="#9FD3EE" /><path d="M -150 50 h 300 v 28 h -300 Z" fill="#A9CC7C" /><DroneSide x={0} y={-10} s={0.34} f={f} /><Mark x={170} y={-90} ok={false} r={40} />
				</g>
				<Txt x={1410} y={590} size={44} color={colors.bad} o={appear(f, ph)}>Not only the screen</Txt>
				<Pill x={740} y={575} text="Visual line of sight" size={62} bg={YEL} stroke="#B07A06" s={p(cue('visual line'))} />
			</Stage>
		);
	}
	if (beat === 1) {
		const own = cue('With your own');
		const dist = cue('judge');
		const oth = cue('and you see');
		const right = tween(f, own - 8, own + 8);
		return (
			<Stage>
				<g opacity={mix(1, 0.75, right)}>
					<Txt x={330} y={44} size={46} color={topic.accent}>The camera sees</Txt>
					<rect x={20} y={76} width={620} height={440} rx={40} fill="#222B27" /><clipPath id="cams"><rect x={48} y={104} width={564} height={384} rx={16} /></clipPath>
					<g clipPath="url(#cams)"><rect x={48} y={104} width={564} height={384} fill="#CFE6F4" /><rect x={48} y={420} width={564} height={70} fill="#BFD99A" /><Building x={330} y={430} w={190} h={210} /><path d="M 270 296 h 120 M 330 236 v 120" stroke="white" strokeWidth={5} opacity={0.8} /></g>
					<Txt x={330} y={584} size={44} color={colors.muted}>only what is in front</Txt>
				</g>
				<g opacity={right}>
					<Txt x={1190} y={44} size={46} color={topic.accent}>You see</Txt>
					<rect x={690} y={76} width={1000} height={440} rx={30} fill="#D9EDF9" /><rect x={690} y={456} width={1000} height={60} fill="#BFD99A" />
					<Person x={760} y={496} s={0.68} view="side" armR={[40, 48]} armL={[30, 60]} nod={-8} hold={<HeldController x={82} y={-206} />} />
					<DroneSide x={1170} y={300 + Math.sin(f / 10) * 4} s={0.42} f={f} />
					<Building x={1460} y={460} w={150} h={210} />
					<g opacity={appear(f, dist)}><Arr x1={1250} y1={300} x2={1378} y2={300} color={BLUE} w={9} /><Arr x1={1378} y1={300} x2={1250} y2={300} color={BLUE} w={9} /><Txt x={1314} y={270} size={38} color={BLUE}>distance</Txt></g>
					<Em x={mix(1720, 1060, tween(f, oth, oth + 60))} y={150} size={120} o={appear(f, oth)}>🚁</Em>
					<Txt x={1190} y={584} size={44} color={colors.good} o={appear(f, oth)}>distance, aircraft and people</Txt>
				</g>
			</Stage>
		);
	}
	// behind the building, then back
	const lost = cue('behind a building');
	const bk = cue('Bring it');
	const hide = tween(f, 0, lost + 24);
	const back = tween(f, bk, bk + 40);
	const hidden = hide > 0.8 && back < 0.35;
	const dx = mix(mix(860, 1330, hide), 900, back) + Math.sin(f / 25) * 8;
	const dy = mix(mix(210, 350, hide), 200, back) + Math.sin(f / 11) * 6;
	return (
		<Stage>
			<Sky ground={90} />
			{cone(dx, dy, hidden ? 1190 : dx + 60, hidden ? colors.bad : YEL)}
			<DroneSide x={dx} y={dy} s={0.5} f={f} tilt={hide < 1 ? 6 * Math.sin(hide * Math.PI) : -7 * Math.sin(back * Math.PI)} />
			<Building x={1330} y={575} w={270} h={410} />
			{pilot(hidden ? 0 : -8)}
			<Mark x={1330} y={90} ok={false} r={56} s={hidden ? p(lost + 18) : 0} />
			<Pill x={760} y={560} text={f < bk ? 'You lose all of that' : 'Bring it back at once'} size={56} bg={f < bk ? colors.bad : YEL} color={f < bk ? 'white' : colors.ink} stroke={f < bk ? 'white' : '#B07A06'} s={f < bk ? p(cue('you lose')) : p(bk)} />
			<Mark x={dx} y={dy - 98} ok r={46} s={p(bk + 38)} />
		</Stage>
	);
};

/* privacy: data and consent */
export const PrivacyView: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = says(lessonJson, '12-01/PrivacyView', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const go = beat < 2 ? 0 : tween(f, cue('Point the') - 6, cue('Point the') + 34);
	const dx = mix(690, 1010, go);
	const dy = 118 + Math.sin(f / 12) * 6;
	const look = mix(147, 90, go);
	const ray = (d: number, l: number) => `${dx + Math.cos((d * Math.PI) / 180) * l} ${dy + 34 + Math.sin((d * Math.PI) / 180) * l}`;
	const L = mix(500, 400, go);
	const film = beat === 0 ? tween(f, 6, 26) : 1;
	const yes = beat === 1 ? cue('says yes') : 0;
	const card = (x: number, y: number, s: number, head: string, rows: [string, string][]) => (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<rect x={-300} y={-150} width={600} height={300} rx={26} fill="white" stroke={topic.accent} strokeWidth={6} /><Txt x={0} y={-88} size={46} color={topic.accent}>{head}</Txt>
			{rows.map(([e, t], i) => <g key={t}><Em x={-235} y={-28 + i * 66} size={48}>{e}</Em><Txt x={-190} y={-14 + i * 66} size={42} anchor="start">{t}</Txt></g>)}
		</g>
	);
	return (
		<Stage>
			<Sky ground={92} />
			<Building x={215} y={560} w={250} h={250} wall="#E2C9A2" />
			<Person x={410} y={582} s={0.72} shirt="#8E3FB0" armR={beat === 0 && f > cue('A video') ? [150, 20] : [14, 0]} mouth={beat === 0 ? 'sad' : 'smile'} />
			<Person x={510} y={584} s={0.6} shirt="#2C82C9" />
			<rect x={586} y={400} width={44} height={178} fill="#C8906A" stroke="#8C5B3A" strokeWidth={5} />
			<path d={`M ${dx} ${dy + 34} L ${ray(look - 17, L)} L ${ray(look + 17, L)} Z`} fill={go > 0.6 ? colors.good : colors.bad} opacity={0.24 * film} />
			<DroneSide x={dx} y={dy} s={0.56} f={f} view="back" tilt={go > 0 && go < 1 ? 8 : 0}>
				<g transform={`translate(0 46) rotate(${look - 90})`}><rect x={-24} y={-14} width={48} height={36} rx={8} fill="#16211C" /><circle cy={26} r={18} fill="#16211C" stroke="#9FC3E8" strokeWidth={6} /></g>
			</DroneSide>
			{beat === 0 ? <>
				{[[410, 390, 60], [510, 423, 50]].map(([x, y, r]) => <rect key={x} x={x - r / 1.4} y={y - r / 1.4} width={r * 1.4} height={r * 1.4} fill="none" stroke={colors.bad} strokeWidth={7} opacity={appear(f, 30)} />)}
				<circle cx={840} cy={66} r={15} fill={Math.floor(f / 14) % 2 ? colors.bad : '#E8A59E'} /><Txt x={866} y={82} size={46} anchor="start" color={colors.bad}>recording</Txt>
				{card(1310, 330, p(cue('A video')), 'Personal data', [['🧑🏾', 'who was there'], ['📍', 'where'], ['🕒', 'when']])}
			</> : null}
			{beat === 1 ? <>
				{card(1310, 200, p(cue('Consent')), 'Consent', [['💬', 'the person knows'], ['✅', 'the person says yes']])}
				<Bubble x={300} y={235} w={330} text="Yes, you can" size={44} s={p(yes) * (1 - linear(f, cue('So never') - 8, cue('So never')))} tail={[405, 350]} color={colors.good} />
				<Mark x={215} y={430} ok={false} r={76} s={p(cue('or homes'))} /><Mark x={460} y={270} ok={false} r={58} s={p(cue('So never'))} />
				<Pill x={1230} y={590} text="No permission = no filming" size={54} bg={colors.bad} color="white" stroke="white" s={p(cue('without permission'))} />
			</> : null}
			{beat === 2 ? <>
				<g opacity={1 - go}>{card(1310, 330, p(6), 'The video files', [['🔒', 'who keeps them?'], ['🗑️', 'delete the rest']])}</g>
				<g opacity={go}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${860 + i * 150} 548)`}><path d="M -66 0 L -40 -76 H 74 L 48 0 Z" fill="#23497D" stroke="#C9D6E2" strokeWidth={6} /><path d="M -53 -38 H 61 M -10 0 L 16 -76" stroke="#C9D6E2" strokeWidth={4} /></g>)}<Txt x={1010} y={606} size={40}>the job: solar panels</Txt></g>
				<Mark x={1010} y={400} ok r={48} s={p(cue('Point the') + 36)} />
				<g transform={`translate(${(1 - tween(f, cue('ask the') - 8, cue('ask the') + 10)) * 140} 0)`} opacity={tween(f, cue('ask the') - 8, cue('ask the') + 10)}>
					<Person x={1580} y={592} s={0.85} view="side" flip shirt="#3E9B57" armR={[20, 0]} /><Person x={1370} y={592} s={0.85} view="side" armR={[70, 30]} />
					<Bubble x={1360} y={215} w={390} text="May I fly here?" size={44} s={p(cue('ask the') + 4)} tail={[1380, 322]} color={BLUE} />
					<Bubble x={1600} y={95} w={170} text="Yes" size={46} s={p(cue('ask the') + 40)} tail={[1590, 310]} color={colors.good} />
				</g>
			</> : null}
		</Stage>
	);
};

/* risk assessment */
export const RiskTable: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = says(lessonJson, '12-01/RiskTable', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const X = [20, 470, 790, 1110, 1680];
	const heads = ['What can go wrong?', 'How likely?', 'How bad?', 'What reduces it?'];
	const ha = beat === 0 ? [cue('What can'), cue('How likely'), cue('How bad'), cue('What will')] : [-20, -20, -20, -20];
	const cell = (c: number, y: number, a: number, lines: string[], fill = 'white', col = colors.ink) => {
		const s = p(a);
		return s > 0 ? <g transform={`translate(${(X[c] + X[c + 1]) / 2} ${y}) scale(${s})`}><rect x={-(X[c + 1] - X[c]) / 2 + 8} y={-74} width={X[c + 1] - X[c] - 16} height={148} rx={18} fill={fill} stroke="#CFC4AE" strokeWidth={4} />{lines.map((t, i) => <Txt key={t} x={0} y={14 + (i - (lines.length - 1) / 2) * 52} size={42} color={col}>{t}</Txt>)}</g> : null;
	};
	const b1 = (q: string) => (beat > 1 ? -20 : beat === 1 ? cue(q) : 1e6);
	const b2 = (q: string) => (beat > 2 ? -20 : beat === 2 ? cue(q) : 1e6);
	return (
		<Stage>
			<rect y={10} width={1700} height={beat === 3 ? 292 : 300} rx={26} fill={topic.soft} opacity={0.7} />
			{heads.map((h, i) => <g key={h} transform={`translate(${(X[i] + X[i + 1]) / 2} 66) scale(${p(ha[i])})`}><rect x={-(X[i + 1] - X[i]) / 2 + 8} y={-42} width={X[i + 1] - X[i] - 16} height={84} rx={18} fill={topic.accent} /><Txt x={0} y={14} size={42} color="white">{h}</Txt></g>)}
			{cell(0, 208, b1('a propeller breaks'), ['A propeller breaks:', 'the drone falls'])}
			{cell(1, 208, b1('Not often'), ['Low'], '#E3F3EA', colors.good)}
			{cell(2, 208, b1('Very bad'), ['Very high'], '#FBE1DC', colors.bad)}
			{cell(3, 208, b2('inspect'), ['Inspect the propellers.', 'Nobody under the drone.'], '#FFF3C9')}
			{beat === 0 ? <Em x={850} y={430} size={190} s={p(8)}>📋</Em> : null}
			{beat === 1 ? (() => {
				const br = cue('a propeller breaks');
				const fall = tween(f, br + 10, br + 44);
				const pe = p(cue('if people'));
				return <g><rect y={590} width={1700} height={40} rx={14} fill="#BFD99A" /><DroneSide x={600} y={mix(390, 556, fall * fall)} s={0.55} f={f} still={f > br} tilt={fall * 32} />{f > br ? <path d={`M 700 ${360 + fall * 40} l 40 -30`} stroke={colors.bad} strokeWidth={12} strokeLinecap="round" /> : null}
					<g transform={`translate(1000 0) scale(1)`} opacity={Math.min(1, pe)}>{[0, 1, 2].map((i) => <Person key={i} x={i * 100} y={596} s={0.7} shirt={['#2C82C9', '#8E3FB0', '#3E9B57'][i]} mouth="open" />)}</g></g>;
			})() : null}
			{beat === 2 ? (() => {
				const ins = cue('inspect');
				const keep = tween(f, cue('keep everybody'), cue('keep everybody') + 40);
				return <g><rect y={590} width={1700} height={40} rx={14} fill="#BFD99A" />
					<g transform="translate(420 470)"><Prop angle={0} r={170} still color="#6F8F88" /><circle r={18} fill="#33413B" /><g transform={`translate(${Math.sin((f - ins) / 16) * 120} 0)`} opacity={appear(f, ins)}><circle r={52} fill="#BFE3F7" opacity={0.35} /><circle r={52} fill="none" stroke={colors.ink} strokeWidth={10} /><path d="M 38 38 L 78 78" stroke="#8A5B34" strokeWidth={18} strokeLinecap="round" /></g></g>
					<DroneSide x={1080} y={385} s={0.5} f={f} /><path d="M 1080 420 L 930 590 H 1230 Z" fill={colors.bad} opacity={0.22} />
					{[0, 1, 2].map((i) => <Person key={i} x={1010 + i * 70 + keep * (330 + i * 30)} y={596} s={0.6} view="side" shirt={['#2C82C9', '#8E3FB0', '#3E9B57'][i]} walk={keep > 0 && keep < 1 ? f / 3 : 0} />)}
				</g>;
			})() : null}
			{beat === 3 ? <>
				<g transform={`translate(520 470) scale(${p(cue('go, or'))})`}><rect x={-250} y={-105} width={500} height={210} rx={40} fill={colors.good} /><Txt x={0} y={42} size={120} color="white">GO</Txt></g>
				<g transform={`translate(1180 470) scale(${p(cue('no-go')) * (f > cue('the answer is') ? 1.06 + 0.02 * Math.sin(f / 5) : 1)})`}><rect x={-310} y={-105} width={620} height={210} rx={40} fill={colors.bad} /><Txt x={0} y={42} size={120} color="white">NO-GO</Txt></g>
				<Txt x={850} y={630} size={46} color={colors.bad} o={appear(f, cue('If one'))}>One answer is not safe = no-go</Txt>
			</> : null}
		</Stage>
	);
};

/* quiz: a roof job beside a match */
export const RoofAndMatch: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const r = answerAt(lessonJson, beats[0].dur);
	const on = f >= r ? pop(f, fps, r) : 0;
	return (
		<Stage w={1500} h={240}>
			<rect width={730} height={240} rx={22} fill="#D9EDF9" /><rect y={206} width={730} height={34} fill="#BFD99A" />
			<Building x={450} y={210} w={440} h={120} /><path d="M 222 92 L 270 44 H 630 L 678 92 Z" fill="#8E9A9F" stroke="#5F6E67" strokeWidth={6} />
			<DroneSide x={110} y={82 + Math.sin(f / 10) * 4} s={0.4} f={f} />
			<rect x={770} width={730} height={240} rx={22} fill="#6DB35A" stroke="white" strokeWidth={6} /><path d="M 1135 0 V 240" stroke="white" strokeWidth={5} /><circle cx={1135} cy={120} r={50} fill="none" stroke="white" strokeWidth={5} />
			{Array.from({length: 24}).map((_, i) => <circle key={i} cx={790 + i * 30} cy={i % 2 ? 18 : 224} r={13} fill={['#6B4226', '#8A5B34', '#4A2C18'][i % 3]} stroke="white" strokeWidth={3} />)}
			<g transform="translate(-160 -330) scale(1.49 0.9)"><Players x={870} y={500} f={f} /></g>
			<rect x={770} width={730} height={240} rx={22} fill={colors.bad} opacity={0.3 * Math.min(1, on)} />
			<Pill x={1135} y={120} text="A crowd" size={58} bg={colors.bad} color="white" stroke="white" s={on} />
			<Pill x={450} y={150} text="Wait" size={50} bg={YEL} stroke="#B07A06" s={f >= r + 12 ? pop(f, fps, r + 12) : 0} />
		</Stage>
	);
};

export const visuals = {FallSpeed, Airspace, BeforeYouFly, FlyZoneMap, SightLine, PrivacyView, RiskTable, RoofAndMatch};
