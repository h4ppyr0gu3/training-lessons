import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import lessonJson from '../../lessons/12-02.json';
import {Arr, BLUE, Battery, Bubble, DroneSide, DroneTop, Em, Mark, Person, Pill, PyPanel, Stage, TickList, Txt, YEL, cueAt, during, linear, mix, says, tween} from './12-01';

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
/* hook: the energy on the label, worked out in Python */
export const LabelEnergy: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = says(lessonJson, '12-02/LabelEnergy', 0, beats);
	const slow = cue('Used slowly');
	const fast = cue('Released');
	const fire = f >= fast ? pop(f, fps, fast) : 0;
	return (
		<Stage w={760} h={460}>
			<Battery x={160} y={70} s={1.05} wires={false} />
			<Txt x={160} y={168} size={44} color={BLUE} o={appear(f, cue('eleven'))}>11.1 V</Txt>
			<Txt x={160} y={218} size={44} color={BLUE} o={appear(f, cue('two thousand'))}>2200 mAh</Txt>
			<PyPanel x={340} y={0} w={420} h={156} size={29} f={f} lines={[
				['11.1 * 2200 / 1000', cue('Multiply') - 4, 'in'],
				['24.42', cue('twenty-four'), 'out'],
			]} />
			<Txt x={550} y={212} size={46} color={BLUE} o={appear(f, cue('twenty-four'))}>about 24 Wh</Txt>
			<g opacity={appear(f, slow)}><rect y={236} width={365} height={220} rx={24} fill="#D9EDF9" /><DroneSide x={182} y={320 + Math.sin(f / 10) * 6} s={0.62} f={f} /><Txt x={182} y={432} size={40} color={colors.good}>slowly: a flight</Txt></g>
			<g opacity={appear(f, fast)}><rect x={395} y={236} width={365} height={220} rx={24} fill="#FBE4DA" /><Battery x={578} y={342} s={0.46} puff={0.8} wires={false} />{fire > 0.02 ? <><Flame x={578} y={334} s={0.9 * fire} f={f} /><Flame x={528} y={342} s={0.55 * fire} f={f + 9} /><Flame x={628} y={342} s={0.55 * fire} f={f + 15} /></> : null}<Txt x={578} y={432} size={40} color={colors.bad}>all at once: a fire</Txt></g>
		</Stage>
	);
};

/** One LiPo cell, 200 x 260, with a charge level 0..1 */
const Cell: React.FC<{x: number; y: number; level: number; v?: string; s?: number; o?: number}> = ({x, y, level, v, s = 1, o = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
		<rect x={-62} y={-158} width={30} height={34} fill="#D23B2E" /><rect x={32} y={-158} width={30} height={34} fill="#33413B" />
		<rect x={-100} y={-126} width={200} height={252} rx={18} fill="#EAF4FF" stroke="#24446F" strokeWidth={7} />
		<rect x={-90} y={116 - 232 * level} width={180} height={232 * level} rx={12} fill="#6FA6E3" />
		<Txt x={-47} y={-86} size={40} color="#24446F">+</Txt><Txt x={47} y={-86} size={44} color="#24446F">−</Txt>
		{v ? <Txt x={0} y={24} size={56} color="#10294A">{v}</Txt> : null}
	</g>
);
/* cells and voltage */
export const CellVoltage: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = says(lessonJson, '12-02/CellVoltage', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	if (beat === 0) {
		const open = tween(f, cue('Inside'), cue('Inside') + 26);
		const name = tween(f, cue('lithium'), cue('lithium') + 18);
		return (
			<Stage>
				<g fontWeight={800} textAnchor="middle" fontSize={76}>
					<text x={560} y={84} fill={topic.accent}>Li</text><text x={646} y={84} fill="#B4530A">Po</text>
					<g opacity={name}><text x={750} y={84} fill={colors.muted}>=</text><text x={925} y={84} fill={topic.accent}>Lithium</text><text x={1230} y={84} fill="#B4530A">Polymer</text></g>
				</g>
				<g transform={`translate(${mix(850, 420, open)} 350)`}><Battery x={0} y={0} s={mix(2, 1.4, open)} /></g>
				<Arr x1={740} y1={350} x2={870} y2={350} p={open} color={topic.accent} w={16} />
				{[0, 1, 2].map((i) => <Cell key={i} x={1020 + i * 240} y={360} level={0.75} s={p(cue('Inside') + 16 + i * 6)} />)}
				<Txt x={1260} y={570} size={50} color={topic.accent} o={appear(f, cue('A cell'))}>3 cells</Txt>
			</Stage>
		);
	}
	if (beat === 1) {
		const c = [cue('three point seven'), cue('four point two'), cue('three point eight')];
		const lv = mix(mix(0.5, 1, tween(f, c[1] - 14, c[1] + 10)), 0.6, tween(f, c[2] - 14, c[2] + 10));
		const v = f < c[1] - 4 ? '3.7 V' : f < c[2] - 4 ? '4.2 V' : '3.8 V';
		const rows: [string, string, string][] = [['Nominal', '3.7 V', 'the value on the label'], ['Full', '4.2 V', 'never charge above this'], ['Storage', 'about 3.8 V', 'for more than a few days']];
		return (
			<Stage>
				<Cell x={330} y={330} level={lv} v={f >= c[0] - 4 ? v : undefined} s={1.75} />
				{rows.map(([a, b, n], i) => <g key={a} transform={`translate(1130 ${125 + i * 200}) scale(${p(c[i] - 6)})`}><rect x={-480} y={-84} width={960} height={168} rx={26} fill="white" stroke={topic.accent} strokeWidth={f >= c[i] && (i === 2 || f < c[i + 1]) ? 10 : 5} /><Txt x={-440} y={-6} size={56} anchor="start">{a}</Txt><Txt x={440} y={-6} size={66} anchor="end" color={BLUE}>{b}</Txt><Txt x={-440} y={54} size={40} anchor="start" w={600} color={colors.muted}>{n}</Txt></g>)}
			</Stage>
		);
	}
	const nom = cue('eleven');
	const full = cue('twelve');
	const isFull = f >= full - 6;
	return (
		<Stage>
			{[0, 1, 2].map((i) => <g key={i}><Cell x={390 + i * 460} y={260} level={mix(0.5, 1, tween(f, full - 14, full + 8))} v={isFull ? '4.2 V' : '3.7 V'} s={1.25 * Math.min(1.05, p(4 + i * 8))} />
				{i < 2 ? <><path d={`M ${390 + i * 460 + 59} 66 V 30 H ${390 + (i + 1) * 460 - 59} V 66`} fill="none" stroke="#33413B" strokeWidth={12} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - tween(f, 20 + i * 8, 44 + i * 8)} opacity={f > 20 ? 1 : 0} /><Txt x={390 + i * 460 + 230} y={290} size={90} color={BLUE} o={appear(f, cue('Add'))}>+</Txt></> : null}</g>)}
			<g transform={`translate(150 90) scale(${p(cue('three S'))})`}><circle r={78} fill={topic.accent} /><Txt x={0} y={26} size={76} color="white">3S</Txt></g>
			<g transform={`translate(480 545) scale(${p(nom)})`}><rect x={-370} y={-66} width={740} height={132} rx={26} fill="white" stroke={topic.accent} strokeWidth={6} /><Txt x={0} y={20} size={56}>3 × 3.7 = <tspan fill={BLUE}>11.1 V</tspan> nominal</Txt></g>
			<g transform={`translate(1240 545) scale(${p(full)})`}><rect x={-340} y={-66} width={680} height={132} rx={26} fill="white" stroke={colors.good} strokeWidth={6} /><Txt x={0} y={20} size={56}>3 × 4.2 = <tspan fill={BLUE}>12.6 V</tspan> full</Txt></g>
		</Stage>
	);
};

/* capacity and energy */
export const EnergyWh: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = says(lessonJson, '12-02/EnergyWh', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const box = (x: number, y: number, w: number, big: string, small: string, s: number, col: string = BLUE) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2} y={-105} width={w} height={210} rx={30} fill="white" stroke={topic.accent} strokeWidth={6} /><Txt x={0} y={14} size={76} color={col}>{big}</Txt><Txt x={0} y={74} size={42} w={600} color={colors.muted}>{small}</Txt></g>;
	if (beat === 0) {
		const a = cue('Two thousand');
		const b = cue('two point two');
		return (
			<Stage>
				<Battery x={820} y={130} s={1.6} />
				{box(480, 430, 600, '2200 mAh', 'milliamp hours', p(a))}
				<Arr x1={800} y1={430} x2={930} y2={430} p={tween(f, b - 16, b - 2)} color={topic.accent} w={16} /><Txt x={862} y={394} size={42} o={appear(f, b - 12)}>÷ 1000</Txt>
				{box(1250, 430, 560, '2.2 Ah', 'amp hours', p(b))}
				<Txt x={850} y={606} size={48} color={topic.accent} o={appear(f, 8)}>Capacity: how much charge it holds</Txt>
			</Stage>
		);
	}
	const e = cue('twenty-four');
	const m = [cue('more flight'), cue('more weight'), cue('a bigger')];
	const t: [string, string][] = [['⏱️', 'more flight time'], ['⚖️', 'more weight'], ['🔥', 'a bigger fire']];
	return (
		<Stage>
			{box(260, 150, 400, '11.1 V', 'voltage', p(cue('eleven')))}<Txt x={510} y={170} size={90} o={appear(f, cue('times two'))}>×</Txt>
			{box(760, 150, 400, '2.2 Ah', 'capacity', p(cue('times two')))}<Txt x={1015} y={170} size={90} o={appear(f, e - 4)}>=</Txt>
			{box(1360, 150, 580, '24.4 Wh', 'energy, watt hours', p(e), colors.good)}
			{t.map(([em, tx], i) => <g key={tx} transform={`translate(${300 + i * 550} 450) scale(${p(m[i])})`}><rect x={-245} y={-120} width={490} height={260} rx={30} fill={i === 2 ? '#FBE4DA' : topic.soft} /><Em x={0} y={-26} size={130}>{em}</Em><Txt x={0} y={108} size={48} color={i === 2 ? colors.bad : colors.ink}>{tx}</Txt></g>)}
		</Stage>
	);
};

/* inside a cell: damage and thermal runaway */
export const ThermalRunaway: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = says(lessonJson, '12-02/ThermalRunaway', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	if (beat === 0) {
		const sep = cue('A separator');
		const c = [cue('A fall'), cue('a nail'), cue('overcharging'), cue('or running')];
		const t: [string, string][] = [['💥', 'a fall'], ['🔩', 'a nail'], ['🔌', 'too full'], ['🪫', 'too low']];
		const layer = (y: number, fill: string, label: string, a: number) => <g key={y} opacity={appear(f, a)}><rect x={120} y={y} width={920} height={62} rx={8} fill={fill} stroke="#24446F" strokeWidth={4} /><Txt x={1080} y={y + 46} size={44} anchor="start">{label}</Txt></g>;
		const hurt = tween(f, c[0], c[0] + 12);
		return (
			<Stage>
				<Txt x={580} y={52} size={46} color={topic.accent}>One cell, cut open</Txt>
				{layer(86, '#C98B4E', 'positive layer', 6)}{layer(160, '#F7F2E8', 'separator', sep)}{layer(234, '#6D7B84', 'negative layer', 12)}
				{hurt > 0 ? <path d="M 560 92 l 34 48 l -40 34 l 44 44 l -26 66" fill="none" stroke={colors.bad} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - hurt} /> : null}
				{t.map(([e, x], i) => <g key={x} transform={`translate(${230 + i * 413} 460) scale(${p(c[i])})`}><rect x={-185} y={-115} width={370} height={240} rx={28} fill="white" stroke={colors.bad} strokeWidth={6} /><Em x={0} y={-26} size={110}>{e}</Em><Txt x={0} y={96} size={48}>{x}</Txt></g>)}
			</Stage>
		);
	}
	const short = cue('short-circuits');
	const heat = cue('It heats');
	const fast = cue('and the heat');
	const name = cue('thermal runaway');
	const gas = cue('releases gas');
	const burn = cue('burns');
	const steps: [string, number][] = [['Short circuit inside', short], ['The cell heats up', heat], ['Reaction gets faster', fast]];
	const spin = f >= fast ? tween(f, fast + 10, fast + 40) : 0;
	const hot = tween(f, heat, burn);
	const fl = p(burn);
	return (
		<Stage>
			{steps.map(([t, a], i) => <g key={t} transform={`translate(330 ${90 + i * 180}) scale(${p(a)})`}><rect x={-300} y={-56} width={600} height={112} rx={24} fill="white" stroke={colors.bad} strokeWidth={6} /><Txt x={0} y={17} size={50}>{t}</Txt></g>)}
			<Arr x1={330} y1={150} x2={330} y2={210} p={tween(f, heat - 10, heat)} color={colors.bad} w={12} /><Arr x1={330} y1={330} x2={330} y2={390} p={tween(f, fast - 10, fast)} color={colors.bad} w={12} />
			{spin > 0 ? <><path d="M 634 450 H 740 V 270 H 660" fill="none" stroke={colors.bad} strokeWidth={12} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - spin} />{spin > 0.95 ? <path d="M 664 248 L 632 270 L 664 292 Z" fill={colors.bad} /> : null}<Txt x={850} y={372} size={40} color={colors.bad} o={spin}>more heat</Txt></> : null}
			<circle cx={1230} cy={330} r={210 + Math.sin(f / 5) * 8} fill="#F2541B" opacity={0.28 * hot} />
			<Battery x={1230} y={340} s={1.7} xray={1} bad={tween(f, short, short + 14)} puff={0.6 * tween(f, gas - 10, gas + 24)} wires={false} />
			{f >= gas ? <Smoke x={1230} y={240} f={f} s={1.2} /> : null}
			{fl > 0.02 ? <><Flame x={1230} y={290} s={1.7 * fl} f={f} /><Flame x={1120} y={300} s={1.1 * fl} f={f + 8} /><Flame x={1340} y={300} s={1.1 * fl} f={f + 15} /></> : null}
			<Pill x={1230} y={590} text="Thermal runaway" size={66} bg={colors.bad} color="white" stroke="white" s={p(name)} />
		</Stage>
	);
};

/* good or puffed */
export const GoodPuffed: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = says(lessonJson, '12-02/GoodPuffed', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const inside = cue('gas inside');
	const puff = tween(f, 4, inside);
	const fin = cue('A puffed battery');
	const put = cue('Put it');
	const away = tween(f, put + 8, put + 40);
	const gone = tween(f, fin - 6, fin + 10);
	const x = 0.8 * tween(f, inside - 4, inside + 12) * (1 - gone);
	const px = mix(mix(1180, 700, gone), 1390, away);
	return (
		<Stage>
			<g opacity={1 - gone}><Battery x={390} y={320} s={1.35} /><Txt x={390} y={500} size={50} color={colors.good}>Flat and firm</Txt><Mark x={390} y={150} ok s={p(8)} r={52} /></g>
			<g opacity={1 - tween(f, put + 38, put + 44)}>
				<Battery x={px} y={mix(320, 344, away) - Math.sin(away * Math.PI) * 120} s={mix(1.45, 0.52, away)} puff={puff} xray={x} bad={x > 0.1 ? 0.7 : 0} rot={away * 70} wires={away < 0.3} />
				{x > 0.05 ? Array.from({length: 12}).map((_, k) => { const t = (f / 50 + k * 0.17) % 1; return <circle key={k} cx={1180 + Math.cos(k * 2.4) * t * 130} cy={320 + Math.sin(k * 2.4) * t * 90} r={13} fill="#FFF3B0" stroke="#B07A06" strokeWidth={4} opacity={(1 - t) * x} />; }) : null}
			</g>
			<Txt x={1180} y={540} size={50} color={colors.bad} o={appear(f, inside) * (1 - gone)}>gas from damaged cells</Txt>
			<g transform={`translate(${mix(1180, 700, gone)} 90) scale(${p(cue('We call'))})`}><rect x={-160} y={-48} width={320} height={96} rx={24} fill={colors.bad} /><text y={22} fontSize={62} fontWeight={800} fill="white" textAnchor="middle">PUFFED</text></g>
			<Txt x={600} y={570} size={64} color={colors.bad} o={gone}>Puffed = finished</Txt>
			<g transform={`translate(1230 130) scale(${p(cue('Do not charge'))})`}><Em x={-60} y={0} size={110}>🔌</Em><Mark x={-22} y={38} ok={false} r={32} s={1} /><Txt x={35} y={15} size={48} anchor="start">Do not charge</Txt></g>
			<g transform={`translate(1230 290) scale(${p(cue('Do not fly')) * (1 - tween(f, put - 8, put))})`}><DroneTop x={-60} y={0} s={0.27} f={f} /><Mark x={-22} y={38} ok={false} r={32} s={1} /><Txt x={35} y={15} size={48} anchor="start">Do not fly</Txt></g>
			<g transform={`translate(1390 590) scale(${p(put)})`}><SandBucket x={0} y={0} s={1.25} /></g>
			<Mark x={1560} y={400} ok r={48} s={p(put + 46)} />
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
			<g transform={`translate(0 ${mix(60, p ? 82 : 128, tween(f, at(0), at(0) + 24)) - 34}) rotate(${p * 5})`}><rect x={-220} y={-2} width={440} height={34} rx={4} fill="#F3D27A" stroke="#A97F1E" strokeWidth={4} />{Array.from({length: 20}).map((_, i) => <path key={i} d={`M ${-205 + i * 21.5} 30 v ${i % 5 ? -10 : -18}`} stroke="#7A5A10" strokeWidth={4} />)}</g>
			<Txt x={18} y={250} size={46} color={ok ? colors.good : colors.bad}>{ok ? 'Flat' : 'Swollen: stop'}</Txt>
			<Mark x={ok ? -72 : -165} y={235} ok={ok} r={30} />
		</g>
	);
	return <Stage w={1000} h={280}>{one(250, 0, true, appear(f, 26))}{one(745, sw, false, appear(f, at(1) - 8))}</Stage>;
};

/* quiz */
export const SwollenBattery: Visual = ({beatFrame: f, beats, cues}) => {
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

export const visuals = {LabelEnergy, CellVoltage, EnergyWh, ThermalRunaway, GoodPuffed, FiveChecks, ChargeStation, BatteryFire, PhoneEdge, SwollenBattery};
