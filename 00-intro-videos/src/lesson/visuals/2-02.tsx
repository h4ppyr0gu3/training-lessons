import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Emo, GREEN_SOFT, LaptopFig, RED_SOFT, Stage, Txt, Verdict, WATER, cueClock, ez, quizReveal} from './2-01';

const TEA = '#B4652A';

/* ---------------- drawings ---------------- */

/** Kettle; spout tip at (0,0) when tilted, body up and right. */
const Kettle: React.FC<{x: number; y: number; s?: number; tilt?: number; pour?: number; fall?: number}> = ({x, y, s = 1, tilt = 0, pour = 0, fall = 90}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{pour > 0 ? <path d={`M-2 2 Q-8 20 -8 ${fall * pour}`} stroke={WATER} strokeWidth={13} fill="none" strokeLinecap="round" /> : null}
		<g transform={`rotate(${-32 * tilt})`}>
			<path d="M0 0 L46 62 L70 36 L14 -8 Z" fill="#7E8A96" />
			<path d="M58 -8 Q104 -96 150 -8" stroke="#3A4450" strokeWidth={13} fill="none" />
			<path d="M52 0 Q104 -34 156 0 L170 84 Q104 100 38 84 Z" fill="#9AA5B1" />
			<ellipse cx={104} cy={-12} rx={34} ry={9} fill="#7E8A96" />
			<circle cx={104} cy={-26} r={9} fill="#3A4450" />
		</g>
	</g>
);

/** Mug, base centre at (0,0), 110 wide x 110 high, see-through so the contents show. */
const Mug: React.FC<{x: number; y: number; s?: number; level?: number; color?: string; bag?: number; steam?: number; f?: number; o?: number}> = ({x, y, s = 1, level = 0, color = '#BFE0F5', bag, steam = 0, f = 0, o = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
		{steam > 0
			? [-22, 4, 28].map((dx, i) => (
					<path key={dx} d={`M${dx} -126 q${Math.sin(f / 9 + i) * 12} -18 0 -34`} stroke="#B9C2CB" strokeWidth={6} fill="none" strokeLinecap="round" opacity={steam * 0.8} />
				))
			: null}
		<path d="M52 -86 Q98 -88 94 -52 Q90 -22 50 -28" stroke="#5C6B7A" strokeWidth={13} fill="none" />
		<path d="M-55 -110 H55 L48 -8 Q46 0 38 0 H-38 Q-46 0 -48 -8 Z" fill="white" />
		{level > 0 ? <rect x={-47} y={-8 - 88 * level} width={94} height={88 * level + 2} rx={6} fill={color} /> : null}
		{bag !== undefined ? (
			<g transform={`translate(0 ${-150 * (1 - bag)})`}>
				<path d="M-8 -70 Q-20 -112 -64 -120" stroke="#8A7B5C" strokeWidth={4} fill="none" />
				<rect x={-82} y={-132} width={26} height={24} rx={4} fill="#F2B632" />
				<rect x={-26} y={-70} width={38} height={46} rx={6} fill="#C99A5B" stroke="#8A6234" strokeWidth={4} />
			</g>
		) : null}
		<path d="M-55 -110 H55 L48 -8 Q46 0 38 0 H-38 Q-46 0 -48 -8 Z" fill="none" stroke="#5C6B7A" strokeWidth={7} strokeLinejoin="round" />
	</g>
);

/** Cooking pot, base centre at (0,0), 170 wide. */
const Pot: React.FC<{x: number; y: number; s?: number; fire?: boolean; bubbles?: boolean; lid?: number; fill?: string; f?: number}> = ({x, y, s = 1, fire, bubbles, lid, fill = '#BFE0F5', f = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{fire ? (
			<g>
				{[-46, 0, 46].map((dx, i) => (
					<Emo key={dx} x={dx} y={26 + Math.sin(f / 4 + i * 2) * 3} size={52}>
						🔥
					</Emo>
				))}
			</g>
		) : null}
		<path d="M-86 -92 H-106 M86 -92 H106" stroke="#2E363D" strokeWidth={14} strokeLinecap="round" />
		<path d="M-86 -100 H86 V-30 Q86 0 50 0 H-50 Q-86 0 -86 -30 Z" fill="#4A545E" />
		<ellipse cx={0} cy={-100} rx={86} ry={20} fill={fill} stroke="#2E363D" strokeWidth={6} />
		{bubbles
			? [-44, -12, 24, 52].map((dx, i) => {
					const t = ((f + i * 9) % 36) / 36;
					return <circle key={dx} cx={dx} cy={-102 - t * 40} r={8 + i} fill="white" stroke={WATER} strokeWidth={3} opacity={1 - t} />;
				})
			: null}
		{lid !== undefined ? (
			<g transform={`translate(0 ${-120 * (1 - lid)})`}>
				<path d="M-94 -100 Q0 -158 94 -100 Z" fill="#69757F" stroke="#2E363D" strokeWidth={6} />
				<circle cx={0} cy={-138} r={11} fill="#2E363D" />
			</g>
		) : null}
	</g>
);

/** Wooden spoon going round in a pot or mug. */
const Spoon: React.FC<{x: number; y: number; s?: number; a: number; r?: number}> = ({x, y, s = 1, a, r = 34}) => (
	<g transform={`translate(${x + Math.cos(a) * r} ${y + Math.sin(a) * r * 0.25}) rotate(${Math.cos(a) * 14}) scale(${s})`}>
		<rect x={-7} y={-130} width={14} height={130} rx={6} fill="#A9793F" />
		<ellipse cx={0} cy={6} rx={17} ry={21} fill="#C2914F" />
	</g>
);

/* ---------------- step cards ---------------- */

type Step = {lines: string[]; pic: (f: number) => React.ReactNode};

/** pic draws in a box about 260 x 190, centred on (0,0). f = frames since the card landed. */
const TEA_STEPS: Step[] = [
	{lines: ['Take a', 'clean cup'], pic: (f) => (<><Mug x={-6} y={66} s={1.15} /><Emo x={86} y={-48} size={54 * (0.85 + 0.15 * Math.sin(f / 6))}>✨</Emo></>)},
	{lines: ['Put 1 tea bag', 'in the cup'], pic: (f) => <Mug x={0} y={76} s={1.05} bag={ez(f, 12, 36)} />},
	{lines: ['Pour hot water', 'into the cup'], pic: (f) => (<><Mug x={-44} y={86} s={0.86} level={0.85 * ez(f, 22, 60)} color="#E3C08E" bag={1} /><Kettle x={-32} y={-22} s={0.6} tilt={ez(f, 6, 20)} pour={ez(f, 18, 24) * (1 - ez(f, 60, 66))} fall={112} /></>)},
	{lines: ['Wait', '3 minutes'], pic: (f) => (<>
		<Mug x={-62} y={78} s={0.95} level={0.85} color={TEA} bag={1} steam={1} f={f} />
		<circle cx={86} cy={-32} r={48} fill="white" stroke={colors.ink} strokeWidth={7} />
		<path d={`M86 -32 V-70 A38 38 0 0 1 124 -32 Z`} fill={WATER} opacity={0.35} />
		<path d="M86 -32 V-64" stroke={BLUE} strokeWidth={7} strokeLinecap="round" transform={`rotate(${90 * ez(f, 8, 50)} 86 -32)`} />
		<Txt x={92} y={48} size={38} fill={BLUE}>3 min</Txt>
	</>)},
	{lines: ['Take out', 'the tea bag'], pic: (f) => <Mug x={0} y={84} s={0.98} level={0.85} color={TEA} bag={1 - 0.42 * ez(f, 14, 40)} />},
	{lines: ['Add 2 spoons', 'of sugar'], pic: (f) => (<>
		<Mug x={-52} y={80} s={1} level={0.85} color={TEA} />
		{[0, 1].map((i) => (
			<Emo key={i} x={50 + i * 62} y={-10 - 20 * Math.sin(ez(f, 8 + i * 16, 28 + i * 16) * Math.PI)} size={74} o={ez(f, 6 + i * 16, 12 + i * 16)}>🥄</Emo>
		))}
		<Txt x={98} y={62} size={46} fill={BLUE}>× 2</Txt>
	</>)},
	{lines: ['Stir', '5 times'], pic: (f) => (<>
		<Spoon x={-60} y={4} a={f / 5} r={22} s={0.68} />
		<Mug x={-60} y={82} s={1} level={0.85} color={TEA} />
		<Txt x={98} y={10} size={60} fill={BLUE}>× {Math.min(5, 1 + Math.floor(f / 10))}</Txt>
	</>)},
	{lines: ['Give the cup', 'to the visitor'], pic: (f) => (<>
		<Emo x={64} y={4} size={138}>👵🏾</Emo>
		<Mug x={-86 + 44 * ez(f, 10, 34)} y={82} s={0.8} level={0.85} color={TEA} steam={1} f={f} />
	</>)},
];

const UGALI_STEPS: Step[] = [
	{lines: ['Boil', 'water'], pic: (f) => <Pot x={0} y={46} fire bubbles f={f} />},
	{lines: ['Add flour', 'slowly'], pic: (f) => (<>
		<Pot x={-6} y={72} s={0.95} fill="#F3EEDC" />
		<g transform="translate(60 -66) rotate(-68)">
			<rect x={-32} y={-46} width={64} height={84} rx={10} fill="#E8D6A8" stroke="#A98C4E" strokeWidth={5} />
			<Emo x={0} y={-4} size={42}>🌽</Emo>
		</g>
		{[0, 1, 2, 3, 4].map((i) => {
			const t = ((f + i * 8) % 40) / 40;
			return <circle key={i} cx={8 - (i % 3) * 7} cy={-62 + t * 44} r={5} fill="#FFFDF4" stroke="#C9B787" strokeWidth={2} />;
		})}
	</>)},
	{lines: ['Stir'], pic: (f) => (<><Spoon x={0} y={-26} a={f / 7} s={0.75} r={46} /><Pot x={0} y={76} fill="#FBF7E9" /><Spoon x={0} y={-24} a={f / 7} s={0.75} r={46} /></>)},
	{lines: ['Keep', 'stirring'], pic: (f) => (<><Pot x={0} y={76} fill="#FFFDF4" /><Spoon x={0} y={-24} a={f / 4} s={0.75} r={46} /><path d={`M-92 -44 a94 30 0 0 1 172 -12`} stroke={BLUE} strokeWidth={8} fill="none" strokeDasharray="16 12" strokeDashoffset={-f * 1.5} /></>)},
	{lines: ['Cover'], pic: (f) => <Pot x={0} y={76} fill="#FFFDF4" lid={ez(f, 10, 28)} />},
];

const StepCard: React.FC<{step: Step; n?: number; x: number; y: number; w: number; h: number; f: number; s?: number; size?: number; o?: number; edge?: string; bg?: string; picS?: number}> = ({
	step,
	n,
	x,
	y,
	w,
	h,
	f,
	s = 1,
	size = 38,
	o = 1,
	edge,
	bg = 'white',
	picS = 1,
}) => {
	const topic = useTopic();
	const textH = size * 1.12 * step.lines.length;
	return (
		<g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${Math.max(0, s)})`} opacity={o}>
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={24} fill={bg} stroke={edge ?? topic.accent} strokeWidth={5} />
			<g transform={`translate(0 ${-textH / 2 - 2}) scale(${picS})`}>{step.pic(f)}</g>
			{step.lines.map((l, i) => (
				<Txt key={i} x={0} y={h / 2 - 16 - textH + size * 1.12 * (i + 0.5)} size={size} w={700}>
					{l}
				</Txt>
			))}
			{n !== undefined ? (
				<g>
					<circle cx={-w / 2 + 36} cy={-h / 2 + 38} r={27} fill={BLUE} />
					<Txt x={-w / 2 + 36} y={-h / 2 + 40} size={36} fill="white">
						{n}
					</Txt>
				</g>
			) : null}
		</g>
	);
};

const Slot: React.FC<{x: number; y: number; w: number; h: number; n: number}> = ({x, y, w, h, n}) => (
	<g>
		<rect x={x} y={y} width={w} height={h} rx={24} fill="#FFFFFF" opacity={0.45} />
		<rect x={x} y={y} width={w} height={h} rx={24} fill="none" stroke="#C3C9D8" strokeWidth={5} strokeDasharray="16 12" />
		<Txt x={x + w / 2} y={y + h / 2} size={80} fill="#C3C9D8">
			{n}
		</Txt>
	</g>
);

/* ------------------------------------------------------------------ */
/* UgaliCards: five steps drop into places 1–5, then get a name         */
/* ------------------------------------------------------------------ */

export const UgaliCards: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = cueClock(beats[beat].dur, [232, 228][beat]);
	const cues = [74, 103, 150, 168, 196].map(T);
	const w = 318;
	const name = beat === 1 ? pop(f, fps, T(88)) : 0;
	const recipe = beat === 1 ? pop(f, fps, T(184)) : 0;
	return (
		<Stage>
			<g transform="translate(0 0)">
				{UGALI_STEPS.map((st, i) => {
					const x = 14 + i * 338;
					const t = beat === 0 ? pop(f, fps, cues[i]) : 1;
					const sweep = beat === 1 ? Math.max(0, 1 - Math.abs(f - T(8 + i * 13)) / 12) : 0;
					return (
						<React.Fragment key={i}>
							<Slot x={x} y={30} w={w} h={380} n={i + 1} />
							{t > 0.01 ? <StepCard step={st} n={i + 1} x={x} y={30 - (1 - Math.min(1, t)) * 200 - sweep * 18} w={w} h={380} size={48} picS={1.12} f={beat === 0 ? f - cues[i] : f + 100} s={Math.min(1.05, 0.7 + 0.3 * t)} o={Math.min(1, t * 2)} /> : null}
						</React.Fragment>
					);
				})}
			</g>
			{beat === 0 ? (
				<g>
					<Emo x={560} y={530} size={190 * pop(f, fps, 2)}>👩🏾‍🍳</Emo>
					<Txt x={700} y={530} size={64} anchor="start" o={appear(f, T(34))}>You follow steps.</Txt>
				</g>
			) : null}
			{name > 0 ? (
				<g>
					<path d="M20 436 Q20 462 60 462 H1640 Q1680 462 1680 436" stroke={topic.accent} strokeWidth={8} fill="none" opacity={name} />
					<g transform={`translate(${850 - recipe * 270} 560) scale(${name})`}>
						<rect x={-230} y={-58} width={460} height={116} rx={28} fill={topic.accent} />
						<Txt x={0} y={2} size={72} fill="white">Algorithm</Txt>
					</g>
					<g transform={`translate(1130 560) scale(${recipe})`}>
						<Txt x={-250} y={0} size={76} anchor="start">= a recipe 📖</Txt>
					</g>
				</g>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* TeaCards: eight tea steps drop into places 1–8                       */
/* ------------------------------------------------------------------ */

const teaPos = (i: number) => ({x: 10 + (i % 4) * 424, y: 4 + Math.floor(i / 4) * 322});

export const TeaCards: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = cueClock(beats[beat].dur, [280, 259][beat]);
	const cues = [
		[38, 84, 158, 222],
		[0, 60, 122, 181],
	];
	return (
		<Stage>
			{TEA_STEPS.map((st, i) => {
				const {x, y} = teaPos(i);
				const b = Math.floor(i / 4);
				const cue = T(cues[beat][i % 4]);
				const t = b < beat ? 1 : b === beat ? pop(f, fps, cue) : 0;
				const current = b === beat && f >= cue && (i % 4 === 3 || f < T(cues[beat][(i % 4) + 1]));
				return (
					<React.Fragment key={i}>
						<Slot x={x} y={y} w={404} h={306} n={i + 1} />
						{t > 0.01 ? (
							<StepCard step={st} n={i + 1} x={x} y={y - (1 - Math.min(1, t)) * 60} w={404} h={306} size={40} f={b < beat ? f + 200 : f - cue} s={0.7 + 0.3 * t} o={Math.min(1, t * 2)} bg={current ? '#FFF8E0' : 'white'} />
						) : null}
					</React.Fragment>
				);
			})}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* WrongOrder: the cards are shuffled, and the tea goes wrong           */
/* ------------------------------------------------------------------ */

const MIXED = [2, 0, 7, 1, 4, 3, 6, 5]; // card index standing in each place

const Spill: React.FC<{f: number; from: number}> = ({f, from}) => {
	const p = ez(f, from + 14, from + 70);
	return (
		<g>
			<rect x={-300} y={0} width={600} height={24} rx={8} fill="#A9793F" />
			<rect x={-260} y={24} width={24} height={150} fill="#8A623A" />
			<rect x={236} y={24} width={24} height={150} fill="#8A623A" />
			<ellipse cx={-20} cy={1} rx={30 + 215 * p} ry={5 + 11 * p} fill={WATER} opacity={p > 0 ? 0.92 : 0} />
			{[-190, 150].map((dx, i) => {
				const t = ((f + i * 13) % 32) / 32;
				return p > 0.75 ? <path key={dx} d={`M${dx} ${20 + t * 110} q-10 16 0 22 q10 -6 0 -22`} fill={WATER} opacity={1 - t * 0.6} /> : null;
			})}
			<Kettle x={0} y={-140} s={1.05} tilt={ez(f, from - 10, from + 8)} pour={ez(f, from + 6, from + 14)} fall={132} />
			<path d="M-82 -104 H18 L10 -8 H-74 Z" fill="none" stroke={colors.bad} strokeWidth={5} strokeDasharray="12 10" opacity={ez(f, from + 40, from + 50) * 0.9} />
		</g>
	);
};

const EmptyCup: React.FC<{f: number; from: number}> = ({f, from}) => (
	<g>
		<Emo x={60} y={-30} size={250} rot={Math.sin(f / 14) * 4}>👵🏾</Emo>
		<Mug x={-150 + 24 * ez(f, from, from + 24)} y={110} s={1.3} />
		<g transform={`translate(222 -130) rotate(${Math.sin(f / 8) * 8})`} opacity={ez(f, from + 30, from + 42)}>
			<Txt x={0} y={0} size={120} fill={colors.bad}>?</Txt>
		</g>
	</g>
);

export const WrongOrder: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = cueClock(beats[beat].dur, [178, 138, 99][beat]);
	const mix = beat === 0 ? ez(f, T(4), T(38)) : 1;
	const hot = beat === 0 ? (f > T(44) ? [2, ...(f > T(74) ? [0] : [])] : []) : beat === 1 ? [7, ...(f > T(44) ? [1] : [])] : [];
	const w = 200;
	return (
		<Stage>
			{TEA_STEPS.map((st, i) => {
				const to = MIXED.indexOf(i);
				const slot = i + (to - i) * mix;
				const lift = Math.sin(mix * Math.PI) * (i % 2 ? 60 : -34);
				const on = hot.includes(i);
				return (
					<g key={i}>
						<StepCard
							step={{...st, lines: []}}
							n={i + 1}
							x={6 + slot * 212.5}
							y={26 + lift}
							w={w}
							h={160}
							picS={0.62}
							f={200}
							s={on ? 1.1 : 1}
							bg={on ? RED_SOFT : 'white'}
							edge={on ? colors.bad : undefined}
							o={beat < 2 && hot.length && !on ? 0.5 : 1}
						/>
					</g>
				);
			})}
			{beat === 0 ? (
				<g opacity={ez(f, T(36), T(46))}>
					<g transform="translate(620 460)">
						<Spill f={f} from={T(56)} />
					</g>
					<g opacity={ez(f, T(100), T(110))}>
						<Txt x={1340} y={370} size={64} fill={colors.bad}>No cup yet!</Txt>
						<Verdict x={1340} y={480} ok={false} s={pop(f, fps, T(116))} r={52} />
					</g>
				</g>
			) : null}
			{beat === 1 ? (
				<g>
					<g transform="translate(660 440)">
						<EmptyCup f={f} from={T(4)} />
					</g>
					<g opacity={ez(f, T(72), T(82))}>
						<Txt x={1280} y={370} size={60} fill={colors.bad}>A cup of nothing!</Txt>
						<Verdict x={1280} y={480} ok={false} s={pop(f, fps, T(86))} r={52} />
					</g>
				</g>
			) : null}
			{beat === 2 ? (
				<g>
					<g transform="translate(270 500) scale(0.72)">
						<Spill f={f + 200} from={0} />
					</g>
					<g transform="translate(1440 460) scale(0.86)">
						<EmptyCup f={f + 200} from={0} />
					</g>
					{(
						[
							['Same steps', 0, true],
							['Wrong order', 30, false],
							['Wrong result', 52, false],
						] as [string, number, boolean][]
					).map(([t, at, ok], i) => (
						<g key={t} transform={`translate(850 ${290 + i * 125}) scale(${pop(f, fps, T(at))})`}>
							<rect x={-235} y={-52} width={470} height={104} rx={24} fill={ok ? 'white' : RED_SOFT} stroke={ok ? '#C9CFDD' : colors.bad} strokeWidth={5} />
							<Txt x={ok ? 0 : 30} y={2} size={56} fill={ok ? colors.ink : colors.bad}>{t}</Txt>
							{ok ? null : <Verdict x={-186} y={0} ok={false} r={30} />}
						</g>
					))}
				</g>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* ExactStep: "Add some water" is replaced by an exact step             */
/* ------------------------------------------------------------------ */

export const ExactStep: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = cueClock(beats[beat].dur, [160, 159, 118][beat]);
	const Vague: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
		<g transform={`translate(${x} ${y}) rotate(${beat === 0 && f > T(64) ? Math.sin(f / 4) * 2.4 : 0}) scale(${s})`} opacity={o}>
			<rect x={-330} y={-85} width={660} height={170} rx={28} fill="white" stroke={colors.bad} strokeWidth={6} />
			<Txt x={0} y={2} size={70}>
				Add <tspan fill={colors.bad}>some</tspan> water
			</Txt>
		</g>
	);
	if (beat === 0) {
		return (
			<Stage>
				<Vague x={850} y={130} s={pop(f, fps, 3)} />
				{(
					[
						['How much?', 99, 360],
						['Into what?', 120, 1340],
					] as [string, number, number][]
				).map(([t, at, x], i) => (
					<g key={t}>
						<g transform={`translate(${x} 330) scale(${pop(f, fps, T(at - 14))})`}>
							<Txt x={0} y={0} size={72} fill={colors.bad}>{t}</Txt>
						</g>
						<g opacity={appear(f, T(at - 8))}>
							{i === 0
								? [0.15, 0.5, 0.95].map((l, k) => <Mug key={k} x={x - 170 + k * 160} y={560} s={1.05} level={l} />)
								: ['🪣', '🍵', '🫖'].map((e, k) => <Emo key={e} x={x - 160 + k * 160} y={500} size={120}>{e}</Emo>)}
						</g>
					</g>
				))}
			</Stage>
		);
	}
	if (beat === 1) {
		const ghosts = ['Take a cup', 'Boil the water', 'Fill it, but not to the top'];
		return (
			<Stage>
				<Emo x={220} y={400} size={300}>👩🏾</Emo>
				<Txt x={220} y={600} size={42} o={appear(f, 6)}>You</Txt>
				<g opacity={appear(f, 2)}>
					<circle cx={420} cy={300} r={16} fill="white" stroke={colors.ink} strokeWidth={5} />
					<circle cx={472} cy={262} r={26} fill="white" stroke={colors.ink} strokeWidth={5} />
					<rect x={520} y={20} width={720} height={400} rx={110} fill="white" stroke={colors.ink} strokeWidth={5} />
				</g>
				{ghosts.map((g, i) => (
					<g key={g} transform={`translate(880 ${110 + i * 108}) scale(${pop(f, fps, T(8 + i * 20))})`}>
						<rect x={-300} y={-42} width={600} height={84} rx={20} fill={topic.soft} stroke={topic.accent} strokeWidth={4} strokeDasharray="14 10" />
						<Txt x={0} y={2} size={44} w={700}>{g}</Txt>
					</g>
				))}
				<g opacity={appear(f, T(90))}>
					<Txt x={1470} y={170} size={48}>In your head,</Txt>
					<Txt x={1470} y={232} size={48} fill={colors.bad}>not on the card</Txt>
					<Vague x={1000} y={540} s={0.82} />
				</g>
			</Stage>
		);
	}
	const flip = ez(f, T(4), T(28));
	const fill = ez(f, T(46), T(92));
	return (
		<Stage>
			<g transform={`translate(520 300) scale(1 ${Math.abs(Math.cos(flip * Math.PI))})`}>
				{flip < 0.5 ? (
					<Vague x={0} y={0} />
				) : (
					<g>
						<rect x={-450} y={-170} width={900} height={340} rx={34} fill={GREEN_SOFT} stroke={colors.good} strokeWidth={7} />
						<Txt x={0} y={-88} size={62}>Pour hot water</Txt>
						<Txt x={0} y={-2} size={62}>into the cup</Txt>
						<Txt x={0} y={84} size={62}>until it is <tspan fill={BLUE}>nearly full</tspan></Txt>
					</g>
				)}
			</g>
			<Verdict x={950} y={140} ok s={pop(f, fps, T(30))} r={50} />
			<Txt x={520} y={550} size={52} fill={colors.good} o={appear(f, T(48))}>Now it can follow the step.</Txt>
			<LaptopFig x={1150} y={110} w={460} h={360}>
				<Mug x={200} y={320} s={1.35} level={0.85 * fill} />
				<path d="M110 214 H296" stroke={colors.good} strokeWidth={6} strokeDasharray="12 8" />
				<Kettle x={214} y={116} s={0.95} tilt={ez(f, T(36), T(46))} pour={ez(f, T(44), T(50)) * (1 - ez(f, T(92), T(98)))} fall={190 - 70 * fill} />
			</LaptopFig>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* IntoLaptop: the eight cards become a program                         */
/* ------------------------------------------------------------------ */

export const IntoLaptop: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = cueClock(beats[beat].dur, 210);
	const lx = 560;
	const lw = 1080;
	const lapIn = pop(f, fps, T(14));
	return (
		<Stage>
			<g transform={`translate(${lx + lw / 2} 300) scale(${lapIn}) translate(${-(lx + lw / 2)} -300)`}>
				<LaptopFig x={lx} y={24} w={lw} h={520} />
			</g>
			{TEA_STEPS.map((st, i) => {
				const t = ez(f, T(24 + i * 6), T(52 + i * 6));
				const a = teaPos(i);
				const b = {x: lx + 24 + (i % 4) * 262, y: 44 + Math.floor(i / 4) * 246};
				const s = 1 - t * 0.385;
				const cx = a.x + 202 + (b.x + 124 - a.x - 202) * t;
				const cy = a.y + 153 + (b.y + 118 - a.y - 153) * t - Math.sin(t * Math.PI) * 40;
				return <StepCard key={i} step={st} n={i + 1} x={cx - 202} y={cy - 153} w={404} h={306} s={s} size={48} picS={0.95} f={300 + f} />;
			})}
			{(
				[
					['Right steps', 106],
					['Right order', 138],
					['Exact words', 159],
				] as [string, number][]
			).map(([t, at], i) => (
				<g key={t} transform={`translate(250 ${140 + i * 150}) scale(${pop(f, fps, T(at))})`}>
					<rect x={-240} y={-56} width={480} height={112} rx={26} fill={GREEN_SOFT} stroke={colors.good} strokeWidth={5} />
					<Verdict x={-184} y={0} ok r={32} />
					<Txt x={36} y={2} size={54}>{t}</Txt>
				</g>
			))}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* Mobile money: shuffled cards for the Try, then in order              */
/* ------------------------------------------------------------------ */

const MONEY: {e: string; lines: string[]}[] = [
	{e: '📱', lines: ['Open', 'the menu']},
	{e: '🔢', lines: ['Type the', 'phone number']},
	{e: '💵', lines: ['Type', 'the amount']},
	{e: '🔒', lines: ['Enter', 'your PIN']},
	{e: '📤', lines: ['Press', 'Send']},
];
const ASKED = [4, 2, 0, 3, 1]; // order in the narration

export const MoneyCards: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	return (
		<Stage w={1000} h={300}>
			{ASKED.map((m, i) => {
				const x = 6 + (i % 3) * 332 + (i > 2 ? 166 : 0);
				const y = 6 + Math.floor(i / 3) * 152;
				return (
					<g key={m} transform={`translate(${x + 159} ${y + 68}) rotate(${[-2, 1.5, -1, 2, -1.5][i]}) scale(${pop(f, fps, 28 + i * 7)})`}>
						<rect x={-159} y={-66} width={318} height={132} rx={20} fill="white" stroke={topic.accent} strokeWidth={5} />
						<Emo x={-117} y={0} size={58}>{MONEY[m].e}</Emo>
						{MONEY[m].lines.map((l, k) => (
							<Txt key={l} x={-78} y={-20 + k * 40} size={32} anchor="start" w={700}>{l}</Txt>
						))}
					</g>
				);
			})}
		</Stage>
	);
};

export const MoneyOrder: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = cueClock(beats[beat].dur, 221);
	const cues = [0, 32, 68, 99, 141].map(T);
	const w = 310;
	const X = (i: number) => 18 + i * 338;
	return (
		<Stage>
			{MONEY.map((_, i) => (
				<Slot key={i} x={X(i)} y={320} w={w} h={270} n={i + 1} />
			))}
			{MONEY.map((m, i) => {
				const t = ez(f, cues[i], cues[i] + 20);
				const from = ASKED.indexOf(i);
				const x = X(from) + (X(i) - X(from)) * t;
				const y = 14 + 306 * t;
				return (
					<g key={i} transform={`translate(${x + w / 2} ${y + 135}) rotate(${(1 - t) * [-2, 2, -1.5, 1.5, -2][i]})`}>
						<rect x={-w / 2} y={-135} width={w} height={270} rx={24} fill="white" stroke={t === 1 ? colors.good : topic.accent} strokeWidth={6} />
						<Emo x={0} y={-52} size={100}>{m.e}</Emo>
						{m.lines.map((l, k) => (
							<Txt key={l} x={0} y={44 + k * 48} size={42} w={700}>{l}</Txt>
						))}
						<g transform={`translate(${-w / 2 + 34} -100) scale(${t === 1 ? pop(f, fps, cues[i] + 20) : 0})`}>
							<circle r={27} fill={BLUE} />
							<Txt x={0} y={2} size={36} fill="white">{i + 1}</Txt>
						</g>
					</g>
				);
			})}
			<g transform={`translate(850 160) scale(${pop(f, fps, T(168))})`}>
				<rect x={-330} y={-62} width={660} height={124} rx={28} fill="#FFF2C9" stroke="#E0B95B" strokeWidth={5} />
				<Txt x={0} y={2} size={54}>Some menus differ.</Txt>
			</g>
		</Stage>
	);
};

/* ---------------- quiz and hook pictures ---------------- */

export const QuizPot: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(beats[0].dur, 0.324);
	const shown = f >= r;
	const go = ez(f, r + 14, r + 40);
	return (
		<Stage w={1700} h={240}>
			<Pot x={850} y={190} s={1.25} f={f} fill={shown ? '#BFE0F5' : '#2E363D'} />
			{shown ? (
				<g>
					{/* measuring cup tips two cups of water in */}
					<g transform={`translate(1110 96) scale(${pop(f, fps, r + 2)}) rotate(${-28 * Math.sin(go * Math.PI)})`}>
						<path d="M-72 -66 H64 L56 70 H-56 Z" fill="white" stroke="#5C6B7A" strokeWidth={7} strokeLinejoin="round" />
						<path d="M-68 -30 H60 L54 67 H-54 Z" fill={WATER} />
						<path d="M62 -40 Q112 -36 104 8 Q98 40 58 40" stroke="#5C6B7A" strokeWidth={10} fill="none" />
						<path d="M-64 -30 h34 M-59 18 h30" stroke="white" strokeWidth={5} />
						<Txt x={12} y={-10} size={34} fill="white">2</Txt>
						<Txt x={12} y={36} size={34} fill="white">1</Txt>
					</g>
					<Txt x={1260} y={100} size={70} fill={BLUE} anchor="start" o={appear(f, r + 10)}>2 cups</Txt>
				</g>
			) : (
				<g>
					<g transform={`translate(490 110) scale(${pop(f, fps, 24)}) rotate(${Math.sin(f / 7) * 2})`}>
						<rect x={-150} y={-54} width={300} height={108} rx={24} fill="white" stroke={colors.bad} strokeWidth={5} />
						<Txt x={0} y={2} size={58}>some 💧</Txt>
					</g>
					<Txt x={1100} y={110 + Math.sin(f / 9) * 6} size={130} fill={colors.bad} o={appear(f, 40)}>?</Txt>
				</g>
			)}
		</Stage>
	);
};

const Foot: React.FC<{sock: number; shoe: number; over?: boolean}> = ({sock, shoe, over}) => {
	const slide = (t: number) => `translate(${(1 - t) * 90} ${(1 - t) * 70})`;
	const Sock = (
		<g transform={slide(sock)} opacity={Math.min(1, sock * 3)}>
			{over ? (
				<path d="M-46 -130 H46 V-46 Q66 -30 132 -30 Q176 -24 170 34 Q166 46 140 46 H-52 Q-66 44 -60 10 Q-46 -30 -46 -60 Z" fill="#E8894A" stroke="#B85F27" strokeWidth={5} />
			) : (
				<path d="M-40 -130 H40 V-46 Q54 -24 112 -14 Q140 -4 134 26 H-44 Q-52 0 -40 -40 Z" fill="#E8894A" stroke="#B85F27" strokeWidth={5} />
			)}
			<path d={over ? 'M-46 -112 H46 M-46 -88 H46' : 'M-40 -112 H40 M-40 -88 H40'} stroke="white" strokeWidth={11} />
		</g>
	);
	const Shoe = (
		<g transform={slide(shoe)} opacity={Math.min(1, shoe * 3)}>
			<path d="M-52 -50 H44 Q58 -26 116 -20 Q156 -12 152 28 H-52 Z" fill="#3E5C76" stroke="#26394A" strokeWidth={5} />
			<path d="M-56 28 H156 V44 H-56 Z" fill="white" stroke="#26394A" strokeWidth={5} />
			<path d="M46 -40 l28 -10 M66 -28 l26 -12 M88 -22 l22 -12" stroke="white" strokeWidth={6} strokeLinecap="round" />
		</g>
	);
	return (
		<g>
			<path d="M-34 -250 H34 V-46 Q50 -22 108 -12 Q134 -2 128 24 H-40 Q-48 0 -34 -40 Z" fill="#7A4B2E" />
			<path d="M-54 -270 H54 V-170 H-54 Z" fill="#5B6B45" />
			{over ? (
				<>
					{Shoe}
					{Sock}
				</>
			) : (
				<>
					{Sock}
					{Shoe}
				</>
			)}
		</g>
	);
};

export const SocksShoes: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const k = beats[0].dur / 284;
	const T = (c: number) => (20 + c) * k;
	const right = [ez(f, T(2), T(20)), ez(f, T(39), T(56))];
	const wrong = [ez(f, T(76), T(92)), ez(f, T(106), T(122))];
	return (
		<Stage w={760} h={460}>
			{[0, 1].map((i) => {
				const show = i === 0 ? 1 : appear(f, T(68));
				const ok = i === 0;
				const done = i === 0 ? T(58) : T(124);
				return (
					<g key={i} transform={`translate(${i * 386} 0)`} opacity={show}>
						<rect x={4} y={4} width={366} height={452} rx={30} fill="white" stroke={f > done ? (ok ? colors.good : colors.bad) : '#C9CFDD'} strokeWidth={6} />
						<g transform={`translate(${130 + (!ok && f > done ? Math.sin(f / 3) * 3 : 0)} 320)`}>
							<Foot sock={ok ? right[0] : wrong[1]} shoe={ok ? right[1] : wrong[0]} over={!ok} />
						</g>
						<Txt x={187} y={416} size={38}>{ok ? '1 sock  2 shoe' : '1 shoe  2 sock'}</Txt>
						<Verdict x={300} y={74} ok={ok} s={pop(f, fps, done)} r={44} />
					</g>
				);
			})}
		</Stage>
	);
};

export const visuals = {UgaliCards, TeaCards, WrongOrder, ExactStep, IntoLaptop, MoneyCards, MoneyOrder, QuizPot, SocksShoes};
