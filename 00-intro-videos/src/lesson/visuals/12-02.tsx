import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Arr, BLUE, Battery, Bubble, DroneTop, Em, Mark, Person, Pill, Stage, TickList, Txt, YEL, cueAt, during, linear, mix, tween} from './12-01';

/* Battery safety. Reusable: SandBucket, LipoBag, Charger, Flame, Smoke. */

export const Flame: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => {
	const w = Math.sin(f / 3) * 5;
	return (
		<g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + Math.sin(f / 2.3) * 0.06)})`}>
			<path d={`M 0 0 C -48 -12 -40 -62 -14 -84 C -12 -66 -2 -64 ${w} -122 C 30 -88 56 -52 34 -14 Q 22 0 0 0 Z`} fill="#F2691E" />
			<path d={`M 2 -2 C -26 -8 -20 -40 -4 -52 C 0 -42 6 -46 ${8 + w * 0.5} -74 C 26 -46 30 -14 2 -2 Z`} fill="#FFD23F" />
		</g>
	);
};
export const Smoke: React.FC<{x: number; y: number; f: number; s?: number; o?: number}> = ({x, y, f, s = 1, o = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
		{[0, 1, 2, 3, 4].map((i) => {
			const t = (f / 55 + i / 5) % 1;
			return <circle key={i} cx={Math.sin(t * 6 + i) * 20} cy={-t * 150} r={13 + t * 30} fill="#7D8588" opacity={0.6 * (1 - t) * Math.min(1, t * 6)} />;
		})}
	</g>
);
export const SandBucket: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode; label?: boolean}> = ({x, y, s = 1, children, label = true}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -92 -150 Q 0 -268 92 -150" fill="none" stroke="#6B757A" strokeWidth={9} />
		<ellipse cy={-150} rx={98} ry={24} fill="#7E898E" /><ellipse cy={-146} rx={86} ry={18} fill="#E0C080" />
		{children}
		<path d="M -98 -150 A 98 24 0 0 0 98 -150 L 74 -6 A 74 16 0 0 1 -74 -6 Z" fill="#A9B4B9" stroke="#6B757A" strokeWidth={6} />
		{label ? <text y={-46} fontSize={44} fontWeight={800} textAnchor="middle" fill={colors.ink}>SAND</text> : null}
	</g>
);
/** LiPo-safe bag, about 330 wide; front only, so a battery can slide in behind it. */
export const LipoBag: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -165 -150 H 165 V 0 H -165 Z" fill="#7F8B90" stroke="#59646A" strokeWidth={6} />
		{children}
		<path d="M -172 -112 H 172 V 0 Q 172 14 158 14 H -158 Q -172 14 -172 0 Z" fill="#B9C3C7" stroke="#59646A" strokeWidth={6} />
		<path d="M -172 -112 H 172" stroke="#E0A512" strokeWidth={12} />
		<text y={-34} fontSize={42} fontWeight={800} textAnchor="middle" fill={colors.ink}>LiPo-safe</text>
	</g>
);
export const Charger: React.FC<{x: number; y: number; s?: number; on?: boolean; f?: number}> = ({x, y, s = 1, on, f = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-90} y={-110} width={180} height={110} rx={18} fill="#33413B" /><rect x={-66} y={-92} width={132} height={44} rx={7} fill="#BFE3F7" />
		<path d="M 6 -90 L -14 -66 L 0 -66 L -8 -50 L 14 -74 L 2 -74 Z" fill={on ? '#D98E04' : '#7C98A6'} />
		<circle cx={-36} cy={-22} r={11} fill={on && Math.floor(f / 15) % 2 ? '#7FE08A' : '#577063'} /><circle cx={36} cy={-22} r={11} fill="#577063" />
	</g>
);
const Lamp: React.FC<{f: number; lit?: number; x: number; y: number; r?: number; s?: number}> = ({f, lit = 1, x, y, r = 0, s = 1}) => (
	<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
		<circle cy={-150} r={118 + Math.sin(f / 6) * 7} fill="#FFD76A" opacity={0.32 * lit} />
		<path d="M -62 0 Q -74 -62 -30 -78 H 30 Q 74 -62 62 0 Z" fill="#C4552D" stroke="#7D3118" strokeWidth={6} />
		<rect x={-26} y={-100} width={52} height={24} rx={5} fill="#D9B36A" stroke="#8A6A2A" strokeWidth={4} />
		{lit ? <Flame x={0} y={-102} s={0.62 * lit} f={f} /> : null}
		<path d="M -30 -100 Q -62 -160 -26 -214 V -246 H 26 V -214 Q 62 -160 30 -100 Z" fill="#DFF1FB" opacity={0.5} stroke="#8FB4C6" strokeWidth={5} />
		<path d="M -30 -100 Q -108 -190 0 -274 Q 108 -190 30 -100" fill="none" stroke="#7D3118" strokeWidth={5} />
	</g>
);

/* hook */
export const LampAndBattery: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const tip = tween(f, at(1), at(1) + 16);
	const fire = pop(f, fps, at(2));
	const same = tween(f, at(3) - 4, at(3) + 14);
	return (
		<Stage w={760} h={460}>
			<rect y={400} width={760} height={18} rx={9} fill="#8B5E34" />
			<Lamp x={150 + tip * 20} y={400 - tip * 46} f={f} r={tip * 82} lit={f > 4 ? 1 : 0} s={1.05} />
			{fire > 0.02 ? <><Flame x={330} y={402} s={1.35 * fire} f={f} /><Flame x={258} y={402} s={0.8 * fire} f={f + 9} /><Flame x={396} y={402} s={0.75 * fire} f={f + 17} /></> : null}
			<g opacity={same} transform={`translate(0 ${(1 - same) * 40})`}>
				<circle cx={600} cy={330} r={125 + Math.sin(f / 6) * 8} fill="#FFD76A" opacity={0.35} />
				<Battery x={588} y={366} s={0.6} />
				<Txt x={600} y={456} size={40}>small packet</Txt>
				<g transform={`translate(600 235) scale(${pop(f, fps, at(4))})`}><path d="M 18 -72 L -34 10 L -4 10 L -18 72 L 38 -14 L 6 -14 Z" fill={YEL} stroke="#8A5F00" strokeWidth={6} strokeLinejoin="round" /></g>
			</g>
		</Stage>
	);
};

/* what is a LiPo */
export const LipoLayers: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const name = tween(f, at(0), at(0) + 22);
	const x = tween(f, at(1), at(1) + 26);
	const book = pop(f, fps, at(2) - 6);
	const bad = tween(f, at(3), at(3) + 18);
	const puff = tween(f, at(4), at(4) + 40);
	const burn = pop(f, fps, at(5));
	const shake = bad ? Math.sin(f * 1.3) * 2.5 * bad : 0;
	return (
		<Stage>
			<g fontWeight={800} textAnchor="middle" fontSize={76}>
				<text x={560} y={84} fill={topic.accent}>Li</text><text x={646} y={84} fill="#B4530A">Po</text>
				<g opacity={name}>
					<text x={750} y={84} fill={colors.muted}>=</text>
					<text x={925} y={84} fill={topic.accent}>Lithium</text><text x={1230} y={84} fill="#B4530A">Polymer</text>
				</g>
			</g>
			<Battery x={mix(800, 570, book) + shake} y={350} s={mix(2.1, 2.3, x)} xray={x} bad={bad} puff={puff * 0.45} />
			{burn > 0.02 ? <><Flame x={570} y={222} s={1.1 * burn} f={f} /><Smoke x={650} y={240} f={f} s={0.9} /></> : null}
			<g transform={`translate(1430 380) scale(${book})`}>
				<path d="M -190 90 L -190 -70 Q -95 -110 0 -70 Q 95 -110 190 -70 L 190 90 Q 95 50 0 90 Q -95 50 -190 90 Z" fill="#FFFDF6" stroke="#8B5E34" strokeWidth={8} strokeLinejoin="round" />
				{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M -190 ${96 + i * 9} Q -95 ${56 + i * 9} 0 ${96 + i * 9} Q 95 ${56 + i * 9} 190 ${96 + i * 9}`} fill="none" stroke={i % 2 ? '#CFC4AE' : '#9C8F74'} strokeWidth={5} />)}
				{(() => { const t = (f % 60) / 60; return <path d={`M 0 -70 Q ${Math.cos(t * Math.PI) * 95} ${-110 - Math.sin(t * Math.PI) * 50} ${Math.cos(t * Math.PI) * 190} ${-70 - Math.sin(t * Math.PI) * 60} L ${Math.cos(t * Math.PI) * 190} ${90 - Math.sin(t * Math.PI) * 60} Q ${Math.cos(t * Math.PI) * 95} ${50 - Math.sin(t * Math.PI) * 50} 0 90 Z`} fill="white" stroke="#CFC4AE" strokeWidth={4} />; })()}
				<Txt x={0} y={206} size={42} color={colors.muted}>like book pages</Txt>
			</g>
			<Txt x={570} y={600} size={50} color={colors.bad} o={tween(f, at(3), at(3) + 12) * (1 - tween(f, at(4) - 6, at(4)))}>A damaged layer</Txt>
			<Txt x={570} y={600} size={50} color={colors.bad} o={tween(f, at(4) - 4, at(4) + 6)}>{f < at(5) ? 'Hot → it swells' : 'Hot → it swells → it burns'}</Txt>
		</Stage>
	);
};

/* good or puffed */
export const GoodPuffed: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const milk = tween(f, at(0), at(0) + 50);
	const puff = tween(f, at(1) - 10, at(1) + 40);
	const no = (i: number) => pop(f, fps, at(i));
	const away = tween(f, at(5) + 8, at(5) + 40);
	const b = milk * 42;
	const gone = tween(f, at(3) - 14, at(3) - 2);
	return (
		<Stage>
			{/* milk packet */}
			<g transform="translate(250 330)" opacity={1 - gone}>
				<path d={`M -92 -150 L 92 -150 Q ${92 + b} -20 92 130 L -92 130 Q ${-92 - b} -20 -92 -150 Z`} fill="white" stroke="#7FA9C9" strokeWidth={7} strokeLinejoin="round" />
				<path d="M -92 -150 L 92 -150 L 92 -120 L -92 -120 Z" fill="#BFDDF1" stroke="#7FA9C9" strokeWidth={5} /><path d="M -92 104 H 92 V 130 H -92 Z" fill="#BFDDF1" stroke="#7FA9C9" strokeWidth={5} />
				<Em x={0} y={-36} size={92}>🥛</Em><Txt x={0} y={66} size={46} color={BLUE}>MILK</Txt>
				<Txt x={0} y={208} size={42} color={colors.bad} o={milk}>gone bad: swollen</Txt>
				{milk > 0.9 ? <><Arr x1={145} y1={-20} x2={190} y2={-20} color={colors.bad} w={9} /><Arr x1={-145} y1={-20} x2={-190} y2={-20} color={colors.bad} w={9} /></> : null}
			</g>
			{/* good battery */}
			<g transform={`translate(${mix(0, -520, gone)} 0)`}>
				<Battery x={770} y={330} s={1.05} />
				<Txt x={770} y={466} size={46} color={colors.good}>Flat and firm</Txt>
				<Mark x={770} y={190} ok s={pop(f, fps, 14)} r={52} />
			</g>
			{/* puffed battery */}
			<g opacity={1 - tween(f, at(5) + 38, at(5) + 44)}>
				<Battery x={mix(mix(1330, 900, gone), 1420, away)} y={mix(330, 344, away) - Math.sin(away * Math.PI) * 120} s={mix(1.15, 0.52, away)} puff={puff} rot={away * 70} wires={away < 0.3} />
			</g>
			<g opacity={1 - gone}><Txt x={1330} y={540} size={46} color={colors.bad} o={puff}>Swollen</Txt></g>
			<g transform={`translate(${mix(1330, 900, gone)} 110) scale(${pop(f, fps, at(2))})`}><rect x={-150} y={-46} width={300} height={92} rx={24} fill={colors.bad} /><text y={20} fontSize={58} fontWeight={800} fill="white" textAnchor="middle">PUFFED</text></g>
			<Txt x={900} y={540} size={56} color={colors.bad} o={tween(f, at(3), at(3) + 10)}>Puffed = finished</Txt>
			{/* three signs */}
			<g transform={`translate(1370 170) scale(${no(3)})`}><Em x={-60} y={0} size={110}>🔌</Em><Mark x={-22} y={38} ok={false} r={32} s={1} /><Txt x={35} y={15} size={42} anchor="start">Do not charge</Txt></g>
			<g transform={`translate(1370 310) scale(${no(4) * (1 - tween(f, at(5) - 8, at(5)))})`}><DroneTop x={-60} y={0} s={0.27} f={f} /><Mark x={-22} y={38} ok={false} r={32} s={1} /><Txt x={35} y={15} size={42} anchor="start">Do not fly</Txt></g>
			<g transform={`translate(1420 590) scale(${pop(f, fps, at(5))})`}><SandBucket x={0} y={0} s={1.25} /></g>
			<Mark x={1575} y={400} ok r={48} s={pop(f, fps, at(5) + 46)} />
		</Stage>
	);
};

/* five checks */
export const FiveChecks: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const times = [0, 1, 2, 3, 4].map((i) => at(i));
	const now = times.reduce((n, a, i) => (f >= a - 6 ? i : n), -1);
	const pts: [number, number][] = [[1160, 250], [1010, 372], [1500, 268], [1230, 330], [960, 300]];
	const from = now <= 0 ? [1330, 560] : pts[now - 1];
	const p = now < 0 ? 0 : tween(f, times[now] - 6, times[now] + 12);
	const to = now < 0 ? from : pts[now];
	const [px, py] = [mix(from[0], to[0], p), mix(from[1], to[1], p)];
	const say = ['flat and firm', 'no cuts or dents', 'no bare copper', 'cool when resting', 'no sweet or chemical smell'];
	return (
		<Stage>
			<TickList x={30} y={20} w={560} rows={['Shape', 'Skin', 'Wires', 'Heat', 'Smell']} at={times} f={f} rowH={98} size={54} />
			<Battery x={1170} y={310} s={1.7} />
			{now === 0 ? <g opacity={during(f, times[0], times[1])}><path d="M 915 205 H 1425" stroke={colors.good} strokeWidth={9} strokeLinecap="round" /><path d="M 915 190 V 220 M 1425 190 V 220" stroke={colors.good} strokeWidth={9} strokeLinecap="round" /></g> : null}
			{now === 1 ? <rect x={945 + linear(f, times[1], times[2]) * 440} y={226} width={24} height={168} rx={12} fill="white" opacity={0.6} /> : null}
			{now === 2 ? <circle cx={1540} cy={265} r={72} fill="none" stroke={YEL} strokeWidth={11} /> : null}
			{now === 3 ? <g transform={`translate(1430 470) scale(${pop(f, fps, times[3])})`}><rect x={-17} y={-120} width={34} height={150} rx={17} fill="white" stroke={colors.ink} strokeWidth={6} /><circle cy={44} r={30} fill={BLUE} stroke={colors.ink} strokeWidth={6} /><rect x={-7} y={-20} width={14} height={60} fill={BLUE} /></g> : null}
			{now === 4 ? <Em x={960} y={150} size={120} s={pop(f, fps, times[4]) * (1 + 0.06 * Math.sin(f / 4))}>👃🏾</Em> : null}
			{now >= 0 ? <Em x={px + 14} y={py + 74} size={120}>👆🏾</Em> : null}
			{now >= 0 ? <Pill x={1170} y={585} text={say[now]} size={50} color={colors.good} s={pop(f, fps, times[now] + 4)} /> : null}
		</Stage>
	);
};

/* charging station */
const RULES = ['Right charger', 'In the bag', 'On concrete', 'Never alone', 'Never puffed'];
export const ChargeStation: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const s = (b: number, i: number) => (beat > b ? 1 : beat < b ? 0 : pop(f, fps, at(i)));
	const lit = [s(0, 0), s(0, 1), s(0, 2), s(1, 0), s(1, 1)];
	const bed = beat === 0 ? pop(f, fps, at(3)) * (1 - 0) : 0;
	const bag = s(0, 1);
	const cool = beat === 1 ? tween(f, at(2), at(3)) : 0;
	const showCool = beat === 1 ? during(f, at(2) - 4, at(3) - 10) : 0;
	const night = beat === 1 ? pop(f, fps, at(3)) : 0;
	const inBag = beat === 0 ? tween(f, at(1) + 8, at(1) + 32) : 1;
	const conc = beat === 0 ? tween(f, at(2) - 4, at(2) + 16) : 1;
	const by = 520;
	return (
		<Stage>
			{/* rule strip */}
			{RULES.map((r, i) => (
				<g key={r} transform={`translate(${172 + i * 339} 44) translate(0 ${beat === 0 && f < at(0) ? -9 * Math.max(0, Math.sin(f / 7 - i * 0.7)) : 0}) scale(${1 + 0.05 * Math.max(0, Math.min(1, lit[i]) - (lit[i + 1] ?? 0))})`}>
					<rect x={-160} y={-36} width={320} height={72} rx={22} fill={lit[i] > 0.1 ? topic.accent : 'white'} stroke={lit[i] > 0.1 ? topic.accent : '#CFC4AE'} strokeWidth={5} />
					<text y={14} fontSize={40} fontWeight={800} textAnchor="middle" fill={lit[i] > 0.1 ? 'white' : '#A79F8D'}>{r}</text>
				</g>
			))}
			{/* floor */}
			<rect x={0} y={by} width={1700} height={110} rx={20} fill="#D8C7A0" />
			<g opacity={conc}><rect x={230} y={by - 6} width={820} height={116} rx={12} fill="#B8BDBE" stroke="#8D9496" strokeWidth={6} /><path d="M 270 560 h 40 M 360 596 h 30 M 860 600 h 36 M 960 560 h 30" stroke="#969DA0" strokeWidth={6} strokeLinecap="round" /><Txt x={640} y={592} size={42}>concrete floor</Txt></g>
			{/* safety things */}
			<g opacity={conc}><SandBucket x={315} y={by} s={0.72} /><Em x={418} y={by - 56} size={106}>🧯</Em></g>
			{/* charger and lead */}
			<path d={`M 890 ${by - 40} C 830 ${by - 20} 830 ${by - 130} 765 ${by - 130}`} fill="none" stroke="#2B2B2B" strokeWidth={9} opacity={lit[0] > 0.5 ? inBag : 0} />
			<g transform={`translate(950 ${by}) scale(${lit[0]})`}><Charger x={0} y={0} s={1.15} on={beat === 1 || inBag > 0.9} f={f} /></g>
			{beat === 0 ? <g opacity={during(f, 8, at(1) - 6)}><Battery x={640} y={320} s={0.95} /><Arr x1={820} y1={320} x2={905} y2={375} p={tween(f, at(0) + 10, at(0) + 26)} color={colors.good} /><Mark x={960} y={315} ok r={42} s={pop(f, fps, at(0) + 22)} /></g> : null}
			{/* bag with the battery */}
			<g transform={`translate(640 ${by - 14}) scale(${1.05 * bag})`}><LipoBag x={0} y={0}><Battery x={0} y={mix(-260, -92, inBag)} s={0.86} puff={0} wires={false} /></LipoBag></g>
			{/* person watching */}
			{beat === 1 ? (
				<g opacity={tween(f, at(0) - 4, at(0) + 10)}>
					<rect x={1128} y={by - 82} width={104} height={16} rx={6} fill="#8B5E34" /><path d={`M 1138 ${by - 70} V ${by + 14} M 1222 ${by - 70} V ${by + 14}`} stroke="#8B5E34" strokeWidth={12} />
					{/* sitting figure, facing the battery */}
					<path d={`M 1180 ${by - 92} H 1104 V ${by + 4}`} fill="none" stroke="#3B4A63" strokeWidth={31} strokeLinejoin="round" strokeLinecap="round" />
					<g><Person x={1180} y={by + 22} s={1} view="side" flip shirt="#3E9B57" armL={[40, 40]} armR={[34, 50]} legs="none" /></g>
					<path d={`M 1130 ${by - 246} L 830 ${by - 170} L 830 ${by - 40} Z`} fill={YEL} opacity={0.28} />
					<Txt x={1180} y={by - 325} size={42} color={colors.good}>Stay and check</Txt>
				</g>
			) : null}
			{/* the bed: never */}
			<g transform={`translate(1380 ${by}) scale(${bed})`}>
				<rect x={-230} y={-200} width={24} height={200} rx={8} fill="#8B5E34" /><rect x={206} y={-140} width={24} height={140} rx={8} fill="#8B5E34" /><rect x={-210} y={-96} width={420} height={52} rx={14} fill="#F6F1E4" stroke="#BDB199" strokeWidth={5} /><rect x={-90} y={-104} width={300} height={58} rx={14} fill="#C85A7C" /><rect x={-196} y={-130} width={110} height={44} rx={18} fill="white" stroke="#BDB199" strokeWidth={5} />
				<Battery x={60} y={-132} s={0.62} wires={false} /><Mark x={0} y={-250} ok={false} r={62} />
				<Txt x={0} y={70} size={46} color={colors.bad}>Never on a bed</Txt>
			</g>
			{/* right-hand side of beat 2 */}
			{beat === 1 ? (
				<>
					<g transform={`translate(1500 290) scale(${pop(f, fps, at(1)) * (1 - linear(f, at(2) - 8, at(2)))})`}><Battery x={0} y={0} s={0.85} puff={1} wires={false} /><Mark x={0} y={0} ok={false} r={56} /><Txt x={0} y={172} size={44} color={colors.bad}>puffed</Txt></g>
					<g opacity={showCool}>
						<Battery x={1500} y={300} s={0.85} wires={false} />
						<rect x={1378} y={260} width={244} height={80} rx={14} fill="#F2541B" opacity={0.65 * (1 - cool)} />
						{[0, 1, 2].map((i) => <path key={i} d={`M ${1430 + i * 70} 235 q ${16 * Math.sin(f / 8 + i)} -24 0 -48 t 0 -44`} fill="none" stroke="#F2541B" strokeWidth={9} strokeLinecap="round" opacity={1 - cool} />)}
						<Txt x={1500} y={424} size={46} color={cool < 0.75 ? '#C8420F' : BLUE}>{cool < 0.75 ? 'Hot: wait…' : 'Cool: OK'}</Txt>
					</g>
					<g transform={`translate(1500 300) scale(${night})`}>
						<rect x={-150} y={-190} width={300} height={350} rx={30} fill="#26365C" /><circle cy={-50} r={86} fill="white" stroke="#9FB4DE" strokeWidth={9} />
						<path d={`M 0 -50 L ${Math.sin(f / 9) * 56} ${-50 - Math.cos(f / 9) * 56}`} stroke={colors.ink} strokeWidth={8} strokeLinecap="round" /><path d={`M 0 -50 L ${Math.sin(f / 108) * 38} ${-50 - Math.cos(f / 108) * 38}`} stroke={colors.ink} strokeWidth={11} strokeLinecap="round" />
						<Em x={100} y={-150} size={58}>🌙</Em><Txt x={0} y={102} size={46} color="white">overnight</Txt>
						<Mark x={140} y={150} ok={false} r={56} />
					</g>
				</>
			) : null}
		</Stage>
	);
};

/* battery fire */
export const BatteryFire: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const back = tween(f, at(1), at(1) + 34);
	const tongs = tween(f, at(2) - 10, at(2) + 14);
	const lift = tween(f, at(3) - 4, at(3) + 50);
	const right = tween(f, at(4) - 14, at(4) + 4);
	const leave = tween(f, at(6) - 4, at(6) + 50);
	const px = mix(mix(210, 105, back), 395, lift);
	const drop = 1 - tween(f, at(3) + 54, at(3) + 66);
	const bx = mix(360, 640, lift);
	const by = mix(500, 392, lift) - Math.sin(lift * Math.PI) * 130;
	return (
		<Stage>
			{/* left: smoking only */}
			<g opacity={mix(1, 0.55, right)} transform={`translate(${mix(435, 0, right)} 0)`}>
				<rect width={830} height={640} rx={28} fill="#EAF3E1" /><path d="M 0 530 H 830 V 612 Q 830 640 802 640 H 28 Q 0 640 0 612 Z" fill="#CDBF9F" />
				<Pill x={210} y={48} text="Only smoking" size={42} />
				<Txt x={645} y={612} size={42} color={colors.muted} o={tongs}>outside</Txt>
				<g transform={`translate(0 0)`}><Person x={px} y={575} s={0.95} view="side" flip={false} shirt="#2C82C9" armR={tongs > 0.05 ? [80, 8] : [130, 20]} walk={(back > 0 && back < 1) || (lift > 0 && lift < 1) ? f / 3 : 0} /></g>
				{[0, 1].map((i) => <Person key={i} x={mix(500 + i * 90, 700 + i * 78, back)} y={565 - i * 8} s={0.78} view="side" shirt={i ? '#8E3FB0' : '#D9771A'} scarf={i ? '#E8A317' : undefined} walk={back > 0 && back < 1 ? f / 3 : 0} o={1 - tween(f, at(2) - 14, at(2))} />)}
				<g opacity={tongs}><SandBucket x={645} y={565} s={1.05} /></g>
				<g>
					<Battery x={bx} y={by} s={0.42} puff={0.7} wires={false} rot={lift * 60} />
					<Smoke x={bx} y={by - 22} f={f} s={1.15} />
					{tongs > 0.05 ? <g opacity={tongs * drop}><path d={`M ${px + 92} 362 Q ${(bx + px + 100) / 2} ${by - 60} ${bx - 20} ${by - 14} M ${px + 92} 378 Q ${(bx + px + 80) / 2} ${by + 26} ${bx - 20} ${by + 16}`} fill="none" stroke="#5E6A6F" strokeWidth={10} strokeLinecap="round" /></g> : null}
				</g>
				{lift >= 1 ? <path d="M 542 407 A 103 25 0 0 0 748 407 L 722 558 A 78 17 0 0 1 567 558 Z" fill="#A9B4B9" stroke="#6B757A" strokeWidth={6} /> : null}
				{lift >= 1 ? <Txt x={645} y={520} size={44}>SAND</Txt> : null}
				<Bubble x={390} y={150} w={400} h={100} text="Battery fire!" size={54} color={colors.bad} s={pop(f, fps, at(0)) * (1 - linear(f, at(2) - 12, at(2) - 4))} tail={[250, 285]} />
				<Mark x={775} y={330} ok r={44} s={pop(f, fps, at(3) + 52)} />
			</g>
			{/* right: burning hard */}
			<g opacity={right}>
				<rect x={870} width={830} height={640} rx={28} fill="#FBE4DA" /><path d="M 870 530 H 1700 V 612 Q 1700 640 1672 640 H 898 Q 870 640 870 612 Z" fill="#CDBF9F" />
				<Pill x={1085} y={48} text="Burning hard" size={42} color={colors.bad} />
				<Battery x={1080} y={548} s={0.5} puff={1} wires={false} />
				<Flame x={1080} y={540} s={2.5} f={f} /><Flame x={1005} y={548} s={1.4} f={f + 8} /><Flame x={1155} y={548} s={1.5} f={f + 15} />
				<Smoke x={1090} y={240} f={f} s={0.8} />
				{[0, 1, 2].map((i) => <Person key={i} x={1330 + i * 85 + leave * 150} y={572 - (i % 2) * 8} s={0.78} view="side" shirt={['#2C82C9', '#D9771A', '#8E3FB0'][i]} scarf={i === 2 ? '#E8A317' : undefined} walk={leave > 0 && leave < 1 ? f / 3 : 0} />)}
				<g transform={`translate(1310 190) scale(${pop(f, fps, at(5))})`}><Em x={0} y={0} size={96}>✋🏾</Em><Mark x={44} y={34} ok={false} r={38} /><Txt x={0} y={100} size={42} color={colors.bad}>Do not touch</Txt></g>
				<g transform={`translate(1565 190) scale(${pop(f, fps, at(7))}) rotate(${Math.sin(f / 2) * 3})`}><circle r={92} fill={colors.good} /><Em x={0} y={0} size={104}>📞</Em></g>
				<Txt x={1545} y={318} size={44} color={colors.good} o={tween(f, at(7), at(7) + 10)}>Call for help</Txt>
			</g>
		</Stage>
	);
};

/* try: a phone seen from the side, with a ruler */
export const PhoneEdge: Visual = ({beatFrame: f, beats, cues}) => {
	const at = cueAt(cues, 0, beats[0].dur);
	const sw = tween(f, at(1), at(1) + 26);
	const one = (x: number, p: number, ok: boolean, o: number) => (
		<g transform={`translate(${x} 0)`} opacity={o}>
			<path d={`M -190 132 Q 0 ${132 - p * 92} 190 132 Z`} fill="#3E6FB8" />
			<path d={`M -200 134 Q 0 ${134 - p * 100} 200 134`} fill="none" stroke="#5A6A72" strokeWidth={12} strokeLinecap="round" />
			<rect x={-205} y={134} width={410} height={36} rx={14} fill="#222B27" /><rect x={-190} y={160} width={380} height={10} rx={5} fill="#9FD3EE" />
			<g transform={`translate(0 ${mix(-30, p ? 82 : 128, tween(f, at(0), at(0) + 24)) - 34}) rotate(${p * 5})`}><rect x={-220} y={-2} width={440} height={34} rx={4} fill="#F3D27A" stroke="#A97F1E" strokeWidth={4} />{Array.from({length: 20}).map((_, i) => <path key={i} d={`M ${-205 + i * 21.5} 30 v ${i % 5 ? -10 : -18}`} stroke="#7A5A10" strokeWidth={4} />)}</g>
			<Txt x={18} y={250} size={46} color={ok ? colors.good : colors.bad}>{ok ? 'Flat' : 'Swollen: stop'}</Txt>
			<Mark x={ok ? -72 : -165} y={235} ok={ok} r={30} />
		</g>
	);
	return <Stage w={1000} h={280}>{one(250, 0, true, appear(f, 26))}{one(745, sw, false, appear(f, at(1) - 8))}</Stage>;
};

/* quiz */
export const PillowBattery: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const go = tween(f, at(1), at(1) + 34);
	return (
		<Stage w={1500} h={240}>
			<Battery x={mix(560, 1180, go)} y={mix(125, 110, go) - Math.sin(go * Math.PI) * 60} s={mix(1, 0.4, go)} puff={1} wires={go < 0.1} rot={go * 60} />
			<g opacity={1 - tween(f, at(0), at(0) + 10)}><Charger x={960} y={190} s={1.1} /><Txt x={1140} y={150} size={90} color={BLUE}>?</Txt></g>
			<g opacity={tween(f, at(0) + 10, at(0) + 24)}><SandBucket x={1180} y={232} s={0.92} /></g>
			<Mark x={560} y={125} ok={false} r={62} s={pop(f, fps, at(0)) * (1 - go)} />
			<Mark x={1340} y={150} ok r={40} s={pop(f, fps, at(1) + 36)} />
		</Stage>
	);
};

export const visuals = {LampAndBattery, LipoLayers, GoodPuffed, FiveChecks, ChargeStation, BatteryFire, PhoneEdge, PillowBattery};
