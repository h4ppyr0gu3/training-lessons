import React from 'react';
import {interpolate as rawInterpolate} from 'remotion';
import {colors, font, mono, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {DARK, Emo, G, GOLD, GREY, NetLaptop, Pill, Stage, Txt, popAt} from './7-01';
import {clamp, cueClock, ease, hookCue, lerp} from './6-01';
import {quizReveal} from './7-05';
import lessonJson from '../../lessons/9-01.json';

/* ==================================================================== */
/* DOCKER KIT (exported; used by 9-02 .. 9-07)                           */
/*                                                                      */
/* All SVG: put it inside <Stage> (from 7-01, 1700 x 620). (x, y) is     */
/* the CENTRE and s the scale, unless a comment says otherwise.          */
/*  <SteelBox name color light open>   CONTAINER: steel box, 300 x 170.   */
/*      light 'run' = green lamp blinks, 'stop' = grey lamp (use BOX.off  */
/*      as colour); open 0..1 swings the doors, children show inside.     */
/*  <ImageCard name>       IMAGE: blueprint of a box, 300 x 190           */
/*  <Stamp from to p>      a blueprint copy flies out and turns solid     */
/*  <Shelf x y w>          plank; y = its top edge                        */
/*  <Bin open/>            rubbish bin 150 x 180. Draw it AFTER the item  */
/*  binDrop(p, from, bin)  x, y, s, o of an item thrown into that bin     */
/*  <Ship> <Sea> <Lorry> <Crane>    y = deck / water / load bed / beam    */
/*  <Bubble>               speech bubble; <Sack> <Mandazi>                */
/* ==================================================================== */

/** interpolate that never fails when two events land on the same frame (voices of other lengths). */
const interpolate = (f: number, xs: number[], ys: number[], o: typeof clamp) => rawInterpolate(f, xs.reduce<number[]>((a, x) => [...a, a.length ? Math.max(x, a[a.length - 1] + 0.01) : x], []), ys, o);

export const BOX = {orange: '#C2571A', blue: '#1F5FA8', green: '#3F7F3A', teal: '#0F6E8C', purple: '#7A3E9D', off: '#8A938F'};

export type BoxProps = {
	x: number;
	y: number;
	w?: number;
	h?: number;
	s?: number;
	o?: number;
	r?: number;
	color?: string;
	name?: string;
	size?: number;
	code?: boolean;
	light?: 'run' | 'stop';
	f?: number;
	open?: number;
	glow?: number;
	children?: React.ReactNode;
};
/** A container: a steel shipping box with double doors. */
export const SteelBox: React.FC<BoxProps> = ({x, y, w = 300, h = 170, s, o, r, color = BOX.orange, name, size = 42, code = true, light, f = 0, open = 0, glow = 0, children}) => {
	const n = Math.max(3, Math.round(w / 2 / 25));
	const swing = 1 - 1.32 * open;
	const door = (side: number) => (
		<g transform={`translate(${(side * w) / 2} 0) scale(${-side * swing} 1)`}>
			<rect x={0} y={-h / 2} width={w / 2} height={h} fill={color} />
			{Array.from({length: n}).map((_, i) => (
				<rect key={i} x={((i + 0.3) * w) / 2 / n} y={-h / 2 + 12} width={w / 2 / n / 2.4} height={h - 24} fill="#000" opacity={0.16} />
			))}
			<rect x={w / 2 - 13} y={-h / 2 + 6} width={5} height={h - 12} rx={2} fill="#E9EDEB" opacity={0.85} />
			<rect x={w / 2 - 22} y={h * 0.2} width={22} height={9} rx={3} fill="#E9EDEB" />
			<rect x={2} y={-h / 2 + 2} width={w / 2 - 3} height={h - 4} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={4} />
		</g>
	);
	const wide = (name?.length ?? 0) * size * (code ? 0.557 : 0.56) + size * 0.7;
	const py = lerp(0, -h / 2, open);
	return (
		<G x={x} y={y} s={s} o={o} r={r}>
			{glow > 0.01 ? <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={18} fill={GOLD} opacity={0.6 * glow} /> : null}
			<rect x={-w / 2} y={-h / 2} width={w} height={h} fill={open > 0.01 ? '#FFF3D9' : color} />
			{open > 0.01 ? children : null}
			{door(-1)}
			{door(1)}
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill="none" stroke={color} strokeWidth={10} />
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill="none" stroke="#000" strokeOpacity={0.3} strokeWidth={10} />
			{[-1, 1].map((a) => [-1, 1].map((b) => <rect key={`${a}${b}`} x={(a * w) / 2 - 11} y={(b * h) / 2 - 9} width={22} height={18} rx={3} fill="#3B4540" />))}
			{light ? (
				<g transform={`translate(${w / 2 - 36} ${-h / 2 - 22})`}>
					<rect x={-7} y={4} width={14} height={18} fill="#3B4540" />
					{light === 'run' ? <circle r={30} fill="#3DDC6B" opacity={0.18 + 0.22 * (0.5 + 0.5 * Math.sin(f / 5))} /> : null}
					<circle r={16} fill={light === 'run' ? '#2FC45C' : '#A7AEAA'} stroke="#3B4540" strokeWidth={4} />
				</g>
			) : null}
			{name ? (
				<g transform={`translate(0 ${py})`}>
					<rect x={-wide / 2} y={-size * 0.72} width={wide} height={size * 1.44} rx={10} fill="white" stroke="#3B4540" strokeWidth={4} />
					<text textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={800} fontFamily={code ? mono : font} fill={colors.ink}>{name}</text>
				</g>
			) : null}
		</G>
	);
};

/** An image: the design (blueprint) of a box. It never runs, so it has no lamp. */
export const ImageCard: React.FC<{x: number; y: number; w?: number; h?: number; s?: number; o?: number; r?: number; name?: string; size?: number; glow?: number}> = ({x, y, w = 300, h = 190, s, o, r, name, size = 40, glow = 0}) => {
	const bw = w * 0.66;
	const bh = h * (name ? 0.44 : 0.56);
	const cy = name ? -h * 0.15 : 0;
	return (
		<G x={x} y={y} s={s} o={o} r={r}>
			{glow > 0.01 ? <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={18} fill={GOLD} opacity={0.6 * glow} /> : null}
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#1B5E93" stroke="white" strokeWidth={5} />
			<rect x={-w / 2 - 2} y={-h / 2 - 2} width={w + 4} height={h + 4} rx={9} fill="none" stroke="#123F63" strokeWidth={3} />
			<g stroke="white" strokeOpacity={0.17} strokeWidth={2}>
				{Array.from({length: 9}).map((_, i) => <path key={i} d={`M${-w / 2 + ((i + 1) * w) / 10} ${-h / 2 + 4} V${h / 2 - 4}`} />)}
				{Array.from({length: 5}).map((_, i) => <path key={i} d={`M${-w / 2 + 4} ${-h / 2 + ((i + 1) * h) / 6} H${w / 2 - 4}`} />)}
			</g>
			<g fill="none" stroke="white" strokeWidth={4} strokeDasharray="11 7">
				<rect x={-bw / 2} y={cy - bh / 2} width={bw} height={bh} />
				<path d={`M0 ${cy - bh / 2} V${cy + bh / 2} M${-bw / 4} ${cy - bh / 2} V${cy + bh / 2} M${bw / 4} ${cy - bh / 2} V${cy + bh / 2}`} />
			</g>
			{name ? <text textAnchor="middle" dominantBaseline="central" y={h / 2 - size * 0.72} fontSize={size} fontWeight={800} fontFamily={mono} fill="white">{name}</text> : null}
		</G>
	);
};

/** docker run: a copy of the blueprint leaves `from` and turns into a real box at `to` (p 0..1). */
export const Stamp: React.FC<{from: [number, number]; to: [number, number]; p: number; fromS?: number; toS?: number; box: Omit<BoxProps, 'x' | 'y' | 's'>; label?: string}> = ({from, to, p, fromS = 1, toS = 1, box, label}) => {
	if (p <= 0) return null;
	const m = ease(p, 0, 0.7);
	const x = lerp(from[0], to[0], m);
	const y = lerp(from[1], to[1], m) - Math.sin(m * Math.PI) * 50;
	const solid = ease(p, 0.62, 0.9);
	const s = lerp(fromS, toS, m) * (1 + 0.12 * Math.sin(Math.PI * ease(p, 0.7, 1)));
	return (
		<>
			<ImageCard x={x} y={y} s={s} o={Math.min(1, m * 8) * 0.8 * (1 - solid)} name={label} />
			<SteelBox {...box} x={x} y={y} s={s} o={solid} />
		</>
	);
};

export const Shelf: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
	<g transform={`translate(${x} ${y})`}>
		{[-1, 1].map((d) => <path key={d} d={`M${d * (w / 2 - 50)} 18 v46 l${-d * 40} -46 Z`} fill="#7C4A26" />)}
		<rect x={-w / 2} y={0} width={w} height={22} rx={6} fill="#A5673B" stroke="#7C4A26" strokeWidth={3} />
	</g>
);

export const Bin: React.FC<{x: number; y: number; s?: number; o?: number; open?: number}> = ({x, y, s, o, open = 0}) => (
	<G x={x} y={y} s={s} o={o}>
		<path d="M-62 -56 L-50 88 Q-49 94 -42 94 H42 Q49 94 50 88 L62 -56 Z" fill="#74808A" stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
		<path d="M-30 -36 L-24 74 M0 -36 V74 M30 -36 L24 74" stroke={DARK} strokeOpacity={0.45} strokeWidth={8} strokeLinecap="round" />
		<g transform={`rotate(${-62 * open} -70 -60)`}>
			<rect x={-74} y={-76} width={148} height={20} rx={8} fill="#5B6771" stroke={DARK} strokeWidth={5} />
			<rect x={-20} y={-90} width={40} height={14} rx={6} fill="#5B6771" stroke={DARK} strokeWidth={5} />
		</g>
	</G>
);
/** Position of something thrown into a bin at `bin`; p 0..1. Open the lid with ease(p, 0, 0.3) - ease(p, 0.85, 1). */
export const binDrop = (p: number, from: [number, number], bin: [number, number], s = 1) => {
	const a = ease(p, 0, 0.55);
	const b = ease(p, 0.55, 0.92);
	return {
		x: lerp(from[0], bin[0], a),
		y: lerp(lerp(from[1], bin[1] - 190, a) - Math.sin(a * Math.PI) * 40, bin[1] - 10, b),
		s: s * lerp(1, 0.32, ease(p, 0.05, 0.6)),
		r: 24 * a,
		o: 1 - ease(p, 0.82, 0.94),
	};
};
export const binLid = (p: number) => ease(p, 0.05, 0.3) - ease(p, 0.88, 1);

export const Sea: React.FC<{x?: number; y: number; w?: number; h?: number; f: number; o?: number}> = ({x = 0, y, w = 1700, h = 170, f, o = 0.86}) => {
	const pts = Array.from({length: 61}, (_, i) => `${x + (i * w) / 60},${y + Math.sin(i / 1.9 + f / 14) * 7}`).join(' L');
	return (
		<g opacity={o}>
			<path d={`M${pts} V${y + h} H${x} Z`} fill="#5AA6C4" />
			<path d={`M${x + 60} ${y + 45} q30 -14 60 0 t60 0 M${x + w * 0.45} ${y + 62} q30 -14 60 0 t60 0 M${x + w * 0.75} ${y + 40} q30 -14 60 0 t60 0`} fill="none" stroke="white" strokeOpacity={0.6} strokeWidth={6} strokeLinecap="round" />
		</g>
	);
};

/** A cargo ship, 1000 wide. (x, y) = middle of the deck. Free deck: x-330 .. x+470. */
export const Ship: React.FC<{x: number; y: number; s?: number; name?: string; f?: number; nameO?: number; color?: string}> = ({x, y, s = 1, name, f = 0, nameO = 1, color}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y + Math.sin(f / 22) * 3} s={s}>
			<rect x={-470} y={-118} width={120} height={120} fill="#F4F1E8" stroke={DARK} strokeWidth={5} />
			{[0, 1, 2].map((i) => <rect key={i} x={-458 + i * 36} y={-96} width={26} height={26} rx={4} fill="#A9CBE6" stroke={DARK} strokeWidth={3} />)}
			<rect x={-440} y={-176} width={44} height={60} fill={color ?? topic.accent} stroke={DARK} strokeWidth={5} />
			<path d="M-500 0 H500 L440 118 Q432 134 412 134 H-424 Q-446 134 -454 116 Z" fill={color ?? topic.accent} stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
			<path d="M-496 11 H496" stroke="white" strokeWidth={6} opacity={0.8} />
			{name ? <text x={20} y={43} textAnchor="middle" dominantBaseline="central" fontSize={46} fontWeight={800} fill="white" opacity={nameO}>{name}</text> : null}
		</G>
	);
};

/** A flat lorry driving right. (x, y) = middle of the load bed, top edge. Children ride on the bed. */
export const Lorry: React.FC<{x: number; y: number; s?: number; o?: number; flip?: boolean; roll?: number; children?: React.ReactNode}> = ({x, y, s = 1, o, flip, roll = 0, children}) => (
	<G x={x} y={y} s={s} o={o}>
		<g transform={flip ? 'scale(-1 1)' : undefined}>
			<rect x={-155} y={0} width={320} height={20} rx={5} fill="#4B5963" />
			<path d="M168 28 V-78 Q168 -92 182 -92 H226 Q238 -92 243 -80 L262 -30 Q270 -26 270 -14 V28 Z" fill="#D9A21B" stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
			<path d="M200 -74 H226 L240 -32 H200 Z" fill="#A9CBE6" stroke={DARK} strokeWidth={4} />
			{[-110, -52, 218].map((c) => (
				<g key={c} transform={`translate(${c} 34) rotate(${roll})`}>
					<circle r={26} fill={DARK} />
					<circle r={11} fill={GREY} />
					<path d="M-8 0 H8 M0 -8 V8" stroke={DARK} strokeWidth={4} />
				</g>
			))}
		</g>
		{children}
	</G>
);

/** Harbour crane: beam at y from x1 to x2 + reach, legs at x2; hook hangs at (hx, hy). */
export const Crane: React.FC<{x1: number; x2: number; y: number; ground: number; hx: number; hy: number; o?: number; reach?: number}> = ({x1, x2, y, ground, hx, hy, o = 1, reach = 20}) => (
	<g opacity={o}>
		<path d={`M${x2 - 150} ${ground} V${y} M${x2} ${ground} V${y} M${x2 - 150} ${ground - 120} L${x2} ${y + 60} M${x2 - 150} ${y + 60} L${x2} ${ground - 120}`} stroke="#C98F08" strokeWidth={15} fill="none" />
		<rect x={x1} y={y - 13} width={x2 - x1 + reach} height={26} rx={5} fill="#E8AE1C" stroke="#A87606" strokeWidth={4} />
		<rect x={hx - 34} y={y - 22} width={68} height={44} rx={8} fill={DARK} />
		<path d={`M${hx - 16} ${y + 20} V${hy - 24} M${hx + 16} ${y + 20} V${hy - 24}`} stroke={DARK} strokeWidth={5} />
		<rect x={hx - 62} y={hy - 26} width={124} height={16} rx={6} fill="#E8AE1C" stroke={DARK} strokeWidth={4} />
		<path d={`M${hx - 50} ${hy - 12} V${hy + 2} M${hx + 50} ${hy - 12} V${hy + 2}`} stroke={DARK} strokeWidth={6} />
	</g>
);

export const Sack: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; color?: string}> = ({x, y, s, r, o, color = '#D9B77E'}) => (
	<G x={x} y={y} s={s} r={r} o={o}>
		<path d="M-34 -30 Q-46 20 -38 44 Q0 54 38 44 Q46 20 34 -30 Q22 -40 12 -34 L18 -50 H-18 L-12 -34 Q-22 -40 -34 -30 Z" fill={color} stroke="#8D6A35" strokeWidth={5} strokeLinejoin="round" />
		<path d="M-14 -34 H14" stroke="#8D6A35" strokeWidth={6} />
	</G>
);

/** One mandazi; flat 0..1 turns it from puffed and golden to flat and dull. */
export const Mandazi: React.FC<{x: number; y: number; s?: number; r?: number; flat?: number; o?: number}> = ({x, y, s = 1, r, flat = 0, o}) => (
	<G x={x} y={y} s={s} r={r} o={o}>
		<g transform={`translate(0 ${flat * 26}) scale(1 ${1 - 0.68 * flat})`}>
			<path d="M0 -44 Q16 -38 50 22 Q56 42 0 42 Q-56 42 -50 22 Q-16 -38 0 -44 Z" fill={flat > 0.5 ? '#8C7350' : '#D88F2C'} stroke={flat > 0.5 ? '#5E4B30' : '#9C5F14'} strokeWidth={5} />
			<path d="M-22 14 Q-12 -14 0 -24" fill="none" stroke={flat > 0.5 ? '#A89070' : '#F3C26B'} strokeWidth={8} strokeLinecap="round" />
		</g>
	</G>
);

/** Speech bubble centred on (x, y); tail points to (tx, ty) relative to the centre. */
export const Bubble: React.FC<{x: number; y: number; w: number; h?: number; text: React.ReactNode; size?: number; s?: number; tail?: [number, number]; color?: string}> = ({x, y, w, h = 76, text, size = 40, s = 1, tail = [-w / 4, h], color = colors.ink}) => (
	<G x={x} y={y} s={s}>
		<path d={`M${tail[0] * 0.75 - 18} ${h / 2 - 4} L${tail[0]} ${tail[1]} L${tail[0] * 0.75 + 18} ${h / 2 - 4} Z`} fill="white" stroke={color} strokeWidth={5} strokeLinejoin="round" />
		<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.4} fill="white" stroke={color} strokeWidth={5} />
		<path d={`M${tail[0] * 0.75 - 14} ${h / 2 - 2} H${tail[0] * 0.75 + 14}`} stroke="white" strokeWidth={9} />
		<text textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={800} fill={color}>{text}</text>
	</G>
);

/** Green tick or red cross in a disc. */
export const Verdict: React.FC<{x: number; y: number; ok: boolean; s?: number; r?: number}> = ({x, y, ok, s = 1, r = 40}) => (
	<G x={x} y={y} s={(s * r) / 40}>
		<circle r={40} fill={ok ? colors.good : colors.bad} stroke="white" strokeWidth={6} />
		<path d={ok ? 'M-18 2 L-5 16 L19 -13' : 'M-14 -14 L14 14 M14 -14 L-14 14'} fill="none" stroke="white" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
	</G>
);

/* ---------------- two kitchens ---------------- */

const Kitchen: React.FC<{x: number; who: string; face: string; flour: number; oil: number; gas: number; plate: number; bad?: boolean; f: number; verdict: number}> = ({x, who, face, flour, oil, gas, plate, bad, f, verdict}) => {
	const bump = (p: number) => 1 + 0.25 * Math.sin(Math.PI * p);
	return (
		<g transform={`translate(${x} 0)`}>
			<rect x={3} y={3} width={359} height={454} rx={26} fill={bad ? '#E4EAF1' : '#FBE8C8'} stroke={bad ? '#9DB0C6' : '#D9B77E'} strokeWidth={6} />
			<Emo x={76} y={78} size={104}>{face}</Emo>
			<text x={20} y={176} textAnchor="start" fontSize={36} fontWeight={800} fill={colors.ink}>{who}</text>
			<G x={246} y={112} s={plate * 0.9}>
				<ellipse cx={0} cy={46} rx={104} ry={22} fill="white" stroke={GREY} strokeWidth={5} />
				<Mandazi x={-44} y={10} s={0.95} r={-8} flat={bad ? 1 : 0} />
				<Mandazi x={44} y={12} s={0.95} r={8} flat={bad ? 1 : 0} />
				<Mandazi x={0} y={bad ? 4 : -22} s={0.95} flat={bad ? 1 : 0} />
			</G>
			<Verdict x={322} y={40} ok={!bad} s={verdict} r={34} />
			<rect x={12} y={386} width={341} height={26} rx={6} fill="#A5673B" />
			{/* flour */}
			<G x={66} y={330} s={bump(flour)}>
				<path d="M-40 -46 H40 L44 54 H-44 Z" fill={flour > 0.5 ? '#A9C7E8' : '#F6EBD0'} stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
				<path d="M-40 -46 L-30 -60 H30 L40 -46" fill={flour > 0.5 ? '#86ABD4' : '#E2CF9F'} stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
				<text y={8} textAnchor="middle" dominantBaseline="central" fontSize={32} fontWeight={800} fill={colors.ink}>flour</text>
			</G>
			{/* oil */}
			<G x={162} y={326} s={bump(oil)}>
				<path d="M-14 -72 H14 V-46 Q32 -34 32 -14 V58 H-32 V-14 Q-32 -34 -14 -46 Z" fill={oil > 0.5 ? '#C6532F' : '#F2C230'} stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
				<rect x={-26} y={-4} width={52} height={40} fill="white" />
				<text y={17} textAnchor="middle" dominantBaseline="central" fontSize={32} fontWeight={800} fill={colors.ink}>oil</text>
			</G>
			{/* cooker */}
			<G x={278} y={336} s={bump(gas)}>
				{gas > 0.5 ? (
					<>
						<rect x={-66} y={-6} width={132} height={54} rx={8} fill="#E9EDF0" stroke={DARK} strokeWidth={5} />
						<circle cx={-34} cy={22} r={10} fill={DARK} />
						<circle cx={34} cy={22} r={10} fill={DARK} />
						{[-36, -18, 0, 18, 36].map((d, i) => <path key={d} d={`M${d - 8} -8 Q${d} ${-40 - 5 * Math.sin(f / 3 + i)} ${d + 8} -8 Z`} fill="#3E86E0" />)}
						<path d="M-52 -40 H52" stroke={DARK} strokeWidth={8} strokeLinecap="round" />
					</>
				) : (
					<>
						<path d="M-56 -22 H56 L36 24 H-36 Z" fill="#B4532A" stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
						<path d="M-26 24 L-34 48 H34 L26 24 Z" fill="#8E3F1E" stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
						{[-32, -11, 11, 32].map((d, i) => <circle key={d} cx={d} cy={-28} r={13} fill={Math.sin(f / 6 + i * 2) > 0 ? '#E8602A' : '#3A2C26'} />)}
						<path d="M-52 -48 H52" stroke={DARK} strokeWidth={8} strokeLinecap="round" />
					</>
				)}
			</G>
			<text x={278} y={438} textAnchor="middle" fontSize={32} fontWeight={800} fill={colors.ink}>{gas > 0.5 ? 'gas' : 'charcoal'}</text>
		</g>
	);
};

/** Hook picture, 760 x 460. done: everything already shown (for a small copy). */
const KitchenPair: React.FC<{f: number; at: (p: string) => number}> = ({f, at}) => (
	<>
		<Kitchen x={0} who="Amina" face="👩🏾‍🍳" flour={0} oil={0} gas={0} f={f} plate={popAt(f, 14)} verdict={popAt(f, at('the best'))} />
		<G x={395} s={1} o={ease(f, at('Her cousin') - 6, at('Her cousin') + 8)}>
			<Kitchen x={0} who="cousin" face="👨🏿‍🍳" bad f={f} plate={popAt(f, at('It fails') - 6)} verdict={popAt(f, at('It fails') + 6)} flour={ease(f, at('Different flour'), at('Different flour') + 16)} oil={ease(f, at('Different oil'), at('Different oil') + 16)} gas={ease(f, at('A gas'), at('A gas') + 16)} />
		</G>
	</>
);
const Kitchens: Visual = ({beatFrame: f, beats}) => (
	<Stage w={760} h={460}>
		<KitchenPair f={f} at={hookCue(lessonJson, beats[0].dur)} />
	</Stage>
);
const TryKitchens: Visual = ({beatFrame: f}) => (
	<Stage w={1000} h={300}>
		<g transform="scale(0.65)">
			<KitchenPair f={f + 9999} at={() => 0} />
		</g>
		<Txt x={556} y={150} size={80} o={ease(f, 60, 75)}>→</Txt>
		<SteelBox x={800} y={170} s={popAt(f, 75) * 1.15} name="?" size={76} code={false} />
	</Stage>
);

/* ---------------- the co-op app on two laptops ---------------- */

const LAP_S = 3.1;
const OrderScreen: React.FC = () => (
	<g>
		<rect x={-76} y={-66} width={152} height={22} rx={4} fill="#2E7D4F" />
		<text x={-70} y={-55} dominantBaseline="central" fontSize={13.5} fontWeight={800} fill="white">Tumaini Co-op</text>
		{[['Name', 'Amina'], ['Maize', '50 kg']].map(([a, b], i) => (
			<g key={a} transform={`translate(0 ${-29 + i * 22})`}>
				<text x={-70} dominantBaseline="central" fontSize={12.5} fontWeight={700} fill={colors.ink}>{a}</text>
				<rect x={-24} y={-9} width={58} height={18} rx={3} fill="white" stroke={GREY} strokeWidth={1.5} />
				<text x={-19} dominantBaseline="central" fontSize={12.5} fontWeight={700} fill="#1F5FA8">{b}</text>
			</g>
		))}
		<rect x={-24} y={8} width={58} height={19} rx={5} fill="#2E7D4F" />
		<text x={5} y={18} textAnchor="middle" dominantBaseline="central" fontSize={12.5} fontWeight={800} fill="white">Order</text>
	</g>
);
const Folder: React.FC<{x: number; y: number; s?: number; name: string; o?: number}> = ({x, y, s, name, o}) => (
	<G x={x} y={y} s={s} o={o}>
		<path d="M-90 -58 H-22 L-6 -40 H90 V62 H-90 Z" fill="#E3A93B" stroke="#A87606" strokeWidth={5} strokeLinejoin="round" />
		<rect x={-90} y={-26} width={180} height={88} rx={6} fill="#F6C65B" stroke="#A87606" strokeWidth={5} />
		<text y={18} textAnchor="middle" dominantBaseline="central" fontSize={Math.min(36, 285 / name.length)} fontWeight={800} fontFamily={mono} fill={colors.ink}>{name}</text>
	</G>
);

const TwoLaptops: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-01/TwoLaptops', beat, beats);
	const b0 = beat === 0;
	const works = b0 ? cue('works on our') : -99;
	const give = b0 ? cue('We give') : -99;
	const err = b0 ? cue('error', 0.92) : -99;
	const p = ease(f, give, give + 40);
	const why = b0 ? [1e9, 1e9, 1e9] : [cue('a different Python'), cue('Or Flask'), cue('Or a different version')];
	const say = b0 ? 1e9 : cue('it works on my');
	const shake = f > err && f < err + 16 ? Math.sin((f - err) * 1.6) * 7 : 0;
	const A: [number, number] = [400, 330];
	const B: [number, number] = [1300, 330];
	const opened = b0 ? 0 : ease(f, why[0] - 8, why[0] + 2);
	const hues = [BOX.purple, BOX.orange, BOX.blue];
	return (
		<Stage h={640}>
			<NetLaptop x={A[0]} y={A[1]} s={LAP_S * popAt(f + (b0 ? 0 : 999), 2)} glow={0}>
				<OrderScreen />
			</NetLaptop>
			<Verdict x={A[0] + 192} y={A[1] - 60} ok s={popAt(f, works)} r={54} />
			<Txt x={A[0]} y={596} size={46}>our laptop</Txt>
			<g transform={`translate(${shake} 0)`}>
				<NetLaptop x={B[0]} y={B[1]} s={LAP_S * popAt(f + (b0 ? 0 : 999), b0 ? Math.max(8, give - 20) : 2)}>
					{f > err ? <rect x={-76} y={-66} width={152} height={98} rx={5} fill="#FBE3DF" /> : <rect x={-76} y={-66} width={152} height={98} rx={5} fill="#F6F9FF" />}
				</NetLaptop>
				<G x={B[0]} y={B[1] - 53} s={popAt(f, err)} o={1 - opened}>
					<rect x={-190} y={-100} width={380} height={200} rx={20} fill="white" stroke={colors.bad} strokeWidth={8} />
					<path d="M-190 -80 Q-190 -100 -170 -100 H170 Q190 -100 190 -80 V-48 H-190 Z" fill={colors.bad} />
					<text textAnchor="middle" dominantBaseline="central" y={24} fontSize={82} fontWeight={800} fill={colors.bad}>Error</text>
				</G>
				{['different Python', 'Flask missing', 'different version'].map((t, i) => {
					const q = popAt(f, why[i]);
					return (
						<g key={t} transform={`translate(0 ${(1 - Math.min(1, q)) * -130})`}>
							<Pill x={B[0]} y={B[1] - 146 + i * 92} size={46} s={q} bg={hues[i]}>{i === 1 ? '✗ ' : '≠ '}{t}</Pill>
						</g>
					);
				})}
			</g>
			<Txt x={B[0]} y={596} size={46} o={b0 ? ease(f, give - 10, give + 4) : 1}>friend’s laptop</Txt>
			{b0 && p > 0 ? <Folder x={lerp(A[0], B[0], p)} y={lerp(A[1] - 40, B[1] - 60, p) - Math.sin(p * Math.PI) * 180} s={1.05 * Math.min(1, p * 8) * (1 - 0.4 * ease(f, give + 34, give + 48))} o={1 - ease(f, give + 40, give + 50)} name="coop-app" /> : null}
			<Bubble x={400} y={48} w={620} h={84} size={44} s={popAt(f, say)} tail={[-40, 96]} text="“It works on my computer!”" color={colors.ink} />
		</Stage>
	);
};

/* ---------------- pack it all ---------------- */

const Block: React.FC<{x: number; y: number; s?: number; color: string; icon: string; label: string}> = ({x, y, s, color, icon, label}) => (
	<G x={x} y={y} s={s}>
		<rect x={-140} y={-62} width={280} height={124} rx={18} fill={color} stroke="white" strokeWidth={6} />
		<text x={-92} textAnchor="middle" dominantBaseline="central" fontSize={66}>{icon}</text>
		<text x={44} textAnchor="middle" dominantBaseline="central" fontSize={37} fontWeight={800} fill="white">{label}</text>
	</G>
);
const PackBox: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-01/PackBox', beat, beats);
	const t = [cue('The program,'), cue('the right Python'), cue('Flask')];
	const shut = cue('all of it');
	const send = cue('Then send');
	const op = ease(f, 10, 34) - ease(f, shut + 6, shut + 24);
	const go = ease(f, send, send + 34);
	const ok = send + 36;
	const bx = lerp(840, 1430, go);
	const by = lerp(330, 260, go) - Math.sin(go * Math.PI) * 60;
	const bs = lerp(1, 0.42, go);
	const start: [number, number][] = [[170, 120], [170, 300], [170, 480]];
	const slot: [number, number][] = [[-150, -80], [150, -80], [0, 74]];
	const data: [string, string, string][] = [['#2E7D4F', '🧾', 'co-op app'], [BOX.blue, '🐍', 'Python'], [BOX.purple, '🧪', 'Flask']];
	const items = (inside: boolean) => data.map(([c, i, l], k) => {
		const p = ease(f, t[k], t[k] + 22);
		const isIn = p >= 1;
		if (isIn !== inside) return null;
		return inside ? <Block key={l} x={slot[k][0]} y={slot[k][1]} s={0.98} color={c} icon={i} label={l} /> : <Block key={l} x={lerp(start[k][0], 840 + slot[k][0], p)} y={lerp(start[k][1], 330 + slot[k][1], p) - Math.sin(p * Math.PI) * 60} s={popAt(f, 6 + k * 6) * 0.98} color={c} icon={i} label={l} />;
	});
	return (
		<Stage h={640}>
			<G x={1430} y={330} s={ease(f, send - 14, send)}>
				<NetLaptop x={0} y={0} s={2.35} />
				<Txt x={0} y={222} size={44}>friend’s laptop</Txt>
			</G>
			<SteelBox x={bx} y={by} w={640} h={360} s={bs * popAt(f, 2)} open={op} name={f > shut + 16 ? 'coop-app' : undefined} size={lerp(72, 96, go)} color={BOX.teal}>
				{items(true)}
			</SteelBox>
			{items(false)}
			<Verdict x={1590} y={150} ok s={popAt(f, ok)} r={56} />
			<Txt x={840} y={590} size={46} o={ease(f, shut + 20, shut + 32) * (1 - ease(f, send, send + 10))}>everything inside, doors closed</Txt>
			<Txt x={560} y={330} size={56} o={ease(f, ok, ok + 10)} color={colors.good}>The whole box moved.</Txt>
			<Txt x={560} y={404} size={56} o={ease(f, ok + 6, ok + 16)} color={colors.good}>Now it works there too.</Txt>
		</Stage>
	);
};

/* ---------------- the harbour ---------------- */

const DECK = 400;
const SX = 640;
const BS = 0.8;
const SLOTS = [440, 700, 960];
const ROW1 = DECK - 85 * BS - 4;
const ROW2 = ROW1 - 170 * BS - 8;

const ShipYard: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-01/ShipYard', beat, beats);
	const water = 470;
	if (beat === 2) {
		const care = cue('does not care');
		const dk = cue('Docker is the same');
		const L = [cue('a website'), cue('a database'), cue('a storage')];
		const any = cue('the same way');
		const names = ['website', 'database', 'storage'];
		const cols = [BOX.orange, BOX.blue, BOX.green];
		const dx = 210;
		return (
			<Stage h={640}>
				<path d="M150 590 H1550 L1640 634 Q1640 640 1630 640 H70 Q60 640 60 634 Z" fill={GREY} opacity={ease(f, any - 10, any + 6)} />
				<rect x={150} y={8} width={1400} height={584} rx={26} fill="none" stroke={DARK} strokeWidth={14} opacity={ease(f, any - 10, any + 6)} />
				<Ship x={SX + dx} y={DECK} f={f} name="Docker" nameO={ease(f, dk, dk + 10)} />
				{names.map((n, i) => (
					<SteelBox key={n} x={SLOTS[i] + dx} y={ROW1 + Math.sin(f / 22) * 3} s={BS * (1 + 0.14 * Math.sin(Math.PI * ease(f, L[i], L[i] + 18)))} f={f} color={cols[i]} name={f > L[i] ? n : '?'} code={false} size={f > L[i] ? 50 : 64} light={f > L[i] ? 'run' : undefined} />
				))}
				<Sea x={157} y={water} w={1386} h={115} f={f} />
				<Bubble x={760} y={110} w={640} h={86} size={44} s={popAt(f, care - 4) * (1 - ease(f, dk - 8, dk))} tail={[-260, 110]} text="Inside? I don’t need to know." />
				<Txt x={850} y={110} size={54} o={ease(f, dk, dk + 10)}>Docker runs any container the same way</Txt>
				<Pill x={850} y={556} size={42} s={popAt(f, any)} bg={DARK}>💻 any laptop</Pill>
			</Stage>
		);
	}
	const b0 = beat === 0;
	const quay = <path d="M1160 424 H1700 V640 H1160 Z" fill="#C9BFA9" stroke="#A89B7E" strokeWidth={5} />;
	if (b0) {
		const c = [cue('sacks'), cue('barrels'), cue('and bicycles')];
		const slow = cue('Loading was slow');
		const lost = cue('things got lost');
		const walk = interpolate(f, [slow - 50, beats[0].dur], [1560, 900], clamp);
		const fall = ease(f, lost, lost + 26);
		const step = Math.sin(f / 5) * 5;
		return (
			<Stage h={640}>
				<Ship x={SX} y={DECK} f={f} />
				<Sack x={400} y={345} s={popAt(f, c[0]) * 1.05} r={-8} />
				<Sack x={480} y={347} s={popAt(f, c[0] + 5) * 1.05} r={6} />
				<Sack x={442} y={266} s={popAt(f, c[0] + 10) * 1.05} r={-3} />
				<Emo x={606} y={330} size={128} s={popAt(f, c[1])}>🛢️</Emo>
				<G r={-68} x={724} y={356} s={popAt(f, c[1] + 6)}><Emo x={0} y={0} size={104}>🛢️</Emo></G>
				<Emo x={886} y={322} size={150} s={popAt(f, c[2])}>🚲</Emo>
				<Emo x={606} y={216} size={104} s={popAt(f, c[2] + 8)}>🪑</Emo>
				<G x={lerp(1030, 1118, fall)} y={lerp(345, 520, fall)} r={fall * 160} s={popAt(f, c[0] + 14)}><Sack x={0} y={0} /></G>
				{quay}
				<path d="M1090 408 L1190 422" stroke="#7C4A26" strokeWidth={14} />
				<Sea y={water} w={1160} f={f} />
				<Pill x={1010} y={574} size={42} s={popAt(f, lost + 18)} bg={colors.bad}>lost! 💦</Pill>
				<G o={ease(f, slow - 60, slow - 45)}>
					<Emo x={walk} y={360 + step * 0.6} size={130}>🚶🏾</Emo>
					<Sack x={walk - 8} y={268 + step * 0.6} s={0.95} r={80} />
				</G>
				<Pill x={1430} y={210} size={48} s={popAt(f, slow)} bg={BOX.purple}>🐢 slow loading</Pill>
			</Stage>
		);
	}
	const box = cue('went into steel');
	const same = cue('of the same size');
	const cr = cue('any crane');
	const sh = cue('any ship');
	const lo = cue('any lorry');
	const drive = cue('can carry');
	const m = ease(f, box - 6, box + 10);
	const LX = 1440;
	const LY = 372;
	const hx = interpolate(f, [cr - 24, cr - 4, sh, lo], [1300, SLOTS[2], SLOTS[2], LX], clamp);
	const up = ease(f, cr + 4, sh);
	const down = ease(f, lo, lo + 18);
	const bh = 85 * BS;
	const liftY = lerp(ROW2, 170, up);
	const by = lerp(liftY, LY - bh, down);
	const hookY = f < cr - 4 ? 150 : f < cr + 4 ? lerp(150, ROW2 - bh, ease(f, cr - 6, cr + 4)) : f > drive ? lerp(LY - 2 * bh, 150, ease(f, drive, drive + 14)) : by - bh;
	const go = ease(f, drive + 8, drive + 70) * 520;
	const cols = [BOX.orange, BOX.teal, BOX.green, BOX.blue, BOX.purple, BOX.orange];
	const pos = [0, 1, 2, 3, 4].map((i) => [SLOTS[i % 3], i < 3 ? ROW1 : ROW2]);
	return (
		<Stage h={640}>
			<Crane x1={300} x2={1330} reach={200} y={44} ground={424} hx={hx} hy={hookY} o={ease(f, same - 6, same + 10)} />
			<Ship x={SX} y={DECK} f={f} />
			<g opacity={1 - m}>
				<Sack x={400} y={345} s={1.05} r={-8} />
				<Sack x={480} y={347} s={1.05} r={6} />
				<Sack x={442} y={266} s={1.05} r={-3} />
				<Emo x={606} y={330} size={128}>🛢️</Emo>
				<G r={-68} x={724} y={356}><Emo x={0} y={0} size={104}>🛢️</Emo></G>
				<Emo x={886} y={322} size={150}>🚲</Emo>
				<Emo x={606} y={216} size={104}>🪑</Emo>
			</g>
			{pos.map(([x, y], i) => <SteelBox key={i} x={x} y={y + Math.sin(f / 22) * 3} s={BS * popAt(f, box + i * 4)} color={cols[i]} />)}
			{quay}
			<Lorry x={LX + go} y={LY} roll={go * 2.2} s={popAt(f, same)} />
			<SteelBox x={f > drive + 8 ? LX + go : hx < SLOTS[2] + 1 || f < cr ? SLOTS[2] : hx} y={f < cr ? ROW2 + Math.sin(f / 22) * 3 : by} s={BS * popAt(f, box + 20)} color={cols[5]} />
			<Sea y={water} w={1160} f={f} />
			<Pill x={1430} y={210} size={46} s={popAt(f, cr) * (1 - ease(f, sh - 4, sh))} bg={BOX.teal}>any crane</Pill>
			<Pill x={640} y={566} size={46} s={popAt(f, sh)} bg={BOX.teal}>any ship</Pill>
			<Pill x={1430} y={540} size={46} s={popAt(f, lo)} bg={BOX.teal}>any lorry</Pill>
		</Stage>
	);
};

/* ---------------- house or flat ---------------- */

const FAM = ['👩🏾', '👨🏿', '👵🏾'];
const HouseOrFlat: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '9-01/HouseOrFlat', beat, beats);
	const b0 = beat === 0;
	const G0 = 480;
	const vm = b0 ? cue('a virtual machine') : -999;
	const base = b0 ? cue('building a whole') : -999;
	const wall = b0 ? cue('own walls') : -999;
	const roof = b0 ? cue('own roof') : -999;
	const tank = b0 ? cue('own water') : -999;
	const flat = b0 ? 1e9 : cue('a flat in');
	const lock = b0 ? 1e9 : cue('its own locked');
	const share = b0 ? 1e9 : cue('they share');
	const found = b0 ? 1e9 : cue('the foundation');
	const light = b0 ? 1e9 : cue('Lighter');
	const W3 = [140, 410, 680];
	const X0 = 960;
	const FW = 660;
	const pulse = (a: number) => (f > a ? 0.6 + 0.4 * Math.sin((f - a) / 5) : 0);
	return (
		<Stage h={640}>
			<g opacity={b0 ? 1 : 1 - 0.45 * ease(f, 4, 16) + 0.45 * ease(f, light - 4, light + 6)}>
				<Pill x={410} y={40} size={50} s={popAt(f, vm)} bg={BOX.purple}>virtual machine</Pill>
				{W3.map((x, i) => {
					const p0 = ease(f, base + i * 14, base + 14 + i * 14);
					const p1 = ease(f, wall + i * 5, wall + 18 + i * 5);
					const p2 = ease(f, roof + i * 5, roof + 12 + i * 5);
					const p3 = popAt(f, tank + i * 5);
					const h = 150 * p1;
					return (
						<g key={x}>
							<rect x={x - 122} y={G0} width={244 * p0} height={48} rx={6} fill="#7D7468" />
							<text x={x} y={G0 + 25} textAnchor="middle" dominantBaseline="central" fontSize={34} fontWeight={800} fill="white" opacity={p0}>own core</text>
							<rect x={x - 100} y={G0 - h} width={150} height={h} fill="#F0D9AE" stroke={DARK} strokeWidth={h > 2 ? 5 : 0} />
							{p1 > 0.9 ? <Emo x={x - 25} y={G0 - 60} size={84}>{FAM[i]}</Emo> : null}
							<g transform={`translate(0 ${(1 - p2) * -120})`} opacity={p2}>
								<path d={`M${x - 122} ${G0 - 148} L${x - 25} ${G0 - 240} L${x + 72} ${G0 - 148} Z`} fill="#A5552F" stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
							</g>
							<G x={x + 90} y={G0 - 70} s={p3}>
								<path d="M-22 70 L-18 0 M22 70 L18 0 M-20 36 H20" stroke={DARK} strokeWidth={7} />
								<rect x={-32} y={-62} width={64} height={66} rx={10} fill="#2B6FA8" stroke={DARK} strokeWidth={5} />
								<text y={-28} textAnchor="middle" dominantBaseline="central" fontSize={34}>💧</text>
							</G>
						</g>
					);
				})}
				<Pill x={410} y={588} size={42} s={popAt(f, b0 ? tank + 24 : -999)} bg="white" ink={BOX.purple} border={BOX.purple}>3 families, 3 whole houses</Pill>
			</g>
			<path d="M865 20 V610" stroke={colors.line} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" />
			{b0 ? <Txt x={1290} y={300} size={150} color={colors.line} halo="none">?</Txt> : (
				<g>
					<Pill x={1290} y={40} size={50} s={popAt(f, 6)}>container</Pill>
					<g>
						{pulse(found) ? <rect x={X0 - 32} y={G0 - 12} width={FW + 64} height={72} rx={14} fill={GOLD} opacity={pulse(found)} /> : null}
						<rect x={X0 - 20} y={G0} width={(FW + 40) * ease(f, flat - 6, flat + 6)} height={48} rx={6} fill={topic.accent} />
						<text x={1290} y={G0 + 25} textAnchor="middle" dominantBaseline="central" fontSize={36} fontWeight={800} fill="white" opacity={ease(f, found - 4, found + 6)}>shared core</text>
					</g>
					{[0, 1, 2].map((i) => {
						const s = popAt(f, flat + 6 + i * 5);
						return (
							<G key={i} x={X0 + 110 + i * 220} y={G0 - 82} s={s}>
								<rect x={-106} y={-80} width={212} height={160} fill={['#F0D9AE', '#DCE9D2', '#D8E3F1'][i]} stroke={DARK} strokeWidth={5} />
								<Emo x={-36} y={12} size={92}>{FAM[i]}</Emo>
								<rect x={32} y={-26} width={62} height={104} fill="#8C5E33" stroke={DARK} strokeWidth={4} />
								<Emo x={63} y={20} size={50} s={popAt(f, lock + i * 4)}>🔒</Emo>
							</G>
						);
					})}
					{f > share ? <path d={`M${X0 - 46} ${G0 - 158} L${X0 + 60} ${G0 - 268} H${X0 + FW - 60} L${X0 + FW + 46} ${G0 - 158} Z`} fill="none" stroke={GOLD} strokeWidth={24} strokeLinejoin="round" opacity={pulse(share) * (1 - ease(f, found, found + 8))} /> : null}
					<g transform={`translate(0 ${(1 - ease(f, flat + 18, flat + 30)) * -90})`} opacity={ease(f, flat + 18, flat + 26)}>
						<path d={`M${X0 - 34} ${G0 - 162} L${X0 + 60} ${G0 - 258} H${X0 + FW - 60} L${X0 + FW + 34} ${G0 - 162} Z`} fill="#A5552F" stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
						<text x={1290} y={G0 - 208} textAnchor="middle" dominantBaseline="central" fontSize={42} fontWeight={800} fill="white" opacity={ease(f, share - 4, share + 6)}>one shared roof</text>
					</g>
					<Pill x={1290} y={588} size={44} s={popAt(f, light)} bg={colors.good}>⚡ lighter and quicker</Pill>
				</g>
			)}
		</Stage>
	);
};

/* ---------------- quiz ---------------- */

const QuizShip: Visual = ({beatFrame: f, beats}) => {
	const rv = quizReveal(lessonJson, beats[0].dur);
	const r = ease(f, rv, rv + 12);
	const sway = Math.sin(f / 16) * 8;
	return (
		<Stage w={1700} h={240}>
			<g opacity={1 - 0.6 * r}>
				<SteelBox x={450} y={140} s={0.98} open={0.55 + 0.45 * Math.min(1, Math.max(0, Math.sin(f / 20) + 0.6))} color={BOX.orange}>
					<Sack x={-50} y={26} s={0.95} />
					<Emo x={48} y={24} size={88}>🛢️</Emo>
				</SteelBox>
				<Emo x={180} y={150} size={140}>👷🏾</Emo>
			</g>
			<g>
				<rect x={1000} y={4} width={570} height={20} rx={5} fill="#E8AE1C" stroke="#A87606" strokeWidth={4} />
				<path d={`M1285 24 L${1285 + sway} 62`} stroke={DARK} strokeWidth={7} />
				<path d={`M${1285 + sway} 58 L${1165 + sway} 88 M${1285 + sway} 58 L${1405 + sway} 88`} stroke={DARK} strokeWidth={5} />
				<SteelBox x={1285 + sway} y={160} w={290} h={138} color={BOX.teal} glow={r * (0.6 + 0.4 * Math.sin(f / 6))} />
			</g>
		</Stage>
	);
};

export {Folder};
export const visuals: Record<string, Visual> = {Kitchens, TryKitchens, TwoLaptops, PackBox, ShipYard, HouseOrFlat, QuizShip};
