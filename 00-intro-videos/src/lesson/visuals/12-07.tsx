import React from 'react';
import {useVideoConfig} from 'remotion';
import {colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import lessonJson from '../../lessons/12-07.json';
import {Arr, Battery, CCW, CW, Controller, Em, Mark, MOTOR_DIR, Pill, Prop, Stage, Turn, Txt, YEL, during, linear, mix, tween} from './12-01';
import {EscArt, FcArt, FrontTag, HOME, KIT_XY, KitDrone, MotorArt, RxArt, cuesFor, quizReveal} from './12-06';
import type {Part, Pose} from './12-06';

/*
 * 12.7 Building and setting up. Reusable: PropsOff (stamp), KitSide (kit drone
 * without propellers, level view), Meter (multimeter), Laptop (screen frame), Iron.
 */

const DARK = '#33413B';
/** Everything in its place except the battery. */
export const noBattery = (q: Part, i: number): Pose | null => (q === 'bat' ? null : HOME(q, i));
const RED = '#D23B2E';
const BLACK = '#1E1E1E';

export const PropsOff: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = -6, o = 1}) => s <= 0.01 ? null : (
	<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
		<rect x={-218} y={-52} width={436} height={104} rx={18} fill="white" stroke={colors.bad} strokeWidth={11} />
		<text y={24} fontSize={68} fontWeight={800} textAnchor="middle" fill={colors.bad}>PROPS OFF!</text>
	</g>
);

/** Kit drone seen from behind, no propellers. About 420 units wide. */
export const KitSide: React.FC<{x: number; y: number; s?: number; tilt?: number; ghost?: boolean}> = ({x, y, s = 1, tilt = 0, ghost}) => (
	<g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
		<rect x={-205} y={4} width={410} height={18} rx={9} fill={ghost ? '#86A9CC' : DARK} />
		{[-180, 180].map((d) => <g key={d}><rect x={d - 28} y={-34} width={56} height={38} rx={7} fill={ghost ? '#B9D2EA' : '#AEB9B4'} stroke={ghost ? '#5E87B0' : '#5F6E67'} strokeWidth={5} /><rect x={d - 5} y={-48} width={10} height={15} fill={ghost ? '#5E87B0' : '#5F6E67'} /></g>)}
		<rect x={-62} y={-6} width={124} height={40} rx={9} fill={ghost ? '#A7C6E4' : '#4B5C54'} />
		<rect x={-44} y={-32} width={88} height={24} rx={5} fill={ghost ? '#8E7CC3' : '#6B4BA8'} />
		<rect x={-52} y={36} width={104} height={30} rx={8} fill={ghost ? '#7FA4D6' : '#3E6FB8'} />
		<circle cx={-30} cy={14} r={6} fill="#FF5B4D" /><circle cx={30} cy={14} r={6} fill="#FF5B4D" />
	</g>
);

export const Iron: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-78} y={62} width={150} height={20} rx={8} fill="#5F6E67" />
		<g transform="rotate(38)">
			<path d="M -20 14 L 30 14 L 20 66 L -4 74 Z" fill="#5F6E67" />
			<rect x={-150} y={-17} width={104} height={34} rx={15} fill="#D9771A" /><rect x={-48} y={-7} width={86} height={14} fill="#C9D1CD" /><path d="M 38 -7 L 66 0 L 38 7 Z" fill="#8A9891" />
		</g>
	</g>
);

/** Multimeter: `beep` 0..1 shows sound waves. Probe wires end at p1 (red) and p2 (black), in the meter's own units. */
export const Meter: React.FC<{x: number; y: number; s?: number; beep?: number; f: number; p1: [number, number]; p2: [number, number]}> = ({x, y, s = 1, beep = 0, f, p1, p2}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d={`M 30 128 C 30 210 ${p1[0]} 210 ${p1[0]} ${p1[1] + 70}`} fill="none" stroke={RED} strokeWidth={9} />
		<path d={`M -30 128 C -30 230 ${p2[0]} 230 ${p2[0]} ${p2[1] + 70}`} fill="none" stroke={BLACK} strokeWidth={9} />
		{([[p1, RED], [p2, BLACK]] as const).map(([p, c]) => <g key={c}><path d={`M ${p[0]} ${p[1]} L ${p[0]} ${p[1] + 28}`} stroke="#8A9891" strokeWidth={7} /><rect x={p[0] - 11} y={p[1] + 26} width={22} height={56} rx={9} fill={c} /></g>)}
		<rect x={-92} y={-135} width={184} height={270} rx={24} fill="#F2B632" stroke="#8A5F00" strokeWidth={7} />
		<rect x={-70} y={-112} width={140} height={72} rx={9} fill={beep > 0.1 ? '#F8D3CE' : '#DCE9D5'} stroke="#5F6E67" strokeWidth={5} />
		<text y={-62} fontSize={42} fontWeight={800} textAnchor="middle" fill={beep > 0.1 ? colors.bad : colors.ink}>{beep > 0.1 ? '))) ' : 'OL'}</text>
		<circle cy={32} r={44} fill="#33413B" /><path d="M 0 32 L 30 6" stroke="white" strokeWidth={8} strokeLinecap="round" />
		<circle cx={-30} cy={108} r={10} fill={BLACK} /><circle cx={30} cy={108} r={10} fill={RED} />
		{beep > 0.05 ? [0, 1, 2].map((k) => <path key={k} d={`M ${112 + k * 26} ${-104 - k * 13} Q ${134 + k * 32} -76 ${112 + k * 26} ${-48 + k * 13}`} fill="none" stroke={colors.bad} strokeWidth={11} strokeLinecap="round" opacity={beep * (0.45 + 0.55 * Math.abs(Math.sin(f / 4 + k)))} />) : null}
	</g>
);

export const Laptop: React.FC<{x: number; y: number; w: number; h: number; title: string; children?: React.ReactNode}> = ({x, y, w, h, title, children}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-18} y={-18} width={w + 36} height={h + 36} rx={24} fill="#2C3833" />
		<rect width={w} height={h} rx={10} fill="white" />
		<rect width={w} height={56} rx={10} fill="#DCE6EF" />
		<text x={22} y={40} fontSize={36} fontWeight={800} fill={colors.muted}>{title}</text>
		<path d={`M -74 ${h + 18} L ${w + 74} ${h + 18} L ${w + 44} ${h + 48} L -44 ${h + 48} Z`} fill="#8A9891" />
		{children}
	</g>
);

const SOFT_CARD = {fill: 'white', stroke: colors.line, strokeWidth: 5} as const;

/* ================================ hook ================================ */

export const PropsOffHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-07/PropsOffHook', 0, beats);
	const so = cue('So, on the bench');
	const off = cue('propellers off');
	const say = off + 26;
	const tip = cue('The tip');
	const A = 1 - linear(f, so - 8, so + 4);
	const B = linear(f, so - 2, so + 10);
	const box = tween(f, off, off + 26);
	const cut = cue('can cut');
	return (
		<Stage w={760} h={460}>
			{A > 0 ? (
				<g opacity={A}>
					<g transform="translate(290 230)"><circle r={60} fill={DARK} /><Prop r={205} angle={f * 47} color={CW} /><Prop r={205} angle={f * 47 + 60} color={CW} /><circle r={24} fill="white" /></g>
					<Em x={mix(690, 575, tween(f, 26, cut))} y={235} size={170} r={-90}>☝🏾</Em>
					<Mark x={560} y={90} ok={false} r={62} s={f > cut ? pop(f, fps, cut) : 0} />
					<Pill x={300} y={420} text="tip: about 480 km/h" size={48} color={colors.bad} s={f >= tip ? pop(f, fps, tip) : 0} />
				</g>
			) : null}
			{B > 0 ? (
				<g opacity={B}>
					<rect x={0} y={352} width={760} height={30} rx={8} fill="#A9713B" /><rect x={50} y={382} width={34} height={78} fill="#7A4B1E" /><rect x={676} y={382} width={34} height={78} fill="#7A4B1E" />
					<KitDrone x={225} y={198} s={0.68} still props={false} place={noBattery} />
					{[0, 1, 2, 3].map((i) => {
						const [mx, my] = KIT_XY[i];
						const x = mix(225 + mx * 0.68, 540 + i * 42, box);
						const y = mix(198 + my * 0.68, 262, box) - Math.sin(box * Math.PI) * 90;
						return <g key={i} transform={`translate(${x} ${y}) rotate(${mix(0, 60, box)}) scale(${mix(0.68, 0.6, box)})`}><Prop r={98} angle={25} color={MOTOR_DIR[i] > 0 ? CW : CCW} still /><circle r={11} fill="white" /></g>;
					})}
					<path d="M 480 270 L 726 270 L 712 352 L 494 352 Z" fill="#D9B98A" stroke="#7A4B1E" strokeWidth={6} />
					<Txt x={603} y={326} size={36} color="#7A4B1E">props</Txt>
					<PropsOff x={400} y={150} s={f >= say ? 1.22 + 0.7 * Math.max(0, 1 - (f - say) / 7) : 0} r={-8} />
				</g>
			) : null}
		</Stage>
	);
};

/* ================================ build steps ================================ */

const Zoom: React.FC<{x: number; y: number; w: number; h: number; tone?: 'good' | 'bad'; s?: number; children: React.ReactNode}> = ({x, y, w, h, tone, s = 1, children}) => s <= 0.01 ? null : (
	<g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${s}) translate(${-w / 2} ${-h / 2})`}>
		<rect width={w} height={h} rx={28} fill="white" stroke={tone === 'good' ? colors.good : tone === 'bad' ? colors.bad : colors.line} strokeWidth={7} />
		{children}
	</g>
);

/** Side cut of a motor on its arm, with one screw. long 0..1 */
const ScrewCut: React.FC<{x: number; y: number; long: boolean; p: number; f: number}> = ({x, y, long, p, f}) => {
	const len = long ? 128 : 66;
	const top = 110 - len * p + (1 - p) * 60;
	const hit = long && p > 0.9;
	return (
		<g transform={`translate(${x} ${y})`}>
			<rect x={-110} y={-66} width={220} height={112} rx={16} fill="#D6DEDA" stroke="#5F6E67" strokeWidth={6} />
			<rect x={-8} y={-96} width={16} height={32} fill="#5F6E67" />
			{[-62, -21, 21, 62].map((c, i) => <g key={c}>{[0, 1, 2].map((k) => <ellipse key={k} cx={c} cy={-34 + k * 15} rx={18} ry={7} fill="none" stroke={hit && i === 1 ? colors.bad : '#C27A2C'} strokeWidth={hit && i === 1 ? 9 : 7} />)}</g>)}
			<rect x={-170} y={48} width={340} height={40} rx={8} fill={DARK} />
			<g transform={`translate(-21 ${top})`}>
				<rect x={-8} y={0} width={16} height={len} fill="#8A9891" stroke="#4A5650" strokeWidth={3} />
				{Array.from({length: Math.floor(len / 12)}).map((_, k) => <line key={k} x1={-8} x2={8} y1={8 + k * 12} y2={3 + k * 12} stroke="#4A5650" strokeWidth={3} />)}
				<rect x={-20} y={len} width={40} height={17} rx={6} fill="#4A5650" />
			</g>
			{hit ? <Em x={-21} y={-26} size={76} s={0.9 + 0.2 * Math.sin(f / 3)}>💥</Em> : null}
		</g>
	);
};

export const BuildSteps: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-07/BuildSteps', beat, beats);
	const p = (at: number) => (f >= at ? pop(f, fps, at) : 0);
	const DX = 330;
	const DY = 345;
	const LEVEL: Partial<Record<Part, number>> = {frame: 0, motor: 1, esc: 2, bat: 99, fc: 4, rx: 5, cam: 99, prop: 99};
	const drop = (part: Part, i: number): Pose | null => {
		const lv = LEVEL[part]!;
		if (beat < lv) return null;
		const h = HOME(part, i);
		if (beat > lv) return h;
		if (part === 'frame') return null;
		const at = part === 'motor' ? cue('screw one motor') + i * 13 : part === 'esc' ? 6 + i * 9 : part === 'fc' ? 10 : cue('connect the');
		const t = tween(f, at, at + 16);
		return {...h, y: h.y - (1 - t) * 160, s: mix(1.6, 1, t), o: Math.min(1, t * 2)};
	};
	const tape = beat === 0 ? p(cue('mark the front')) : 1;
	let left: React.ReactNode = null;
	let right: React.ReactNode = null;
	const RX = 720;
	const RW = 980;

	if (beat === 0) {
		const go = cue('screw the');
		const book = cue("Follow your");
		left = (
			<g transform={`translate(${DX} ${DY})`}>
				{KIT_XY.map(([mx, my], i) => {
					const t = tween(f, go + i * 9, go + i * 9 + 18);
					const o = 1 - t;
					return (
						<g key={i} transform={`translate(${mx * 0.42 * o} ${my * 0.42 * o})`}>
							<line x1={mx * 0.18} y1={my * 0.3} x2={mx} y2={my} stroke={DARK} strokeWidth={34} strokeLinecap="round" />
							<line x1={mx * 0.3} y1={my * 0.42} x2={mx * 0.82} y2={my * 0.84} stroke="#55665E" strokeWidth={8} strokeLinecap="round" />
							<circle cx={mx} cy={my} r={40} fill={DARK} />
							{[45, 135, 225, 315].map((a) => <circle key={a} cx={mx + 27 * Math.cos((a * Math.PI) / 180)} cy={my + 27 * Math.sin((a * Math.PI) / 180)} r={4} fill="#B9C4BF" />)}
						</g>
					);
				})}
				<rect x={-60} y={-130} width={120} height={282} rx={30} fill="#4B5C54" stroke={DARK} strokeWidth={7} />
				{[[-44, -112], [44, -112], [-44, 134], [44, 134]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="#FFD76A" transform={`translate(${x} ${y}) scale(${p(go + i * 9 + 18)}) translate(${-x} ${-y})`} />)}
			</g>
		);
		const turning = f > go && f < go + 70 ? Math.sin(f / 2.5) * 16 : 0;
		right = (
			<>
				<Zoom x={RX} y={20} w={RW} h={180} s={p(book)}>
					<Em x={105} y={90} size={110}>📖</Em>
					<Txt x={205} y={82} size={52} anchor="start" color={topic.accent}>Your kit&apos;s instructions first</Txt>
					<Txt x={205} y={136} size={42} anchor="start" w={600}>Kits are different.</Txt>
				</Zoom>
				{f >= go - 4 ? (
					<>
						<Em x={RX + 170} y={410} size={190} r={turning} s={p(go - 4)}>🪛</Em>
						<Txt x={RX + 320} y={390} size={56} anchor="start" o={linear(f, go, go + 10)}>Arms + plates</Txt>
						<Txt x={RX + 320} y={450} size={44} anchor="start" w={600} o={linear(f, go, go + 10)}>screwed together</Txt>
					</>
				) : null}
				<g opacity={tape}>
					<rect x={RX + 320} y={500} width={300} height={62} rx={8} fill="#FFE27A" stroke="#B07A06" strokeWidth={5} transform={`rotate(-2 ${RX + 470} 531)`} />
					<Txt x={RX + 470} y={546} size={44} color="#5C4000">tape = front</Txt>
				</g>
			</>
		);
	} else if (beat === 1) {
		const kit = cue('with the screws');
		const long = cue('Screws that');
		right = (
			<>
				<Zoom x={RX} y={70} w={475} h={480} tone={f > kit + 24 ? 'good' : undefined} s={p(kit - 6)}>
					<ScrewCut x={237} y={190} long={false} p={tween(f, kit, kit + 24)} f={f} />
					<Txt x={237} y={390} size={46}>Kit&apos;s own screw</Txt>
					<Txt x={237} y={442} size={38} w={600}>stops before the wire</Txt>
					<Mark x={425} y={52} ok s={p(kit + 26)} r={40} />
				</Zoom>
				<Zoom x={RX + 505} y={70} w={475} h={480} tone={f > long + 30 ? 'bad' : undefined} s={p(long - 6)}>
					<ScrewCut x={237} y={190} long p={tween(f, long, long + 30)} f={f} />
					<Txt x={237} y={390} size={46} color={colors.bad}>Too long</Txt>
					<Txt x={237} y={442} size={38} w={600}>touches the wire inside</Txt>
					<Mark x={425} y={52} ok={false} s={p(long + 32)} r={40} />
				</Zoom>
			</>
		);
	} else if (beat === 2) {
		const D = beats[2].dur;
		right = (
			<Zoom x={RX} y={70} w={RW} h={430} s={p(4)}>
				<g transform="translate(230 200) scale(2.5)"><EscArt /></g>
				<g transform="translate(740 200) scale(3)"><MotorArt /></g>
				{['#F0C330', '#3E8FD0', '#E9E9E9'].map((c, i) => {
					const t = tween(f, D * 0.2 + i * 14, D * 0.2 + i * 14 + 16);
					const y = 150 + i * 50;
					return <g key={c}><line x1={322} y1={y} x2={mix(322, 638, t)} y2={y} stroke="#5F6E67" strokeWidth={19} strokeLinecap="round" /><line x1={322} y1={y} x2={mix(322, 638, t)} y2={y} stroke={c} strokeWidth={12} strokeLinecap="round" /></g>;
				})}
				<Txt x={230} y={380} size={48} color="#1C5E3A">ESC</Txt><Txt x={485} y={92} size={42} w={600}>3 wires</Txt><Txt x={740} y={380} size={48}>Motor</Txt>
			</Zoom>
		);
	} else if (beat === 3) {
		const red = cue('Red to');
		const blk = cue('black to');
		const chk = cue('Check twice');
		const sol = cue('Soldering is');
		const gl = cue('with safety');
		const nev = cue('and never');
		const wire = (t: number, y: number, c: string, sign: string) => (
			<g>
				<path d={`M 40 ${y - 14} C 200 ${y - 40} 260 ${y + 20} ${mix(60, 520, t)} ${y}`} fill="none" stroke={c} strokeWidth={24} strokeLinecap="round" opacity={linear(t, 0, 0.05)} />
				<rect x={530} y={y - 38} width={92} height={76} rx={12} fill="#E9C46A" stroke="#8A5F00" strokeWidth={5} />
				<Txt x={576} y={y + 25} size={72} color={c}>{sign}</Txt>
				<Mark x={690} y={y} ok s={p(chk + (c === RED ? 0 : 9))} r={34} />
			</g>
		);
		left = <g opacity={linear(f, red, red + 10)}><path d={`M ${DX - 14} ${DY + 150} L ${DX - 14} ${DY + 235}`} stroke={RED} strokeWidth={12} strokeLinecap="round" /><path d={`M ${DX + 14} ${DY + 150} L ${DX + 14} ${DY + 235}`} stroke={BLACK} strokeWidth={12} strokeLinecap="round" /><rect x={DX - 32} y={DY + 226} width={64} height={42} rx={8} fill="#F0C330" stroke="#9A7A10" strokeWidth={4} /></g>;
		right = (
			<>
				<Zoom x={RX} y={6} w={RW} h={318} s={p(4)}>
					{wire(tween(f, red, red + 20), 96, RED, '+')}
					{wire(tween(f, blk, blk + 20), 226, BLACK, '−')}
					<g transform={`translate(${520 + Math.sin(f / 6) * 3} ${f < blk ? 70 : 200}) rotate(-140)`} opacity={during(f, 16, chk)}><path d="M 0 -6 L 40 -9 L 40 9 L 0 6 Z" fill="#8A9891" /><rect x={40} y={-17} width={150} height={34} rx={15} fill="#D9771A" /></g>
					<Txt x={860} y={170} size={44} o={linear(f, chk, chk + 8)} color={colors.good}>Check</Txt><Txt x={860} y={220} size={44} o={linear(f, chk, chk + 8)} color={colors.good}>twice</Txt>
				</Zoom>
				<Zoom x={RX} y={344} w={310} h={286} s={p(sol)}><Em x={155} y={110} size={140}>👩🏾‍🏫</Em><Txt x={155} y={245} size={44}>Trainer-led</Txt></Zoom>
				<Zoom x={RX + 335} y={344} w={310} h={286} s={p(gl)}><Em x={155} y={105} size={150}>🥽</Em><Txt x={155} y={245} size={44}>Glasses on</Txt></Zoom>
				<Zoom x={RX + 670} y={344} w={310} h={286} s={p(nev)}><Iron x={95} y={92} s={0.72} /><Battery x={222} y={112} s={0.42} rot={90} wires={false} /><Mark x={222} y={112} ok={false} s={p(nev + 12)} r={48} /><Txt x={155} y={245} size={40}>No battery in</Txt></Zoom>
			</>
		);
	} else if (beat === 4) {
		const oth = cue('Otherwise');
		const cr = cue('the drone crashes');
		const fall = tween(f, cr - 14, cr + 8);
		const card = (x: number, good: boolean, s: number) => (
			<Zoom x={x} y={40} w={475} h={560} tone={good ? 'good' : 'bad'} s={s}>
				<FrontTag x={237} y={54} s={0.82} />
				<g transform={good ? undefined : `translate(0 ${fall * 34}) rotate(${fall * 32} 237 250)`}>
					<KitDrone x={237} y={265 + (good ? Math.sin(f / 9) * 5 : 0)} s={0.64} f={f} place={(q, i) => (q === 'fc' ? {...HOME('fc'), r: good ? 0 : 180, s: 1.25} : HOME(q, i))} hi={{fc: 1}} />
				</g>
				{good ? null : <Em x={237} y={420} size={130} s={p(cr + 2)}>💥</Em>}
				<Txt x={237} y={530} size={good ? 44 : 40} color={good ? colors.good : colors.bad}>{good ? 'Arrow to the front' : 'Corrects the wrong way'}</Txt>
				<Mark x={425} y={52} ok={good} s={s > 0.9 ? 1 : 0} r={38} />
			</Zoom>
		);
		right = <>{card(RX, true, p(22))}{card(RX + 505, false, p(oth))}</>;
	} else {
		const tie = cue('tie the');
		const t = tween(f, tie, tie + 26);
		const cy = 285;
		const rx = p(4);
		right = (
			<>
				{f < tie - 14 ? (
					<Zoom x={RX} y={90} w={RW} h={400} s={rx}>
						<g transform="translate(230 170) scale(2.6)"><RxArt /></g><g transform="translate(745 190) scale(2.6)"><FcArt /></g>
						<Arr x1={345} y1={170} x2={610} y2={170} p={tween(f, 14, 30)} color="#B5650F" w={16} />
						<Txt x={230} y={360} size={46}>Receiver</Txt><Txt x={745} y={360} size={46}>Flight controller</Txt>
					</Zoom>
				) : null}
				<Zoom x={RX} y={40} w={RW} h={540} tone={t > 0.95 ? 'good' : undefined} s={p(tie - 14)}>
					<line x1={60} y1={cy + 90} x2={760} y2={cy + 90} stroke={DARK} strokeWidth={54} strokeLinecap="round" />
					<g transform={`translate(740 ${cy + 40})`}><rect x={-62} y={-40} width={124} height={70} rx={12} fill="#AEB9B4" stroke="#5F6E67" strokeWidth={6} /><rect x={-8} y={-76} width={16} height={38} fill="#5F6E67" /></g>
					<rect x={470} y={cy - 74} width={470} height={52} rx={26} fill={t > 0.95 ? '#E3F3EA' : '#F9DEDA'} stroke={t > 0.95 ? colors.good : colors.bad} strokeWidth={5} strokeDasharray="16 12" />
					<Txt x={705} y={cy - 96} size={40} color={t > 0.95 ? colors.good : colors.bad}>propeller space</Txt>
					<path d={`M 60 ${cy + 54} C 240 ${cy + 54} 330 ${mix(cy + 54, cy - 190, 1 - t)} ${mix(500, 560, t)} ${mix(cy + 54, cy - 60, 1 - t)} S 640 ${cy + 54} 690 ${cy + 50}`} fill="none" stroke="#3E8FD0" strokeWidth={15} strokeLinecap="round" />
					{[190, 350, 510].map((x, i) => <g key={x} transform={`translate(${x} ${cy + 78}) scale(${p(tie + 6 + i * 8)})`}><rect x={-10} y={-46} width={20} height={92} rx={8} fill={BLACK} /><rect x={-16} y={-54} width={32} height={20} rx={5} fill={BLACK} /></g>)}
					<Mark x={890} y={90} ok={t > 0.95} s={p(tie - 6)} r={48} />
					<Txt x={490} y={490} size={48}>{t > 0.95 ? 'Tied down. Nothing can touch.' : 'A loose wire…'}</Txt>
				</Zoom>
			</>
		);
		left = KIT_XY.map(([mx, my], i) => <circle key={i} cx={DX + mx} cy={DY + my} r={98} fill="none" stroke={topic.accent} strokeWidth={5} strokeDasharray="14 12" opacity={0.6 * linear(f, tie, tie + 14)} />);
	}
	return (
		<Stage>
			<FrontTag x={DX} y={34} s={0.9 * tape} hot={beat === 4 ? 1 : 0} />
			<KitDrone x={DX} y={DY} still props={false} wires={beat > 2 ? 1 : beat === 2 ? linear(f, 40, 60) : 0} place={drop} hi={beat === 4 ? {fc: 0.7} : beat === 5 ? {rx: during(f, 20, cue('tie the'))} : {}} />
			{left}
			{right}
		</Stage>
	);
};

/* ================================ meter and smoke stopper ================================ */

const LeadPlug: React.FC<{x: number; y: number; spark?: number}> = ({x, y, spark = 0}) => (
	<g transform={`translate(${x} ${y})`}>
		{spark ? <Em x={0} y={-62} size={70} s={spark}>⚡</Em> : null}
		<rect x={-62} y={-20} width={124} height={48} rx={10} fill="#F0C330" stroke="#9A7A10" strokeWidth={5} />
		<Txt x={-34} y={16} size={40}>−</Txt><Txt x={34} y={16} size={40} color={RED}>+</Txt>
	</g>
);

export const PowerTest: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-07/PowerTest', beat, beats);
	const p = (at: number) => (f >= at ? pop(f, fps, at) : 0);
	if (beat === 0) {
		const b = cue('A beep');
		const stop = cue('Stop and');
		const card = (x: number, bad: boolean, s: number) => {
			const touch = bad ? tween(f, b, b + 14) : tween(f, 26, 48);
			return (
				<Zoom x={x} y={10} w={830} h={610} tone={bad ? 'bad' : touch > 0.95 ? 'good' : undefined} s={s}>
					<KitDrone x={590} y={175} s={0.52} still props={false} place={noBattery} />
					<g transform="translate(400 300)"><LeadPlug x={0} y={0} spark={bad && touch > 0.9 ? 0.9 + 0.2 * Math.sin(f / 3) : 0} /></g>
					<path d="M 366 285 C 366 226 480 232 578 266" fill="none" stroke={BLACK} strokeWidth={10} strokeLinecap="round" /><path d="M 434 285 C 434 252 500 246 584 254" fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" />
					<Meter x={165} y={200} s={1.05} f={f} beep={bad && touch > 0.9 ? 1 : 0} p1={[258, 128 + (1 - touch) * 60]} p2={[192, 128 + (1 - touch) * 60]} />
					<Txt x={415} y={510} size={50} color={bad ? colors.bad : colors.good} o={touch > 0.95 ? 1 : 0}>{bad ? 'Beeeeeep… = a short' : 'Quiet = no short'}</Txt>
					<Txt x={415} y={572} size={44} w={600} o={bad ? linear(f, stop, stop + 8) : touch > 0.95 ? 1 : 0}>{bad ? 'Stop. Find the fault.' : 'Good.'}</Txt>
					<Mark x={770} y={62} ok={!bad} s={touch > 0.95 ? 1 : 0} r={42} />
				</Zoom>
			);
		};
		return <Stage>{card(0, false, p(4))}{card(870, true, p(b - 10))}</Stage>;
	}
	const plug = cue('plug the battery');
	const wrong = cue('If something');
	const lim = cue('it limits');
	const burn = cue('so parts');
	const conn = tween(f, plug, plug + 26);
	const bad = linear(f, wrong, wrong + 10);
	const glow = linear(f, lim, lim + 12);
	const flow = f > plug + 26;
	const dots = (x1: number, x2: number, y: number, n: number, sp: number, col: string) => Array.from({length: n}).map((_, k) => {
		const t = ((f * sp) / 60 + k / n) % 1;
		return <circle key={k} cx={mix(x1, x2, t)} cy={y} r={11} fill={col} stroke="#B07A06" strokeWidth={4} opacity={Math.sin(t * Math.PI)} />;
	});
	return (
		<Stage>
			<g transform={`translate(${(1 - conn) * -60} 0)`}><Battery x={190} y={300} s={1.12} /></g>
			<Txt x={180} y={420} size={46}>Battery</Txt>
			<line x1={490} y1={284} x2={620} y2={284} stroke={RED} strokeWidth={12} /><line x1={490} y1={316} x2={620} y2={316} stroke={BLACK} strokeWidth={12} />
			<rect x={455} y={262} width={48} height={74} rx={9} fill="#F0C330" stroke="#9A7A10" strokeWidth={5} />
			<line x1={820} y1={284} x2={1385} y2={284} stroke={RED} strokeWidth={12} /><line x1={820} y1={316} x2={1385} y2={316} stroke={BLACK} strokeWidth={12} />
			<rect x={600} y={210} width={240} height={180} rx={26} fill="#5E7D8F" stroke="#334A57" strokeWidth={8} />
			<g>
				{glow > 0 ? <circle cx={720} cy={160} r={95 + 8 * Math.sin(f / 5)} fill="#FFD76A" opacity={0.5 * glow} /> : null}
				<circle cx={720} cy={155} r={50} fill={glow > 0 ? '#FFC629' : '#E8EEF1'} stroke="#334A57" strokeWidth={7} /><path d="M 702 168 L 712 146 L 720 166 L 728 146 L 738 168" fill="none" stroke="#334A57" strokeWidth={5} /><rect x={697} y={196} width={46} height={20} fill="#8A9891" />
			</g>
			<Txt x={720} y={292} size={42} color="white">smoke</Txt><Txt x={720} y={340} size={42} color="white">stopper</Txt>
			<KitDrone x={1390} y={300} s={0.86} still props={false} place={noBattery} />
			{flow ? <>{dots(500, 610, 300, 2, 1.6, '#FFD76A')}{glow < 0.5 ? dots(840, 1330, 300, 6, 1.6, '#FFD76A') : dots(840, 1330, 300, 1, 0.8, '#FFD76A')}</> : null}
			{bad > 0 ? <><Em x={1300} y={250} size={110} s={(0.9 + 0.15 * Math.sin(f / 3)) * bad}>⚡</Em><Pill x={1390} y={42} text="a wiring fault" size={44} color={colors.bad} s={p(wrong)} /></> : flow ? <Mark x={1590} y={60} ok s={p(plug + 30)} r={44} /> : null}
			<Txt x={720} y={462} size={46} o={glow} color="#8A5F00">1 or 2 amps, not 100</Txt>
			{f >= burn ? <g transform={`translate(1390 590) scale(${p(burn)})`}><Em x={-250} y={-16} size={80}>🔥</Em><Mark x={-222} y={10} ok={false} r={26} /><Txt x={40} y={0} size={48} color={colors.good}>Parts do not burn ✓</Txt></g> : null}
		</Stage>
	);
};

/* ================================ laptop ================================ */

const NAMES = ['Throttle', 'Yaw', 'Pitch', 'Roll'];
export const LaptopSetup: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-07/LaptopSetup', beat, beats);
	const p = (at: number) => (f >= at ? pop(f, fps, at) : 0);
	const LX = 790;
	const LW = 830;
	const LH = 500;
	const D = beats[beat].dur;
	const plug = beat === 0 ? tween(f, 8, 40) : 1;
	const usb = (yy: number) => (
		<g>
			<path d={`M ${mix(560, LX - 92, plug)} ${yy + 60} C 520 ${yy + 90} 420 ${yy + 60} 380 ${yy}`} fill="none" stroke={BLACK} strokeWidth={13} />
			<g transform={`translate(${mix(560, LX - 92, plug)} ${yy + 60})`}><rect x={-6} y={-20} width={58} height={40} rx={7} fill="#5F6E67" /><rect x={50} y={-13} width={26} height={26} fill="#C9D1CD" /></g>
		</g>
	);
	let left: React.ReactNode;
	let screen: React.ReactNode;
	let title = 'Configurator';
	if (beat === 0) {
		const prog = [['Betaflight Configurator', 'Betaflight Configurator', 'for Betaflight boards', '#F2B632'], ['Mission Planner', 'Mission Planner', 'for ArduPilot', '#2F8F5B'], ['Q Ground', 'QGroundControl', 'for ArduPilot', '#6B4BA8']] as const;
		title = 'Free programs';
		left = <><KitDrone x={330} y={270} s={0.92} still props={false} hi={{fc: 1}} place={noBattery} /><Txt x={330} y={590} size={42}>USB to the flight controller</Txt></>;
		screen = prog.map(([c, name, sub, col], i) => (
			<g key={name} transform={`translate(${LW / 2} ${132 + i * 140}) scale(${p(cue(c))})`}>
				<rect x={-360} y={-60} width={720} height={120} rx={22} {...SOFT_CARD} stroke={col} />
				<rect x={-338} y={-40} width={80} height={80} rx={18} fill={col} /><g transform="translate(-298 0) scale(.75)"><path d="M -26 -26 L 26 26 M 26 -26 L -26 26" stroke="white" strokeWidth={9} />{[[-26, -26], [26, -26], [-26, 26], [26, 26]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={11} fill="white" />)}</g>
				<Txt x={-236} y={0} size={46} anchor="start">{name}</Txt><Txt x={-230} y={42} size={36} anchor="start" w={600} color={colors.muted}>{sub}</Txt>
			</g>
		));
	} else if (beat === 1) {
		const t = Math.sin(Math.max(0, f - 14) / 16) * 20;
		const scr = Math.sin(Math.max(0, f - 18) / 16) * 20;
		title = 'Is it the same?';
		left = <><KitSide x={330} y={300} s={1.4} tilt={t} /><Em x={330 - 300} y={320 - t * 6} size={100}>✋🏾</Em><Em x={330 + 290} y={320 + t * 6} size={100} flip>✋🏾</Em><Txt x={330} y={540} size={46}>The real drone</Txt></>;
		screen = <><rect x={30} y={76} width={LW - 60} height={320} rx={18} fill="#EAF3FB" /><line x1={90} x2={LW - 90} y1={245} y2={245} stroke="#B4CADF" strokeWidth={5} strokeDasharray="16 12" /><KitSide x={LW / 2} y={236} s={1.35} tilt={scr} ghost /><Txt x={LW / 2 - 30} y={464} size={46}>The picture tilts too</Txt><Mark x={LW / 2 + 260} y={448} ok s={p(cue('should tilt') + 10)} r={32} /></>;
	} else {
		const seg = (D - 20) / 4;
		const k = Math.min(3, Math.max(0, Math.floor((f - 6) / seg)));
		const v = Math.sin((((f - 6) % seg) / seg) * Math.PI) * 0.95;
		const val = (i: number) => (i === k && f > 6 ? v : 0);
		title = 'Receiver';
		left = <><Controller x={330} y={290} s={0.95} left={[val(1), val(0)]} right={[val(3), val(2)]} hi={k < 2 ? 'left' : 'right'} /><Txt x={330} y={520} size={50} color={topic.accent}>{NAMES[k]}</Txt></>;
		screen = NAMES.map((n, i) => (
			<g key={n} transform={`translate(0 ${92 + i * 100})`}>
				<rect x={20} y={-6} width={LW - 40} height={90} rx={16} fill={i === k ? '#FCE9A8' : 'white'} />
				<Txt x={44} y={54} size={46} anchor="start">{n}</Txt>
				<rect x={270} y={14} width={420} height={48} rx={12} fill="#E6EBE8" />
				<rect x={270} y={14} width={420 * (0.5 + 0.45 * val(i))} height={48} rx={12} fill={i === k ? topic.accent : '#9DB3C6'} />
				<Mark x={745} y={38} ok s={i < k || (i === k && (f - 6) % seg > seg * 0.5) ? 1 : 0} r={28} />
			</g>
		));
	}
	return (
		<Stage>
			{beat < 2 ? usb(beat === 0 ? 230 : 400) : null}
			{left}
			<Laptop x={LX} y={34} w={LW} h={LH} title={title}>{screen}</Laptop>
			{beat < 2 ? <PropsOff x={120} y={42} s={0.55} r={-4} /> : null}
		</Stage>
	);
};

/* ================================ motor test ================================ */

const ThreeWires: React.FC<{x: number; y: number; s?: number; swap: number; angle: number; dir: number; tone: 'good' | 'bad'; turn?: boolean}> = ({x, y, s = 1, swap, angle, dir, tone, turn = true}) => {
	const ys = [-52, 0, 52];
	const to = [mix(ys[0], ys[1], swap), mix(ys[1], ys[0], swap), ys[2]];
	const c = tone === 'good' ? colors.good : colors.bad;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			{['#F0C330', '#3E8FD0', '#E9E9E9'].map((col, i) => {
				const d = `M -230 ${ys[i]} C -160 ${ys[i]} -160 ${to[i]} -80 ${to[i]}`;
				return <g key={col} fill="none" strokeLinecap="round"><path d={d} stroke="#5F6E67" strokeWidth={21} /><path d={d} stroke={col} strokeWidth={13} /></g>;
			})}
			<g transform="translate(-300 0) scale(2)"><EscArt /></g>
			<g transform="translate(40 0) scale(3)"><MotorArt angle={angle} flag /></g>
			{turn ? <Turn x={40} y={0} r={170} from={dir > 0 ? 215 : -35} sweep={dir * 110} color={c} w={16} /> : null}
		</g>
	);
};

export const MotorTest: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-07/MotorTest', beat, beats);
	const p = (at: number) => (f >= at ? pop(f, fps, at) : 0);
	const DX = 330;
	const DY = 345;
	const RX = 720;
	const start = beat === 0 ? cue('Spin one') : 0;
	const cur = beat === 0 ? (f < start ? -1 : Math.min(3, Math.floor((f - start) / Math.max(12, (beats[0].dur - start) / 4)))) : 0;
	const spins = [0, 1, 2, 3].map((i) => (i === cur ? f * 9 : 0));
	let right: React.ReactNode;
	if (beat === 0) {
		const off = cue('Props off');
		right = (
			<>
				<PropsOff x={RX + 490} y={170} s={f >= off ? 1.5 + 0.6 * Math.max(0, 1 - (f - off) / 7) + 0.05 * Math.sin(f / 5) : 0} r={-3} />
				<g opacity={linear(f, start - 4, start + 6)}>
					<rect x={RX + 60} y={330} width={860} height={270} rx={30} {...SOFT_CARD} />
					<Txt x={RX + 110} y={410} size={56} anchor="start" color={topic.accent}>One motor at a time</Txt>
					<Txt x={RX + 110} y={478} size={44} anchor="start" w={600}>motor speed: low</Txt>
					<rect x={RX + 110} y={510} width={760} height={48} rx={14} fill="#E6EBE8" /><rect x={RX + 110} y={510} width={760 * (0.09 + 0.02 * Math.sin(f / 9))} height={48} rx={14} fill={colors.good} />
				</g>
			</>
		);
	} else if (beat === 1) {
		const way = cue('Is it turning');
		const tape = cue('A small piece');
		right = (
			<>
				<g opacity={linear(f, 2, 12)}>
					<rect x={RX} y={10} width={980} height={150} rx={28} {...SOFT_CARD} />
					<Mark x={RX + 85} y={85} ok s={p(20)} r={42} />
					<Txt x={RX + 160} y={78} size={50} anchor="start">The right motor?</Txt>
					<Txt x={RX + 160} y={130} size={36} anchor="start" w={600} color={colors.muted}>Look at the motor diagram in your program.</Txt>
				</g>
				<g opacity={linear(f, way - 4, way + 8)}>
					<rect x={RX} y={180} width={980} height={440} rx={28} {...SOFT_CARD} />
					<g transform={`translate(${RX + 250} 405) scale(3.4)`}><MotorArt angle={f * 5} flag={f > tape} /></g>
					<Turn x={RX + 250} y={405} r={182} from={-130} sweep={120} color={CW} w={17} />
					<Txt x={RX + 490} y={330} size={50} anchor="start">The right way?</Txt>
					<Mark x={RX + 915} y={315} ok s={p(way + 24)} r={42} />
					<g opacity={linear(f, tape, tape + 10)}>
						<rect x={RX + 490} y={404} width={64} height={36} rx={5} fill="#FFE27A" stroke="#B07A06" strokeWidth={4} />
						<Txt x={RX + 570} y={438} size={44} anchor="start">tape on the motor</Txt>
						<Txt x={RX + 490} y={500} size={42} anchor="start" w={600}>shows the direction</Txt>
					</g>
				</g>
			</>
		);
	} else {
		const ch = cue('Change it');
		const sw = cue('swap any');
		const un = cue('unplug the');
		const rev = cue('This reverses');
		const fix = tween(f, sw + 14, sw + 44);
		const ok = fix > 0.95;
		const ang = spinAngle(f, sw + 14, sw + 44);
		const tog = tween(f, ch + 26, ch + 38);
		return (
			<Stage>
				<Zoom x={0} y={20} w={640} h={590} tone={tog > 0.95 ? 'good' : undefined} s={p(ch)}>
					<Txt x={320} y={82} size={54} color={topic.accent}>Fix 1: ESC settings</Txt>
					<rect x={50} y={130} width={540} height={360} rx={18} fill="#EAF3FB" />
					<Txt x={320} y={200} size={46}>Motor direction</Txt>
					<rect x={90} y={250} width={460} height={90} rx={45} fill="#CBD9E6" />
					<rect x={94 + tog * 226} y={254} width={226} height={82} rx={41} fill={topic.accent} />
					<Txt x={207} y={309} size={40} color={tog < 0.5 ? 'white' : colors.ink}>Normal</Txt><Txt x={433} y={309} size={40} color={tog > 0.5 ? 'white' : colors.ink}>Reversed</Txt>
					<Em x={mix(300, 440, tween(f, ch + 8, ch + 26))} y={390} size={90} s={1 - 0.15 * during(f, ch + 26, ch + 30, 3)}>👆🏾</Em>
					<Mark x={320} y={545} ok s={p(ch + 40)} r={34} />
				</Zoom>
				<Zoom x={680} y={20} w={1020} h={590} tone={ok ? 'good' : 'bad'} s={p(4)}>
					<Txt x={510} y={82} size={54} color={f < un ? colors.bad : topic.accent}>{f < un ? 'Wrong way ✗' : 'Fix 2: swap two wires'}</Txt>
					<ThreeWires x={560} y={312} s={1.02} swap={fix} angle={ang} dir={ok ? 1 : -1} tone={ok ? 'good' : 'bad'} turn={fix < 0.05 || ok} />
					<Txt x={510} y={572} size={44} color={ok ? colors.good : colors.ink} o={linear(f, un, un + 8)}>{f >= rev ? 'order reversed: right way ✓' : f >= sw ? 'any two of the three' : 'battery unplugged first'}</Txt>
				</Zoom>
			</Stage>
		);
	}
	return (
		<Stage>
			<FrontTag x={DX} y={34} s={0.9} />
			<KitDrone x={DX} y={DY} props={false} spins={spins} />
			{cur >= 0 ? <Turn x={DX + KIT_XY[cur][0]} y={DY + KIT_XY[cur][1]} r={72} from={MOTOR_DIR[cur] > 0 ? 200 : -20} sweep={MOTOR_DIR[cur] * 140} color={MOTOR_DIR[cur] > 0 ? CW : CCW} w={13} /> : null}
			{cur >= 0 ? <circle cx={DX + KIT_XY[cur][0]} cy={DY + KIT_XY[cur][1]} r={98} fill="none" stroke={YEL} strokeWidth={9} /> : null}
			{right}
		</Stage>
	);
};
/** Angle of a slowly turning motor: backwards, stopped between a and b, then forwards. */
const spinAngle = (f: number, a: number, b: number) => (f < a ? -f * 6 : f < b ? -a * 6 : -a * 6 + (f - b) * 6);

/* ================================ order ================================ */

const CARDS: {t: string; art: React.ReactNode; slot: number}[] = [
	{t: 'Motor test', art: <><MotorArt flag /><path d="M -42 -28 A 50 50 0 0 1 20 -46" fill="none" stroke={CW} strokeWidth={8} strokeLinecap="round" /></>, slot: 3},
	{t: 'Flight|controller', art: <g transform="translate(0 -8)"><FcArt /></g>, slot: 1},
	{t: 'Short test', art: <g transform="scale(.38)"><Meter x={0} y={0} f={0} p1={[70, 60]} p2={[-70, 60]} /></g>, slot: 2},
	{t: 'Frame', art: <g transform="scale(.27)"><KitDrone x={0} y={0} still place={(q) => (q === 'frame' ? HOME('frame') : null)} wires={0} /></g>, slot: 0},
];
const Card: React.FC<{i: number; x: number; y: number; s: number; n?: number; hot?: number}> = ({i, x, y, s, n, hot = 0}) => {
	const topic = useTopic();
	return s <= 0.01 ? null : (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<rect x={-118} y={-125} width={236} height={250} rx={24} fill={hot ? '#E3F3EA' : 'white'} stroke={hot ? colors.good : topic.accent} strokeWidth={6} />
			<g transform="translate(0 -34) scale(1.25)">{CARDS[i].art}</g>
			{CARDS[i].t.split('|').map((l, k, a) => <text key={l} y={a.length > 1 ? 72 + k * 38 : 95} fontSize={38} fontWeight={800} textAnchor="middle" fill={colors.ink}>{l}</text>)}
			{n ? <><circle cx={-92} cy={-100} r={32} fill={colors.good} /><text x={-92} y={-87} fontSize={38} fontWeight={800} textAnchor="middle" fill="white">{n}</text></> : null}
		</g>
	);
};
export const OrderCards: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-07/OrderCards', 0, beats);
	const at = ['motor test', 'mount the', 'short test', 'frame'].map((w) => cue(w));
	return (
		<svg width="100%" height="100%" viewBox="0 0 1000 300" style={{overflow: 'visible'}}>
			{at.map((a, i) => <Card key={i} i={i} x={122 + i * 252} y={150 + (f > at[3] + 30 ? Math.sin((f + i * 17) / 14) * 6 : 0)} s={f >= a ? pop(f, fps, a) : 0} />)}
		</svg>
	);
};
export const OrderAnswer: Visual = ({beatFrame: f, beats}) => {
	const cue = cuesFor(lessonJson, '12-07/OrderAnswer', 0, beats);
	const say = [cue('motor test'), cue('mount the'), cue('short test'), cue('frame')];
	const X = (k: number) => 230 + k * 413;
	return (
		<Stage>
			{[0, 1, 2, 3].map((k) => <rect key={k} x={X(k) - 160} y={161} width={320} height={338} rx={34} fill="none" stroke="#C9BFA9" strokeWidth={6} strokeDasharray="18 14" />)}
			{[0, 1, 2].map((k) => <Arr key={k} x1={X(k) + 172} y1={330} x2={X(k + 1) - 172} y2={330} p={tween(f, say[CARDS.findIndex((c) => c.slot === k + 1)] - 6, say[CARDS.findIndex((c) => c.slot === k + 1)] + 6)} color={colors.good} w={15} />)}
			{CARDS.map((c, i) => {
				const t = tween(f, say[i] - 8, say[i] + 12);
				return <Card key={i} i={i} x={mix(X(i), X(c.slot), t)} y={mix(76, 330, t)} s={mix(0.55, 1.3, t)} n={t > 0.95 ? c.slot + 1 : undefined} hot={t > 0.95 ? 1 : 0} />;
			})}
		</Stage>
	);
};

/* ================================ quiz ================================ */

export const WrongWayQuiz: Visual = ({beatFrame: f, beats}) => {
	const rev = quizReveal(lessonJson, beats[0].dur);
	const fix = tween(f, rev + 16, rev + 46);
	const ok = fix > 0.95;
	return (
		<Stage w={1700} h={240}>
			<rect x={330} y={0} width={1040} height={232} rx={28} fill="white" stroke={ok ? colors.good : colors.bad} strokeWidth={6} />
			<ThreeWires x={740} y={125} s={0.6} swap={fix} angle={spinAngle(f, rev + 16, rev + 46)} dir={ok ? 1 : -1} tone={ok ? 'good' : 'bad'} turn={fix < 0.05 || ok} />
			<Txt x={1150} y={104} size={44} color={ok ? colors.good : colors.bad}>{ok ? 'right way' : 'wrong way'}</Txt>
			<Mark x={1150} y={160} ok={ok} r={32} />
		</Stage>
	);
};


export const visuals: Record<string, Visual> = {PropsOffHook, BuildSteps, PowerTest, LaptopSetup, MotorTest, OrderCards, OrderAnswer, WrongWayQuiz};
