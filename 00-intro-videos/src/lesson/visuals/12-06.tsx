import React from 'react';
import {useVideoConfig} from 'remotion';
import {colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import type {Lesson, SceneVisual} from '../types';
import lessonJson from '../../lessons/12-06.json';
import {Arr, CCW, CW, Controller, DroneSide, Em, Mark, MOTOR_DIR, Person, Prop, Stage, Turn, Txt, YEL, during, linear, mix, tween} from './12-01';

/*
 * 12.6 Parts of a drone. Exports a kit drone whose every part can be lit,
 * moved or hidden on its own, plus cue helpers used by 12.7 to 12.9.
 *   KitDrone   open-frame quad from above, nose up, about 600 x 530 units at s = 1
 *   HOME       where each part sits; pass `place` to move parts (build, exploded view)
 *   JobRow     icon + name + job card      OxCart   cart with parts that glow
 *   cuesFor    frame at which a phrase of the narration is spoken
 */

/* ------------------------------ timing ------------------------------ */

const spoken = (t: string) => t.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1');
const weight = (s: string) => {
	let n = 0;
	for (const c of s) n += /[.?!:]/.test(c) ? 6 : c === ',' ? 3 : 1;
	return n;
};
const placer = (text: string, len: number, from: number) => {
	const t = spoken(text);
	return (phrase: string, nth = 0) => {
		let i = -1;
		for (let k = 0; k <= nth; k++) i = t.toLowerCase().indexOf(phrase.toLowerCase(), i + 1);
		if (i < 0) throw new Error(`Cue "${phrase}" is not in: ${t}`);
		return from + (weight(t.slice(0, i)) / Math.max(1, weight(t))) * len;
	};
};
export type Cue = (phrase: string, nth?: number) => number;
/** cue('phrase as spoken') = beat-local frame when it starts. Works for show visuals and for hook, try and quiz pictures. */
export const cuesFor = (lesson: unknown, visual: string, beat: number, beats: {dur: number}[]): Cue => {
	const L = lesson as Lesson;
	const dur = beats[beat]?.dur ?? 200;
	for (const s of L.scenes) {
		if (s.kind === 'show' && s.visual === visual) return placer(s.beats[beat].narration, Math.max(30, dur - 18), 6);
		if ('picture' in s && (s.picture as SceneVisual | undefined)?.visual === visual) {
			if (s.kind === 'hook') return placer(s.narration, dur - 65, 20);
			if (s.kind === 'try') return placer(s.narration, dur - 50 - s.seconds * 30, 15);
			if (s.kind === 'quiz') return placer(s.narration, quizReveal(lesson, dur) - 31 - (s.seconds ?? 5) * 30, 15);
		}
	}
	throw new Error(`No scene uses ${visual}`);
};
/** Scene frame at which a quiz shows its answer. */
export const quizReveal = (lesson: unknown, dur: number) => {
	const q = (lesson as Lesson).scenes.find((s) => s.kind === 'quiz');
	if (!q || q.kind !== 'quiz') return dur * 0.6;
	const cd = (q.seconds ?? 5) * 30;
	const a = weight(spoken(q.narration));
	const b = weight(spoken(q.reveal));
	return 25 + ((dur - cd - 81) * a) / (a + b) + cd + 8;
};

/* ------------------------------ the kit drone ------------------------------ */

export type Part = 'frame' | 'motor' | 'prop' | 'esc' | 'fc' | 'rx' | 'bat' | 'cam';
export type Pose = {x: number; y: number; s?: number; r?: number; o?: number};
/** Motors: front-left, front-right, back-left, back-right. */
export const KIT_XY: [number, number][] = [[-190, -165], [190, -165], [-190, 165], [190, 165]];
export const HOME = (p: Part, i = 0): Pose => {
	const [mx, my] = KIT_XY[i];
	switch (p) {
		case 'motor':
		case 'prop':
			return {x: mx, y: my};
		case 'esc':
			return {x: mx * 0.56, y: my * 0.56, r: i === 0 || i === 3 ? 41 : -41};
		case 'fc':
			return {x: 0, y: -36};
		case 'bat':
			return {x: 0, y: 78};
		case 'rx':
			return {x: 0, y: 170};
		case 'cam':
			return {x: 0, y: -122};
		default:
			return {x: 0, y: 0};
	}
};

const DARK = '#33413B';
const RED = '#D23B2E';

export const FrameArt: React.FC = () => (
	<g>
		{KIT_XY.map(([x, y], i) => (
			<g key={i}>
				<line x1={x * 0.18} y1={y * 0.3} x2={x} y2={y} stroke={DARK} strokeWidth={34} strokeLinecap="round" />
				<line x1={x * 0.3} y1={y * 0.42} x2={x * 0.82} y2={y * 0.84} stroke="#55665E" strokeWidth={8} strokeLinecap="round" />
				<circle cx={x} cy={y} r={40} fill={DARK} />
				{[45, 135, 225, 315].map((a) => <circle key={a} cx={x + 27 * Math.cos((a * Math.PI) / 180)} cy={y + 27 * Math.sin((a * Math.PI) / 180)} r={4} fill="#B9C4BF" />)}
			</g>
		))}
		<rect x={-60} y={-130} width={120} height={282} rx={30} fill="#4B5C54" stroke={DARK} strokeWidth={7} />
		{[[-44, -112], [44, -112], [-44, 134], [44, 134]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={6} fill="#B9C4BF" />)}
	</g>
);
export const MotorArt: React.FC<{angle?: number; flag?: boolean}> = ({angle = 0, flag}) => (
	<g>
		<circle r={33} fill="#AEB9B4" stroke="#5F6E67" strokeWidth={5} />
		<g transform={`rotate(${angle})`}>
			{[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} x={-4} y={-28} width={8} height={13} rx={3} fill="#5F6E67" transform={`rotate(${a})`} />)}
			{flag ? <path d="M 26 -11 L 60 -11 L 60 11 L 26 11 Z" fill="#FFE27A" stroke="#B07A06" strokeWidth={4} strokeLinejoin="round" /> : null}
		</g>
		<circle r={9} fill="#F4F7F5" stroke="#5F6E67" strokeWidth={4} />
	</g>
);
export const EscArt: React.FC<{label?: boolean}> = ({label = true}) => (
	<g>
		<rect x={-36} y={-20} width={72} height={40} rx={7} fill="#2F8F5B" stroke="#1C5E3A" strokeWidth={4} />
		<rect x={-33} y={-13} width={8} height={26} fill="#E9C46A" /><rect x={25} y={-13} width={8} height={26} fill="#E9C46A" />
		{label ? <text y={8} fontSize={22} fontWeight={800} fill="white" textAnchor="middle">ESC</text> : null}
	</g>
);
export const FcArt: React.FC<{arrow?: number}> = ({arrow = 0}) => (
	<g>
		<rect x={-42} y={-42} width={84} height={84} rx={9} fill="#6B4BA8" stroke="#432B73" strokeWidth={5} />
		{[[-32, -32], [32, -32], [-32, 32], [32, 32]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#EADDFB" />)}
		<g transform={`scale(${1 + arrow * 0.18})`}><path d="M 0 -30 L 21 -3 L 8 -3 L 8 28 L -8 28 L -8 -3 L -21 -3 Z" fill={arrow > 0.05 ? '#FFD76A' : 'white'} /></g>
	</g>
);
export const RxArt: React.FC = () => (
	<g>
		<path d="M -18 16 C -24 40 -44 44 -58 60 M 18 16 C 24 40 44 44 58 60" stroke="#1E1E1E" strokeWidth={6} fill="none" strokeLinecap="round" />
		<rect x={-34} y={-19} width={68} height={38} rx={7} fill="#D9771A" stroke="#8F4A08" strokeWidth={4} />
		<rect x={-24} y={-9} width={30} height={18} rx={3} fill="#4A2A08" /><circle cx={20} r={5} fill="#FFE9C9" />
	</g>
);
/** Battery standing up between the arms. */
export const BatArt: React.FC = () => (
	<g>
		<rect x={-42} y={-52} width={84} height={104} rx={12} fill="#3E6FB8" stroke="#24446F" strokeWidth={5} />
		<rect x={-46} y={-9} width={92} height={18} rx={4} fill="#1E2723" />
		<text y={-22} fontSize={25} fontWeight={800} textAnchor="middle" fill="white">LiPo</text>
		<path d="M 6 14 L -12 33 L 1 33 L -6 48 L 13 27 L 0 27 Z" fill="#FFD76A" />
	</g>
);
export const CamArt: React.FC = () => (
	<g>
		<rect x={-27} y={-16} width={54} height={30} rx={8} fill="#16211C" />
		<circle cy={-16} r={16} fill="#24332C" stroke="#9FC3E8" strokeWidth={5} /><circle cx={-4} cy={-20} r={4} fill="white" />
	</g>
);
const lit = (g: number): React.CSSProperties | undefined => (g > 0.02 ? {filter: `drop-shadow(0 0 ${4 + 10 * g}px #FFB300) drop-shadow(0 0 ${2 + 4 * g}px #FFB300)`} : undefined);

/** hi[part] 0..1 = glow; dim 0..1 fades the parts that do not glow; spins = blade angle per motor; ring = speed arc per motor 0..1. */
export const KitDrone: React.FC<{
	x: number; y: number; s?: number; rot?: number; f?: number; still?: boolean; spins?: number[]; props?: boolean; wires?: number; arrow?: number;
	hi?: Partial<Record<Part, number>>; dim?: number; place?: (p: Part, i: number) => Pose | null; ring?: number[]; children?: React.ReactNode;
}> = ({x, y, s = 1, rot = 0, f = 0, still, spins, props = true, wires = 1, arrow = 0, hi = {}, dim = 0, place = HOME, ring, children}) => {
	const at = (p: Part, i: number, child: React.ReactNode) => {
		const q = place(p, i);
		if (!q || (q.o ?? 1) <= 0.01) return null;
		const g = hi[p] ?? 0;
		return (
			<g key={`${p}${i}`} transform={`translate(${q.x} ${q.y}) rotate(${q.r ?? 0}) scale(${q.s ?? 1})`} opacity={(q.o ?? 1) * (1 - dim * 0.72 * (1 - g))} style={lit(g)}>
				{child}
			</g>
		);
	};
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
			{at('frame', 0, <FrameArt />)}
			{wires > 0.01 ? (
				<g opacity={wires * (1 - dim * 0.72)}>
					{KIT_XY.map(([mx, my], i) => (
						<g key={i} fill="none" strokeLinecap="round">
							<path d={`M ${mx * 0.14} ${my > 0 ? 66 : 40} Q ${mx * 0.36} ${my > 0 ? 60 : 20} ${mx * 0.44} ${my * 0.44}`} stroke={RED} strokeWidth={5} />
							<path d={`M ${mx * 0.7} ${my * 0.7} L ${mx * 0.86} ${my * 0.86}`} stroke="#F0C330" strokeWidth={10} strokeDasharray="3 3" />
						</g>
					))}
					<path d="M 0 150 L 0 6" stroke="#FFE9C9" strokeWidth={5} />
				</g>
			) : null}
			{[0, 1, 2, 3].map((i) => at('esc', i, <EscArt />))}
			{at('bat', 0, <BatArt />)}
			{at('fc', 0, <FcArt arrow={arrow} />)}
			{at('rx', 0, <RxArt />)}
			{at('cam', 0, <CamArt />)}
			{[0, 1, 2, 3].map((i) => at('motor', i, <MotorArt angle={spins ? MOTOR_DIR[i] * spins[i] : 0} />))}
			{props ? [0, 1, 2, 3].map((i) => at('prop', i, <><Prop r={98} angle={MOTOR_DIR[i] * (spins?.[i] ?? (still ? 25 : f * 31 + i * 40))} color={MOTOR_DIR[i] > 0 ? CW : CCW} still={still} /><circle r={11} fill="white" /></>)) : null}
			{ring?.map((v, i) => <path key={i} transform={`translate(${KIT_XY[i][0]} ${KIT_XY[i][1]})`} d={arc(112, -90, 340 * v)} fill="none" stroke={v > 0.66 ? colors.bad : v > 0.4 ? YEL : colors.good} strokeWidth={13} strokeLinecap="round" />)}
			{children}
		</g>
	);
};
export const arc = (r: number, from: number, sweep: number) => {
	const p = (d: number) => `${(r * Math.cos((d * Math.PI) / 180)).toFixed(2)} ${(r * Math.sin((d * Math.PI) / 180)).toFixed(2)}`;
	return `M ${p(from)} A ${r} ${r} 0 ${Math.abs(sweep) > 180 ? 1 : 0} ${sweep > 0 ? 1 : 0} ${p(from + sweep)}`;
};
export const FrontTag: React.FC<{x: number; y: number; s?: number; hot?: number}> = ({x, y, s = 1, hot = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s * (1 + 0.12 * hot)})`}>
		<rect x={-92} y={-28} width={184} height={56} rx={12} fill={hot > 0.05 ? '#FFD76A' : '#FFF3C9'} stroke="#B07A06" strokeWidth={5} />
		<text y={14} fontSize={40} fontWeight={800} textAnchor="middle" fill="#5C4000">FRONT ↑</text>
	</g>
);

/* ------------------------------ cards, cart, waves ------------------------------ */

export const JobRow: React.FC<{x: number; y: number; w: number; icon: string; name: string; job: string; s: number; color?: string; h?: number}> = ({x, y, w, icon, name, job, s, color, h = 138}) => {
	const topic = useTopic();
	if (s <= 0.01) return null;
	return (
		<g transform={`translate(${x} ${y + h / 2}) scale(${s})`}>
			<rect y={-h / 2} width={w} height={h} rx={28} fill="white" stroke={color ?? topic.accent} strokeWidth={5} />
			<circle cx={h / 2 + 8} r={h / 2 - 16} fill={topic.soft} />
			<Em x={h / 2 + 8} y={0} size={h * 0.5}>{icon}</Em>
			<text x={h + 26} y={-10} fontSize={54} fontWeight={800} fill={color ?? topic.accent}>{name}</text>
			<text x={h + 26} y={42} fontSize={42} fontWeight={600} fill={colors.ink}>{job}</text>
		</g>
	);
};

export type CartHi = Partial<Record<'body' | 'wheel' | 'ox' | 'driver' | 'reins', number>>;
/** Ox-cart going left, about 660 x 330 units, wheels on y. walk = distance walked; lost = wheel gone 0..1. */
export const OxCart: React.FC<{x: number; y: number; s?: number; walk?: number; hi?: CartHi; lost?: number}> = ({x, y, s = 1, walk = 0, hi = {}, lost = 0}) => {
	const sink = lost * 13;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<g style={lit(hi.ox ?? 0)}><Em x={-200} y={-92 + Math.sin(walk / 14) * 4} size={230}>🐂</Em></g>
			<g transform={`rotate(${sink} -60 -100)`}>
				<line x1={-150} y1={-118} x2={70} y2={-104} stroke="#7A5230" strokeWidth={15} strokeLinecap="round" />
				<g style={lit(hi.driver ?? 0)}><Person x={104} y={-118} s={0.56} view="side" flip hat shirt="#2E8B57" armL={[62, 14]} armR={[62, 14]} /></g>
				<path d="M 50 -222 Q -40 -190 -150 -150" fill="none" stroke={(hi.reins ?? 0) > 0.05 ? '#FFB300' : '#4A2E14'} strokeWidth={6 + 6 * (hi.reins ?? 0)} strokeLinecap="round" />
				<g style={lit(hi.body ?? 0)}>
					<path d="M 26 -160 L 306 -160 L 288 -82 L 44 -82 Z" fill="#A9713B" stroke="#6B431C" strokeWidth={8} strokeLinejoin="round" />
					<path d="M 34 -134 L 300 -134 M 40 -108 L 294 -108" stroke="#6B431C" strokeWidth={5} />
				</g>
			</g>
			<g transform={`translate(${176 + lost * 210} ${-66 + lost * 4}) rotate(${-walk * 0.9 + lost * 200})`} style={lit(hi.wheel ?? 0)}>
				<circle r={62} fill="none" stroke="#5A3716" strokeWidth={16} />
				{[0, 45, 90, 135].map((a) => <line key={a} x1={-58} x2={58} y1={0} y2={0} stroke="#5A3716" strokeWidth={9} transform={`rotate(${a})`} />)}
				<circle r={15} fill="#5A3716" />
			</g>
		</g>
	);
};

/** Radio waves leaving x, y towards `dir` degrees. */
export const Waves: React.FC<{x: number; y: number; dir: number; f: number; reach?: number; o?: number; color?: string; n?: number; spread?: number}> = ({x, y, dir, f, reach = 150, o = 1, color, n = 3, spread = 68}) => {
	const topic = useTopic();
	return (
		<g transform={`translate(${x} ${y})`} opacity={o}>
			{Array.from({length: n}).map((_, k) => {
				const t = (f / 45 + k / n) % 1;
				return <path key={k} d={arc(24 + t * reach, dir - spread / 2, spread)} fill="none" stroke={color ?? topic.accent} strokeWidth={10} strokeLinecap="round" opacity={Math.sin(t * Math.PI)} />;
			})}
		</g>
	);
};
export const PhoneArt: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-52} y={-92} width={104} height={184} rx={18} fill="#1F2A24" /><rect x={-43} y={-76} width={86} height={148} rx={8} fill="#DCEEFF" />{children}
	</g>
);

/* ================================ hook ================================ */

export const CartHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-06/CartHook', 0, beats);
	const miss = cue('If one part');
	const same = cue('A drone is');
	const g = (p: string, q: string) => during(f, cue(p), cue(q));
	const lost = tween(f, miss + 14, miss + 50) - tween(f, same - 26, same - 6);
	const small = tween(f, same - 6, same + 18);
	const parts: ('frame' | 'motor' | 'bat' | 'fc')[] = ['frame', 'motor', 'bat', 'fc'];
	const job = cue('Every part');
	return (
		<Stage w={760} h={460}>
			<rect x={0} y={404} width={mix(760, 400, small)} height={10} rx={5} fill="#C9B88F" />
			<OxCart x={mix(400, 206, small)} y={404} s={mix(1.12, 0.62, small)} walk={Math.min(f, miss + 14)} lost={lost} hi={{body: g('a body', 'wheels'), wheel: g('wheels', 'the ox'), ox: g('the ox', 'a driver'), driver: g('a driver', 'If one')}} />
			<Mark x={380} y={58} ok={false} s={f > miss + 44 && small < 0.5 ? pop(f, fps, miss + 44) * (1 - small) : 0} r={50} />
			{small > 0 ? (
				<g opacity={small}>
					<KitDrone x={590} y={236 + (1 - small) * -200 + Math.sin(f / 12) * 5} s={0.56} f={f} hi={Object.fromEntries(parts.map((p, i) => [p, during(f, job + i * 11, job + i * 11 + 12, 6)]))} />
					<Txt x={590} y={440} size={40} color={CW}>drone</Txt>
					<Txt x={206} y={456} size={40}>ox-cart</Txt>
				</g>
			) : null}
		</Stage>
	);
};

/* ================================ the tour ================================ */

export const PartsTour: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-06/PartsTour', beat, beats);
	const p = (at: number) => (f >= at ? pop(f, fps, at) : 0);
	const DX = 330;
	const DY = 345;
	const RX = 720;
	const RW = 980;
	let hi: Partial<Record<Part, number>> = {};
	let ring: number[] | undefined;
	let arrow = 0;
	let still = true;
	let over: React.ReactNode = null;
	let under: React.ReactNode = null;
	let right: React.ReactNode = null;
	let front = 0;
	const pulse = 0.75 + 0.25 * Math.sin(f / 6);

	if (beat === 0) {
		const m = cue('The four motors');
		const spin = cue('spin the');
		const fr = 1 - linear(f, m - 4, m + 6);
		hi = {frame: linear(f, 4, 12) * fr * pulse, motor: linear(f, m, m + 8) * pulse};
		still = f < spin;
		const w = cue('They are the wheels');
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="🦴" name="Frame" job="holds everything, like the cart's body" s={p(cue('holds'))} />
				<JobRow x={RX} y={164} w={RW} icon="⚙️" name="4 motors" job="spin the propellers, like the wheels" s={p(spin)} />
				<rect x={RX} y={618} width={RW} height={9} rx={4} fill="#C9B88F" />
				<OxCart x={RX + 460} y={618} s={0.88} walk={Math.max(0, f - w)} hi={{body: during(f, cue('It is the body'), m), wheel: linear(f, w, w + 8)}} />
			</>
		);
	} else if (beat === 1) {
		const two = cue('Two are');
		const ccw = cue('two for counter');
		const mark = cue('A mark');
		hi = {prop: 1};
		still = f >= mark - 6;
		const slow = Math.min(f, mark) * 7;
		const big = (x: number, col: string, dir: number, at: number, words: string, letter: string) => {
			const s = p(at);
			return s <= 0.01 ? null : (
				<g transform={`translate(${x} 435) scale(${s})`}>
					<rect x={-235} y={-185} width={470} height={375} rx={30} fill="white" stroke={col} strokeWidth={6} />
					<g transform="translate(0 -30)">
						<Prop r={150} angle={dir * (at + slow - Math.min(at, mark) * 7) + (dir > 0 ? 0 : 0)} color={col} still={f >= mark} />
						<circle r={24} fill="white" stroke={col} strokeWidth={6} />
						<Turn x={0} y={0} r={118} from={dir > 0 ? 215 : -35} sweep={dir * 110} color={col} w={11} />
					</g>
					<Txt x={0} y={165} size={46} color={col}>{words}</Txt>
					{f >= mark ? (
						<g transform={`translate(0 -30) scale(${p(mark + 4)})`}>
							<circle r={62} fill="#FFF3C9" stroke="#B07A06" strokeWidth={7} />
							<Txt x={0} y={24} size={70} color={col}>{letter}</Txt>
							<path d="M 45 45 L 92 88" stroke="#B07A06" strokeWidth={18} strokeLinecap="round" />
						</g>
					) : null}
				</g>
			);
		};
		right = (
			<>
				<g opacity={1}>
					<DroneSide x={RX + 260} y={110 + Math.sin(f / 10) * 6} s={0.92} f={f} still={f >= mark} air={f < mark ? [66, 66] : undefined} />
					<Txt x={RX + 480} y={112} size={48} anchor="start" color={topic.accent} o={linear(f, cue('push air'), cue('push air') + 10)}>push air down</Txt>
					<Em x={RX + 880} y={80 + Math.sin(f / 5) * 12} size={120} s={p(cue('like a bird'))}>🦅</Em>
				</g>
				{big(RX + 240, CW, 1, two, '2 clockwise', 'A')}
				{big(RX + 740, CCW, -1, ccw, '2 counter-clockwise', 'B')}
			</>
		);
		over = [0, 1, 2, 3].map((i) => {
			const d = MOTOR_DIR[i];
			const o = linear(f, d > 0 ? two : ccw, (d > 0 ? two : ccw) + 10);
			return <Turn key={i} x={DX + KIT_XY[i][0]} y={DY + KIT_XY[i][1]} r={116} from={d > 0 ? 205 : -25} sweep={130 * d * o} color={d > 0 ? CW : CCW} w={12} o={o} />;
		});
	} else if (beat === 2) {
		const tell = cue('tell each');
		const rein = cue('They are the reins');
		hi = {esc: pulse};
		const v = (i: number) => 0.5 + 0.34 * Math.sin((f - tell) / 13 + [0, 1.6, 3.3, 4.9][i]);
		ring = f >= tell ? [0, 1, 2, 3].map((i) => v(i) * linear(f, tell, tell + 12)) : undefined;
		still = f < tell;
		over = f >= tell ? KIT_XY.map(([x, y], i) => {
			const t = ((f - tell) * (0.03 + v(i) * 0.03)) % 1;
			return <circle key={i} cx={DX + x * mix(0.6, 0.96, t)} cy={DY + y * mix(0.6, 0.96, t)} r={13} fill="#FFD76A" stroke="#B07A06" strokeWidth={4} />;
		}) : null;
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="🎚️" name="4 ESCs" job="electronic speed controllers" s={p(cue('the electronic'))} />
				<JobRow x={RX} y={164} w={RW} icon="🐂" name="The reins" job="tell each motor how fast to go" s={p(tell)} />
				<rect x={RX} y={618} width={RW} height={9} rx={4} fill="#C9B88F" />
				<OxCart x={RX + 460} y={618} s={0.88} walk={f * (f > rein ? 1.4 : 0.5)} hi={{reins: linear(f, rein, rein + 8) * pulse}} />
			</>
		);
	} else if (beat === 3) {
		const feel = cue('It feels');
		const fix = cue('and fixes');
		const arr = cue('Its arrow');
		hi = {fc: pulse};
		arrow = linear(f, arr, arr + 10) * pulse;
		front = arrow;
		still = false;
		const cyc = f < feel ? 0 : f < fix ? tween(f, feel + 8, feel + 24) * 20 : f < arr ? Math.abs(Math.cos((f - fix) / 9)) * 20 * Math.exp(-((f - fix) % 56) / 14) : 0;
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="🧠" name="Flight controller" job="the brain: keeps the drone level" s={p(6)} />
				{f < arr ? (
					<g opacity={linear(f, feel - 6, feel + 6)}>
						<line x1={RX + 80} y1={385} x2={RX + 900} y2={385} stroke={colors.line} strokeWidth={6} strokeDasharray="18 14" />
						<DroneSide x={RX + 490} y={385} s={1.35} f={f} view="back" tilt={cyc} />
						<Em x={RX + 90 + ((f * 5) % 60)} y={300} size={110} flip o={cyc > 4 ? 1 : 0.15}>💨</Em>
						<Txt x={RX + 490} y={590} size={52} color={f < fix ? colors.bad : colors.good}>{f < fix ? 'It feels the tilt…' : '…and fixes it, many times a second'}</Txt>
					</g>
				) : (
					<g transform={`translate(${RX + 490} 410) scale(${0.6 + 0.4 * p(arr)})`}>
						<FrontTag x={0} y={-206} hot={pulse} />
						<g transform="translate(0 20) scale(3.3)"><FcArt arrow={0.6} /></g>
						<Txt x={0} y={222} size={50} color={colors.good}>Arrow points to the front ✓</Txt>
					</g>
				)}
				{f >= arr ? <Arr x1={DX} y1={DY - 90} x2={DX} y2={DY - 262} p={tween(f, arr, arr + 16)} color="#FFB300" w={18} /> : null}
			</>
		);
	} else if (beat === 4) {
		const hear = cue('It hears');
		const box = cue('the box');
		const tel = cue('On a small');
		const wifi = cue('talks to it');
		hi = {rx: pulse};
		still = f < hear;
		const wig = f > box ? Math.sin((f - box) / 9) * 0.8 : 0;
		const T = linear(f, tel - 4, tel + 8);
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="👂🏾" name="Receiver" job="the ears: hears the pilot" s={p(6)} />
				<g opacity={linear(f, hear - 4, hear + 8)}>
					<Controller x={RX + 470} y={330} s={0.68} left={[0, wig]} right={[wig, 0]} hi={f > box && f < tel ? 'both' : null} />
					<Txt x={RX + 710} y={290} size={42} anchor="start" color={topic.accent}>radio</Txt>
					<Txt x={RX + 710} y={340} size={42} anchor="start" color={topic.accent}>transmitter</Txt>
					<Waves x={RX + 450} y={196} dir={172} f={f} reach={130} spread={34} />
				</g>
				<g opacity={T}>
					<rect x={RX} y={456} width={RW} height={180} rx={28} fill="white" stroke={topic.accent} strokeWidth={5} />
					<PhoneArt x={RX + 90} y={546} s={0.82}><Txt x={0} y={14} size={44}>📱</Txt></PhoneArt>
					<Txt x={RX + 235} y={622} size={34} color={topic.accent} o={linear(f, wifi, wifi + 8)}>Wi-Fi</Txt>
					<Waves x={RX + 150} y={556} dir={0} f={f} reach={170} o={linear(f, wifi, wifi + 8)} n={4} spread={44} />
					<DroneSide x={RX + 510} y={556 + Math.sin(f / 9) * 5} s={0.62} f={f} guards />
					<Txt x={RX + 680} y={535} size={40} anchor="start">Tello:</Txt>
					<Txt x={RX + 680} y={584} size={34} anchor="start" w={600}>phone or laptop</Txt>
				</g>
			</>
		);
		over = f >= hear ? [0, 1, 2].map((k) => {
			const t = ((f - hear) / 50 + k / 3) % 1;
			const x = mix(RX + 300, DX + 56, t);
			return <circle key={k} cx={x} cy={mix(214, DY + 172, t) - Math.sin(t * Math.PI) * 30} r={12} fill={topic.accent} opacity={Math.sin(t * Math.PI)} />;
		}) : null;
	} else if (beat === 5) {
		const ox = cue('It is the ox');
		hi = {bat: pulse};
		still = f < 24;
		over = f > 18 ? KIT_XY.map(([x, y], i) => [0, 0.5].map((o) => {
			const t = ((f / 34) + o) % 1;
			return <circle key={`${i}${o}`} cx={DX + mix(0, x * 0.94, t)} cy={DY + mix(70, y * 0.94, t)} r={11} fill="#FFD76A" stroke="#B07A06" strokeWidth={4} opacity={Math.sin(t * Math.PI)} />;
		})) : null;
		right = (
			<>
				<JobRow x={RX} y={30} w={RW} icon="🔋" name="Battery" job="gives the power, like the ox" s={p(10)} />
				<rect x={RX} y={600} width={RW} height={9} rx={4} fill="#C9B88F" />
				<OxCart x={RX + 460} y={600} s={1.12} walk={f} hi={{ox: linear(f, ox - 6, ox + 4) * pulse}} />
			</>
		);
	} else {
		const see = cue('They see');
		const st = cue('help keep');
		hi = {cam: pulse};
		still = false;
		const c = tween(f, see - 20, see + 6);
		under = <path d={`M ${DX} ${DY - 138} L ${DX - 210 * c} ${DY - 138 - 205 * c} L ${DX + 210 * c} ${DY - 138 - 205 * c} Z`} fill="#FFE27A" opacity={0.55} />;
		const sway = f < st ? Math.sin(f / 7) * 26 : Math.sin(f / 7) * 26 * Math.exp(-(f - st) / 14);
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="👀" name="Camera and sensors" job="the eyes: see the world" s={p(8)} />
				<path d={`M ${RX + 490 + sway} 330 L ${RX + 330} 560 L ${RX + 650} 560 Z`} fill="#FFE27A" opacity={0.55} />
				<g>
					{Array.from({length: 9}).map((_, i) => <rect key={i} x={RX + 220 + i * 60} y={560} width={60} height={34} fill={i % 2 ? '#D9771A' : '#1F6FB2'} />)}
					<Txt x={RX + 490} y={634} size={38}>a sensor looks down at the floor</Txt>
				</g>
				<DroneSide x={RX + 490 + sway} y={290} s={1.2} f={f} tilt={-sway * 0.25} />
				<Mark x={RX + 850} y={290} ok s={p(st + 26)} r={52} />
				<Txt x={RX + 850} y={392} size={44} color={colors.good} o={linear(f, st + 26, st + 36)}>steady</Txt>
			</>
		);
	}
	return (
		<Stage>
			{under}
			{beat === 6 ? null : <FrontTag x={DX} y={34} hot={front} s={0.9} />}
			<KitDrone x={DX} y={DY} f={f} still={still} hi={hi} dim={1} ring={ring} arrow={arrow} />
			{over}
			{right}
		</Stage>
	);
};

/* ================================ pulled apart ================================ */

const EXP: Record<Part, (i: number) => Pose> = {
	rx: () => ({x: 170, y: 120, s: 1.5}),
	fc: () => ({x: 640, y: 125, s: 1.45}),
	bat: () => ({x: 170, y: 415, s: 1.35}),
	esc: (i) => ({x: 1010 + (i % 2) * 110, y: 215 + Math.floor(i / 2) * 100, s: 1.2, r: 0}),
	motor: (i) => ({x: 1400 + (i % 2) * 150, y: 110 + Math.floor(i / 2) * 130, s: 1.15}),
	prop: (i) => ({x: 1360 + (i % 2) * 230, y: 420 + Math.floor(i / 2) * 90, s: 0.8, r: 0}),
	frame: () => ({x: 640, y: 492, s: 0.46}),
	cam: () => ({x: 940, y: 490, s: 1.6}),
};
export const Exploded: Visual = ({beatFrame: f, beats}) => {
	const cue = cuesFor(lessonJson, '12-06/Exploded', 0, beats);
	const back = cue('Put them back');
	const e = tween(f, 8, 42) - tween(f, back, back + 26);
	const CX = 850;
	const CY = 330;
	const place = (p: Part, i: number): Pose => {
		const h = HOME(p, i);
		const t = EXP[p](i);
		return {x: mix(h.x, t.x - CX, e), y: mix(h.y, t.y - CY, e), s: mix(1, t.s ?? 1, e), r: mix(h.r ?? 0, t.r ?? 0, e)};
	};
	const line = (a: string, n: number, x1: number, y1: number, x2: number, y2: number, col: string, k: number) => {
		const s = cue(a, n);
		const o = e > 0.97 ? 1 : 0;
		const run = f > s + 16;
		return (
			<g key={k} opacity={o}>
				<Arr x1={x1} y1={y1} x2={x2} y2={y2} p={tween(f, s, s + 18)} color={col} w={14} />
				{run ? [0, 0.5].map((q) => {
					const t = ((f - s) / 32 + q) % 1;
					return <circle key={q} cx={mix(x1, x2, t * 0.9)} cy={mix(y1, y2, t * 0.9)} r={9} fill="white" stroke={col} strokeWidth={5} />;
				}) : null}
			</g>
		);
	};
	const hot = (a: string, n: number) => during(f, cue(a, n), cue(a, n) + 34);
	const lab = (x: number, y: number, t: string) => <Txt key={t} x={x} y={y} size={42} o={Math.max(0, (e - 0.85) / 0.15)}>{t}</Txt>;
	const O = '#B5650F';
	return (
		<Stage>
			{line('Battery to', 0, 245, 400, 945, 305, RED, 0)}
			{line('E S seas to motors', 0, 1190, 265, 1335, 190, '#B08900', 1)}
			{line('Receiver to', 0, 245, 120, 560, 120, O, 2)}
			{line('flight controller to', 0, 720, 135, 945, 220, '#6B4BA8', 3)}
			<KitDrone
				x={CX} y={CY + (e < 0.05 && f > back ? -Math.sin(Math.min(1, linear(f, back + 28, back + 60)) * Math.PI * 0.5) * 18 : 0)} f={f} still={e > 0.02 || f < back} wires={1 - Math.min(1, e * 3)} place={place}
				hi={{bat: hot('Battery to', 0), esc: Math.max(hot('E S seas', 0), hot('E S seas', 1), hot('E S seas', 2)), motor: hot('to motors', 0), rx: hot('Receiver to', 0), fc: Math.max(hot('to flight', 0), hot('flight controller to', 0))}}
			/>
			{lab(170, 258, 'Receiver')}
			{lab(640, 228, 'Flight controller')}
			{lab(170, 530, 'Battery')}
			{lab(1065, 400, 'ESCs')}
			{lab(1475, 330, 'Motors')}
			{lab(1475, 625, 'Propellers')}
			{lab(640, 625, 'Frame')}
			{lab(940, 575, 'Camera')}
		</Stage>
	);
};

/* ================================ try: draw it ================================ */

export const DrawIt: Visual = ({beatFrame: f, beats}) => {
	const cue = cuesFor(lessonJson, '12-06/DrawIt', 0, beats);
	const a = cue('Draw a drone');
	const b = cue('Label six');
	const fr = cue('Mark the front');
	const stroke = {fill: 'none', stroke: '#3B4A63', strokeWidth: 9, strokeLinecap: 'round', pathLength: 1, strokeDasharray: '1 1.2'} as const;
	const ink = (k: number) => ({...stroke, strokeDashoffset: 1 - tween(f, a + k * 13, a + k * 13 + 13)});
	const C: [number, number][] = [[-150, -92], [150, 92], [150, -92], [-150, 92]];
	const penP = Math.min(6, Math.max(0, (f - a) / 13));
	const pts: [number, number][] = [[-150, -92], [150, 92], [150, -92], [-150, 92], [150, -92], [-150, 92], [40, 40]];
	const i = Math.min(5, Math.floor(penP));
	const t = penP - i;
	const pen = f < a + 78 ? [mix(pts[i][0], pts[i + 1][0], t), mix(pts[i][1], pts[i + 1][1], t)] : f < fr ? [300 + Math.sin(f / 4) * 14, -90 + (Math.floor((f - b) / 14) % 6) * 38] : [16, -66];
	return (
		<svg width="100%" height="100%" viewBox="0 0 1000 300" style={{overflow: 'visible'}}>
			<rect x={4} y={4} width={840} height={292} rx={16} fill="#FFFEF8" stroke="#CFC4AE" strokeWidth={5} />
			<g transform="translate(270 156)">
				<path d="M -150 -92 L 150 92" {...ink(0)} /><path d="M 150 -92 L -150 92" {...ink(1)} />
				{C.map(([x, y], k) => <circle key={k} cx={x} cy={y} r={42} {...ink(2 + k * 0.6)} />)}
				<rect x={-42} y={-52} width={84} height={104} rx={14} {...ink(5)} fill="#FFFEF8" />
				{f > fr ? <path d="M 0 -76 L 0 -132 M -18 -112 L 0 -134 L 18 -112" {...stroke} stroke={CCW} strokeDashoffset={1 - tween(f, fr, fr + 16)} /> : null}
			</g>
			{[0, 1, 2, 3, 4, 5].map((k) => {
				const o = tween(f, b + k * 14, b + k * 14 + 12);
				return (
					<g key={k} opacity={o}>
						<text x={530} y={56 + k * 42} fontSize={36} fontWeight={800} fill={CW}>{k + 1}</text>
						<line x1={566} x2={566 + 230 * o} y1={58 + k * 42} y2={58 + k * 42} stroke="#9AA9BC" strokeWidth={5} strokeDasharray="4 9" strokeLinecap="round" />
					</g>
				);
			})}
			<g transform={`translate(${270 + pen[0] + 34} ${156 + pen[1] - 38})`}><text fontSize={88} textAnchor="middle" y={30} transform="scale(-1 1)">✏️</text></g>
		</svg>
	);
};

const SIX: {t: string; part: Part; from: [number, number]; x: number; y: number; end: 'start' | 'end'}[] = [
	{t: 'Frame', part: 'frame', from: [-128, 112], x: 400, y: 330, end: 'end'},
	{t: 'Motors', part: 'motor', from: [-190, -165], x: 400, y: 110, end: 'end'},
	{t: 'Propellers', part: 'prop', from: [262, -178], x: 1215, y: 110, end: 'start'},
	{t: 'Battery', part: 'bat', from: [40, 90], x: 1215, y: 440, end: 'start'},
	{t: 'Flight controller', part: 'fc', from: [40, -36], x: 1215, y: 290, end: 'start'},
	{t: 'Receiver', part: 'rx', from: [-28, 176], x: 400, y: 560, end: 'end'},
];
export const SixLabels: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-06/SixLabels', 0, beats);
	const words = ['Frame', 'motors', 'propellers', 'battery', 'flight controller', 'receiver'];
	const fr = cue('front is');
	const hi: Partial<Record<Part, number>> = {};
	SIX.forEach((l, i) => (hi[l.part] = during(f, cue(words[i]), cue(words[i]) + 26)));
	return (
		<Stage>
			<KitDrone x={850} y={345} still hi={hi} />
			<FrontTag x={850} y={34} s={f >= fr ? pop(f, fps, fr) : 0} hot={during(f, fr, fr + 30)} />
			{SIX.map((l, i) => {
				const a = cue(words[i]);
				const p = tween(f, a, a + 12);
				if (p <= 0) return null;
				const x1 = 850 + l.from[0];
				const y1 = 345 + l.from[1];
				const x2 = l.x + (l.end === 'end' ? 20 : -20);
				return (
					<g key={l.t}>
						<line x1={x1} y1={y1} x2={mix(x1, x2, p)} y2={mix(y1, l.y, p)} stroke={topic.accent} strokeWidth={6} />
						<circle cx={x1} cy={y1} r={11} fill={topic.accent} stroke="white" strokeWidth={4} />
						<g opacity={p}>
							<Txt x={l.end === 'end' ? l.x : l.x + 48} y={l.y + 18} size={56} anchor={l.end} color={topic.accent}>{l.t}</Txt>
							<Mark x={l.end === 'end' ? l.x - l.t.length * 30 - 50 : l.x + 14} y={l.y} ok s={pop(f, fps, a + 6)} r={26} />
						</g>
					</g>
				);
			})}
		</Stage>
	);
};

/* ================================ quiz ================================ */

export const BrainQuiz: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-06/BrainQuiz', 0, beats);
	const rev = quizReveal(lessonJson, beats[0].dur);
	const items: [string, React.ReactNode, string][] = [['the battery', <BatArt key="b" />, 'Battery'], ['the flight', <FcArt key="f" />, 'Flight controller'], ['the receiver', <RxArt key="r" />, 'Receiver']];
	return (
		<Stage w={1700} h={240}>
			{items.map(([k, art, name], i) => {
				const s = f >= cue(k) ? pop(f, fps, cue(k)) : 0;
				const good = i === 1 && f >= rev;
				return (
					<g key={k} transform={`translate(${275 + i * 575} 110) scale(${s * (good ? 1.06 : 1)})`} opacity={f >= rev && i !== 1 ? 0.4 : 1}>
						<rect x={-250} y={-108} width={500} height={226} rx={26} fill={good ? '#E3F3EA' : 'white'} stroke={good ? colors.good : colors.line} strokeWidth={6} />
						<g transform={`translate(0 ${i === 2 ? -42 : -22}) scale(${i === 2 ? 1.7 : 1.42})`}>{art}</g>
						<text x={-215} y={-55} fontSize={44} fontWeight={800} fill={colors.muted}>{'ABC'[i]}</text>
						<Txt x={0} y={102} size={36}>{name}</Txt>
						{good ? <Em x={190} y={-30} size={92} s={pop(f, fps, rev)}>🧠</Em> : null}
					</g>
				);
			})}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {CartHook, PartsTour, Exploded, DrawIt, SixLabels, BrainQuiz};
