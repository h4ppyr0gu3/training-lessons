import React from 'react';
import {random} from 'remotion';
import {colors, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Emo, GREEN_SOFT, RED_SOFT, Stage, Txt, Verdict, ez} from './2-01';
import {cueClock, hookCue, lerp} from './6-01';
import {G, Pill, popAt, tryCue} from './7-01';
import {Basket, ConfBars, FlowLine, Leaf, ModelBox} from './10-03';
import lessonJson from '../../lessons/10-05.json';

/* ==================================================================== */
/* DATA QUALITY KIT (exported). SVG; (x, y) = centre.                      */
/*  <PlacePhoto place kind/>  leaf photo 170 x 190 taken in a place:       */
/*      'sun' | 'shade' | 'dusk' | 'hand' | 'soil'; age = 'young' | 'old'  */
/*  <Cow fat/>                0 = thin and dusty, 1 = fat and shiny        */
/* ==================================================================== */

const AMBER = '#E09F1F';
const SICK = '#B5651D';
export type Place = 'sun' | 'shade' | 'dusk' | 'hand' | 'soil';

export const PlacePhoto: React.FC<{x?: number; y?: number; s?: number; r?: number; o?: number; place?: Place; kind?: 'healthy' | 'sick'; seed?: number; age?: 'young' | 'old'; edge?: string}> = ({x = 0, y = 0, s = 1, r = 0, o = 1, place = 'sun', kind = 'healthy', seed = 0, age, edge = '#C9C2B2'}) => {
	const bg = {sun: '#FFFBEA', shade: '#CBD5D0', dusk: '#E9A66B', hand: '#DDEBF5', soil: '#7A5230'}[place];
	return (
		<G x={x} y={y} s={s} r={r} o={o}>
			<rect x={-85} y={-95} width={170} height={190} rx={12} fill="white" stroke={edge} strokeWidth={5} />
			<svg x={-74} y={-84} width={148} height={168} viewBox="-74 -84 148 168">
				<rect x={-74} y={-84} width={148} height={168} fill={bg} />
				{place === 'sun' ? <><circle cx={58} cy={-70} r={30} fill="#FFD84A" /><path d="M58 -28 V-16 M24 -46 L14 -38 M16 -74 H4" stroke="#FFD84A" strokeWidth={6} strokeLinecap="round" /></> : null}
				{place === 'soil' ? Array.from({length: 26}, (_, i) => <circle key={i} cx={-70 + random(`sx${seed}${i}`) * 140} cy={-80 + random(`sy${seed}${i}`) * 160} r={3 + random(`sr${seed}${i}`) * 6} fill={i % 2 ? '#5F3D22' : '#96683F'} />) : null}
				{place === 'hand' ? <Emo x={2} y={34} size={138}>🖐🏾</Emo> : null}
				{place === 'dusk' ? <><circle cx={-40} cy={66} r={34} fill="#D9542B" /><rect x={-74} y={62} width={148} height={30} fill="#6B4A5A" /></> : null}
				<Leaf y={place === 'hand' ? -14 : -2} s={age === 'young' ? 0.42 : place === 'hand' ? 0.56 : 0.72} kind={kind} seed={seed} />
				{age === 'old' ? <rect x={-74} y={-84} width={148} height={168} fill="#8A6A2C" opacity={0.28} /> : null}
				{place === 'shade' ? <rect x={-74} y={-84} width={148} height={168} fill="#14202B" opacity={0.52} /> : null}
				{place === 'dusk' ? <rect x={-74} y={-84} width={148} height={168} fill="#3A1F4A" opacity={0.42} /> : null}
			</svg>
		</G>
	);
};

const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`;

/** Side view, facing left, about 330 x 260; feet at y = 130. */
export const Cow: React.FC<{x: number; y: number; s?: number; fat?: number; f?: number; flip?: boolean}> = ({x, y, s = 1, fat = 0, f = 0, flip}) => {
	const body = mix([178, 142, 104], [74, 40, 24], fat);
	const dark = mix([140, 108, 76], [44, 22, 14], fat);
	const belly = lerp(38, 74, fat);
	const nod = Math.sin(f / 16) * 3;
	return (
		<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
			<ellipse cx={10} cy={132} rx={140} ry={12} fill="#000" opacity={0.14} />
			<path d="M-66 30 V126 M96 30 V126" stroke={dark} strokeWidth={lerp(15, 26, fat)} strokeLinecap="round" />
			<path d="M-40 30 V126 M122 26 V126" stroke={body} strokeWidth={lerp(15, 26, fat)} strokeLinecap="round" />
			<path d={`M134 -34 Q168 -10 154 ${50 + nod}`} stroke={dark} strokeWidth={9} fill="none" strokeLinecap="round" />
			<path d={`M-88 -36 Q20 ${lerp(-34, -66, fat)} 134 -44 Q152 0 128 30 Q20 ${30 + belly} -76 26 Q-104 0 -88 -36 Z`} fill={body} />
			{fat < 0.9 ? <path d="M-24 -20 Q-32 6 -22 28 M4 -22 Q-4 8 6 32 M32 -22 Q24 8 34 32 M60 -22 Q52 6 62 28" stroke={dark} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8 * (1 - fat)} /> : null}
			{fat > 0.1 ? <path d="M-50 -34 Q30 -58 104 -36" stroke="white" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.38 * fat} /> : null}
			<g transform={`rotate(${nod} -90 -40)`}>
				<path d={`M-84 ${lerp(16, 30, fat)} Q-112 -20 -126 -62 L-88 -104 Q-70 -70 -40 -48 Z`} fill={body} />
				<path d="M-160 -66 Q-162 -84 -138 -100 Q-128 -118 -104 -114 Q-80 -112 -84 -88 Q-92 -66 -136 -48 Q-156 -46 -160 -66 Z" fill={body} />
				<ellipse cx={-148} cy={-62} rx={20} ry={17} fill={mix([205, 178, 150], [205, 150, 130], fat)} />
				<circle cx={-120} cy={-96} r={5.5} fill="#1B1B1B" />
				<path d="M-110 -110 Q-134 -116 -132 -140 M-94 -110 Q-72 -118 -76 -142" stroke="#EDE3CE" strokeWidth={11} fill="none" strokeLinecap="round" />
				<path d="M-92 -106 L-60 -112 L-84 -92 Z" fill={dark} />
			</g>
			{fat > 0.6 ? [[-20, -66], [90, -62], [60, 12]].map(([a, b], i) => <path key={i} d={`M${a} ${b - 14} L${a + 4} ${b - 4} L${a + 14} ${b} L${a + 4} ${b + 4} L${a} ${b + 14} L${a - 4} ${b + 4} L${a - 14} ${b} L${a - 4} ${b - 4} Z`} fill="#FFE98A" opacity={(0.5 + 0.5 * Math.sin(f / 5 + i * 2)) * fat} />) : null}
		</g>
	);
};

const HerderCows: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const rain = cue('When the rains');
	const fat = ez(f, cue('they looked'), cue('they looked') + 36);
	const g = ez(f, rain, rain + 40);
	const said = cue('these are not');
	return (
		<Stage w={760} h={460}>
			<defs><clipPath id="hc5"><rect width={760} height={460} rx={36} /></clipPath></defs>
			<g clipPath="url(#hc5)">
				<rect width={760} height={460} fill={mix([250, 232, 190], [186, 213, 232], g)} />
				<circle cx={90} cy={74} r={46} fill="#F6C343" opacity={1 - g} />
				<path d="M0 300 Q380 262 760 300 V460 H0 Z" fill={mix([206, 170, 110], [104, 160, 78], g)} />
				{g > 0 ? [[150, 60, 96], [250, 40, 110], [370, 58, 100], [480, 46, 90]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.5} fill={i % 2 ? '#6D7C8B' : '#7F8E9C'} opacity={g} />) : null}
				{g > 0 ? Array.from({length: 26}, (_, i) => {
					const yy = (random(`r${i}`) * 260 + f * 10) % 260;
					return <path key={i} d={`M${60 + ((i * 41) % 520)} ${84 + yy} l-6 22`} stroke="#3E79A8" strokeWidth={4} strokeLinecap="round" opacity={0.7 * g * (1 - 0.7 * fat)} />;
				}) : null}
				{Array.from({length: 12}, (_, i) => <path key={i} d={`M${40 + i * 62} ${430 - (i % 3) * 30} q-6 -22 -12 -26 M${40 + i * 62} ${430 - (i % 3) * 30} q4 -24 10 -28`} stroke={mix([176, 140, 80], [52, 120, 48], g)} strokeWidth={5} fill="none" strokeLinecap="round" />)}
				<Cow x={180} y={230} s={0.86} fat={fat} f={f} />
				<Cow x={430} y={290} s={0.94} fat={fat} f={f + 30} />
			</g>
			<Emo x={660} y={340} size={200}>{f >= said - 14 ? '🤷🏾‍♂️' : '🧍🏾‍♂️'}</Emo>
			<G x={560} y={120} s={popAt(f, said)}>
				<rect x={-190} y={-62} width={380} height={108} rx={28} fill="white" stroke={colors.ink} strokeWidth={5} />
				<path d="M70 44 L98 92 L120 44" fill="white" stroke={colors.ink} strokeWidth={5} strokeLinejoin="round" />
				<rect x={72} y={36} width={46} height={10} fill="white" />
				<Txt x={0} y={-8} size={44}>Not my cows!</Txt>
			</G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* SunOnly: sunny training; sunny tests; tests in new places             */
/* ------------------------------------------------------------------ */

type Test = {place: Place; kind: 'healthy' | 'sick'; says: 'Healthy' | 'Sick'; name: string};
const SUN_TESTS: Test[] = [
	{place: 'sun', kind: 'healthy', says: 'Healthy', name: 'Sun'},
	{place: 'sun', kind: 'sick', says: 'Sick', name: 'Sun'},
	{place: 'sun', kind: 'healthy', says: 'Healthy', name: 'Sun'},
	{place: 'sun', kind: 'sick', says: 'Sick', name: 'Sun'},
];
const NEW_TESTS: Test[] = [
	{place: 'dusk', kind: 'healthy', says: 'Sick', name: 'Dusk'},
	{place: 'shade', kind: 'healthy', says: 'Sick', name: 'Shade'},
	{place: 'hand', kind: 'sick', says: 'Sick', name: 'Hand'},
	{place: 'soil', kind: 'sick', says: 'Healthy', name: 'Soil'},
];
const ok = (t: Test) => t.says.toLowerCase() === t.kind;

const TestCard: React.FC<{x: number; y: number; t: Test; f: number; at: number; judge: number; seed: number; s?: number; hot?: boolean}> = ({x, y, t, f, at, judge, seed, s = 1, hot}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s * popAt(f, at)}>
			<Txt x={0} y={-132} size={44}>{t.name}</Txt>
			<PlacePhoto place={t.place} kind={t.kind} seed={seed} edge={hot ? AMBER : undefined} s={1.12} />
			<G x={0} y={152} s={popAt(f, judge)}>
				<Pill x={0} y={0} size={40} bg="white" ink={ok(t) ? colors.good : colors.bad} border={ok(t) ? colors.good : colors.bad}>{t.says}</Pill>
			</G>
			<Verdict x={96} y={-84} ok={ok(t)} s={popAt(f, judge + 6)} r={40} />
			{hot ? <rect x={-112} y={-164} width={224} height={356} rx={24} fill="none" stroke={topic.accent} strokeWidth={0} /> : null}
		</G>
	);
};

const SunOnly: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-05/SunOnly', beat, beats);
	if (beat === 0) {
		const go = cue('with photos');
		const sun = cue('only in bright');
		const paper = cue('on white');
		const n = 12;
		const by = [170, 480];
		return (
			<Stage>
				<g transform={`translate(1050 300) rotate(${f * 0.6})`} opacity={0.25 + 0.55 * ez(f, sun, sun + 12)}>
					{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -230 V-284" stroke="#F6C343" strokeWidth={22} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
				</g>
				<circle cx={1050} cy={300} r={200} fill="#FBE08A" opacity={0.35 + 0.65 * ez(f, sun, sun + 12)} />
				<Txt x={1050} y={270} size={70} o={ez(f, sun, sun + 10)}>Sunshine</Txt>
				<Txt x={1050} y={346} size={52} fill={colors.muted} o={ez(f, paper, paper + 10)}>white paper</Txt>
				{(['healthy', 'sick'] as const).map((k, i) => (
					<Basket key={k} x={260} y={by[i]} s={1.15 * popAt(f, 2 + i * 5)} label={k === 'healthy' ? 'Healthy' : 'Sick'} color={i ? SICK : colors.good}>
						{Array.from({length: 5}, (_, j) => (f > go + 26 + j * 12 ? <PlacePhoto key={j} x={(j - 2) * 46} y={-86 - (j % 2) * 14} s={0.54} r={(j - 2) * 8} kind={k} seed={j + i * 4} /> : null))}
					</Basket>
				))}
				{Array.from({length: n}, (_, i) => {
					const b = i % 2;
					const t = ez(f, go + i * 7, go + 34 + i * 7);
					const o = ez(f, go - 24 + i * 2, go - 12 + i * 2);
					if (t >= 1) return null;
					const sx = 700 + (i % 6) * 180;
					const sy = i < 6 ? 110 : 500;
					return <PlacePhoto key={i} x={lerp(sx, 260, t)} y={lerp(sy, by[b] - 80, t) - Math.sin(t * Math.PI) * 80} s={lerp(1, 0.5, t)} r={t * 20} o={o} kind={b ? 'sick' : 'healthy'} seed={i} />;
				})}
			</Stage>
		);
	}
	const xs = [175, 445, 715, 985];
	if (beat === 1) {
		const j = cue('It gets them');
		const pf = cue('It looks');
		return (
			<Stage>
				{SUN_TESTS.map((t, i) => <TestCard key={i} x={xs[i] + 20} y={280} t={t} f={f} at={8 + i * 9} judge={j + i * 8} seed={i + 12} />)}
				<ModelBox x={1430} y={250} s={0.85 * popAt(f, 4)} f={f} busy={f > 24 && f < j + 30 ? 1 : 0} features={[{icon: 'colour', label: 'colour'}, {icon: 'spots', label: 'spots'}, {icon: 'hole', label: 'holes'}, {icon: 'shape', label: 'shape'}]} />
				<G x={600} y={560} s={popAt(f, pf)}>
					<Verdict x={-250} y={0} ok r={44} />
					<Txt x={-180} y={2} size={72} fill={BLUE} anchor="start">4 of 4 right</Txt>
				</G>
				<Txt x={1430} y={520} size={56} fill={topic.accent} o={ez(f, pf, pf + 12)}>Looks perfect!</Txt>
			</Stage>
		);
	}
	const at = [cue('at dusk'), cue('in shade,'), cue('in a hand'), cue('on soil')];
	const fail = cue('It fails');
	const q = cue('A healthy leaf');
	const says = cue('It says sick');
	const never = cue('It never');
	const z = ez(f, q, q + 20);
	const grow = ez(f, says - 6, says + 18);
	return (
		<Stage>
			<g opacity={1 - ez(f, q - 4, q + 8) * 0.999}>
				{f < q + 10 ? NEW_TESTS.map((t, i) => <TestCard key={i} x={xs[i] + 20} y={280} t={t} f={f} at={at[i]} judge={fail + i * 6} seed={i + 21} />) : null}
				<G x={1430} y={260} s={popAt(f, 2) * 0.85}><ModelBox x={0} y={0} f={f} busy={f < fail ? 1 : 0} features={[{icon: 'colour', label: 'colour'}, {icon: 'spots', label: 'spots'}, {icon: 'hole', label: 'holes'}, {icon: 'shape', label: 'shape'}]} /></G>
				<Txt x={600} y={550} size={72} fill={BLUE} o={ez(f, fail + 20, fail + 30)}>1 of 4 right</Txt>
			</g>
			{z > 0 ? (
				<g opacity={z}>
					<PlacePhoto x={210} y={250} s={2.05} place="shade" kind="healthy" seed={22} />
					<Pill x={210} y={500} size={44} bg="white" ink={colors.good} border={colors.good}>Really: Healthy</Pill>
					<FlowLine a={[400, 260]} b={[490, 260]} />
					<ModelBox x={700} y={260} s={0.86} f={f} busy={f < says ? 1 : 0} features={[{icon: 'colour', label: 'colour'}, {icon: 'spots', label: 'spots'}, {icon: 'hole', label: 'holes'}, {icon: 'shape', label: 'shape'}]} />
					<FlowLine a={[912, 260]} b={[1000, 260]} />
					<rect x={1024} y={70} width={600} height={350} rx={30} fill="white" stroke={topic.accent} strokeWidth={5} />
					<ConfBars x={1064} y={110} w={520} rows={[{label: 'Healthy', pct: 14, color: colors.good}, {label: 'Sick', pct: 86, color: SICK}]} p={grow} />
					<Verdict x={1628} y={78} ok={false} s={popAt(f, says + 10)} r={48} />
					<Pill x={1010} y={540} s={popAt(f, never)} size={54} bg={colors.bad}>Never saw shade. Dark looks strange.</Pill>
				</g>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* BiasFunnel                                                           */
/* ------------------------------------------------------------------ */

const BiasFunnel: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-05/BiasFunnel', beat, beats);
	const one = cue('One-sided');
	const les = cue('teach a');
	const bias = cue('This is called');
	const rub = cue('Rubbish in');
	const out = cue('rubbish out');
	const places: Place[] = ['shade', 'dusk', 'hand', 'soil'];
	return (
		<Stage>
			{/* photos that never go in */}
			{places.map((p, i) => (
				<G key={p} x={140 + (i % 2) * 200} y={120 + Math.floor(i / 2) * 230} s={popAt(f, 6 + i * 5)} o={0.45}>
					<PlacePhoto place={p} kind={i % 2 ? 'sick' : 'healthy'} seed={i + 2} s={0.95} />
				</G>
			))}
			<Txt x={240} y={500} size={44} fill={colors.muted} o={ez(f, 20, 32)}>never shown</Txt>
			<path d="M455 40 V470" stroke={colors.line} strokeWidth={10} strokeDasharray="6 22" strokeLinecap="round" />
			{/* sun photos fall into the funnel */}
			{Array.from({length: 5}, (_, i) => {
				const t = ((f * 0.011 + i / 5) % 1 + 1) % 1;
				const y = lerp(10, 300, t * t);
				return <PlacePhoto key={i} x={lerp(780 + (i - 2) * 80, 780, t)} y={y} s={lerp(0.72, 0.26, t)} o={Math.min(1, t * 6)} kind={i % 2 ? 'sick' : 'healthy'} seed={i} r={(i - 2) * 6} />;
			})}
			<path d="M540 150 H1020 L830 370 V460 H730 V370 Z" fill={topic.accent} opacity={0.92} />
			<path d="M540 150 H1020" stroke="#3E2C5C" strokeWidth={14} strokeLinecap="round" />
			<Txt x={780} y={222} size={48} fill="white">Only sun</Txt>
			<Txt x={780} y={278} size={48} fill="white">photos</Txt>
			<FlowLine a={[850, 440]} b={[1080, 300]} p={ez(f, les, les + 16)} />
			<G x={1390} y={250} s={popAt(f, les + 8)}>
				<circle r={196} fill="#FBE08A" stroke={AMBER} strokeWidth={8} />
				<Emo x={0} y={-96} size={110}>☀️</Emo>
				<Txt x={0} y={14} size={54}>It only</Txt>
				<Txt x={0} y={76} size={54}>knows sun</Txt>
			</G>
			<Txt x={780} y={516} size={44} o={ez(f, one, one + 10)}>one-sided examples</Txt>
			<Txt x={1390} y={516} size={44} o={ez(f, les + 10, les + 20)}>one-sided lesson</Txt>
			{f >= bias && f < rub ? <Pill x={1000} y={600} s={popAt(f, bias)} size={64} bg={colors.bad}>= bias</Pill> : null}
			{f >= rub ? (
				<g>
					<G x={780} y={596} s={popAt(f, rub)}><Emo x={-210} y={0} size={70}>🗑️</Emo><Txt x={30} y={0} size={62} fill={colors.bad}>Rubbish in</Txt></G>
					<FlowLine a={[1010, 596]} b={[1100, 596]} p={ez(f, out - 10, out)} color={colors.bad} />
					<G x={1390} y={596} s={popAt(f, out)}><Txt x={0} y={0} size={62} fill={colors.bad}>rubbish out</Txt></G>
				</g>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* MixedBaskets                                                         */
/* ------------------------------------------------------------------ */

const ADD: {name: string; place: Place; age?: 'young' | 'old'; key: string}[] = [
	{name: 'Shade', place: 'shade', key: 'in shade'},
	{name: 'Evening', place: 'dusk', key: 'in the evening'},
	{name: 'Hand', place: 'hand', key: 'in a hand'},
	{name: 'Soil', place: 'soil', key: 'on soil'},
	{name: 'Young', place: 'sun', age: 'young', key: 'young leaves'},
	{name: 'Old', place: 'sun', age: 'old', key: 'old leaves'},
];

const MixedBaskets: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-05/MixedBaskets', beat, beats);
	const at = beat === 0 ? ADD.map((a) => cue(a.key)) : [];
	const both = beat === 1 ? cue('to both') : 1e9;
	const same = beat === 1 ? cue('keep the') : 1e9;
	const check = beat === 1 ? cue('check no') : 1e9;
	const again = beat === 1 ? cue('Then train') : 1e9;
	const fly = (i: number) => (beat === 1 ? ez(f, 2 + i * 4, 28 + i * 4) : 0);
	const tilt = beat === 1 ? lerp(-7, 0, ez(f, same, same + 26)) : -7;
	const bx = [560, 1140];
	const fix = ez(f, check + 12, check + 40);
	const rad = (tilt * Math.PI) / 180;
	const by = (k: number) => 395 + Math.sin(rad) * (k ? 290 : -290);
	const counts = [Math.round(lerp(60, 120, ez(f, both, both + 20))), Math.round(lerp(lerp(48, 90, ez(f, both, both + 20)), 118, ez(f, same, same + 26)))];
	return (
		<Stage>
			{beat === 0 ? (
				ADD.map((a, i) => {
					const x = 165 + i * 275;
					return (
						<G key={a.name} x={x} y={230} s={popAt(f, at[i])}>
							<PlacePhoto x={-24} y={-66} place={a.place} age={a.age} kind="healthy" seed={i} s={1.05} r={-5} />
							<PlacePhoto x={28} y={90} place={a.place} age={a.age} kind="sick" seed={i + 8} s={1.05} r={5} />
							<Pill x={0} y={250} size={46}>{a.name}</Pill>
						</G>
					);
				})
			) : (
				<>
					{/* the scale */}
					<path d="M850 560 V500" stroke="#6B4A2C" strokeWidth={26} />
					<path d="M720 590 H980 L930 552 H770 Z" fill="#6B4A2C" />
					<path d={`M${850 - 420} ${500 - Math.sin(rad) * 420} L${850 + 420} ${500 + Math.sin(rad) * 420}`} stroke="#8A623A" strokeWidth={22} strokeLinecap="round" />
					<circle cx={850} cy={500} r={20} fill="#3E2C5C" />
					{(['healthy', 'sick'] as const).map((k, b) => (
						<Basket key={k} x={bx[b]} y={by(b)} s={1.16} label={b ? 'Sick' : 'Healthy'} color={b ? SICK : colors.good} glow={f > both && f < same ? 0.8 : 0}>
							{ADD.slice(0, 5).map((a, j) => (fly(j) >= 1 ? <PlacePhoto key={j} x={(j - 2) * 48} y={-92 - (j % 2) * 16} s={0.58} r={(j - 2) * 7} place={a.place} age={a.age} kind={k} seed={j + b * 8} /> : null))}
						</Basket>
					))}
					{ADD.slice(0, 5).map((a, j) =>
						[0, 1].map((b) => {
							const t = fly(j);
							return t >= 1 ? null : <PlacePhoto key={`${j}${b}`} x={lerp(165 + j * 275 + (b ? 28 : -24), bx[b] + (j - 2) * 48, t)} y={lerp(230 + (b ? 90 : -66), 290, t) - Math.sin(t * Math.PI) * 60} s={lerp(1.05, 0.66, t)} place={a.place} age={a.age} kind={b ? 'sick' : 'healthy'} seed={j + b * 8} />;
						}),
					)}
					{[0, 1].map((b) => (
						<G key={b} x={b ? 1470 : 230} y={390} s={popAt(f, both)}>
							<Txt x={0} y={0} size={84} fill={BLUE}>{counts[b]}</Txt>
							<Txt x={0} y={60} size={40} fill={colors.muted}>photos</Txt>
						</G>
					))}
					<Pill x={850} y={612} s={popAt(f, same + 24)} size={42} bg={colors.good}>about equal</Pill>
					{/* a sick leaf sits in the healthy basket; move it */}
					{f >= check && fix < 1 ? (
						<G x={lerp(560, 1140, fix)} y={lerp(170, 220, fix) - Math.sin(fix * Math.PI) * 130} s={popAt(f, check)}>
							<PlacePhoto place="soil" kind="sick" seed={5} s={1.05} edge={colors.bad} />
							<Verdict x={84} y={-90} ok={false} r={32} s={1 - fix} />
						</G>
					) : null}
					{f >= check && f < again ? <Txt x={fix < 1 ? 1010 : 850} y={30} size={52} fill={fix < 1 ? colors.bad : colors.good}>{fix < 1 ? 'Wrong basket!' : 'Every photo in the right basket'}</Txt> : null}
					<G x={850} y={90} s={popAt(f, again)}>
						<rect x={-250} y={-60} width={500} height={120} rx={36} fill={topic.accent} />
						<Emo x={-170} y={0} size={70}>🔁</Emo>
						<Txt x={46} y={2} size={62} fill="white">Train again</Txt>
					</G>
				</>
			)}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* BeforeAfter                                                          */
/* ------------------------------------------------------------------ */

const BeforeAfter: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-05/BeforeAfter', beat, beats);
	const now = cue('Now it gets');
	const three = cue('three out');
	const better = cue('Better,');
	const place = cue('When we use');
	const test = cue('we test again');
	const after = [true, true, true, false];
	const xs = [480, 720, 960, 1200];
	return (
		<Stage>
			<rect x={20} y={0} width={1660} height={470} rx={36} fill="white" stroke={topic.accent} strokeWidth={6} />
			{NEW_TESTS.map((t, i) => (
				<g key={t.name}>
					<PlacePhoto x={xs[i]} y={96} s={0.78 * popAt(f, 2 + i * 4)} place={t.place} kind={t.kind} seed={i + 21} />
					<Txt x={xs[i]} y={200} size={36} o={ez(f, 6, 16)}>{t.name}</Txt>
				</g>
			))}
			<path d="M50 230 H1650 M50 350 H1650" stroke={colors.line} strokeWidth={5} />
			<rect x={26} y={353} width={1648} height={112} rx={30} fill={GREEN_SOFT} opacity={ez(f, now, now + 12)} />
			<Txt x={70} y={290} size={58} anchor="start">Before</Txt>
			<Txt x={70} y={410} size={58} anchor="start" o={ez(f, now, now + 10)}>After</Txt>
			{NEW_TESTS.map((t, i) => (
				<g key={i}>
					<Verdict x={xs[i]} y={290} ok={ok(t)} r={42} s={popAt(f, 16 + i * 4)} />
					<Verdict x={xs[i]} y={410} ok={after[i]} r={42} s={popAt(f, now + 6 + i * 7)} />
				</g>
			))}
			<Txt x={1480} y={290} size={68} fill={BLUE} o={ez(f, 34, 44)}>1 of 4</Txt>
			<G x={1480} y={410} s={popAt(f, three + 14)}><Txt x={0} y={0} size={80} fill={BLUE}>3 of 4</Txt></G>
			{f < place ? <Pill x={850} y={560} s={popAt(f, better)} size={56} bg={AMBER}>Better, not perfect</Pill> : null}
			<G x={560} y={560} s={popAt(f, place)}><Emo x={-150} y={0} size={96}>🗺️</Emo><Txt x={60} y={2} size={56}>New place</Txt></G>
			<FlowLine a={[800, 560]} b={[910, 560]} p={ez(f, test - 10, test)} />
			<Pill x={1150} y={560} s={popAt(f, test)} size={56}>Test again</Pill>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* LoanBias                                                             */
/* ------------------------------------------------------------------ */

const LoanBias: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-05/LoanBias', beat, beats);
	if (beat === 0) {
		const men = cue('only from men');
		const ref = cue('may refuse');
		const woman = cue('a woman');
		const pays = cue('who always');
		return (
			<Stage>
				<G x={280} y={280} s={popAt(f, 4)}>
					<rect x={-260} y={-250} width={520} height={480} rx={40} fill="white" stroke={topic.accent} strokeWidth={6} />
					<Txt x={0} y={-198} size={46}>Its examples</Txt>
					{Array.from({length: 9}, (_, i) => <G key={i} x={-155 + (i % 3) * 155} y={-92 + Math.floor(i / 3) * 122} s={popAt(f, men - 10 + i * 4)}><Emo x={0} y={0} size={104}>{['👨🏿', '👨🏾', '🧔🏾‍♂️'][i % 3]}</Emo></G>)}
				</G>
				<Pill x={280} y={566} s={popAt(f, men + 20)} size={44}>only men in town 🏙️</Pill>
				<FlowLine a={[560, 280]} b={[676, 280]} p={ez(f, 24, 40)} f={f} run={f < ref ? 1 : 0} />
				<ModelBox x={910} y={280} s={0.92 * popAt(f, 10)} f={f} busy={f < ref ? 1 : 0.3} label="LOAN APP" features={[{icon: '💰', label: 'top-ups'}, {icon: '🏙️', label: 'town'}, {icon: '👨🏿', label: 'men'}, {icon: '📱', label: 'phone'}]} />
				<G x={1440} y={330} s={popAt(f, Math.min(woman, ref + 14))}>
					<Emo x={0} y={0} size={260}>👩🏾‍🌾</Emo>
					<g opacity={ez(f, pays, pays + 8)}>
						<Txt x={-110} y={182} size={44} anchor="middle">pays:</Txt>
						{[0, 1, 2].map((i) => <Verdict key={i} x={-10 + i * 74} y={182} ok s={popAt(f, pays + i * 7)} r={30} />)}
					</g>
				</G>
				<FlowLine a={[1140, 200]} b={[1256, 200]} p={ez(f, ref - 8, ref + 4)} color={colors.bad} />
				<G x={1440} y={104} s={popAt(f, ref)}>
					<rect x={-170} y={-62} width={340} height={124} rx={30} fill={RED_SOFT} stroke={colors.bad} strokeWidth={7} />
					<Txt x={0} y={2} size={64} fill={colors.bad}>No loan</Txt>
				</G>
				<Txt x={1440} y={592} size={50} fill={colors.bad} o={ez(f, pays + 20, pays + 30)}>Unfair</Txt>
			</Stage>
		);
	}
	const at = [cue('who made'), cue('what examples'), cue('was someone')];
	return (
		<Stage>
			{[
				['🛠️', 'Who made it?'],
				['🗂️', 'What examples did it learn from?'],
				['🙋🏾‍♀️', 'Was someone like me in them?'],
			].map(([e, t], i) => {
				const p = Math.min(1.1, popAt(f, at[i]));
				const on = f >= at[i] && (i === 2 || f < at[i + 1]);
				return p > 0 ? (
					<g key={t} transform={`translate(${lerp(1000, 850, p)} ${110 + i * 200})`} opacity={Math.min(1, p)}>
						<rect x={-690} y={-82} width={1380} height={164} rx={40} fill={on ? topic.soft : 'white'} stroke={topic.accent} strokeWidth={on ? 10 : 5} />
						<circle cx={-600} cy={0} r={48} fill={topic.accent} />
						<Txt x={-600} y={2} size={56} fill="white">{i + 1}</Txt>
						<Emo x={-470} y={0} size={104}>{e}</Emo>
						<Txt x={-380} y={2} size={62} anchor="start">{t}</Txt>
					</g>
				) : null;
			})}
		</Stage>
	);
};

/* ---------------- try ---------------- */

const EmptyFrames: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = tryCue(lessonJson, beats[0].dur);
	const at = cue('Name four');
	return (
		<Stage w={1000} h={300}>
			{[0, 1].map((i) => <PlacePhoto key={i} x={80 + i * 44} y={120 + i * 10} s={0.95 * popAt(f, 14 + i * 5)} r={i * 8 - 6} kind={i ? 'sick' : 'healthy'} place="soil" seed={i + 4} />)}
			<Txt x={100} y={262} size={40} fill={colors.muted}>has</Txt>
			<Txt x={236} y={124} size={80} fill={topic.accent}>+</Txt>
			{[0, 1, 2, 3].map((i) => (
				<G key={i} x={360 + i * 186} y={120} s={popAt(f, at + i * 7)}>
					<rect x={-82} y={-95} width={164} height={190} rx={14} fill="white" stroke={topic.accent} strokeWidth={6} strokeDasharray="16 11" />
					<Txt x={0} y={0} size={86 + 7 * Math.sin(f / 7 - i)} fill={topic.accent}>?</Txt>
					<Txt x={0} y={142} size={44} fill={BLUE}>{i + 1}</Txt>
				</G>
			))}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {HerderCows, SunOnly, BiasFunnel, MixedBaskets, BeforeAfter, LoanBias, EmptyFrames};
