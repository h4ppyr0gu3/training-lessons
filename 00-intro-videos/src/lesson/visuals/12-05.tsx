import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import lessonJson from '../../lessons/12-05.json';
import {Arr, BLUE, Battery, Bubble, Controller, DroneSide, DroneTop, Em, HOLD_ARMS, HeldController, Mark, Person, Pill, Prop, Sky, Stage, TickList, Tree, Txt, YEL, cueAt, linear, mix, tween} from './12-01';
import {LipoBag} from './12-02';
import {cuesFor} from './12-06';
import {CodeBox, CodeText} from './12-08';

/*
 * Pre-flight checklist. Reusable:
 *   Clipboard, WindSock, Magnifier
 *   PLACE_ROWS   the short "At the flying place" lines
 *   LogTable     the logbook table (same column names as logbook.csv); shown = how many cells are written
 */

export const Clipboard: React.FC<{x: number; y: number; s?: number; ticks?: number}> = ({x, y, s = 1, ticks = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-66} y={-86} width={132} height={172} rx={12} fill="#A8733E" stroke="#6E4621" strokeWidth={5} /><rect x={-54} y={-66} width={108} height={142} rx={5} fill="#FFFDF6" /><rect x={-28} y={-98} width={56} height={26} rx={8} fill="#8E9A9F" />
		{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(-42 ${-46 + i * 32})`}><rect y={-9} width={18} height={18} rx={4} fill="white" stroke="#7A7466" strokeWidth={3} /><path d="M 28 0 H 82" stroke="#B5AE9F" strokeWidth={7} strokeLinecap="round" />{ticks > i ? <path d="M 2 -1 L 8 6 L 20 -12" fill="none" stroke={colors.good} strokeWidth={6} strokeLinecap="round" /> : null}</g>)}
	</g>
);
export const WindSock: React.FC<{x: number; y: number; s?: number; f: number; wind?: number}> = ({x, y, s = 1, f, wind = 0.2}) => {
	const a = 72 - wind * 70 + Math.sin(f / 9) * 4;
	return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M 0 0 V -230" stroke="#7D7D7D" strokeWidth={11} strokeLinecap="round" /><g transform={`translate(4 -218) rotate(${a})`}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${i * 34} ${-24 + i * 4} L ${(i + 1) * 34} ${-20 + i * 4} V ${20 - i * 4} L ${i * 34} ${24 - i * 4} Z`} fill={i % 2 ? 'white' : '#E2572B'} stroke="#B33E18" strokeWidth={3} />)}</g></g>;
};
export const Magnifier: React.FC<{x: number; y: number; r?: number; children?: React.ReactNode; id: string}> = ({x, y, r = 130, children, id}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d={`M ${r * 0.72} ${r * 0.72} L ${r * 1.35} ${r * 1.35}`} stroke="#8A5B34" strokeWidth={r * 0.24} strokeLinecap="round" />
		<defs><clipPath id={id}><circle r={r} /></clipPath></defs>
		<circle r={r} fill="#EEF7FC" /><g clipPath={`url(#${id})`}>{children}</g><circle r={r} fill="none" stroke={colors.ink} strokeWidth={r * 0.1} />
	</g>
);
const PhoneLevel: React.FC<{x: number; y: number; s?: number; p: number; link?: boolean}> = ({x, y, s = 1, p, link}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-115} y={-200} width={230} height={400} rx={34} fill="#222B27" /><rect x={-98} y={-172} width={196} height={344} rx={14} fill="white" />
		{link ? <><Txt x={0} y={-86} size={35} color={colors.good}>Connected</Txt><Mark x={0} y={20} ok r={58} s={p} /></> : <>
			<Txt x={0} y={-104} size={38}>Battery</Txt><rect x={-72} y={-70} width={134} height={72} rx={12} fill="none" stroke={colors.ink} strokeWidth={7} /><rect x={64} y={-50} width={13} height={32} rx={4} fill={colors.ink} /><rect x={-62} y={-60} width={114 * p * 0.95} height={52} rx={6} fill={colors.good} />
			<Txt x={0} y={86} size={66} color={BLUE}>{Math.round(p * 95)}%</Txt></>}
	</g>
);
/* hook: check first, record after: in Python, and as a pilot */
export const CheckAndRecord: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-05/CheckAndRecord', 0, beats);
	const kept = cue('You kept');
	const chk = cue('Check the drone');
	const rec = cue('Record the flight');
	const row = (y: number, bg: string, left: string[], from: number, to: number, right: React.ReactNode) => (
		<g transform={`translate(0 ${y})`}>
			<g opacity={appear(f, from)}>
				<rect width={348} height={216} rx={24} fill="white" stroke="#CFC6B4" strokeWidth={5} />
				{left.map((l, i) => <CodeText key={l} x={22} y={62 + i * 56} t={l} size={34} shown={Math.floor(Math.max(0, f - from - 6) / 1.1) - left.slice(0, i).join('').length} />)}
			</g>
			<Arr x1={358} y1={108} x2={414} y2={108} p={tween(f, to - 4, to + 10)} color={colors.good} />
			<g opacity={appear(f, to)}><rect x={424} width={336} height={216} rx={24} fill={bg} />{right}</g>
		</g>
	);
	return (
		<Stage w={760} h={460}>
			{row(0, '#D9EDF9', ['if n != 0:', '    print(t / n)'], 4, chk, <><Clipboard x={496} y={118} s={0.92} ticks={Math.floor(linear(f, chk + 4, chk + 44) * 4.2)} /><DroneSide x={658} y={150} s={0.44} still /></>)}
			{row(236, '#EAF3E2', ['item,price', 'soap,40', 'salt,25'], kept, rec, <><g transform="translate(446 30)"><rect width={292} height={156} rx={10} fill="#FFFDF6" stroke="#CFC4AE" strokeWidth={5} />{[0, 1, 2].map((i) => <path key={i} d={`M 0 ${39 * (i + 1)} H 292`} stroke="#CFC4AE" strokeWidth={3} />)}{[97, 194].map((x) => <path key={x} d={`M ${x} 0 V 156`} stroke="#CFC4AE" strokeWidth={3} />)}{Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${16 + (i % 3) * 97} ${60 + Math.floor(i / 3) * 39} h ${60 * tween(f, rec + 4 + i * 4, rec + 12 + i * 4)}`} stroke={BLUE} strokeWidth={9} strokeLinecap="round" opacity={f > rec + 4 + i * 4 ? 1 : 0} />)}</g><Em x={724} y={176} size={70} s={pop(f, fps, rec)} flip>✏️</Em></>)}
		</Stage>
	);
};

/* why crews use a written list */
const Plane: React.FC<{x: number; y: number; r: number; s?: number; lock?: number}> = ({x, y, r, s = 1, lock = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
		<path d="M -190 -18 L -236 -112 L -186 -112 L -128 -26 Z" fill="#7E8F98" stroke="#33413B" strokeWidth={6} strokeLinejoin="round" />
		<path d="M -206 -6 Q -120 -44 60 -46 Q 186 -44 208 0 Q 180 40 40 40 Q -110 34 -206 -6 Z" fill="#B9C6CC" stroke="#33413B" strokeWidth={7} />
		<path d="M 112 -41 Q 150 -36 172 -20 L 108 -18 Z" fill="#DCEEFF" stroke="#33413B" strokeWidth={4} />
		<path d="M -40 8 L 74 8 L 30 26 L -66 26 Z" fill="#7E8F98" stroke="#33413B" strokeWidth={5} strokeLinejoin="round" />
		<ellipse cx={86} cy={15} rx={34} ry={15} fill="#5F6E67" /><ellipse cx={122} cy={15} rx={6} ry={54} fill="#33413B" opacity={0.6} />
		<path d="M -242 -12 L -172 -12 L -186 2 L -242 2 Z" fill={lock ? '#F2B632' : '#7E8F98'} stroke="#33413B" strokeWidth={5} />
	</g>
);
const STEPS = ['Doors', 'Fuel', 'Unlock controls', 'Engines'];
export const WhyChecklist: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-05/WhyChecklist', beat, beats);
	if (beat === 0) {
		const go = cue('crashed');
		const fg = cue('They forgot');
		const lk = cue('one lock');
		const up = tween(f, go - 34, go + 6);
		const down = tween(f, go + 8, go + 40);
		return (
			<Stage>
				<Sky ground={80} />
				<path d="M 300 540 C 700 530 880 380 960 170 C 1010 90 1080 130 1130 300 C 1160 400 1180 480 1190 530" fill="none" stroke={colors.bad} strokeWidth={9} strokeDasharray="6 22" strokeLinecap="round" opacity={linear(f, go, go + 20)} />
				<Plane x={mix(mix(300, 960, up), 1190, down)} y={mix(mix(512, 170, up), 500, down)} r={mix(mix(0, -52, Math.min(1, up * 1.6)), 34, down)} s={0.95} lock={f > fg ? 1 : 0} />
				<Txt x={160} y={130} size={110} anchor="start" color={BLUE}>1935</Txt>
				<Mark x={1370} y={420} ok={false} s={pop(f, fps, go + 40)} r={56} />
				<g transform={`translate(1370 170) scale(${pop(f, fps, lk - 6)})`}><rect x={-290} y={-90} width={580} height={180} rx={28} fill="white" stroke="#B07A06" strokeWidth={6} /><Em x={-205} y={0} size={104}>🔒</Em><Txt x={-130} y={-10} size={48} anchor="start">Controls</Txt><Txt x={-130} y={50} size={48} anchor="start" color={colors.bad}>still locked</Txt></g>
			</Stage>
		);
	}
	const after = cue('After that');
	const now = cue('Today');
	const fade = tween(f, 14, after - 8);
	const row = (i: number, x: number, sheet: boolean) => {
		const lost = !sheet && i === 2;
		const t = after + 14 + i * 13;
		return (
			<g key={i} transform={`translate(${x} ${205 + i * 92})`} opacity={lost ? 1 - 0.75 * fade : 1}>
				{sheet ? <><rect x={0} y={-24} width={46} height={46} rx={9} fill="white" stroke={colors.good} strokeWidth={5} />{f > t ? <path d="M 8 0 L 20 14 L 50 -26" fill="none" stroke={colors.good} strokeWidth={10} strokeLinecap="round" /> : null}</> : <circle cx={22} r={13} fill={colors.muted} />}
				<Txt x={74} y={17} size={48} anchor="start">{STEPS[i]}</Txt>
				{lost ? <Txt x={474} y={26} size={76} color={colors.bad} o={fade}>?</Txt> : null}
			</g>
		);
	};
	return (
		<Stage>
			<g transform="translate(0 0)"><rect x={250} y={30} width={560} height={500} rx={60} fill="white" stroke={colors.line} strokeWidth={7} /><circle cx={226} cy={470} r={24} fill="white" stroke={colors.line} strokeWidth={6} /><circle cx={190} cy={506} r={14} fill="white" stroke={colors.line} strokeWidth={6} />
				<Txt x={530} y={118} size={50} color={colors.muted}>In memory</Txt>{[0, 1, 2, 3].map((i) => row(i, 300, false))}</g>
			<Person x={120} y={630} s={0.86} view="front" shirt="#2C82C9" mouth={f > after ? 'smile' : 'sad'} />
			<Mark x={800} y={60} ok={false} s={pop(f, fps, after - 24)} r={46} />
			<g opacity={appear(f, after)}><rect x={960} y={30} width={620} height={500} rx={24} fill="#FFFDF6" stroke="#A8733E" strokeWidth={14} /><rect x={1180} y={8} width={180} height={46} rx={14} fill="#8E9A9F" /><Txt x={1270} y={118} size={50} color={colors.muted}>On paper</Txt>{[0, 1, 2, 3].map((i) => row(i, 1010, true))}</g>
			<Mark x={1575} y={60} ok s={pop(f, fps, after + 66)} r={46} />
			<Pill x={1270} y={595} text="Every crew, every flight" size={46} color={colors.good} s={pop(f, fps, now)} />
		</Stage>
	);
};

/* one reads, the pilot answers */
export const ReadAndCheck: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const D = beats[beat].dur;
	const cue = cuesFor(lessonJson, '12-05/ReadAndCheck', beat, beats);
	const at = (i: number) => cue(['One person reads', 'The pilot does', '"Check!"'][i]);
	const again = D - at(2) > 80 ? at(2) + 26 : 1e6;
	const second = f > again;
	const q = second ? pop(f, fps, again) : pop(f, fps, at(0));
	const look = second ? tween(f, again + 6, again + 18) : tween(f, at(1), at(1) + 14);
	const a = second ? pop(f, fps, again + 22) : pop(f, fps, at(2));
	return (
		<Stage>
			<Sky ground={80} />
			<Person x={330} y={604} s={1.22} view="side" scarf="#E8A317" shirt="#8E3FB0" armR={[52, 38]} armL={[44, 46]} hold={<Clipboard x={98} y={-198} s={0.52} ticks={(f > at(2) ? 1 : 0) + (f > again + 22 ? 1 : 0)} />} />
			<Person x={1330} y={604} s={1.22} view="side" flip shirt="#D9771A" armR={[mix(20, 62, look), 6]} nod={14 * look} />
			<DroneSide x={975} y={530} s={0.92} still view="side" />
			{second ? <><rect x={925} y={504} width={100} height={44} rx={8} fill="none" stroke={YEL} strokeWidth={8} opacity={look} /></> : [-1, 1].map((d) => <ellipse key={d} cx={975 + d * 129} cy={484} rx={92} ry={28} fill="none" stroke={YEL} strokeWidth={8} opacity={look} />)}
			<Bubble x={520} y={115} w={430} h={116} text={second ? 'Battery?' : 'Propellers?'} size={64} s={q} tail={[395, 250]} color="#8E3FB0" />
			<Bubble x={1220} y={115} w={330} h={116} text="Check!" size={68} s={a} tail={[1290, 250]} color={colors.good} />
			<Pill x={330} y={600} text="reader: challenge" size={44} s={appear(f, at(0))} /><Pill x={1330} y={600} text="pilot: response" size={44} s={appear(f, at(1))} />
		</Stage>
	);
};

const Panel: React.FC<{children: React.ReactNode; k: number; f: number; from: number; x?: number; w?: number}> = ({children, f, from, x = 860, w = 830}) => (
	<g opacity={appear(f, from, 8)}><Sky x={x} y={10} w={w} h={600} ground={70} />{children}</g>
);

/* before you go */
const BEFORE = ['I know the rules', 'Landowner said yes', 'No airport, site, crowd', 'Good weather', 'Batteries charged', 'Spare propellers'];
export const BeforeYouGo: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const times = [0, 1, 2, 3, 4, 5].map((i) => at(i));
	const now = Math.max(0, times.reduce((n, a, i) => (f >= a - 4 ? i : n), 0));
	const t = times[now];
	const s = (d: number) => pop(f, fps, t + d);
	return (
		<Stage>
			<TickList x={10} y={10} w={810} title="Before you go" rows={BEFORE} at={times} f={f} rowH={82} size={46} />
			<Panel key={now} k={now} f={f} from={now === 0 ? 4 : t - 4}>
				{now === 0 ? <g transform="translate(1275 540)"><path d="M -270 -240 L 0 -350 L 270 -240 Z" fill="#E3CC9A" stroke="#A98F5F" strokeWidth={6} /><rect x={-245} y={-240} width={490} height={240} fill="#F5E7C8" stroke="#A98F5F" strokeWidth={6} />{[-200, -120, 120, 200].map((x) => <rect key={x} x={x - 16} y={-130} width={32} height={130} fill="white" stroke="#A98F5F" strokeWidth={4} />)}<rect x={-42} y={-120} width={84} height={120} fill="#8A5B34" /><rect x={-225} y={-222} width={450} height={64} rx={12} fill={topic.accent} /><text y={-177} fontSize={36} fontWeight={800} fill="white" textAnchor="middle">Civil aviation authority</text>
					<g transform={`translate(230 -410) scale(${s(2)})`}><rect x={-80} y={-68} width={160} height={150} rx={12} fill="#FFFDF6" stroke="#CFC4AE" strokeWidth={5} /><Txt x={0} y={-18} size={38}>RULES</Txt><path d="M -52 12 H 52 M -52 44 H 30" stroke="#B5AE9F" strokeWidth={9} strokeLinecap="round" /></g></g> : null}
				{now === 1 ? <><Person x={1110} y={575} s={1.2} view="side" shirt="#D9771A" armR={[74, 8]} /><Person x={1450} y={575} s={1.2} view="side" flip shirt="#3E9B57" armR={[74, 8 + Math.sin(f / 4) * 5]} /><Bubble x={1370} y={95} w={420} h={100} text="Yes, you may" size={52} s={s(6)} tail={[1420, 178]} color={colors.good} /></> : null}
				{now === 2 ? <>{[['✈️', 'airport', 1010], ['⚡', 'restricted site', 1275], ['👥', 'crowd', 1540]].map(([e, n, x], i) => <g key={n} transform={`translate(${x} 270) scale(${s(i * 14)})`}><circle r={104} fill="white" stroke={colors.bad} strokeWidth={13} />{e === '👥' ? <>{[-42, 0, 42].map((d, k) => <Person key={d} x={d} y={62 - (k % 2) * 8} s={0.36} shirt={['#2C82C9', '#8E3FB0', '#D9771A'][k]} />)}</> : <Em x={0} y={0} size={104}>{e as string}</Em>}<path d="M -72 -72 L 72 72" stroke={colors.bad} strokeWidth={13} /><Txt x={0} y={170} size={40} color={colors.bad}>{n}</Txt></g>)}</> : null}
				{now === 3 ? <><circle cx={1480} cy={140} r={62} fill="#FFD23F" />{Array.from({length: 10}).map((_, i) => <path key={i} transform={`translate(1480 140) rotate(${i * 36 + f})`} d="M 78 0 H 104" stroke="#FFC21A" strokeWidth={11} strokeLinecap="round" />)}<WindSock x={1000} y={560} s={1.35} f={f} wind={0.15} />
					{[['wind', '💨', 1230], ['rain', '🌧️', 1390], ['dark', '🌙', 1550]].map(([n, e, x], i) => <g key={n} transform={`translate(${x} 390) scale(${s(i * 16)})`}><circle r={66} fill="white" stroke={colors.line} strokeWidth={5} /><Em x={0} y={0} size={78}>{e as string}</Em><Mark x={44} y={44} ok={false} r={25} /><Txt x={0} y={116} size={40}>{n}</Txt></g>)}</> : null}
				{now === 4 ? <><g transform="translate(1275 560)"><LipoBag x={0} y={0} s={1.5}><Battery x={-60} y={mix(-260, -120, tween(f, t + 6, t + 26))} s={0.6} wires={false} rot={-6} /><Battery x={64} y={mix(-330, -126, tween(f, t + 18, t + 38))} s={0.6} wires={false} rot={5} /></LipoBag></g>
					<g transform={`translate(1560 180) scale(${s(10)})`}><rect x={-62} y={-104} width={124} height={208} rx={18} fill="white" stroke={colors.ink} strokeWidth={9} /><rect x={-24} y={-126} width={48} height={22} rx={6} fill={colors.ink} /><rect x={-48} y={90 - 180 * tween(f, t + 10, t + 34)} width={96} height={180 * tween(f, t + 10, t + 34)} rx={8} fill={colors.good} /></g></> : null}
				{now === 5 ? <>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${1060 + (i % 2) * 430} ${170 + Math.floor(i / 2) * 230}) scale(${s(i * 7) * 1.5})`}><Prop angle={i % 2 ? -22 : 22} still color={i % 2 ? '#D9771A' : '#1F6FB2'} /><circle r={13} fill="white" stroke={colors.ink} strokeWidth={5} /></g>)}<Pill x={1275} y={575} text="spares packed" size={44} s={s(24)} /></> : null}
			</Panel>
		</Stage>
	);
};

/* at the flying place */
export const PLACE_ROWS = ['Area clear', 'Spotter. All behind pilot', 'Propellers: no cracks, tight', 'Prop guards on', 'Body: nothing loose', 'Battery: not puffed, clicked in', 'Battery level: enough', 'Connected', 'Flat ground, back to pilot'];
const FIRST = [0, 2, 5]; // first row of each beat
export const AtThePlace: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const n0 = FIRST[beat];
	const n1 = FIRST[beat + 1] ?? 9;
	const times = PLACE_ROWS.map((_, i) => (i < n0 ? -100 : i < n1 ? at(i - n0) : 1e6));
	const now = Math.max(beat ? n0 - 1 : 0, times.reduce((n, a, i) => (f >= a - 4 ? i : n), 0));
	const t = Math.max(0, times[now]);
	const s = (d: number) => pop(f, fps, t + d);
	const p = (a: number, b: number) => tween(f, t + a, t + b);
	return (
		<Stage>
			<TickList x={10} y={0} w={770} rows={PLACE_ROWS} at={times} f={f} rowH={66} size={41} />
			<Panel key={now} k={now} f={f} from={now === 0 ? 2 : t - 4} x={820} w={870}>
				{now === 0 ? <><Tree x={925} y={550} s={0.7} /><Tree x={1595} y={550} s={0.62} /><ellipse cx={1255} cy={556} rx={mix(40, 250, p(0, 26))} ry={mix(8, 36, p(0, 26))} fill="#8CCB76" stroke={colors.good} strokeWidth={8} /><DroneSide x={1255} y={522} s={0.6} still />
					<Person x={mix(1330, 1560, p(4, 40))} y={556} s={0.7} view="side" shirt="#2C82C9" walk={p(4, 40) < 1 ? f / 3 : 0} /><Em x={mix(1180, 975, p(4, 40))} y={510} size={96}>🐕</Em><Arr x1={1130} y1={330} x2={990} y2={330} p={p(6, 20)} color={colors.good} /><Arr x1={1380} y1={330} x2={1520} y2={330} p={p(6, 20)} color={colors.good} /><Txt x={1255} y={250} size={48} color={colors.good}>No people or animals close</Txt></> : null}
				{now === 1 ? <><DroneSide x={1500} y={515} s={0.7} still /><Person x={1230} y={575} s={1.05} view="side" shirt="#D9771A" armR={[40, 48]} hold={<HeldController x={84} y={-204} />} /><Txt x={1230} y={225} size={42}>pilot</Txt>
					<Person x={mix(1400, 1050, p(4, 30))} y={568} s={0.95} view="side" scarf="#E8A317" shirt="#8E3FB0" armR={[100, 0]} /><Txt x={1060} y={245} size={42} color="#8E3FB0" o={p(26, 34)}>spotter</Txt>
					{[0, 1].map((i) => <Person key={i} x={mix(1600, 960 - i * 72, p(10 + i * 5, 42 + i * 5))} y={560} s={0.72} view="side" shirt={i ? '#2C82C9' : '#3E9B57'} walk={p(10 + i * 5, 42 + i * 5) < 1 ? f / 3 : 0} />)}
					<path d="M 1330 560 V 130" stroke={colors.good} strokeWidth={8} strokeDasharray="22 16" opacity={p(24, 34)} /><Txt x={1080} y={110} size={46} color={colors.good} o={p(30, 40)}>behind the pilot</Txt></> : null}
				{now === 2 ? <><DroneTop x={1060} y={300} s={0.95} still pairs /><Magnifier x={1430} y={250} r={175} id="mag-prop"><g transform="translate(-150 20) scale(3.4)"><Prop angle={0} still color="#D9771A" /><circle r={11} fill="white" /></g><rect x={-175 + linear(f % 60, 0, 60) * 350} y={-175} width={26} height={350} fill="white" opacity={0.45} /></Magnifier><path d="M 1200 175 L 1262 200" stroke={colors.ink} strokeWidth={7} strokeDasharray="4 12" strokeLinecap="round" />
					<Pill x={1010} y={570} text="no cracks" size={42} color={colors.good} s={s(4)} /><Pill x={1230} y={570} text="tight" size={42} color={colors.good} s={pop(f, fps, mix(t, at(3 - n0), 0.36))} /><Pill x={1500} y={570} text="right motor" size={42} color={colors.good} s={pop(f, fps, mix(t, at(3 - n0), 0.6))} /></> : null}
				{now === 3 ? <><DroneTop x={1255} y={290} s={1.12} still pairs guards={p(8, 9) > 0} glow={[0, 0, 0, 0]} /><Pill x={1255} y={575} text="Guards protect people and props" size={40} s={s(8)} /></> : null}
				{now === 4 ? <><g transform={`rotate(${f < t + 40 ? Math.sin(f * 1.1) * 4 : 0} 1255 300)`}><DroneTop x={1255} y={290} s={1.12} still pairs guards /></g><Em x={1130} y={420} size={130}>👋🏾</Em><Pill x={1255} y={575} text="No cracks, nothing loose" size={42} s={s(8)} /></> : null}
				{now === 5 ? <><DroneSide x={1255} y={400} s={1.5} still guards><rect x={-74} y={-26} width={104} height={30} rx={6} fill="#1D2A24" /></DroneSide><g transform={`translate(${1255 - 33} ${mix(120, 378, p(18, 40))})`}><Battery x={0} y={0} s={0.5} wires={false} /></g><Arr x1={1430} y1={120} x2={1430} y2={280} p={p(16, 30)} color={BLUE} /><Mark x={1010} y={150} ok r={52} s={s(6)} /><Txt x={1112} y={166} size={44} color={colors.good} o={p(4, 10)}>flat</Txt>
					<g transform={`translate(1500 200) scale(${pop(f, fps, t + 40)}) rotate(-8)`}><Txt x={0} y={0} size={76} color={BLUE}>Click!</Txt></g></> : null}
				{now === 6 ? <><PhoneLevel x={1110} y={310} s={1.25} p={p(4, 26)} /><path d="M 1310 420 C 1380 300 1520 300 1590 420" fill="none" stroke={colors.good} strokeWidth={10} strokeDasharray="22 15" /><Txt x={1450} y={250} size={42} color={colors.good}>there</Txt><Txt x={1450} y={300} size={42} color={colors.good}>and back</Txt><rect x={1270} y={530} width={90} height={18} rx={6} fill="#F2B632" stroke="#8A5F00" strokeWidth={4} /><Txt x={1315} y={500} size={36}>start</Txt><DroneSide x={1590} y={470} s={0.36} f={f} /></> : null}
				{now === 7 ? <><PhoneLevel x={1060} y={320} s={1.15} p={p(16, 30)} link /><DroneSide x={1500} y={310} s={0.75} still /><g>{[0, 1, 2].map((i) => <path key={i} d={`M ${1220 + i * 34} ${270 - i * 14} Q ${1240 + i * 34 + i * 8} 320 ${1220 + i * 34} ${370 + i * 14}`} fill="none" stroke={BLUE} strokeWidth={12} strokeLinecap="round" opacity={(f / 9 + 3 - i) % 3 < 1.3 ? 1 : 0.25} />)}</g></> : null}
				{now === 8 ? <><DroneSide x={1255} y={400} s={1.0} still view="back" guards /><rect x={960} y={458} width={590} height={12} rx={6} fill="#7FA548" /><Arr x1={1255} y1={280} x2={1255} y2={130} p={p(8, 24)} color={colors.muted} /><Txt x={1390} y={170} size={42} color={colors.muted} o={p(12, 22)}>nose away</Txt><defs><clipPath id="pl-pan"><rect x={820} y={10} width={870} height={600} rx={30} /></clipPath></defs><g clipPath="url(#pl-pan)"><Person x={1255} y={840} s={1.2} view="back" shirt="#D9771A" {...HOLD_ARMS} /></g><Txt x={1010} y={560} size={42}>pilot behind it</Txt></> : null}
			</Panel>
		</Stage>
	);
};

/* area clear, land */
export const AreaClear: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const say = at(1);
	const off = tween(f, at(2), at(3) - 8);
	const shout = at(4);
	const land = tween(f, at(5), at(5) + 40);
	const look = f < say - 4 ? Math.sin(f / 9) : 0;
	const y = mix(mix(522, 170, off), 522, land);
	const flying = f > at(2) && land < 1;
	return (
		<Stage>
			<Sky ground={86} /><Tree x={1560} y={560} s={0.95} />
			<ellipse cx={1120} cy={562} rx={170} ry={24} fill="#8CCB76" stroke={colors.good} strokeWidth={7} />
			<Person x={260} y={600} s={1.15} view="front" scarf="#E8A317" shirt="#8E3FB0" turn={look} armL={[14, 0]} armR={[mix(14, 168, tween(f, say - 6, say + 8) - tween(f, at(3), at(3) + 10)), 0]} mouth={f > say && f < say + 30 ? 'open' : 'smile'} />
			<Person x={640} y={604} s={1.15} view="side" shirt="#D9771A" armR={[40, 48]} hold={<Controller x={84} y={-204} s={0.17} left={[0, off > 0 && off < 1 ? 1 : land > 0 && land < 1 ? -1 : 0]} hi="left" />} nod={-12 * off * (1 - land)} />
			<Person x={420} y={596} s={0.92} view="side" shirt="#2C82C9" armR={[f > shout ? 120 : 14, 10]} />
			<DroneSide x={1120} y={y + (flying ? Math.sin(f / 10) * 4 : 0)} s={0.82} f={f} still={!flying} air={flying ? [44, 44] : undefined} />
			<Arr x1={1350} y1={440} x2={1350} y2={230} p={off * (1 - tween(f, at(3) - 4, at(3) + 6))} color={colors.good} w={16} />
			<Arr x1={1350} y1={230} x2={1350} y2={460} p={land} color={colors.bad} w={16} />
			<Bubble x={420} y={92} w={480} h={118} text="Area clear!" size={70} s={pop(f, fps, say) * (1 - tween(f, at(3) - 6, at(3)))} tail={[280, 235]} color={colors.good} bg={colors.good} />
			<Bubble x={540} y={92} w={400} h={124} text="LAND!" size={86} s={pop(f, fps, shout)} tail={[450, 300]} color={colors.bad} bg={colors.bad} />
			<Pill x={1120} y={605} text="Lands at once. No arguing." size={42} color={colors.bad} s={pop(f, fps, at(5) + 30)} />
			<Txt x={260} y={630} size={34} color={colors.ink} o={f < at(3) ? 1 : 0}>spotter</Txt>
		</Stage>
	);
};

/* go / no-go with numbers */
export const GoNoGo: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-05/GoNoGo', beat, beats);
	if (beat === 0) {
		const st = cue('Start at');
		const ld = cue('Land by');
		const rs = cue('That is your');
		const X = (v: number) => 110 + v * 14.8;
		const v = mix(87, 30, tween(f, ld - 20, ld + 34));
		const zone = tween(f, st, st + 16);
		const down = tween(f, ld + 34, ld + 54);
		return (
			<Stage>
				<rect x={X(100) + 6} y={352} width={22} height={76} rx={8} fill="#5F6E67" />
				<rect x={X(0)} y={310} width={1480} height={160} rx={24} fill="white" stroke="#5F6E67" strokeWidth={9} />
				<rect x={X(50)} y={320} width={X(100) - X(50) - 8} height={140} rx={14} fill={colors.good} opacity={0.85 * zone} />
				<rect x={X(30)} y={320} width={X(50) - X(30)} height={140} fill={YEL} opacity={0.85 * zone} />
				<rect x={X(0) + 8} y={320} width={X(30) - X(0) - 8} height={140} rx={14} fill={colors.bad} opacity={0.85 * tween(f, ld, ld + 14)} />
				<Txt x={X(75)} y={410} size={58} color="white" o={zone}>GO</Txt><Txt x={X(40)} y={405} size={44} o={zone}>no start</Txt><Txt x={X(15)} y={408} size={52} color="white" o={linear(f, rs, rs + 10)}>reserve</Txt>
				{[0, 30, 50, 100].map((n) => <g key={n} opacity={n === 30 ? linear(f, ld - 6, ld + 6) : n === 50 ? linear(f, st, st + 10) : 1}><path d={`M ${X(n)} 474 V 500`} stroke={colors.ink} strokeWidth={6} /><Txt x={X(n)} y={552} size={n === 30 || n === 50 ? 60 : 42} color={BLUE}>{n}%</Txt></g>)}
				<Txt x={X(50)} y={612} size={42} o={linear(f, st, st + 10)}>start limit</Txt><Txt x={X(30)} y={612} size={42} o={linear(f, ld, ld + 10)}>land by</Txt>
				<path d={`M ${X(v)} 300 l -18 -30 h 36 Z`} fill={colors.ink} />
				<DroneSide x={X(v)} y={mix(120 + Math.sin(f / 9) * 5, 218, down)} s={0.72} f={f} still={down >= 1} />
				<Txt x={X(v) + 170} y={mix(140, 236, down)} size={62} anchor="start" color={BLUE}>{Math.round(v)}%</Txt>
			</Stage>
		);
	}
	const man = cue('Say the manual');
	const wi = cue('and the wind');
	const gu = cue('with gusts');
	const no = cue('Twelve is');
	const X = (v: number) => 330 + v * 96;
	return (
		<Stage>
			<g transform={`translate(230 130) scale(${pop(f, fps, 4)})`}><rect x={-200} y={-120} width={400} height={240} rx={14} fill="#1F6FB2" stroke="#15507F" strokeWidth={6} /><rect x={-180} y={-104} width={360} height={208} rx={6} fill="#FFFDF6" /><Txt x={0} y={-52} size={42}>Drone manual</Txt><Txt x={0} y={12} size={38} w={600}>Wind limit:</Txt><Txt x={0} y={78} size={56} color={BLUE} o={linear(f, man, man + 10)}>10 m/s</Txt></g>
			<Txt x={470} y={150} size={48} anchor="start" o={linear(f, man + 8, man + 18)}><tspan fill={BLUE}>10 m/s × 3.6 = 36 km/h</tspan></Txt>
			<WindSock x={1500} y={280} s={0.95} f={f} wind={mix(0.55, 0.95, tween(f, gu, gu + 14))} />
			<Txt x={300} y={390} size={50} anchor="end">Wind</Txt><rect x={X(0)} y={335} width={X(7 * tween(f, wi, wi + 18)) - X(0) + 1} height={76} rx={12} fill={colors.good} opacity={linear(f, wi - 2, wi + 2)} /><Txt x={X(7) + 24} y={392} size={56} anchor="start" color={BLUE} o={linear(f, wi + 12, wi + 20)}>7</Txt>
			<Txt x={300} y={510} size={50} anchor="end">Gusts</Txt><rect x={X(0)} y={455} width={X(12 * tween(f, gu, gu + 18)) - X(0) + 1} height={76} rx={12} fill={colors.bad} opacity={linear(f, gu - 2, gu + 2)} /><Txt x={X(12) + 24} y={512} size={56} anchor="start" color={BLUE} o={linear(f, gu + 12, gu + 20)}>12</Txt>
			<path d={`M ${X(0)} 545 V 320`} stroke={colors.muted} strokeWidth={6} />
			<g opacity={linear(f, man, man + 10)}><path d={`M ${X(10)} 560 V 310`} stroke={colors.ink} strokeWidth={8} strokeDasharray="18 12" /><Txt x={X(10)} y={608} size={46}>limit 10</Txt></g>
			<g transform={`translate(1190 215) rotate(-8) scale(${pop(f, fps, no)})`}><rect x={-135} y={-62} width={270} height={124} rx={20} fill="white" stroke={colors.bad} strokeWidth={10} /><Txt x={0} y={20} size={58} color={colors.bad}>NO-GO</Txt></g>
		</Stage>
	);
};

/* the logbook: these names are also the first line of logbook.csv */
const HEADS = ['date', 'pilot', 'spotter', 'drone', 'battery', 'place', 'start_time', 'minutes', 'task', 'notes'];
const LINE1 = ['2026-03-12', 'Amina', 'Joseph', 'Tello 1', 'B2', 'Classroom', '10:15', '4', 'Square|50 cm', 'Drifted;|added mat'];
const COLW = [200, 126, 138, 130, 142, 186, 192, 152, 160, 240];
export const LogTable: React.FC<{x: number; y: number; shown: number; f: number; at?: number[]; head?: number}> = ({x, y, shown, f, at, head = 0}) => {
	const xs = COLW.map((_, i) => COLW.slice(0, i).reduce((a, b) => a + b, 0));
	const W = COLW.reduce((a, b) => a + b, 0);
	return (
		<g transform={`translate(${x} ${y})`}>
			<rect x={-12} y={-12} width={W + 24} height={204} rx={18} fill="#8A5B34" /><rect width={W} height={180} rx={6} fill="#FFFDF6" />
			<rect width={W} height={66} fill={head ? '#FCE9A8' : '#D7E8F6'} />
			{HEADS.map((h, i) => <g key={h}><text x={xs[i] + COLW[i] / 2} y={45} fontSize={34} fontWeight={800} textAnchor="middle" fill={i === shown - 1 && at ? BLUE : colors.ink}>{h}</text>{i ? <path d={`M ${xs[i]} 0 V 180`} stroke="#CFC4AE" strokeWidth={3} /> : null}</g>)}
			<path d={`M 0 66 H ${W}`} stroke="#CFC4AE" strokeWidth={3} />
			{LINE1.slice(0, shown).map((c, i) => {
				const p = at ? tween(f, at[i], at[i] + 12) : 1;
				const L = c.split('|');
				return <g key={i} opacity={p}>{i === shown - 1 && at && f < at[i] + 26 ? <rect x={xs[i] + 4} y={70} width={COLW[i] - 8} height={106} rx={8} fill="#FCE9A8" /> : null}{L.map((l, k) => <text key={k} x={xs[i] + COLW[i] / 2} y={134 + (k - (L.length - 1) / 2) * 38} fontSize={35} fontWeight={700} textAnchor="middle" fill={BLUE}>{l}</text>)}</g>;
			})}
			{at && shown && f < at[shown - 1] + 26 ? <Em x={xs[shown - 1] + COLW[shown - 1] / 2 + 62} y={112 + Math.sin(f) * 4} size={72} flip>✏️</Em> : null}
		</g>
	);
};
const CSV_ROW = LINE1.join(',').replace(/\|/g, ' ');
export const Logbook: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const times = Array.from({length: 10}).map((_, i) => at(i));
	if (beat === 0) return (
		<Stage>
			<LogTable x={17} y={130} f={f} at={times} shown={times.filter((t) => f >= t).length} />
			<DroneSide x={1440} y={555} s={0.75} still /><Person x={1130} y={630} s={0.8} view="side" flip shirt="#D9771A" armR={[60, 30]} />
			<Pill x={470} y={490} text="One line after every flight" size={52} bg={YEL} stroke="#B07A06" s={pop(f, fps, 4)} />
		</Stage>
	);
	const cue = cuesFor(lessonJson, '12-05/Logbook', beat, beats);
	const ty = cue('Type each');
	const same = cue('The first line');
	const py = cue('Then Python');
	const n = Math.floor(Math.max(0, f - ty) * 2.4);
	return (
		<Stage>
			<LogTable x={17} y={20} f={f} shown={10} head={f > same ? 1 : 0} />
			<Arr x1={850} y1={218} x2={850} y2={286} p={tween(f, ty, ty + 14)} color={colors.good} />
			<g transform="translate(0 300)">
				<rect width={1700} height={210} rx={20} fill="white" stroke="#CFC6B4" strokeWidth={5} /><path d="M 3 56 V 20 Q 3 3 20 3 H 1680 Q 1697 3 1697 20 V 56 Z" fill="#E4DCCB" /><text x={26} y={41} fontSize={34} fontWeight={700} fontFamily={mono} fill={colors.muted}>logbook.csv</text>
				{f > same ? <rect x={10} y={74} width={1680} height={56} rx={10} fill="#FCE9A8" opacity={linear(f, same, same + 8)} /> : null}
				<text x={26} y={114} fontSize={34} fontWeight={700} fontFamily={mono} fill={colors.ink} style={{whiteSpace: 'pre'}}>{HEADS.join(',').slice(0, n)}</text>
				<text x={26} y={176} fontSize={34} fontWeight={700} fontFamily={mono} fill={BLUE} style={{whiteSpace: 'pre'}}>{CSV_ROW.slice(0, Math.max(0, n - HEADS.join(',').length))}</text>
			</g>
			<g transform={`translate(850 578) scale(${pop(f, fps, py)})`}><rect x={-330} y={-46} width={660} height={92} rx={20} fill="#1E2420" /><text y={15} fontSize={44} fontWeight={700} fontFamily={mono} textAnchor="middle" fill="#E8EDE9">csv.DictReader(f)</text></g>
		</Stage>
	);
};

/* one battery, four hover tests (real output of battery_report.py) */
const REPORT = ['import csv', '', 'with open("logbook.csv", newline="") as f:', '    rows = list(csv.DictReader(f))', '', 'times = []', 'for row in rows:', '    if row["battery"] == "B2":', '        if row["task"] == "Hover test":', '            times.append(float(row["minutes"]))', '            print(row["date"], row["minutes"], "min")', '', 'drop = (times[0] - times[-1]) / times[0] * 100', 'print("Drop:", round(drop), "%")'];
const TESTS: [string, number][] = [['2026-01-14', 9], ['2026-02-11', 8.4], ['2026-03-11', 7.5], ['2026-04-15', 6.3]];
const PICK: [string, string, string][] = [['B1', '9.1', 'Hover test'], ['B2', '9.0', 'Hover test'], ['B1', '9.0', 'Hover test'], ['B2', '8.4', 'Hover test'], ['B1', '9.0', 'Hover test'], ['B2', '7.5', 'Hover test'], ['B2', '4', 'Square 50 cm'], ['B1', '8.9', 'Hover test'], ['B2', '6.3', 'Hover test']];
export const BatteryReport: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-05/BatteryReport', beat, beats);
	const reads = beat === 0 ? cue('reads the file') : 0;
	const pick = beat === 0 ? cue('picks') : 0;
	const fall = beat === 1 ? cue('The time falls') : 0;
	const D = beats[beat].dur;
	const barAt = (i: number) => (beat === 1 ? fall - 6 + i * Math.max(8, (D - fall - 24) / 4) : -100);
	const hot = (i: number) => (beat === 0 ? (f < pick ? (i === 2 || i === 3 ? linear(f, reads, reads + 8) : 0) : i === 7 || i === 8 ? 1 : 0) : beat === 1 ? (i === 10 ? 1 : 0) : i >= 12 ? 1 : 0);
	const rule = beat === 2 ? cue('Twenty percent') : 0;
	const drop = beat === 2 ? cue('thirty percent') : 0;
	const Y = (m: number) => 588 - m * 29;
	return (
		<Stage>
			<CodeBox x={0} y={0} w={1030} h={640} title="battery_report.py" lines={REPORT} size={33} lh={39.5} hot={hot} />
			{beat === 0 ? (
				<g transform="translate(1045 0) scale(0.95 1)">
					<rect width={690} height={640} rx={20} fill="#FFFDF6" stroke="#CFC4AE" strokeWidth={5} />
					{['battery', 'minutes', 'task'].map((h, i) => <Txt key={h} x={[90, 260, 510][i]} y={52} size={38}>{h}</Txt>)}<path d="M 0 74 H 690" stroke="#CFC4AE" strokeWidth={4} />
					{PICK.map((r, i) => { const ok = r[0] === 'B2' && r[2] === 'Hover test'; const p = tween(f, pick + i * 5, pick + i * 5 + 10); return <g key={i} transform={`translate(0 ${106 + i * 60})`} opacity={(ok ? 1 : 1 - 0.7 * p) * linear(f, 4 + i * 2, 12 + i * 2)}>{ok ? <rect x={10} y={-28} width={670} height={56} rx={12} fill="#CDEBD9" opacity={p} /> : null}{r.map((c, k) => <Txt key={k} x={[90, 260, 510][k]} y={14} size={40} color={BLUE}>{c}</Txt>)}</g>; })}
				</g>
			) : (
				<g transform="translate(1045 0) scale(0.95 1)">
					<rect width={690} height={266} rx={20} fill="#1E2420" />
					{TESTS.map(([d, m], i) => <text key={d} x={28} y={52 + i * 46} fontSize={40} fontWeight={700} fontFamily={mono} fill="#E8EDE9" opacity={beat === 2 || f > barAt(i) ? 1 : 0}>{`${d} ${m.toFixed(1)} min`}</text>)}
					{beat === 2 ? <text x={28} y={240} fontSize={44} fontWeight={700} fontFamily={mono} fill="#FFE27A">Drop: 30 %</text> : null}
					<path d="M 20 590 H 680" stroke={colors.muted} strokeWidth={6} strokeLinecap="round" />
					{TESTS.map(([d, m], i) => { const p = beat === 2 ? 1 : tween(f, barAt(i), barAt(i) + 14); const last = beat === 2 && i === 3; return <g key={d} opacity={p > 0 ? 1 : 0}><rect x={50 + i * 160} y={588 - m * 29 * p} width={104} height={m * 29 * p} rx={10} fill={last ? colors.bad : '#1F6FB2'} /><Txt x={102 + i * 160} y={Y(m) + 48} size={42} color="white" o={p}>{m.toFixed(1)}</Txt><Txt x={102 + i * 160} y={632} size={36}>{['Jan', 'Feb', 'Mar', 'Apr'][i]}</Txt></g>; })}
					{beat === 2 ? <g opacity={linear(f, drop, drop + 10)}><path d={`M 160 ${Y(9)} H 640`} stroke={colors.muted} strokeWidth={5} strokeDasharray="12 10" /><Arr x1={640} y1={Y(9)} x2={640} y2={Y(6.3)} color={colors.bad} w={11} /><Txt x={560} y={Y(9) + 54} size={44} color={colors.bad}>-30%</Txt></g> : null}
					{beat === 2 ? <g transform={`translate(345 512) scale(${pop(f, fps, rule)})`}><rect x={-325} y={-44} width={650} height={88} rx={22} fill="white" stroke={colors.bad} strokeWidth={8} /><Txt x={0} y={17} size={48} color={colors.bad}>20% or more: stop using</Txt></g> : null}
				</g>
			)}
		</Stage>
	);
};

/* try: read each line, answer Check! */
export const ReadAloud: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const D = beats[0].dur;
	const t0 = cueAt(cues, 0, D)(0);
	const per = (D - t0) / 9;
	const i = Math.max(0, Math.min(8, Math.floor((f - t0) / per)));
	const s = t0 + i * per;
	const a = pop(f, fps, s + per * 0.42);
	return (
		<Stage w={1040} h={300}>
			<rect x={8} y={12} width={740} height={284} rx={20} fill="rgba(0,0,0,.07)" /><rect x={0} y={4} width={740} height={284} rx={20} fill="#FFFDF6" stroke="#CFC4AE" strokeWidth={5} />
			<text x={26} y={52} fontSize={34} fontWeight={800} fill={colors.muted}>At the flying place</text>
			{[-1, 0, 1].map((d) => { const k = i + d; if (k < 0 || k > 8) return null; const on = d === 0; const done = d < 0 || (on && f > s + per * 0.42); return <g key={k} transform={`translate(0 ${108 + (d + 1) * 68})`} opacity={on ? 1 : 0.45}>{on ? <rect x={10} y={-31} width={720} height={62} rx={14} fill="#FCE9A8" /> : null}<rect x={26} y={-19} width={38} height={38} rx={8} fill="white" stroke={done ? colors.good : '#9A927F'} strokeWidth={5} />{done ? <path d="M 33 0 L 43 11 L 66 -18" stroke={colors.good} strokeWidth={9} fill="none" strokeLinecap="round" /> : null}<text x={86} y={14} fontSize={40} fontWeight={700} fill={colors.ink}>{PLACE_ROWS[k]}</text></g>; })}
			<Bubble x={905} y={110} w={250} h={104} text="Check!" size={56} s={f > t0 ? a : 0} tail={[785, 205]} color={colors.good} />
			<Txt x={905} y={286} size={36} color={BLUE}>{i + 1} of 9</Txt>
		</Stage>
	);
};

/* quiz */
export const SwapBattery: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const out = tween(f, at(1), at(1) + 24);
	const inn = tween(f, at(1) + 22, at(1) + 46);
	const crack = pop(f, fps, at(2));
	const puff = pop(f, fps, at(3));
	const re = tween(f, at(0), at(0) + 12);
	return (
		<Stage w={1500} h={250}>
			<g transform={`translate(${mix(420, 0, re)} 0)`}>
				<DroneSide x={330} y={165} s={0.95} still><rect x={-74} y={-26} width={104} height={30} rx={6} fill="#1D2A24" /></DroneSide>
				<g opacity={1 - out}><Battery x={mix(309, 120, out)} y={mix(152, 40, out)} s={0.32} wires={false} label="B1" /></g>
				<g opacity={inn > 0 ? 1 : 0}><Battery x={309} y={mix(20, 152, inn)} s={0.32} wires={false} label="B2" /></g>
			</g>
			<g transform={`translate(860 112) scale(${crack})`}><Magnifier x={0} y={0} r={100} id="mag-crack"><g transform="translate(-105 18) scale(2.2)"><Prop angle={0} still color="#D9771A" crack /></g></Magnifier></g>
			<Txt x={1062} y={62} size={40} color={colors.bad} o={crack}>cracked?</Txt>
			<g transform={`translate(1290 105) scale(${puff})`}><Battery x={0} y={0} s={0.72} puff={0.8} wires={false} /></g>
			<Txt x={1290} y={236} size={40} color={colors.bad} o={puff}>puffed?</Txt>
		</Stage>
	);
};

export const visuals = {CheckAndRecord, WhyChecklist, ReadAndCheck, BeforeYouGo, AtThePlace, GoNoGo, AreaClear, Logbook, BatteryReport, ReadAloud, SwapBattery};
