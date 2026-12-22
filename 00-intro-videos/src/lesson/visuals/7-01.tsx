import React from 'react';
import {colors, font, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import type {Lesson} from '../types';
import {BLUE, cueClock, ease, hookCue, lerp} from './6-01';
import lessonJson from '../../lessons/7-01.json';

/* ==================================================================== */
/* NETWORK KIT (exported; used by 7-02 .. 7-04, Websites and Docker)     */
/*                                                                      */
/* Everything is SVG. (x, y) is the CENTRE, s the scale (default 1).      */
/*  <Stage w h>                      svg canvas, 1700 x 620 by default    */
/*  NetPhone 90x160 · NetLaptop 210x160 · NetRouter 170x120               */
/*  NetServer 130x190 · NetMast 130x250 · NetPrinter 180x140              */
/*  NetIsp 200x210 · NetDataCentre 330x230 · NetHouse 200x190 · NetBus    */
/*     Phone, Laptop and Server take children, drawn on the screen.       */
/*  <Device kind .../>               any of these by name                 */
/*  <Link pts p glow air f/>         cable that draws itself; light runs  */
/*                                   along it when glow > 0; air = radio  */
/*  <Packet pts p label/>            envelope riding along the points     */
/*  bendPts(a, b, lift)              points of a curved road              */
/*  <Txt> <Pill> <Emo>               words and emoji                      */
/*  PacketTrip (visual, from JSON)   devices, links and packets by props  */
/* ==================================================================== */

export type Pt = [number, number];
export const DARK = '#2F3A42';
export const GREY = '#9AA5B1';
export const GOLD = '#F2B705';
/** Springy 0..1 from frame `at`, exactly 0 before it. */
export const popAt = (f: number, at: number) => (f < at ? 0 : pop(f, 30, at));

/** Frame at which the answer of a quiz is shown (for a quiz picture; dur = whole scene). */
export const quizAnswerAt = (lesson: unknown, dur: number) => {
	const q = (lesson as Lesson).scenes.find((s) => s.kind === 'quiz');
	if (!q || q.kind !== 'quiz') return dur * 0.7;
	const n = (t: string) => t.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1').length;
	const secs = (q.seconds ?? 5) * 30;
	const talk = dur - secs - 81;
	return 25 + (talk * n(q.narration)) / (n(q.narration) + n(q.reveal)) + secs + 30;
};
/** Frame of a phrase in a try scene (for a try picture; dur = whole scene). */
export const tryCue = (lesson: unknown, dur: number) => {
	const t = (lesson as Lesson).scenes.find((s) => s.kind === 'try');
	const text = t && t.kind === 'try' ? t.narration.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1') : '';
	const len = dur - 50 - (t && t.kind === 'try' ? t.seconds : 10) * 30;
	return (phrase: string) => 15 + (Math.max(0, text.toLowerCase().indexOf(phrase.toLowerCase())) / Math.max(1, text.length)) * len;
};

/* ---------------- geometry ---------------- */

export const along = (pts: Pt[], p: number): Pt => {
	const seg = pts.slice(1).map((b, i) => Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]));
	let d = Math.max(0, Math.min(1, p)) * seg.reduce((a, b) => a + b, 0);
	for (let i = 0; i < seg.length; i++) {
		if (d <= seg[i] || i === seg.length - 1) {
			const t = seg[i] ? Math.min(1, d / seg[i]) : 0;
			return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)];
		}
		d -= seg[i];
	}
	return pts[0];
};
/** A smooth bend from a to b; lift moves the middle up (px). */
export const bendPts = (a: Pt, b: Pt, lift = 0, n = 24): Pt[] =>
	Array.from({length: n + 1}, (_, i) => {
		const t = i / n;
		return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - lift * 4 * t * (1 - t)] as Pt;
	});
/** Joins several stretches of road into one. */
export const joinPts = (...parts: Pt[][]): Pt[] => parts.flat();
const pathOf = (pts: Pt[]) => 'M' + pts.map((q) => q.join(' ')).join(' L');

/* ---------------- canvas and words ---------------- */

export const Stage: React.FC<{w?: number; h?: number; children?: React.ReactNode}> = ({w = 1700, h = 620, children}) => (
	<svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', fontFamily: font}}>
		{children}
	</svg>
);

export const G: React.FC<{x?: number; y?: number; s?: number; o?: number; r?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s = 1, o = 1, r = 0, children}) =>
	s <= 0.005 || o <= 0.005 ? null : (
		<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
			{children}
		</g>
	);

/** Text with a paper-coloured edge so lines behind it never cut through. */
export const Txt: React.FC<{x: number; y: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; o?: number; weight?: number; code?: boolean; halo?: string; children?: React.ReactNode}> = ({x, y, size = 38, color = colors.ink, anchor = 'middle', o = 1, weight = 800, code, halo = colors.bg, children}) =>
	o <= 0.005 ? null : (
		<text x={x} y={y} fontSize={size} fontWeight={weight} fill={color} textAnchor={anchor} dominantBaseline="central" opacity={o} fontFamily={code ? mono : font} stroke={halo} strokeWidth={halo === 'none' ? 0 : size * 0.2} strokeLinejoin="round" paintOrder="stroke" xmlSpace="preserve">
			{children}
		</text>
	);

export const Emo: React.FC<{x: number; y: number; size?: number; s?: number; o?: number; flip?: boolean; children: React.ReactNode}> = ({x, y, size = 100, s = 1, o = 1, flip, children}) => (
	<G x={x} y={y} s={s} o={o}>
		<text fontSize={size} textAnchor="middle" dominantBaseline="central" transform={flip ? 'scale(-1 1)' : undefined}>{children}</text>
	</G>
);

/** Rounded name plate that fits its words. (x, y) = centre. */
export const Pill: React.FC<{x: number; y: number; s?: number; o?: number; size?: number; bg?: string; ink?: string; border?: string; code?: boolean; children?: React.ReactNode}> = ({x, y, s = 1, o = 1, size = 42, bg, ink = 'white', border, code, children}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s} o={o}>
			<foreignObject x={-850} y={-size} width={1700} height={size * 2} style={{overflow: 'visible'}}>
				<div style={{height: size * 2, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<div style={{background: bg ?? topic.accent, color: ink, border: `4px solid ${border ?? bg ?? topic.accent}`, borderRadius: size * 0.42, padding: `${size * 0.1}px ${size * 0.45}px`, fontSize: size, lineHeight: 1.25, fontWeight: 800, whiteSpace: 'nowrap', fontFamily: code ? mono : font}}>{children}</div>
				</div>
			</foreignObject>
		</G>
	);
};

/* ---------------- devices ---------------- */

type DevP = {x: number; y: number; s?: number; o?: number; glow?: number; f?: number; children?: React.ReactNode};
const Halo: React.FC<{r: number; glow?: number}> = ({r, glow = 0}) => (glow > 0.01 ? <circle r={r} fill={GOLD} opacity={0.32 * glow} /> : null);

export const NetPhone: React.FC<DevP> = ({x, y, s, o, glow, children}) => (
	<G x={x} y={y} s={s} o={o}>
		<Halo r={108} glow={glow} />
		<rect x={-45} y={-80} width={90} height={160} rx={16} fill={DARK} />
		<rect x={-38} y={-66} width={76} height={130} rx={6} fill="#F6F9FF" />
		<rect x={-12} y={-75} width={24} height={4} rx={2} fill={GREY} />
		{children ?? (
			<>
				<rect x={-30} y={-54} width={46} height={22} rx={8} fill="#CDEBD2" />
				<rect x={-14} y={-24} width={46} height={22} rx={8} fill="#D5E2F4" />
				<rect x={-30} y={6} width={40} height={22} rx={8} fill="#CDEBD2" />
			</>
		)}
	</G>
);

export const NetLaptop: React.FC<DevP> = ({x, y, s, o, glow, children}) => (
	<G x={x} y={y} s={s} o={o}>
		<Halo r={138} glow={glow} />
		<rect x={-86} y={-76} width={172} height={118} rx={12} fill={DARK} />
		<rect x={-76} y={-66} width={152} height={98} rx={5} fill="#F6F9FF" />
		{children ?? (
			<>
				<rect x={-62} y={-52} width={70} height={12} rx={6} fill="#B9CCE4" />
				<rect x={-62} y={-30} width={122} height={9} rx={4} fill="#DDE4EE" />
				<rect x={-62} y={-13} width={106} height={9} rx={4} fill="#DDE4EE" />
				<rect x={-62} y={4} width={118} height={9} rx={4} fill="#DDE4EE" />
			</>
		)}
		<path d="M-86 42 H86 L108 66 Q108 74 98 74 H-98 Q-108 74 -108 66 Z" fill={GREY} />
		<rect x={-24} y={46} width={48} height={8} rx={4} fill="#7C8894" />
	</G>
);

export const NetRouter: React.FC<DevP & {wifi?: boolean}> = ({x, y, s, o, glow, f = 0, wifi = true}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s} o={o}>
			<Halo r={120} glow={glow} />
			<path d="M-58 14 V-50 M58 14 V-50" stroke={DARK} strokeWidth={10} strokeLinecap="round" />
			{wifi
				? [16, 34, 52].map((r, i) => <path key={r} d={`M${-r * 0.72} ${-22 - r * 0.7} A${r} ${r} 0 0 1 ${r * 0.72} ${-22 - r * 0.7}`} fill="none" stroke={topic.accent} strokeWidth={8} strokeLinecap="round" opacity={0.35 + 0.65 * Math.max(0, Math.sin(f / 7 - i * 0.9))} />)
				: null}
			<rect x={-85} y={0} width={170} height={56} rx={16} fill={topic.accent} />
			<rect x={-85} y={34} width={170} height={22} rx={11} fill="#000" opacity={0.16} />
			{[0, 1, 2, 3].map((i) => <circle key={i} cx={-56 + i * 26} cy={19} r={7} fill={Math.sin(f / 4 + i * 1.7) > -0.2 ? '#9BF0A8' : '#2A5C46'} />)}
			<rect x={-62} y={56} width={24} height={8} rx={3} fill={DARK} />
			<rect x={38} y={56} width={24} height={8} rx={3} fill={DARK} />
		</G>
	);
};

/** One server: a metal box with drives and blinking lights. */
export const NetServer: React.FC<DevP> = ({x, y, s, o, glow, f = 0, children}) => (
	<G x={x} y={y} s={s} o={o}>
		<Halo r={130} glow={glow} />
		<rect x={-65} y={-95} width={130} height={190} rx={12} fill={DARK} />
		{children ??
			[0, 1, 2, 3].map((i) => (
				<g key={i} transform={`translate(0 ${-66 + i * 44})`}>
					<rect x={-53} y={-17} width={106} height={34} rx={6} fill="#4B5963" />
					<path d="M-42 -5 H4 M-42 5 H4" stroke="#7D8B96" strokeWidth={4} strokeLinecap="round" />
					<circle cx={24} r={6} fill={Math.sin(f / 5 + i * 2.1) > -0.3 ? '#7FE08E' : '#35604A'} />
					<circle cx={41} r={6} fill={Math.sin(f / 3 + i * 1.3) > 0.2 ? '#FFD24D' : '#6B5B2A'} />
				</g>
			))}
	</G>
);

export const NetMast: React.FC<DevP> = ({x, y, s, o, glow, f = 0}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s} o={o}>
			<Halo r={130} glow={glow} />
			<path d="M-130 125 Q-70 66 0 68 Q70 66 130 125 Z" fill="#8DB27A" />
			<path d="M-36 78 L-9 -78 M36 78 L9 -78 M-31 50 L24 12 M31 50 L-24 12 M-23 6 L16 -30 M23 6 L-16 -30 M-15 -40 L9 -78 M15 -40 L-9 -78" stroke={DARK} strokeWidth={7} strokeLinecap="round" fill="none" />
			<rect x={-22} y={-96} width={12} height={40} rx={5} fill="#C9D1D8" stroke={DARK} strokeWidth={3} />
			<rect x={10} y={-96} width={12} height={40} rx={5} fill="#C9D1D8" stroke={DARK} strokeWidth={3} />
			<circle cy={-102} r={7} fill={Math.sin(f / 8) > 0 ? '#E5534B' : '#8E3A35'} />
			{[-1, 1].map((d) => [22, 42].map((r, i) => (
				<path key={`${d}${r}`} d={`M${d * (18 + r * 0.7)} ${-78 - r * 0.7} A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${d * (18 + r * 0.7)} ${-78 + r * 0.7}`} fill="none" stroke={topic.accent} strokeWidth={7} strokeLinecap="round" opacity={0.3 + 0.7 * Math.max(0, Math.sin(f / 7 - i))} />
			)))}
		</G>
	);
};

export const NetPrinter: React.FC<DevP & {paper?: number}> = ({x, y, s, o, glow, paper = 0}) => (
	<G x={x} y={y} s={s} o={o}>
		<Halo r={125} glow={glow} />
		<rect x={-52} y={-76} width={104} height={56} rx={4} fill="white" stroke={GREY} strokeWidth={4} />
		<rect x={-90} y={-32} width={180} height={74} rx={14} fill="#6B7883" />
		<circle cx={66} cy={-12} r={8} fill="#7FE08E" />
		<rect x={-62} y={20} width={124} height={12} rx={6} fill={DARK} />
		<g>
			<rect x={-50} y={26} width={100} height={8 + 62 * paper} fill="white" stroke={GREY} strokeWidth={4} />
			{paper > 0.5 ? <path d="M-34 48 H34 M-34 62 H20" stroke={GREY} strokeWidth={6} strokeLinecap="round" /> : null}
		</g>
	</G>
);

/** The internet company's office. */
export const NetIsp: React.FC<DevP & {sign?: string}> = ({x, y, s, o, glow, sign = 'ISP'}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s} o={o}>
			<Halo r={145} glow={glow} />
			<rect x={-84} y={-60} width={168} height={165} rx={6} fill="#E9DDC4" stroke={DARK} strokeWidth={5} />
			{[0, 1, 2].map((i) => <rect key={i} x={-66 + i * 48} y={6} width={34} height={34} rx={4} fill="#A9CBE6" stroke={DARK} strokeWidth={3} />)}
			<rect x={-20} y={56} width={40} height={49} fill="#8C5E33" />
			<rect x={-100} y={-105} width={200} height={62} rx={12} fill={topic.accent} />
			<text textAnchor="middle" dominantBaseline="central" y={-73} fontSize={48} fontWeight={800} fill="white">{sign}</text>
		</G>
	);
};

/** Long building; `open` 0..1 opens the wall so the rows of servers show. */
export const NetDataCentre: React.FC<DevP & {open?: number}> = ({x, y, s, o, glow, f = 0, open = 1}) => (
	<G x={x} y={y} s={s} o={o}>
		<Halo r={195} glow={glow} />
		<rect x={-165} y={-85} width={330} height={200} rx={8} fill="#D5DCE2" stroke={DARK} strokeWidth={5} />
		<rect x={-178} y={-112} width={356} height={36} rx={8} fill="#5E6C77" />
		<rect x={-148} y={-62} width={296} height={164} fill="#1D262C" />
		{[0, 1, 2, 3].map((i) => (
			<g key={i} transform={`translate(${-111 + i * 74} 20)`}>
				<rect x={-31} y={-72} width={62} height={146} rx={5} fill="#43515B" />
				{[0, 1, 2, 3, 4].map((j) => (
					<g key={j}>
						<rect x={-25} y={-66 + j * 28} width={50} height={21} rx={3} fill="#5D6C77" />
						<circle cx={8} cy={-55.5 + j * 28} r={4} fill={Math.sin(f / 5 + i * 2.3 + j * 1.1) > -0.2 ? '#7FE08E' : '#2F5B43'} />
						<circle cx={18} cy={-55.5 + j * 28} r={4} fill={Math.sin(f / 3 + i + j * 2.7) > 0.1 ? '#FFD24D' : '#6B5B2A'} />
					</g>
				))}
			</g>
		))}
		{open < 0.99 ? <rect x={-148} y={-62} width={296 * (1 - open)} height={164} fill="#BCC6CE" /> : null}
	</G>
);

export const NetHouse: React.FC<DevP & {wall?: string; roof?: string; shut?: number}> = ({x, y, s, o, glow, wall = '#F0D9AE', roof = '#A5552F', shut, children}) => (
	<G x={x} y={y} s={s} o={o}>
		<Halo r={135} glow={glow} />
		<rect x={-78} y={-24} width={156} height={114} fill={wall} stroke={DARK} strokeWidth={4} />
		<path d="M-104 -20 L0 -95 L104 -20 Z" fill={roof} stroke={DARK} strokeWidth={4} strokeLinejoin="round" />
		{children ?? (
			<>
				<rect x={-18} y={28} width={36} height={62} fill="#7C4A26" />
				{[-52, 52].map((c) => (
					<g key={c}>
						<rect x={c - 16} y={8} width={32} height={32} fill="#A9CBE6" stroke={DARK} strokeWidth={3} />
						{shut ? <rect x={c - 18} y={6} width={36} height={36 * shut} fill="#6E4A2C" /> : null}
						{shut && shut > 0.9 ? <path d={`M${c - 18} 16 h36 M${c - 18} 25 h36 M${c - 18} 34 h36`} stroke="#4F331C" strokeWidth={3} /> : null}
					</g>
				))}
			</>
		)}
	</G>
);

/** A matatu, driving right. Children sit on the roof (y about -70). */
export const NetBus: React.FC<{x: number; y: number; s?: number; o?: number; color?: string; sign?: string; flip?: boolean; children?: React.ReactNode}> = ({x, y, s = 1, o, color = 'white', sign, flip, children}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s} o={o}>
			<g transform={flip ? 'scale(-1 1)' : undefined}>
				<path d="M-120 44 V-34 Q-120 -50 -104 -50 H62 Q78 -50 88 -34 L108 0 Q122 4 122 18 V44 Z" fill={color} stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
				<path d="M-120 14 H119" stroke={topic.accent} strokeWidth={13} />
				{[-104, -52, 0].map((c) => <rect key={c} x={c} y={-38} width={42} height={36} rx={5} fill="#A9CBE6" stroke={DARK} strokeWidth={3} />)}
				<path d="M54 -38 H66 L88 -2 H54 Z" fill="#A9CBE6" stroke={DARK} strokeWidth={3} />
				{[-70, 74].map((c) => (
					<g key={c}>
						<circle cx={c} cy={46} r={21} fill={DARK} />
						<circle cx={c} cy={46} r={9} fill={GREY} />
					</g>
				))}
			</g>
			{sign ? <Pill x={0} y={-76} size={34} bg="white" ink={colors.ink} border={DARK}>{sign}</Pill> : null}
			{children}
		</G>
	);
};

export type Kind = 'phone' | 'laptop' | 'router' | 'server' | 'mast' | 'printer' | 'isp' | 'datacentre' | 'house';
export const DEVICES: Record<Kind, {C: React.FC<DevP>; half: number}> = {
	phone: {C: NetPhone, half: 80},
	laptop: {C: NetLaptop, half: 74},
	router: {C: NetRouter, half: 64},
	server: {C: NetServer, half: 95},
	mast: {C: NetMast, half: 125},
	printer: {C: NetPrinter, half: 90},
	isp: {C: NetIsp, half: 105},
	datacentre: {C: NetDataCentre, half: 115},
	house: {C: NetHouse, half: 90},
};
/** Any device by name, with a label under it. */
export const Device: React.FC<DevP & {kind: Kind; label?: string; size?: number}> = ({kind, label, size = 38, ...p}) => {
	const {C, half} = DEVICES[kind];
	return (
		<>
			<C {...p} />
			{label ? <Txt x={p.x} y={p.y + half * (p.s ?? 1) + size * 0.85} size={size} o={(p.o ?? 1) * Math.min(1, (p.s ?? 1) * 1.5)}>{label}</Txt> : null}
		</>
	);
};

/* ---------------- links and packets ---------------- */

/** A cable (or radio, with `air`) that draws itself as p goes 0..1. glow sends light along it. */
export const Link: React.FC<{pts: Pt[]; p?: number; color?: string; w?: number; glow?: number; air?: boolean; f?: number; o?: number}> = ({pts, p = 1, color, w = 9, glow = 0, air, f = 0, o = 1}) => {
	const topic = useTopic();
	if (p <= 0.005 || o <= 0.005) return null;
	const n = 40;
	const part = p >= 1 ? pts : Array.from({length: n + 1}, (_, i) => along(pts, (i / n) * p));
	const d = pathOf(part);
	const line = {fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round'} as const;
	return (
		<g opacity={o}>
			{glow > 0.01 ? <path d={d} {...line} stroke={GOLD} strokeWidth={w * 3} opacity={0.35 * glow} /> : null}
			{air ? <path d={d} {...line} stroke={color ?? topic.accent} strokeWidth={w} strokeDasharray="2 24" strokeDashoffset={-f * 1.6} /> : <path d={d} {...line} stroke={color ?? '#6B7883'} strokeWidth={w} />}
			{glow > 0.01 && !air ? <path d={d} {...line} stroke="#FFF3B0" strokeWidth={w * 0.62} strokeDasharray="26 44" strokeDashoffset={-f * 5} opacity={glow} /> : null}
		</g>
	);
};

/** An envelope. label (a number, short) shows on its seal. */
export const Envelope: React.FC<{x: number; y: number; s?: number; o?: number; r?: number; label?: React.ReactNode; color?: string}> = ({x, y, s, o, r, label, color}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s} o={o} r={r}>
			<rect x={-50} y={-33} width={100} height={66} rx={8} fill={color ?? '#FFFDF5'} stroke={topic.accent} strokeWidth={6} />
			<path d="M-47 -29 L0 8 L47 -29" fill="none" stroke={topic.accent} strokeWidth={6} strokeLinejoin="round" />
			{label !== undefined ? (
				<>
					<circle cy={2} r={25} fill={topic.accent} />
					<text textAnchor="middle" dominantBaseline="central" y={3} fontSize={36} fontWeight={800} fill="white">{label}</text>
				</>
			) : null}
		</G>
	);
};

/** An envelope that travels along pts. Hidden at p <= 0; `stay` keeps it at the end. */
export const Packet: React.FC<{pts: Pt[]; p: number; s?: number; label?: React.ReactNode; color?: string; stay?: boolean; lift?: number}> = ({pts, p, s = 1, label, color, stay = true, lift = 0}) => {
	if (p <= 0.001 || (!stay && p >= 0.999)) return null;
	const [x, y] = along(pts, p);
	return <Envelope x={x} y={y - lift} s={s * Math.min(1, p * 12 + 0.3)} label={label} color={color} />;
};

/* ---------------- PacketTrip: a reusable visual driven by props ---------------- */

type TripNode = {id: string; kind: Kind; x: number; y: number; s?: number; label?: string; beat?: number; at?: number};
type TripLink = {a: string; b: string; bend?: number; air?: boolean; beat?: number; at?: number};
type Trip = {beat?: number; from: number; to: number; path: string[]; label?: string; say?: string; color?: string};
/**
 * PacketTrip: devices joined by links, with envelopes moving between them.
 *  nodes: [{id, kind, x, y, s, label, beat, at}]   appears in that beat at that part (0..1) of it
 *  links: [{a, b, bend, air, beat, at}]            air = radio
 *  trips: [{beat, from, to, path: [ids], label, say}]  from/to are parts (0..1) of the beat;
 *         `say` is a word shown above the envelope while it moves
 */
export const PacketTrip: Visual = ({beat, beatFrame: f, beats, nodes = [], links = [], trips = []}) => {
	const N = nodes as TripNode[];
	const L = links as TripLink[];
	const dur = beats[beat].dur;
	const byId = Object.fromEntries(N.map((n) => [n.id, n]));
	const shown = (b = 0, at = 0) => (beat > b ? 9999 : beat < b ? -1 : f - at * dur);
	const road = (a: string, b: string): Pt[] => {
		const l = L.find((k) => (k.a === a && k.b === b) || (k.a === b && k.b === a));
		return bendPts([byId[a].x, byId[a].y], [byId[b].x, byId[b].y], l?.bend ?? 0);
	};
	const moving = (trips as Trip[]).filter((t) => (t.beat ?? 0) === beat);
	return (
		<Stage>
			{L.map((l, i) => {
				const t = shown(l.beat, l.at);
				const busy = moving.some((k) => f >= k.from * dur && f <= k.to * dur + 8 && k.path.some((q, j) => j > 0 && [q, k.path[j - 1]].sort().join() === [l.a, l.b].sort().join()));
				return <Link key={i} pts={road(l.a, l.b)} air={l.air} p={t < 0 ? 0 : ease(t, 0, 20)} glow={busy ? 1 : 0} f={f} />;
			})}
			{N.map((n) => {
				const t = shown(n.beat, n.at);
				const full = n.s ?? 1;
				return <Device key={n.id} kind={n.kind} x={n.x} y={n.y} s={t < 0 ? 0 : full * pop(t, 30, 0)} label={n.label} f={f} />;
			})}
			{moving.map((t, i) => {
				const p = ease(f, t.from * dur, t.to * dur);
				const pts = joinPts(...t.path.slice(1).map((q, j) => road(t.path[j], q)));
				const gone = f > t.to * dur + 12;
				if (p <= 0.001 || gone) return null;
				const [x, y] = along(pts, p);
				return (
					<g key={i}>
						<Packet pts={pts} p={p} label={t.label} color={t.color} />
						{t.say ? <Pill x={x} y={y - 66} size={36} bg="white" ink={colors.ink} border={GOLD}>{t.say}</Pill> : null}
					</g>
				);
			})}
		</Stage>
	);
};

/* ==================================================================== */
/* pictures of this lesson                                               */
/* ==================================================================== */

/** Curved arrow drawn as p goes 0..1. */
export const Arc: React.FC<{a: Pt; b: Pt; lift?: number; p: number; color?: string; w?: number}> = ({a, b, lift = 0, p, color, w = 9}) => {
	const topic = useTopic();
	if (p <= 0.02) return null;
	const pts = bendPts(a, b, lift);
	const e = along(pts, p);
	const q = along(pts, Math.max(0, p - 0.06));
	const ang = (Math.atan2(e[1] - q[1], e[0] - q[0]) * 180) / Math.PI;
	return (
		<>
			<Link pts={pts} p={Math.max(0.01, p - 0.03)} color={color ?? topic.accent} w={w} />
			<path d="M8 0 L-26 -19 L-26 19 Z" fill={color ?? topic.accent} transform={`translate(${e[0]} ${e[1]}) rotate(${ang})`} />
		</>
	);
};

const NewsHook: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const tM = cue('He tells the market');
	const tB = cue('The matatu driver');
	const tW = cue('Someone sends');
	const tN = cue('People and roads');
	const drive = ease(f, tB + 12, tW - 4);
	const net = ease(f, tN, tN + 20);
	const col = net > 0.5 ? GOLD : undefined;
	return (
		<Stage h={460}>
			<Txt x={0} y={14} size={56} anchor="start" o={ease(f, 4, 18)}>How does news travel?</Txt>
			<Arc a={[330, 270]} b={[640, 130]} lift={20} p={ease(f, tM, tM + 18)} color={col} />
			<Arc a={[330, 300]} b={[640, 290]} p={ease(f, tB, tB + 18)} color={col} />
			<Arc a={[330, 330]} b={[660, 420]} lift={-14} p={ease(f, tW, tW + 18)} color={col} />
			<Emo x={210} y={300} size={210} s={popAt(f, 6)}>👨🏿</Emo>
			<G x={215} y={140} s={popAt(f, cue('wants to tell'))}>
				<rect x={-185} y={-46} width={370} height={82} rx={30} fill="white" stroke={DARK} strokeWidth={5} />
				<path d="M-20 34 L0 62 L24 34" fill="white" stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
				<text textAnchor="middle" dominantBaseline="central" y={-4} fontSize={40} fontWeight={800} fill={colors.ink}>Meeting Friday!</text>
			</G>
			<Emo x={735} y={120} size={110} s={popAt(f, tM + 12)}>🧺</Emo>
			<Emo x={850} y={120} size={110} s={popAt(f, tM + 18)}>👩🏾</Emo>
			<Txt x={930} y={120} anchor="start" size={44} o={ease(f, tM + 14, tM + 28)}>the market</Txt>
			<path d="M640 340 H1360" stroke="#C9B48A" strokeWidth={14} strokeLinecap="round" opacity={ease(f, tB, tB + 14)} />
			<NetBus x={lerp(760, 1190, drive)} y={278} s={0.95 * popAt(f, tB + 8)} />
			<NetHouse x={1440} y={280} s={0.8 * popAt(f, tB + 20)} />
			<NetHouse x={1590} y={290} s={0.7 * popAt(f, tB + 26)} roof="#7C6A3B" />
			<Txt x={1510} y={175} size={44} o={ease(f, tB + 20, tB + 34)}>next village</Txt>
			<NetPhone x={735} y={430} s={0.72 * popAt(f, tW + 10)} />
			<Link pts={bendPts([800, 430], [1160, 430], 30)} air f={f} p={ease(f, tW + 14, tW + 30)} w={11} />
			<NetPhone x={1210} y={430} s={0.72 * popAt(f, tW + 24)} />
			<Packet pts={bendPts([800, 430], [1160, 430], 30)} p={ease(f, tW + 26, tW + 60)} s={0.8} stay={false} />
			<Txt x={1275} y={430} anchor="start" size={44} o={ease(f, tW + 18, tW + 32)}>WhatsApp</Txt>
		</Stage>
	);
};

/* ---- beat 1-2: things connected; homestead = LAN ---- */

const HomeNetwork: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-01/HomeNetwork', beat, beats);
	if (beat === 0) {
		const A: Pt = [330, 190];
		const B: Pt = [850, 440];
		const C: Pt = [1370, 190];
		const tMove = cue('so that messages');
		const tL = cue('Computers or phones');
		const tm = cue('share messages');
		const tf = cue('files or');
		const tp = cue('a printer');
		const end = cue('make a computer');
		const join = [cue('connected') + 4, cue('connected') + 12, cue('connected') + 20].map((a) => ease(f, a, a + 18));
		return (
			<Stage>
				<Link pts={[A, B]} p={join[0]} f={f} glow={ease(f, end, end + 12)} />
				<Link pts={[A, C]} p={join[1]} f={f} glow={ease(f, end, end + 12)} />
				<Link pts={[B, C]} p={join[2]} f={f} glow={ease(f, end, end + 12)} />
				<Packet pts={[A, C]} p={ease(f, tMove, tMove + 36)} stay={false} />
				<Packet pts={[C, B]} p={ease(f, tMove + 24, tMove + 60)} stay={false} />
				<Packet pts={[B, A]} p={ease(f, tm, tm + 34)} stay={false} />
				{f > tf && f < tf + 36 ? <Emo x={lerp(A[0], B[0], ease(f, tf, tf + 34))} y={lerp(A[1], B[1], ease(f, tf, tf + 34))} size={84}>📄</Emo> : null}
				{f > tp && f < tp + 30 ? <Emo x={lerp(A[0], C[0], ease(f, tp, tp + 28))} y={A[1]} size={84}>📄</Emo> : null}
				<NetLaptop x={A[0]} y={A[1]} s={1.4 * popAt(f, 2)} glow={ease(f, tL, tL + 8) * (1 - ease(f, tm, tm + 10))} />
				<NetPhone x={B[0]} y={B[1]} s={1.3 * popAt(f, 9)} glow={ease(f, tL + 14, tL + 22) * (1 - ease(f, tm, tm + 10))} />
				<NetPrinter x={C[0]} y={C[1]} s={1.4 * popAt(f, 16)} paper={ease(f, tp + 24, tp + 48)} />
				<Txt x={A[0]} y={A[1] + 150} o={ease(f, 10, 20)}>laptop</Txt>
				<Txt x={B[0]} y={B[1] + 135} o={ease(f, 16, 26)}>phone</Txt>
				<Txt x={C[0]} y={C[1] + 160} o={ease(f, 22, 32)}>printer</Txt>
				<Pill x={850} y={70} size={54} s={popAt(f, end)}>a computer network</Pill>
			</Stage>
		);
	}
	const spots: {q: Pt; k: Kind; roof: string}[] = [
		{q: [470, 160], k: 'laptop', roof: '#A5552F'},
		{q: [1230, 160], k: 'phone', roof: '#7C6A3B'},
		{q: [470, 470], k: 'laptop', roof: '#7C6A3B'},
		{q: [1230, 470], k: 'printer', roof: '#A5552F'},
	];
	const O: Pt = [850, 320];
	const tC = cue('sharing one courtyard');
	const tLan = cue('A LAN');
	const tDev = cue('A few computers');
	const tR = cue('joined through');
	const tEnd = cue('The router is the courtyard');
	const back = ease(f, tEnd, tEnd + 14);
	return (
		<Stage>
			<ellipse cx={850} cy={318} rx={690 * ease(f, tLan, tLan + 24)} ry={318} fill={topic.soft} opacity={0.75 * ease(f, tLan, tLan + 24)} stroke={topic.accent} strokeWidth={7} strokeDasharray="26 18" />
			<ellipse cx={O[0]} cy={O[1] + 14} rx={190} ry={104} fill="#DCC08C" opacity={ease(f, tC - 6, tC + 10) * lerp(1, 0.55, ease(f, tR, tR + 16)) + 0.4 * back} stroke={back > 0.1 ? GOLD : 'none'} strokeWidth={8 * back} />
			{spots.map(({q}, i) => (
				<React.Fragment key={i}>
					<Link pts={[q, O]} p={ease(f, tC + i * 4, tC + 16 + i * 4) * (1 - ease(f, tR - 8, tR))} color="#C9B48A" w={18} />
					<Link pts={[q, O]} p={ease(f, tR + 12 + i * 5, tR + 32 + i * 5)} f={f} glow={ease(f, tR + 40, tR + 56)} />
				</React.Fragment>
			))}
			<Emo x={O[0]} y={O[1] - 14} size={130} s={popAt(f, tC)} o={1 - ease(f, tR - 6, tR + 6)}>🌳</Emo>
			{spots.map(({q, k, roof}, i) => {
				const turn = ease(f, tDev + i * 6, tDev + 14 + i * 6);
				const {C} = DEVICES[k];
				return (
					<React.Fragment key={i}>
						<NetHouse x={q[0]} y={q[1]} s={1.15 * popAt(f, 4 + i * 5)} o={1 - turn} roof={roof} />
						<C x={q[0]} y={q[1]} s={1.15 * turn} f={f} />
					</React.Fragment>
				);
			})}
			<NetRouter x={O[0]} y={O[1]} s={1.35 * popAt(f, tR)} f={f} />
			<Txt x={O[0]} y={O[1] + 108} size={40} o={ease(f, tR + 8, tR + 20)} halo="#F0E2BF">{back > 0.5 ? 'router = courtyard' : 'Wi-Fi router'}</Txt>
			<Txt x={O[0]} y={O[1] + 100} size={40} o={ease(f, tC, tC + 10) * (1 - ease(f, tR - 6, tR + 4))} halo="#F0E2BF">courtyard</Txt>
			<Pill x={850} y={40} size={56} s={popAt(f, tLan)}>LAN</Pill>
			<Txt x={850} y={112} size={40} o={ease(f, cue('a local area'), cue('a local area') + 12)} color={topic.accent} halo={topic.soft}>local area network</Txt>
		</Stage>
	);
};

/* ---- beat 3: zoom out from homestead to countries ---- */

const K = 0.2;
const MID: Pt = [850, 280];
type Cluster = {slot: Pt; nodes: Pt[]; links: [number, number][]; icon: string; ring: string};
// node 0 of each level holds the level before it
const LEVELS: Cluster[] = [
	{slot: [440, 190], nodes: [[440, 190], [850, 130], [1290, 200], [600, 430], [1090, 430]], links: [[0, 1], [1, 2], [0, 3], [1, 4], [3, 4], [2, 4]], icon: '🛖', ring: '#EAD9B0'},
	{slot: [1250, 190], nodes: [[1250, 190], [830, 130], [420, 200], [620, 430], [1080, 430]], links: [[0, 1], [1, 2], [2, 3], [3, 4], [0, 4], [1, 3]], icon: '🏘️', ring: '#CFE3C0'},
	{slot: [330, 200], nodes: [[330, 200], [640, 130], [560, 430], [1130, 140], [1430, 250], [1140, 430]], links: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 5], [3, 4], [4, 5]], icon: '🏙️', ring: '#CFE0EE'},
];
const STEPS = ['Homestead', 'Village', 'Town', 'Countries'];

const Homestead: React.FC<{f: number}> = ({f}) => {
	const hs: Pt[] = [[560, 150], [1140, 150], [560, 440], [1140, 440]];
	return (
		<>
			<ellipse cx={850} cy={290} rx={520} ry={270} fill="#EAD9B0" />
			{hs.map((h, i) => <Link key={i} pts={[h, MID]} f={f} glow={0.8} />)}
			{hs.map((h, i) => <NetHouse key={i} x={h[0]} y={h[1]} s={1.05} roof={i % 3 ? '#7C6A3B' : '#A5552F'} />)}
			<NetRouter x={MID[0]} y={MID[1]} s={1.3} f={f} />
		</>
	);
};

const LevelView: React.FC<{k: number; f: number; inner: number; rules?: number}> = ({k, f, inner, rules = 0}) => {
	const c = LEVELS[k];
	return (
		<>
			{k === 2 ? (
				<>
					<path d="M120 90 Q420 -50 760 60 Q860 300 720 520 Q400 600 160 500 Q30 300 120 90 Z" fill="#DDE8C8" />
					<path d="M960 90 Q1250 -20 1560 80 Q1660 320 1540 510 Q1250 590 980 500 Q900 300 960 90 Z" fill="#EFDDBC" />
					<path d="M850 40 V540" stroke="#9CC6E4" strokeWidth={76} strokeLinecap="round" />
				</>
			) : null}
			{c.links.map(([a, b], i) => <Link key={i} pts={[c.nodes[a], c.nodes[b]]} f={f} glow={0.9} />)}
			{c.nodes.map((q, i) => (
				<g key={i}>
					<circle cx={q[0]} cy={q[1]} r={92} fill={c.ring} stroke="white" strokeWidth={8} />
					<Emo x={q[0]} y={q[1]} size={112} o={i === 0 ? 1 - inner : 1}>{c.icon}</Emo>
					{rules > 0 ? <G x={q[0] + 72} y={q[1] - 62} s={popAt(rules, i * 4)}><circle r={32} fill={colors.good} stroke="white" strokeWidth={5} /><path d="M-14 1 L-4 12 L15 -11" fill="none" stroke="white" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></G> : null}
				</g>
			))}
		</>
	);
};

const ZoomOut: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-01/ZoomOut', beat, beats);
	const ts = [cue('Homesteads join'), cue('villages join towns'), cue('towns join cities')];
	const tNet = cue('The internet is');
	const tOwn = cue('Nobody owns');
	const tRule = cue('It works because');
	let k = -1;
	ts.forEach((t, i) => {
		if (f >= t) k = i;
	});
	const zoom = k < 0 ? 1 : ease(f, ts[k], ts[k] + 38);
	let view: React.ReactNode;
	if (k < 0) view = <Homestead f={f} />;
	else {
		const S = LEVELS[k].slot;
		const z = Math.exp(Math.log(1 / K) * (1 - zoom));
		const w = (z - 1) / (1 / K - 1);
		const T: Pt = [S[0] + (MID[0] - S[0]) * w, S[1] + (MID[1] - S[1]) * w];
		const inner = 1 - ease(zoom, 0.72, 0.98);
		view = (
			<g transform={`translate(${T[0]} ${T[1]}) scale(${z}) translate(${-S[0]} ${-S[1]})`}>
				<LevelView k={k} f={f} inner={inner} rules={k === 2 && f > tRule ? f - tRule : 0} />
				{inner > 0.01 ? (
					<g opacity={inner} transform={`translate(${S[0]} ${S[1]}) scale(${K}) translate(${-MID[0]} ${-MID[1]})`}>
						{k === 0 ? <Homestead f={f} /> : <LevelView k={k - 1} f={f} inner={0} />}
					</g>
				) : null}
			</g>
		);
	}
	const cur = Math.min(3, k + 1);
	const chipO = 1 - ease(f, tNet - 8, tNet);
	return (
		<Stage>
			<clipPath id="zoomview"><rect x={0} y={-12} width={1700} height={566} rx={30} /></clipPath>
			<g clipPath="url(#zoomview)">{view}</g>
			<g opacity={chipO}>
				{STEPS.map((t, i) => (
					<React.Fragment key={t}>
						<Pill x={320 + i * 355} y={598} size={40} bg={i === cur ? topic.accent : 'white'} ink={i === cur ? 'white' : i < cur ? topic.accent : '#A8A192'} border={i <= cur ? topic.accent : colors.line}>{t}</Pill>
						{i < 3 ? <Txt x={497 + i * 355} y={598} size={42} color={i < cur ? topic.accent : '#B5AE9F'}>→</Txt> : null}
					</React.Fragment>
				))}
			</g>
			<Pill x={f < tOwn - 8 ? 850 : lerp(850, 430, ease(f, tOwn - 8, tOwn + 8))} y={598} size={44} s={popAt(f, tNet)}>internet = a network of networks</Pill>
			<Pill x={1050} y={598} size={40} s={popAt(f, tOwn)} bg="white" ink={colors.ink} border={topic.accent}>no single owner</Pill>
			<Pill x={1450} y={598} size={40} s={popAt(f, cue('the same rules') - 10)} bg="white" ink={colors.good} border={colors.good}>✓ same rules</Pill>
		</Stage>
	);
};

/* ---- beats 5-6: cables, sea, data centre; the whole chain ---- */

const Terrain: React.FC<{f: number; x1: number; x2: number; y: number; bottom: number; right?: number; left?: number}> = ({f, x1, x2, y, bottom, left = -20, right = 1720}) => (
	<>
		<path d={`M${left} ${y} H${x1} Q${x1 + 40} ${bottom - 60} ${x1 + 110} ${bottom} H${left} Z`} fill="#D9BE8C" />
		<path d={`M${right} ${y} H${x2} Q${x2 - 40} ${bottom - 60} ${x2 - 110} ${bottom} H${right} Z`} fill="#D9BE8C" />
		<path d={`M${x1} ${y + 12} Q${x1 + 40} ${bottom - 60} ${x1 + 110} ${bottom} H${x2 - 110} Q${x2 - 40} ${bottom - 60} ${x2} ${y + 12} Z`} fill="#8FC1E3" />
		<path d={`M${x1 + 2} ${y + 14} ` + Array.from({length: 8}, (_, i) => `q${(x2 - x1) / 32} ${-14 - 5 * Math.sin(f / 9 + i)} ${(x2 - x1) / 16} 0 t${(x2 - x1) / 16} 0`).join(' ')} fill="none" stroke="#5E9CC7" strokeWidth={7} strokeLinecap="round" />
		<path d={`M${left} ${y} H${x1} M${x2} ${y} H${right}`} stroke="#8DB27A" strokeWidth={14} />
	</>
);

const fibre: Pt[] = [[140, 250], [140, 410], [700, 410], [770, 440], [840, 545], [1160, 545], [1230, 440], [1300, 410], [1470, 410], [1470, 250]];

const FibreRoad: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-01/FibreRoad', beat, beats);
	if (beat === 0) {
		const tGlass = cue('glass as thin');
		const tSea = cue('Between continents');
		const tDc = cue('It arrives');
		const tB = cue('a building full');
		const p = f < tSea ? 0.38 * ease(f, 12, tSea - 6) : lerp(0.38, 1, ease(f, tSea, tDc + 6));
		const lens = popAt(f, tGlass);
		return (
			<Stage>
				<Terrain f={f} x1={740} x2={1260} y={300} bottom={610} />
				<path d="M250 296 H730" stroke="#5B6660" strokeWidth={26} />
				<path d="M262 296 H730" stroke="white" strokeWidth={4} strokeDasharray="26 22" />
				<NetBus x={lerp(330, 600, ((f / 150) % 1))} y={246} s={0.7} />
				<Link pts={fibre} p={ease(f, 2, 40)} color="#3E6E93" w={11} glow={1} f={f} />
				<NetIsp x={140} y={190} s={1} />
				<NetDataCentre x={1470} y={181} s={1.0} f={f} open={ease(f, tB, tB + 26)} glow={ease(f, tDc, tDc + 10) * (1 - ease(f, tB, tB + 20))} />
				<Txt x={490} y={362} size={38} o={ease(f, 20, 34)} halo="#D9BE8C">fibre cable under the road</Txt>
				<G x={250} y={508} s={lens} o={1 - ease(f, tDc + 60, tDc + 75)}>
					<path d="M-20 -80 L0 -96 L20 -80" fill={DARK} />
					<circle r={86} fill="white" stroke={DARK} strokeWidth={9} />
					<clipPath id="lens"><circle r={80} /></clipPath>
					<g clipPath="url(#lens)">
						<path d="M-90 -14 H90 M-90 14 H90" stroke="#8FB7D3" strokeWidth={5} />
						<rect x={-90} y={-12} width={180} height={24} fill="#DDF0FB" />
						{[0, 1, 2].map((i) => <circle key={i} cx={-90 + ((f * 4 + i * 62) % 186)} r={9} fill={GOLD} />)}
					</g>
				</G>
				<Txt x={356} y={490} anchor="start" size={38} o={lens * (1 - ease(f, tSea + 50, tSea + 60))} halo="#D9BE8C">glass, thin as a hair</Txt>
				<Txt x={356} y={538} anchor="start" size={38} color="#8A5A00" o={ease(f, cue('carrying light'), cue('carrying light') + 10) * (1 - ease(f, tSea + 50, tSea + 60))} halo="#D9BE8C">it carries light</Txt>
				<Emo x={1000 + Math.sin(f / 40) * 90} y={440 + Math.sin(f / 13) * 8} size={74} flip={Math.cos(f / 40) > 0}>🐟</Emo>
				<Txt x={1000} y={372} size={40} o={ease(f, tSea + 14, tSea + 28)} halo="#8FC1E3">undersea cable</Txt>
				<Packet pts={fibre} p={p} s={0.95} stay={f < tB + 10} />
				<Pill x={1470} y={26} size={40} s={popAt(f, tDc + 6)}>data centre</Pill>
				<Pill x={1470} y={350} size={42} s={popAt(f, cue('called servers'))} bg="white" ink={colors.ink} border={topic.accent}>rows of servers</Pill>
			</Stage>
		);
	}
	const Ph: Pt = [110, 330];
	const Ro: Pt = [380, 120];
	const Ma: Pt = [380, 400];
	const Is: Pt = [690, 230];
	const cable: Pt[] = [[690, 330], [690, 420], [860, 420], [920, 505], [1150, 505], [1210, 420], [1470, 420], [1470, 330]];
	const tMost = cue('the internet is mostly');
	const tAir = cue('Only the first');
	const cableGlow = ease(f, tMost, tMost + 10) * (1 - ease(f, tAir - 4, tAir + 8));
	const airGlow = ease(f, tAir, tAir + 10);
	const tEnd = cue('through the air');
	const all: Pt[] = [Ph, Ro, [600, 230], ...cable];
	return (
		<Stage>
			<Terrain f={f} x1={840} x2={1230} y={345} bottom={545} left={560} />
			<ellipse cx={245} cy={222} rx={262} ry={148} transform="rotate(-38 245 222)" fill={topic.soft} stroke={topic.accent} strokeWidth={6} strokeDasharray="22 15" opacity={ease(f, 10, 26)} />
			<Link pts={[Ph, Ro]} air f={f} w={10 + 6 * airGlow} glow={airGlow} />
			<Link pts={[Ph, Ma]} air f={f} w={10 + 6 * airGlow} glow={airGlow} />
			<Link pts={[Ro, [600, 230]]} f={f} w={11} glow={cableGlow} />
			<Link pts={[Ma, [600, 260]]} f={f} w={11} glow={cableGlow} />
			<Link pts={cable} color="#3E6E93" w={11} f={f} glow={cableGlow} />
			<NetPhone x={Ph[0]} y={Ph[1]} s={0.95} glow={airGlow} />
			<NetRouter x={Ro[0]} y={Ro[1]} s={0.95} f={f} glow={airGlow} />
			<NetMast x={Ma[0]} y={Ma[1]} s={0.95} f={f} glow={airGlow} />
			<NetIsp x={Is[0]} y={Is[1]} s={1.05} />
			<NetDataCentre x={1470} y={235} s={0.95} f={f} />
			<Txt x={110} y={440}>phone</Txt>
			<Txt x={380} y={208} halo={topic.soft}>router</Txt>
			<Txt x={380} y={545}>mast</Txt>
			<Txt x={1035} y={450} halo="#8FC1E3">undersea cable</Txt>
			<Txt x={1470} y={384} size={36} halo="#D9BE8C">data centre</Txt>
			<Pill x={130} y={30} size={48} s={popAt(f, 14)}>LAN</Pill>
			<G o={ease(f, 20, 34)}>
				<path d="M560 560 V580 H1660 V560" fill="none" stroke={topic.accent} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
			</G>
			<Pill x={1110} y={582} size={44} s={popAt(f, 22)}>the internet</Pill>
			<Packet pts={all} p={ease(f, 8, tAir - 4)} stay={false} s={0.8} />
			<Pill x={1090} y={150} size={44} bg="#FFF3C4" ink={colors.ink} border={GOLD} s={popAt(f, tMost + 6)} o={1 - ease(f, tAir, tAir + 10)}>mostly cables</Pill>
			<Pill x={1090} y={150} size={44} bg="#FFF3C4" ink={colors.ink} border={GOLD} s={popAt(f, tEnd - 6)}>← air: first step only</Pill>
		</Stage>
	);
};

/* ---- try and quiz pictures ---- */

const TryChain: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = tryCue(lessonJson, beats[0].dur);
	const items: {t: string; at: number; d: React.ReactNode}[] = [
		{t: 'phone', at: cue('phone, mast'), d: <NetPhone x={0} y={0} s={0.85} />},
		{t: 'mast / router', at: cue('mast or router'), d: <><NetMast x={-46} y={-2} s={0.4} f={f} /><NetRouter x={46} y={14} s={0.5} f={f} /></>},
		{t: 'ISP', at: cue('I S P'), d: <NetIsp x={0} y={0} s={0.62} />},
		{t: 'cable', at: cue('cable, data'), d: <Link pts={bendPts([-80, 20], [80, 20], 40)} color="#3E6E93" w={14} glow={1} f={f} />},
		{t: 'data centre', at: cue('data centre'), d: <NetDataCentre x={0} y={0} s={0.5} f={f} />},
	];
	return (
		<Stage w={1080} h={300}>
			{items.map((it, i) => (
				<G key={i} x={104 + i * 218} y={140} s={popAt(f, it.at)}>
					<rect x={-102} y={-120} width={204} height={250} rx={26} fill="white" stroke={topic.accent} strokeWidth={5} />
					<g transform="translate(0 -32)">{it.d}</g>
					<Txt x={0} y={92} size={it.t.length > 10 ? 29 : 36} halo="none">{it.t}</Txt>
				</G>
			))}
		</Stage>
	);
};

const QuizLan: Visual = ({beatFrame: f, beats}) => {
	const at = quizAnswerAt(lessonJson, beats[0].dur);
	const ok = ease(f, at, at + 14);
	const hub: Pt = [420, 118];
	const kids: Pt[] = [[190, 160], [650, 160], [420, 215]];
	const net: Pt[] = [[1060, 70], [1230, 190], [1290, 50], [1450, 160], [1540, 50]];
	return (
		<Stage h={240}>
			<rect x={70} y={-8} width={700} height={256} rx={30} fill="#F6EBD0" stroke={ok > 0.5 ? colors.good : colors.line} strokeWidth={6} />
			{kids.slice(0, 2).map((k, i) => <Link key={i} pts={[k, [420, 90]]} air f={f} />)}
			<NetRouter x={hub[0]} y={90} s={0.95} f={f} />
			<Emo x={150} y={90} size={96}>👦🏿</Emo>
			<NetPhone x={235} y={165} s={0.62} />
			<Emo x={695} y={90} size={96}>👧🏾</Emo>
			<NetPhone x={610} y={165} s={0.62} />
			<Emo x={375} y={196} size={88}>🧑🏾</Emo>
			<NetPhone x={455} y={196} s={0.5} />
			<g opacity={1 - 0.5 * ok}>
				<rect x={930} y={-8} width={700} height={256} rx={30} fill="#E3EEF6" stroke={colors.line} strokeWidth={6} />
				{[[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4]].map(([a, b], i) => <Link key={i} pts={[net[a], net[b]]} f={f} glow={0.8} />)}
				{net.map((q, i) => (
					<g key={i}>
						<circle cx={q[0]} cy={q[1]} r={46} fill="white" stroke="#9CC6E4" strokeWidth={5} />
						<Emo x={q[0]} y={q[1]} size={54}>{['🏘️', '🏙️', '🛖', '🏢', '🌍'][i]}</Emo>
					</g>
				))}
			</g>
		</Stage>
	);
};

export {BLUE};
export const visuals: Record<string, Visual> = {PacketTrip, NewsHook, HomeNetwork, ZoomOut, FibreRoad, TryChain, QuizLan};
