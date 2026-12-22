import React from 'react';
import {useVideoConfig} from 'remotion';
import {colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import type {Lesson, SceneVisual} from '../types';
import lessonJson from '../../lessons/12-06.json';
import {Arr, BLUE, Battery, CCW, CW, Controller, DroneSide, Em, Mark, MOTOR_DIR, Prop, Stage, Turn, Txt, YEL, during, linear, mix, tween} from './12-01';

/*
 * 12.6 Parts of a drone. Exports a kit drone whose every part can be lit,
 * moved or hidden on its own, plus cue helpers used by 12.7 to 12.9.
 *   KitDrone   open-frame quad from above, nose up, about 600 x 530 units at s = 1
 *   HOME       where each part sits; pass `place` to move parts (build, exploded view)
 *   JobRow     icon + name + job card      FailRow   what happens when that part fails
 *   BlockMap   block diagram: power arrows (red) and signal arrows (blue)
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

/** Red card: what happens when the part fails. */
export const FailRow: React.FC<{x: number; y: number; w: number; text: string; s: number; h?: number}> = ({x, y, w, text, s, h = 112}) => s <= 0.01 ? null : (
	<g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${s})`}>
		<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#FBE9E6" stroke={colors.bad} strokeWidth={5} />
		<Mark x={-w / 2 + 66} y={0} ok={false} r={32} />
		<text x={-w / 2 + 122} y={15} fontSize={44} fontWeight={700} fill={colors.ink}>{text}</text>
	</g>
);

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

export const SystemHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-06/SystemHook', 0, beats);
	const names = ['browser', 'server', 'database'];
	const at = [cue('a browser'), cue('a server'), cue('a database')];
	const stop = cue('When one part');
	const drone = cue('A drone is');
	const know = cue('you must know');
	const A = 1 - linear(f, drone - 8, drone + 4);
	const B = linear(f, drone - 2, drone + 10);
	const parts: Part[] = ['bat', 'esc', 'motor', 'fc', 'rx'];
	const down = f >= stop + 8;
	return (
		<Stage w={760} h={460}>
			{A > 0 ? (
				<g opacity={A}>
					{names.map((n, i) => {
						const bad = down && i === 2;
						return <g key={n} transform={`translate(${118 + i * 262} 210) scale(${f >= at[i] ? pop(f, fps, at[i]) : 0})`}><rect x={-104} y={-70} width={208} height={140} rx={24} fill={bad ? '#FBE9E6' : 'white'} stroke={bad ? colors.bad : topic.accent} strokeWidth={6} /><Txt x={0} y={14} size={42} color={bad ? colors.bad : colors.ink}>{n}</Txt></g>;
					})}
					{[0, 1].map((i) => <Arr key={i} x1={226 + i * 262} y1={210} x2={272 + i * 262} y2={210} p={tween(f, at[i + 1], at[i + 1] + 10)} color={down ? colors.bad : topic.accent} w={11} />)}
					{down ? <><Mark x={642} y={118} ok={false} s={pop(f, fps, stop + 8)} r={38} /><Txt x={380} y={390} size={54} color={colors.bad} o={linear(f, cue('the app failed'), cue('the app failed') + 8)}>The app fails</Txt></> : null}
				</g>
			) : null}
			{B > 0 ? <g opacity={B}><KitDrone x={380} y={228} s={0.8} f={f} hi={Object.fromEntries(parts.map((p, i) => [p, f < know ? 0 : during(f, know + i * 16, know + i * 16 + 18, 6)]))} /></g> : null}
		</Stage>
	);
};

/* ================================ the tour ================================ */

const Panel: React.FC<{x: number; w: number; children: React.ReactNode}> = ({x, w, children}) => (
	<g><defs><clipPath id="tour-panel"><rect x={x} y={160} width={w} height={334} rx={28} /></clipPath></defs><rect x={x} y={160} width={w} height={334} rx={28} fill="#EAF3FB" /><g clipPath="url(#tour-panel)">{children}</g></g>
);
export const PartsTour: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-06/PartsTour', beat, beats);
	const p = (at: number) => (f >= at ? pop(f, fps, at) : 0);
	const DX = 330;
	const DY = 345;
	const RX = 720;
	const RW = 980;
	const MX = RX + RW / 2;
	const pulse = 0.75 + 0.25 * Math.sin(f / 6);
	let hi: Partial<Record<Part, number>> = {};
	let ring: number[] | undefined;
	let still = false;
	let over: React.ReactNode = null;
	let right: React.ReactNode = null;
	/** Tumbling drone: k = 0 level, 1 = fallen. */
	const falling = (k: number, x = MX) => <DroneSide x={x - 60 * k} y={290 + 60 * k} s={0.92 - 0.1 * k} f={f} view="back" tilt={-150 * k} />;

	if (beat === 0) {
		const bad = cue('If an arm');
		const shake = f >= bad ? Math.sin(f * 1.7) * 7 : 0;
		hi = {frame: pulse};
		still = true;
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="🔩" name="Frame" job="holds every part in its place" s={p(6)} />
				<Panel x={RX} w={RW}><DroneSide x={MX + shake} y={320 + shake * 0.5} s={1.2} f={f} view="back" tilt={shake * 0.7} />
					{f >= bad ? <path d={`M ${MX + 82 + shake} 288 l 12 16 l -12 8 l 14 18`} fill="none" stroke={colors.bad} strokeWidth={8} /> : null}</Panel>
				<FailRow x={RX} y={514} w={RW} text="Cracked arm: shaking, bad sensor data" s={p(bad)} />
			</>
		);
	} else if (beat === 1) {
		const two = cue('Two are');
		const ccw = cue('two for counter');
		const bad = cue('If one motor');
		hi = {motor: pulse, prop: 1};
		over = [0, 1, 2, 3].map((i) => {
			const d = MOTOR_DIR[i];
			const o = linear(f, d > 0 ? two : ccw, (d > 0 ? two : ccw) + 10);
			return <Turn key={i} x={DX + KIT_XY[i][0]} y={DY + KIT_XY[i][1]} r={116} from={d > 0 ? 205 : -25} sweep={130 * d * o} color={d > 0 ? CW : CCW} w={12} o={o} />;
		});
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="⚙️" name="4 motors, 4 propellers" job="push air down: thrust" s={p(6)} />
				<Panel x={RX} w={RW}>
					{f < bad ? <>
						<g opacity={linear(f, two, two + 10)}><g transform={`translate(${RX + 250} 300)`}><Prop r={115} angle={f * 14} color={CW} /><circle r={16} fill="white" /></g><Txt x={RX + 250} y={468} size={44} color={CW}>2 clockwise</Txt></g>
						<g opacity={linear(f, ccw, ccw + 10)}><g transform={`translate(${RX + 720} 300)`}><Prop r={115} angle={-f * 14} color={CCW} /><circle r={16} fill="white" /></g><Txt x={RX + 720} y={468} size={44} color={CCW}>2 counter-clockwise</Txt></g>
					</> : falling(tween(f, bad + 16, bad + 50))}
				</Panel>
				<FailRow x={RX} y={514} w={RW} text="One motor stops: the drone tumbles" s={p(bad)} />
			</>
		);
	} else if (beat === 2) {
		const reg = cue('A regulator');
		const bad = cue('If the battery');
		const dead = f >= bad + 10;
		hi = {bat: pulse};
		still = dead;
		over = f > 14 && !dead ? KIT_XY.map(([x, y], i) => [0, 0.5].map((o) => {
			const t = ((f / 34) + o) % 1;
			return <circle key={`${i}${o}`} cx={DX + mix(0, x * 0.94, t)} cy={DY + mix(70, y * 0.94, t)} r={11} fill="#FFD76A" stroke="#B07A06" strokeWidth={4} opacity={Math.sin(t * Math.PI)} />;
		})) : null;
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="🔋" name="Battery and regulator" job="power for every part" s={p(6)} />
				<Panel x={RX} w={RW}>
					<g opacity={dead ? 0.4 : 1}><Battery x={RX + 170} y={300} s={0.72} /></g>
					<Txt x={RX + 160} y={410} size={46} color={dead ? colors.bad : BLUE}>{dead ? 'empty' : '11.1 V'}</Txt>
					<g opacity={linear(f, reg, reg + 10)}>
						<Arr x1={RX + 385} y1={300} x2={RX + 465} y2={300} color={dead ? colors.muted : RED} w={14} />
						<rect x={RX + 480} y={240} width={230} height={120} rx={20} fill="white" stroke={RED} strokeWidth={6} /><Txt x={RX + 595} y={314} size={42}>regulator</Txt>
						<Arr x1={RX + 725} y1={300} x2={RX + 795} y2={300} color={dead ? colors.muted : RED} w={14} />
						<Txt x={RX + 880} y={320} size={64} color={dead ? colors.bad : BLUE}>{dead ? '0 V' : '5 V'}</Txt>
						<Txt x={RX + 650} y={430} size={40} w={600}>low and steady, for the electronics</Txt>
					</g>
				</Panel>
				<FailRow x={RX} y={514} w={RW} text="Empty battery: everything stops" s={p(bad)} />
			</>
		);
	} else if (beat === 3) {
		const tell = cue('drive each');
		const bad = cue('If one');
		const v = (i: number) => (0.5 + 0.3 * Math.sin((f - tell) / 13 + [0, 1.6, 3.3, 4.9][i])) * linear(f, tell, tell + 12) * (i === 1 ? 1 - linear(f, bad + 6, bad + 16) : 1);
		hi = {esc: pulse};
		ring = [0, 1, 2, 3].map(v);
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="🎚️" name="4 ESCs" job="electronic speed controllers" s={p(6)} />
				<Panel x={RX} w={RW}>
					{['front left', 'front right', 'back left', 'back right'].map((n, i) => {
						const dead = i === 1 && f >= bad + 8;
						return <g key={n} transform={`translate(${RX + 40} ${182 + i * 76})`}><Txt x={0} y={44} size={42} anchor="start" color={dead ? colors.bad : colors.ink}>{n}</Txt><rect x={240} y={10} width={640} height={46} rx={14} fill="white" stroke={colors.line} strokeWidth={4} /><rect x={240} y={10} width={640 * Math.max(0, v(i))} height={46} rx={14} fill={topic.accent} />{dead ? <Txt x={560} y={47} size={38} color={colors.bad}>0: stopped</Txt> : null}</g>;
					})}
				</Panel>
				<FailRow x={RX} y={514} w={RW} text="One ESC fails: its motor stops" s={p(bad)} />
			</>
		);
	} else if (beat === 4) {
		const gy = cue('a gyroscope');
		const ac = cue('an accelerometer');
		const bad = cue('If the sensor');
		hi = {fc: pulse};
		const k = tween(f, bad + 30, bad + 66);
		const ang = f < bad ? 14 * Math.sin(f / 11) : 0;
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="🖥️" name="Flight controller" job="the computer, with its sensors" s={p(6)} />
				<Panel x={RX} w={RW}>
					<line x1={RX + 40} y1={300} x2={RX + 470} y2={300} stroke="#B4CADF" strokeWidth={5} strokeDasharray="16 12" />
					{f < bad ? <DroneSide x={RX + 255} y={300} s={0.92} f={f} view="back" tilt={ang} /> : falling(k, RX + 255)}
					{f >= gy - 4 ? <g><Txt x={RX + 540} y={222} size={42} anchor="start" color={colors.muted}>IMU</Txt>
						<g opacity={linear(f, gy, gy + 8)}><Txt x={RX + 540} y={290} size={46} anchor="start">gyroscope: turning</Txt></g>
						<g opacity={linear(f, ac, ac + 8)}><Txt x={RX + 540} y={355} size={46} anchor="start">accelerometer: tilt</Txt></g>
						<Txt x={RX + 540} y={445} size={46} anchor="start" color={f >= bad ? colors.bad : BLUE} o={linear(f, ac, ac + 8)}>{f >= bad ? 'reads 30° (wrong)' : `tilt ${Math.round(ang)}°`}</Txt></g> : null}
				</Panel>
				<FailRow x={RX} y={514} w={RW} text="Wrong reading: wrong correction, it flips" s={p(bad)} />
			</>
		);
	} else if (beat === 5) {
		const gps = cue('Larger drones');
		const bad = cue('If the');
		const h = 60 + 24 * Math.sin(f / 16);
		const dr = tween(f, bad, beats[5].dur);
		hi = {fc: pulse};
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="📡" name="Barometer and GPS" job="height and position" s={p(6)} />
				<Panel x={RX} w={RW}>
					<line x1={RX + 60} y1={460} x2={RX + RW - 60} y2={460} stroke="#5F6E67" strokeWidth={8} strokeLinecap="round" />
					<DroneSide x={RX + 330 + dr * 330} y={420 - h * 2.1} s={0.78} f={f} view="back" tilt={dr > 0 && dr < 1 ? 5 : 0} />
					<Arr x1={RX + 100} y1={450} x2={RX + 100} y2={420 - h * 2.1 + 20} color={BLUE} w={10} /><Txt x={RX + 84} y={210} size={44} anchor="start" color={BLUE}>height</Txt>
					<g opacity={linear(f, gps, gps + 10)}><Em x={RX + 330} y={425} size={76}>📍</Em><Txt x={RX + 700} y={225} size={44} color={topic.accent}>{f >= bad ? 'position?' : 'GPS: position'}</Txt></g>
					{dr > 0 ? <><Arr x1={RX + 420} y1={425} x2={RX + 420 + 260 * dr} y2={425} color={colors.bad} w={13} /></> : null}
				</Panel>
				<FailRow x={RX} y={514} w={RW} text="No GPS: it drifts with the wind" s={p(bad)} />
			</>
		);
	} else {
		const bad = cue('If the signal');
		const land = cue('for example');
		const wifi = cue('A small Tello');
		const wig = f < bad ? Math.sin(f / 9) * 0.8 : 0;
		const T = linear(f, wifi - 4, wifi + 8);
		hi = {rx: pulse};
		right = (
			<>
				<JobRow x={RX} y={8} w={RW} icon="📻" name="Receiver" job="gets the pilot's commands by radio" s={p(6)} />
				<Panel x={RX} w={RW}>
					<g opacity={1 - T}><Controller x={RX + 210} y={330} s={0.56} left={[0, wig]} right={[wig, 0]} /></g>
					<g opacity={T}><PhoneArt x={RX + 210} y={320} s={1.2}><Txt x={0} y={14} size={36} color={BLUE}>Wi-Fi</Txt></PhoneArt></g>
					<Waves x={RX + 400} y={300} dir={0} f={f} reach={170} n={4} spread={44} o={f < bad ? 1 : T} />
					{f >= bad && T < 0.5 ? <Mark x={RX + 480} y={300} ok={false} s={p(bad)} r={40} /> : null}
					<line x1={RX + 620} y1={476} x2={RX + 940} y2={476} stroke="#5F6E67" strokeWidth={8} strokeLinecap="round" />
					<DroneSide x={RX + 780} y={270 + 150 * tween(f, land, land + 40) - 150 * tween(f, wifi - 4, wifi + 14)} s={0.76} f={f} view="back" guards={T > 0.5} />
				</Panel>
				<FailRow x={RX} y={514} w={RW} text="Signal lost: failsafe, for example land" s={p(bad)} />
			</>
		);
	}
	return (
		<Stage>
			<FrontTag x={DX} y={34} s={0.9} />
			<KitDrone x={DX} y={DY} f={f} still={still} hi={hi} dim={1} ring={ring} />
			{over}
			{right}
		</Stage>
	);
};

/* ================================ block diagram ================================ */

type Edge = [x1: number, y1: number, x2: number, y2: number];
export const NODES: Record<string, [string, number, number, number]> = {
	tx: ['Transmitter', 160, 80, 290], rx: ['Receiver', 590, 80, 240], fc: ['Flight controller', 1040, 80, 380], sens: ['Sensors', 1530, 80, 220],
	reg: ['Regulator', 590, 320, 250], bat: ['Battery', 160, 550, 230], esc: ['ESCs', 1040, 550, 200], motor: ['Motors', 1310, 550, 200], prop: ['Propellers', 1575, 550, 246],
};
export const POWER: Record<string, Edge> = {
	batEsc: [282, 550, 932, 550], escMotor: [1146, 530, 1204, 530], motorProp: [1412, 550, 1448, 550],
	batReg: [200, 490, 460, 330], regRx: [590, 262, 590, 142], regFc: [720, 300, 930, 142],
};
export const SIGNAL: Record<string, Edge> = {
	txRx: [312, 80, 462, 80], rxFc: [716, 80, 842, 80], sensFc: [1414, 80, 1238, 80], fcEsc: [1040, 142, 1040, 490], escMotor: [1146, 572, 1204, 572],
};
export const P_COL = '#C0392B';
export const S_COL = '#1F5FA8';
/** pw / sg: 0..1 per arrow; hot: 0..1 per box; mark: ✓ or ✗ on a box; dim: 0..1 fades the power arrows. */
export const BlockMap: React.FC<{f: number; pw?: Record<string, number>; sg?: Record<string, number>; hot?: Record<string, number>; mark?: Record<string, boolean>; dimPower?: number}> = ({f, pw = {}, sg = {}, hot = {}, mark = {}, dimPower = 0}) => {
	const edge = (k: string, [x1, y1, x2, y2]: Edge, v: number, col: string, o: number) => v <= 0 ? null : (
		<g key={col + k} opacity={o}>
			<Arr x1={x1} y1={y1} x2={x2} y2={y2} p={v} color={col} w={12} />
			{v >= 1 ? Array.from({length: Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 170))}).map((_, i, a) => {
				const t = (f / 40 + i / a.length) % 1;
				return <circle key={i} cx={mix(x1, x2, t * 0.86)} cy={mix(y1, y2, t * 0.86)} r={9} fill="white" stroke={col} strokeWidth={5} />;
			}) : null}
		</g>
	);
	return (
		<g>
			{Object.entries(POWER).map(([k, e]) => edge(k, e, pw[k] ?? 0, P_COL, 1 - 0.75 * dimPower))}
			{Object.entries(SIGNAL).map(([k, e]) => edge(k, e, sg[k] ?? 0, S_COL, 1))}
			{Object.entries(NODES).map(([k, [name, x, y, w]]) => {
				const h = hot[k] ?? 0;
				return (
					<g key={k} transform={`translate(${x} ${y}) scale(${1 + 0.06 * h})`}>
						<rect x={-w / 2} y={-54} width={w} height={108} rx={22} fill={h > 0.3 ? '#FCE9A8' : 'white'} stroke={h > 0.3 ? '#B07A06' : '#5F6E67'} strokeWidth={6} />
						<Txt x={0} y={15} size={42}>{name}</Txt>
						{mark[k] === undefined ? null : <Mark x={w / 2 - 6} y={-50} ok={mark[k]} r={28} />}
					</g>
				);
			})}
			<g transform="translate(1290 285)">
				<line x1={0} x2={70} y1={0} y2={0} stroke={P_COL} strokeWidth={14} strokeLinecap="round" /><Txt x={92} y={14} size={42} anchor="start" color={P_COL}>power</Txt>
				<line x1={0} x2={70} y1={64} y2={64} stroke={S_COL} strokeWidth={14} strokeLinecap="round" /><Txt x={92} y={78} size={42} anchor="start" color={S_COL}>signal</Txt>
			</g>
		</g>
	);
};
const ALL = (r: Record<string, Edge>, v = 1) => Object.fromEntries(Object.keys(r).map((k) => [k, v]));

export const BlockDiagram: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-06/BlockDiagram', beat, beats);
	const go = (a: string, n = 0) => linear(f, cue(a, n), cue(a, n) + 16);
	const on = (a: string, n = 0) => during(f, cue(a, n), cue(a, n) + 34);
	if (beat === 0) {
		const r2 = go('regulator to');
		return <Stage><BlockMap f={f} pw={{batEsc: go('Battery to'), escMotor: go('E S seas to'), motorProp: go('Motors to'), batReg: go('battery to', 1), regFc: r2, regRx: r2}} hot={{bat: Math.max(on('Battery to'), on('battery to', 1)), esc: on('E S seas to'), motor: on('Motors to'), reg: on('regulator to')}} /></Stage>;
	}
	if (beat === 1) {
		return <Stage><BlockMap f={f} dimPower={linear(f, 0, 12)} pw={ALL(POWER)} sg={{txRx: go('Transmitter to'), rxFc: go('Receiver to'), sensFc: go('Sensors to'), fcEsc: go('Flight controller to', 0), escMotor: go('E S seas to motors')}} hot={{tx: on('Transmitter to'), rx: on('Receiver to'), sens: on('Sensors to'), fc: on('Flight controller to'), esc: on('E S seas to motors')}} /></Stage>;
	}
	const lights = cue('The lights');
	const no = cue('but no motor');
	const ok = cue('So the electronics');
	const chk = cue('Check the signal');
	const esc = cue('then the');
	const mark: Record<string, boolean> = {};
	if (f >= no) mark.motor = false;
	if (f >= ok) for (const k of ['bat', 'reg', 'rx', 'fc']) mark[k] = true;
	const blink = (a: number) => (f >= a ? 0.6 + 0.4 * Math.sin(f / 5) : 0);
	return (
		<Stage>
			<BlockMap f={f} pw={ALL(POWER)} sg={ALL(SIGNAL)} dimPower={linear(f, chk, chk + 10)} mark={mark} hot={{fc: f < no ? blink(lights) : f < esc ? blink(chk) : 0, rx: f < no ? blink(lights) : f < esc ? blink(chk) : 0, tx: f < esc ? blink(chk) : 0, esc: blink(esc)}} />
			{f >= chk ? <Txt x={1330} y={440} size={46} color={S_COL} o={linear(f, chk, chk + 8) * (0.9 + 0.1 * pop(f, fps, chk))}>check the signal path</Txt> : null}
		</Stage>
	);
};

export const DiagramAnswer: Visual = ({beatFrame: f, beats}) => {
	const cue = cuesFor(lessonJson, '12-06/DiagramAnswer', 0, beats);
	const p = linear(f, cue('Power'), cue('Power') + 20);
	const g = linear(f, cue('Signal'), cue('Signal') + 20);
	return <Stage><BlockMap f={f} pw={ALL(POWER, p)} sg={ALL(SIGNAL, g)} /></Stage>;
};

/* ================================ try: draw it ================================ */

const BOX: [number, number, number][] = [[95, 240, 130], [240, 145, 130], [310, 50, 130], [525, 50, 170], [525, 240, 120], [665, 240, 100], [785, 240, 100]];
export const DrawIt: Visual = ({beatFrame: f, beats}) => {
	const cue = cuesFor(lessonJson, '12-06/DrawIt', 0, beats);
	const a = cue('Draw seven');
	const pw = cue('power arrows');
	const sg = cue('signal arrows');
	const n = Math.min(6, Math.max(0, Math.floor((f - a) / 16)));
	const red: Edge[] = [[165, 240, 460, 240], [588, 230, 612, 230], [718, 240, 732, 240], [120, 200, 172, 160], [265, 105, 285, 85], [308, 130, 445, 80]];
	const blue: Edge[] = [[378, 50, 436, 50], [525, 85, 525, 202], [588, 254, 612, 254]];
	const pen: [number, number] = f < pw ? [BOX[n][0] + BOX[n][2] / 2, BOX[n][1]] : f < sg ? [300, 240] : [525, 150];
	const line = (e: Edge, k: number, at: number, col: string) => <Arr key={`${col}${k}`} x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]} p={linear(f, at + k * 6, at + k * 6 + 10)} color={col} w={7} />;
	return (
		<svg width="100%" height="100%" viewBox="0 0 1000 300" style={{overflow: 'visible'}}>
			<rect x={4} y={4} width={860} height={292} rx={16} fill="#FFFEF8" stroke="#CFC4AE" strokeWidth={5} />
			{red.map((e, k) => line(e, k, pw, P_COL))}
			{blue.map((e, k) => line(e, k, sg, S_COL))}
			{BOX.map(([x, y, w], k) => <g key={k} opacity={linear(f, a + k * 16, a + k * 16 + 12)}><rect x={x - w / 2} y={y - 34} width={w} height={68} rx={10} fill="#FFFEF8" stroke="#3B4A63" strokeWidth={7} /><Txt x={x} y={y + 13} size={36} color="#9AA9BC">?</Txt></g>)}
			<g transform={`translate(${pen[0] + 30} ${pen[1] - 34})`} opacity={f >= a ? 1 : 0}><text fontSize={80} textAnchor="middle" y={28} transform="scale(-1 1)">✏️</text></g>
		</svg>
	);
};

/* ================================ quiz ================================ */

export const EscQuiz: Visual = ({beatFrame: f, beats}) => {
	const cue = cuesFor(lessonJson, '12-06/EscQuiz', 0, beats);
	const rev = quizReveal(lessonJson, beats[0].dur);
	const bad = f >= cue('fails');
	const k = tween(f, rev + 8, rev + 46);
	return (
		<Stage w={1700} h={240}>
			<KitDrone x={420} y={120} s={0.42} f={f} spins={[0, 1, 2, 3].map((i) => (i === 1 && f >= rev ? rev * 31 : f * 31) + i * 40)} hi={{esc: bad ? 0.5 + 0.5 * Math.sin(f / 5) : 0}} />
			<Mark x={468} y={76} ok={false} s={bad ? 1 : 0} r={24} />
			<rect x={760} y={0} width={620} height={240} rx={24} fill="#D9EDF9" />
			<DroneSide x={1070 - 60 * k} y={105 + 25 * k} s={0.66 - 0.1 * k} f={f} view="back" tilt={150 * k} />
			{f < rev && bad ? <Txt x={1310} y={130} size={90} color={colors.bad}>?</Txt> : null}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {SystemHook, PartsTour, BlockDiagram, DrawIt, DiagramAnswer, EscQuiz};
