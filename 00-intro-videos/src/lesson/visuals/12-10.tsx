import React from 'react';
import {random, useVideoConfig} from 'remotion';
import {colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import lesson from '../../lessons/12-10.json';
import {Arr, BLUE, Controller, DroneSide, DroneTop, Em, Mark, Person, Pill, Prop, Stage, Txt, YEL, linear, mix, tween} from './12-01';
import {CamArt, FcArt, RxArt, Waves, cuesFor} from './12-06';

/*
 * 12.10 FPV and other drones. Reusable:
 *   PlaneTop    fixed wing from above, nose up, about 420 wide; lift = four extra propellers (VTOL)
 *   FpvQuad     small open X quad from above     Goggles   FPV goggles, about 200 wide
 *   ModePanel   stick + drone from behind + tilt reading, for Angle or Acro
 */

const DARK = '#33413B';
const RUST = '#C2560C';

export const PlaneTop: React.FC<{x: number; y: number; s?: number; rot?: number; f: number; lift?: boolean; liftOn?: number}> = ({x, y, s = 1, rot = 0, f, lift, liftOn = 1}) => {
	const topic = useTopic();
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
			<path d="M -210 -20 Q -205 -46 -180 -46 H 180 Q 205 -46 210 -20 L 206 14 H -206 Z" fill={topic.accent} stroke={DARK} strokeWidth={7} strokeLinejoin="round" />
			<path d="M -80 142 H 80 L 72 176 H -72 Z" fill={topic.accent} stroke={DARK} strokeWidth={7} strokeLinejoin="round" />
			<path d="M 0 -150 Q 34 -130 32 -60 L 16 172 H -16 L -32 -60 Q -34 -130 0 -150 Z" fill="#F4F7F5" stroke={DARK} strokeWidth={7} />
			<circle cy={-96} r={12} fill="#16211C" stroke="#9FC3E8" strokeWidth={4} />
			<g transform="translate(0 186)"><ellipse rx={54 * (0.4 + 0.6 * Math.abs(Math.cos(f * 0.9)))} ry={7} fill="#4F6C66" /></g>
			{lift ? [[-118, -120], [118, -120], [-118, 92], [118, 92]].map(([px, py], i) => <g key={i}>{i < 2 ? <line x1={px} x2={px} y1={-120} y2={92} stroke={DARK} strokeWidth={14} strokeLinecap="round" /> : null}<g transform={`translate(${px} ${py})`}><circle r={16} fill={DARK} /><Prop angle={f * 33 * liftOn + i * 40} r={62} still={liftOn < 0.5} /></g></g>) : null}
		</g>
	);
};

export const FpvQuad: React.FC<{x: number; y: number; s?: number; rot?: number; f: number; duct?: boolean}> = ({x, y, s = 1, rot = 0, f, duct}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		{[[-100, -90], [100, -90], [-100, 90], [100, 90]].map(([px, py], i) => <g key={i}><line x1={0} y1={0} x2={px} y2={py} stroke={DARK} strokeWidth={24} strokeLinecap="round" /><g transform={`translate(${px} ${py})`}>{duct ? <circle r={84} fill="none" stroke={BLUE} strokeWidth={15} /> : null}<circle r={22} fill="#8A9891" stroke={DARK} strokeWidth={5} /><Prop r={76} angle={(i % 3 ? -1 : 1) * f * 37 + i * 30} color={duct ? '#6F8F88' : '#D9771A'} /></g></g>)}
		<rect x={-30} y={-74} width={60} height={148} rx={16} fill="#4B5C54" stroke={DARK} strokeWidth={6} /><rect x={-22} y={-22} width={44} height={74} rx={8} fill="#3E6FB8" /><circle cy={-66} r={15} fill="#16211C" stroke="#9FC3E8" strokeWidth={5} />
	</g>
);

export const Goggles: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -92 -10 Q -130 -60 -60 -84 H 60 Q 130 -60 92 -10" fill="none" stroke="#5E6E66" strokeWidth={16} />
		<rect x={-104} y={-52} width={208} height={112} rx={30} fill="#28332E" stroke="#111A15" strokeWidth={6} /><rect x={-82} y={-32} width={164} height={72} rx={14} fill="#BFE3F7" />{children}
		<path d="M 70 -52 L 84 -96 M 40 -52 L 44 -96" stroke="#28332E" strokeWidth={9} strokeLinecap="round" />
	</g>
);

/** What the camera sees: a gate on a field. */
const View: React.FC<{x: number; y: number; w: number; h: number; id: string; shift?: number; children?: React.ReactNode}> = ({x, y, w, h, id, shift = 0, children}) => (
	<g transform={`translate(${x} ${y})`}>
		<defs><clipPath id={`vw-${id}`}><rect width={w} height={h} rx={16} /></clipPath></defs>
		<g clipPath={`url(#vw-${id})`}><rect width={w} height={h} fill="#BFE0F2" /><rect y={h * 0.55} width={w} height={h * 0.45} fill="#A9C98A" /><rect x={w * 0.3 + shift} y={h * 0.28} width={w * 0.34} height={h * 0.5} fill="none" stroke="#D9771A" strokeWidth={h * 0.06} />{children}</g>
		<rect width={w} height={h} rx={16} fill="none" stroke="#28332E" strokeWidth={9} />
	</g>
);

/* ------------------------------ hook ------------------------------ */

export const LateVideo: Visual = ({beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-10/LateVideo', 0, beats);
	const {fps} = useVideoConfig();
	const fly = c('Now a drone');
	const late = c('its video');
	const far = c('How far');
	const x = 110 + ((Math.max(0, f - fly) * 7) % 620);
	const o = tween(f, fly - 4, fly + 8);
	return (
		<Stage w={760} h={460}>
			<rect width={760} height={450} rx={26} fill="#D9EDF9" /><path d="M 0 390 H 760 V 424 Q 760 450 734 450 H 26 Q 0 450 0 424 Z" fill="#B7CDA0" />
			{f < fly + 6 ? <g opacity={1 - tween(f, fly - 6, fly + 4)}><rect x={90} y={120} width={580} height={190} rx={20} fill="#1E2420" /><text x={380} y={235} fontSize={58} fontWeight={700} textAnchor="middle" fill="#8EC5FF" fontFamily="Ubuntu Mono, monospace">0.030 s = 30 ms</text></g> : null}
			<g opacity={o}>
				{f > late - 4 ? <g opacity={0.35 * tween(f, late, late + 10)}><DroneSide x={Math.max(110, x - 90)} y={210} s={0.6} f={f} tilt={14} /></g> : null}
				<DroneSide x={x} y={210} s={0.6} f={f} tilt={14} />
				<Pill x={380} y={60} text="20 metres per second" size={44} />
				{f > late ? <Txt x={380} y={345} size={42} color={RUST} o={tween(f, late, late + 10)}>pale drone = the late picture</Txt> : null}
			</g>
			<g transform={`translate(690 200) scale(${pop(f, fps, far)})`}><circle r={46} fill={YEL} stroke="#B07A06" strokeWidth={5} /><text y={22} fontSize={64} fontWeight={800} textAnchor="middle" fill={colors.ink}>?</text></g>
		</Stage>
	);
};

/* ------------------------------ five kinds ------------------------------ */

const KIND: {name: string; good: [string, string]; bad: [string, string]}[] = [
	{name: 'Camera drone', good: ['Holds its position', 'holds its position'], bad: ['Not for racing', 'not made for']},
	{name: 'FPV quad', good: ['Fast, turns quickly', 'fast and'], bad: ['Pilot corrects all the time', 'so the pilot']},
	{name: 'Fixed wing', good: ['Flies for longer', 'so it can'], bad: ['Cannot hover', 'cannot hover']},
	{name: 'VTOL', good: ['Lifts like a quad, cruises', 'It takes off'], bad: ['Costs more', 'costs more']},
	{name: 'Trainer drone', good: ['Light, good indoors', 'good indoors'], bad: ['Not in wind', 'not in wind']},
];

export const Kinds: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-10/Kinds', beat, beats);
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const k = KIND[beat];
	const take = beat === 3 ? tween(f, c('It takes off'), c('and cruises') - 4) : 0;
	const cruise = beat === 3 ? linear(f, c('and cruises'), c('and cruises') + 12) : beat === 2 ? 1 : 0;
	const since = beat === 3 ? Math.max(0, f - c('and cruises')) : f;
	const scroll = cruise * since * 9;
	const wob = Math.sin(f / 9);
	return (
		<Stage>
			<defs><clipPath id="kinds"><rect x={20} y={10} width={860} height={510} rx={30} /></clipPath></defs>
			<g clipPath="url(#kinds)">
				<rect x={20} y={10} width={860} height={510} fill={beat === 4 ? '#EFE5D2' : '#CFE3AC'} />
				{beat === 4 ? <g stroke="#DCCDB0" strokeWidth={5}>{Array.from({length: 10}).map((_, i) => <path key={i} d={`M ${20 + i * 100} 10 V 520 M 20 ${10 + i * 100} H 880`} />)}</g>
					: <g fill="#B9D28E">{Array.from({length: 9}).map((_, i) => <rect key={i} x={20} y={-80 + ((i * 160 + scroll) % 720)} width={860} height={26} />)}<rect x={120} y={-160 + (scroll % 900)} width={110} height={110} rx={12} /><rect x={690} y={-160 + ((scroll + 450) % 900)} width={90} height={150} rx={12} /></g>}
				{beat === 0 ? <><DroneTop x={450} y={280} s={0.8} f={f} /><Em x={770} y={85} size={90}>🛰️</Em><path d="M 720 120 L 530 220" stroke={BLUE} strokeWidth={7} strokeDasharray="16 14" strokeDashoffset={-f * 2} opacity={tween(f, c('uses G'), c('uses G') + 8)} /><circle cx={450} cy={280} r={215} fill="none" stroke={BLUE} strokeWidth={8} strokeDasharray="26 18" opacity={tween(f, c('It holds'), c('It holds') + 10)} /><Txt x={640} y={82} size={48} color={BLUE} o={tween(f, c('uses G'), c('uses G') + 8)}>GPS</Txt></> : null}
				{beat === 1 ? <FpvQuad x={450 + Math.sin(f / 17) * 250} y={270 + Math.sin(f / 8.5) * 120} s={0.8} rot={Math.cos(f / 17) * 90} f={f} /> : null}
				{beat === 2 ? <PlaneTop x={450 + Math.sin(f / 30) * 50} y={260} s={1.05} f={f} /> : null}
				{beat === 3 ? <><ellipse cx={450 + take * 60} cy={290 + take * 80} rx={150} ry={110} fill="#1F2A24" opacity={0.16} /><PlaneTop x={450} y={260} s={mix(0.72, 1, take)} f={f} lift liftOn={cruise > 0.5 ? 0 : take > 0.02 ? 1 : 0} /></> : null}
				{beat === 4 ? <DroneTop x={450 + wob * 12} y={265} s={0.62} f={f} guards /> : null}
			</g>
			<Txt x={930} y={90} size={74} anchor="start" color={topic.accent}>{k.name}</Txt>
			{beat === 3 ? <Txt x={930} y={146} size={38} anchor="start" color={colors.muted} o={tween(f, c('means'), c('means') + 8)}>vertical take-off and landing</Txt> : null}
			<g opacity={tween(f, c(k.good[1]) - 4, c(k.good[1]) + 8)}><Mark x={966} y={240} ok r={38} s={pop(f, fps, c(k.good[1]))} /><Txt x={1024} y={256} size={48} anchor="start">{k.good[0]}</Txt></g>
			<g opacity={tween(f, c(k.bad[1]) - 4, c(k.bad[1]) + 8)}><Mark x={966} y={370} ok={false} r={38} s={pop(f, fps, c(k.bad[1]))} /><Txt x={1024} y={386} size={48} anchor="start">{k.bad[0]}</Txt></g>
			{KIND.map((q, i) => <g key={q.name} transform={`translate(${186 + i * 332} 590)`}><rect x={-156} y={-36} width={312} height={72} rx={20} fill={i === beat ? topic.accent : i < beat ? topic.soft : 'white'} stroke={i <= beat ? topic.accent : colors.line} strokeWidth={4} /><text y={14} fontSize={40} fontWeight={800} textAnchor="middle" fill={i === beat ? 'white' : i < beat ? topic.accent : '#A79F8D'}>{q.name}</text></g>)}
		</Stage>
	);
};

/* ------------------------------ two links ------------------------------ */

const Node: React.FC<{x: number; y: number; t: string; s: number; col: string; dim?: number; children: React.ReactNode}> = ({x, y, t, s, col, dim = 0, children}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - dim * 0.6}><rect x={-150} y={-100} width={300} height={200} rx={26} fill="white" stroke={col} strokeWidth={6} /><g transform="translate(0 -22)">{children}</g><text y={82} fontSize={34} fontWeight={800} textAnchor="middle" fill={col}>{t}</text></g>
);

export const TwoLinks: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-10/TwoLinks', beat, beats);
	const {fps} = useVideoConfig();
	if (beat === 2) {
		const d = c('Digital');
		const fade = tween(f, c('fades to noise'), c('fades to noise') + 24);
		const frz = c('it can freeze');
		const sh = (g: number) => Math.sin(g / 14) * 90;
		return (
			<Stage>
				<Txt x={420} y={50} size={56} color={RUST}>Analog</Txt><Txt x={1280} y={50} size={56} color={BLUE} o={tween(f, d - 6, d + 4)}>Digital</Txt>
				<View x={60} y={80} w={720} h={400} id="an" shift={sh(f)}><rect width={720} height={400} fill="#D8D8C8" opacity={0.3} />{Array.from({length: 520}).map((_, i) => random(`n${i}`) < 0.1 + 0.9 * fade ? <rect key={i} x={Math.floor(random(`x${i}-${Math.floor(f / 3)}`) * 72) * 10} y={Math.floor(random(`y${i}-${Math.floor(f / 3)}`) * 40) * 10} width={26} height={9} fill={i % 2 ? '#222' : '#EEE'} opacity={0.55} /> : null)}</View>
				<g opacity={tween(f, d - 6, d + 6)}><View x={920} y={80} w={720} h={400} id="di" shift={sh(Math.min(f, frz))} />{f > frz ? <Pill x={1280} y={150} text="frozen" size={48} color={colors.bad} s={pop(f, fps, frz)} /> : null}</g>
				<Txt x={420} y={545} size={46}>lower quality</Txt><Txt x={420} y={605} size={46} color={RUST} o={fade}>fades to noise</Txt>
				<Txt x={1280} y={545} size={46} o={tween(f, c('is sharper'), c('is sharper') + 8)}>sharper, costs more</Txt><Txt x={1280} y={605} size={46} color={RUST} o={tween(f, frz, frz + 8)}>can freeze</Txt>
			</Stage>
		);
	}
	const v = beat === 0 ? [c('The camera feeds'), c('video transmitter'), c('Its antenna'), c('to goggles')] : [-99, -99, -99, -99];
	const r = beat === 1 ? [c('radio'), c('receiver'), c('flight controller')] : [1e6, 1e6, 1e6];
	const cut = beat === 1 ? tween(f, c('One link can'), c('One link can') + 12) : 0;
	const dot = (x1: number, x2: number, y: number, from: number, col: string) => f > from + 14 ? [0, 1, 2].map((i) => <circle key={i} cx={mix(x1, x2, (f / 50 + i / 3) % 1)} cy={y} r={12} fill={col} />) : null;
	return (
		<Stage>
			<g opacity={beat === 1 ? 0.55 + 0.45 * cut : 1}>
				<Txt x={40} y={40} size={44} anchor="start" color={BLUE}>Video link</Txt>
				<Node x={180} y={165} t="camera" s={pop(f, fps, v[0])} col={BLUE}><g transform="scale(2)"><CamArt /></g></Node>
				<Node x={620} y={165} t="VTX" s={pop(f, fps, v[1])} col={BLUE}><rect x={-56} y={-34} width={112} height={72} rx={10} fill="#2F8F5B" stroke="#1C5E3A" strokeWidth={5} /><rect x={-24} y={-16} width={48} height={36} rx={5} fill="#111" /></Node>
				<Node x={1060} y={165} t="antenna" s={pop(f, fps, v[2])} col={BLUE}><path d="M 0 50 V -10" stroke={DARK} strokeWidth={12} strokeLinecap="round" /><ellipse cy={-22} rx={34} ry={20} fill={RUST} /></Node>
				<Node x={1510} y={165} t="goggles / screen" s={pop(f, fps, v[3])} col={BLUE}><Goggles x={0} y={14} s={0.7} /></Node>
				<Arr x1={330} y1={165} x2={468} y2={165} p={tween(f, v[1], v[1] + 12)} color={BLUE} /><Arr x1={770} y1={165} x2={908} y2={165} p={tween(f, v[2], v[2] + 12)} color={BLUE} />
				{f > v[3] ? <Waves x={1205} y={165} dir={0} f={f} reach={110} color={BLUE} /> : null}
				{dot(335, 440, 165, v[1], YEL)}{dot(775, 880, 165, v[2], YEL)}
			</g>
			<line x1={40} x2={1660} y1={318} y2={318} stroke={colors.line} strokeWidth={5} />
			{beat === 1 ? <g>
				<Txt x={40} y={378} size={44} anchor="start" color={RUST}>Control link</Txt>
				<Node x={300} y={510} t="radio" s={pop(f, fps, r[0])} col={RUST} dim={cut}><Controller x={0} y={10} s={0.33} left={[0, 0]} right={[Math.sin(f / 9), 0]} /></Node>
				<Node x={850} y={510} t="receiver" s={pop(f, fps, r[1])} col={RUST} dim={cut}><g transform="scale(1.5)"><RxArt /></g></Node>
				<Node x={1400} y={510} t="flight controller" s={pop(f, fps, r[2])} col={RUST} dim={cut}><g transform="scale(1.2)"><FcArt /></g></Node>
				{f > r[1] && cut < 0.5 ? <Waves x={460} y={510} dir={0} f={f} reach={190} color={RUST} /> : null}
				<Arr x1={1005} y1={510} x2={1240} y2={510} p={tween(f, r[2], r[2] + 12)} color={RUST} o={1 - cut * 0.6} />
				{cut > 0 ? <><Mark x={575} y={510} ok={false} r={50} s={pop(f, fps, c('One link can'))} /><Mark x={1290} y={165} ok r={46} s={pop(f, fps, c('while the other'))} /></> : null}
			</g> : <Txt x={850} y={490} size={52} color={BLUE} o={tween(f, v[3] + 8, v[3] + 18)}>drone → pilot, by radio</Txt>}
		</Stage>
	);
};

/* ------------------------------ latency ------------------------------ */

export const LatencySum: Visual = ({beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-10/LatencySum', 0, beats);
	const {fps} = useVideoConfig();
	const a = c('Twenty times');
	const go = tween(f, a, c('zero point six'));
	const end = c('The pilot sees');
	const X = (m: number) => 340 + (m / 0.6) * 940;
	const line = (y: number, q: string, t: string, col = colors.ink, size = 56) => <Txt x={850} y={y} size={size} color={col} o={tween(f, c(q) - 2, c(q) + 8)}>{t}</Txt>;
	return (
		<Stage>
			{line(60, 'Distance is', 'distance = speed × time')}
			{line(136, 'Thirty mill', '30 ms = 0.03 s', BLUE)}
			{line(218, 'Twenty times', '20 × 0.03 = 0.6 m', BLUE, 68)}
			<g opacity={0.4}><DroneSide x={X(0)} y={400} s={0.75} f={f} tilt={14} /></g>
			<DroneSide x={X(0.6 * go)} y={400} s={0.75} f={f} tilt={14} />
			<line x1={X(0)} x2={X(0.6)} y1={510} y2={510} stroke={colors.ink} strokeWidth={7} />
			{[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((m) => <g key={m}><line x1={X(m)} x2={X(m)} y1={494} y2={526} stroke={colors.ink} strokeWidth={6} /><Txt x={X(m)} y={566} size={36} color={m === 0.6 && go > 0.95 ? BLUE : colors.muted}>{m === 0.6 ? '0.6 m' : m.toFixed(1)}</Txt></g>)}
			<Pill x={X(0)} y={612} text="what the pilot sees" size={40} color={RUST} s={pop(f, fps, end)} /><Pill x={X(0.6)} y={612} text="where the drone is" size={40} color={colors.good} s={pop(f, fps, c('not where'))} />
		</Stage>
	);
};

/* ------------------------------ angle against acro ------------------------------ */

export const ModePanel: React.FC<{x: number; acro?: boolean; stick: number; tilt: number; f: number; o?: number; note?: string}> = ({x, acro, stick, tilt, f, o = 1, note}) => {
	const col = acro ? RUST : colors.good;
	return (
		<g transform={`translate(${x} 0)`} opacity={o}>
			<rect x={0} y={8} width={820} height={520} rx={28} fill="#E3F0F8" stroke={col} strokeWidth={7} />
			<Txt x={36} y={70} size={52} anchor="start" color={col}>{acro ? 'Acro (rate) mode' : 'Angle mode'}</Txt>
			<line x1={300} x2={790} y1={270} y2={270} stroke={colors.muted} strokeWidth={5} strokeDasharray="18 14" />
			<DroneSide x={550} y={270} s={1.05} f={f} view="back" tilt={tilt} />
			<Txt x={550} y={480} size={58} color={Math.round(tilt) ? col : colors.ink}>{`tilt ${Math.round(tilt)}°`}</Txt>
			<g transform="translate(150 280)"><circle r={106} fill="#28332E" /><line x1={-78} x2={78} y1={0} y2={0} stroke="#5E6E66" strokeWidth={8} /><line x1={0} y1={0} x2={stick * 54} y2={0} stroke="#93A29B" strokeWidth={30} strokeLinecap="round" /><circle cx={stick * 54} r={42} fill={Math.abs(stick) > 0.1 ? YEL : '#D8DFDB'} stroke="white" strokeWidth={6} /></g>
			<Txt x={150} y={446} size={38} color={colors.muted}>{Math.abs(stick) > 0.1 ? (stick > 0 ? 'stick right' : 'stick left') : 'stick centred'}</Txt>
			{note ? <Txt x={410} y={590} size={48} color={col}>{note}</Txt> : null}
		</g>
	);
};
const hold = (f: number, a: number, b: number) => tween(f, a, a + 6) - tween(f, b - 6, b);

export const AngleAcro: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-10/AngleAcro', beat, beats);
	const D = beats[beat].dur;
	const a = beat === 2 ? c('The same stick') : c('the stick sets');
	const b = beat === 2 ? c('then centred') : c('Centre the stick');
	const back = beat === 2 ? c('until the pilot') : 1e6;
	const bk1 = Math.min(back + 40, D - 6);
	const s = hold(f, a, b + 6);
	const s2 = beat === 2 ? -hold(f, back, bk1) : 0;
	const angT = 30 * tween(f, a + 2, a + 16) * (1 - tween(f, b + 4, b + 24));
	const acrT = 40 * (linear(f, a + 3, b + 3) - (beat === 2 ? linear(f, back + 3, bk1 - 3) : 0));
	const cen = f > b + 6;
	return (
		<Stage>
			<ModePanel x={10} stick={beat === 1 ? 0 : s} tilt={beat === 1 ? 0 : angT} f={f} o={beat === 1 ? 0.3 : 1} note={beat === 1 ? undefined : cen ? 'centred: goes level' : f > a ? 'stick = tilt angle' : undefined} />
			<ModePanel x={870} acro stick={beat === 0 ? 0 : s + s2} tilt={beat === 0 ? 0 : acrT} f={f} o={beat === 0 ? 0.3 : 1} note={beat === 0 ? undefined : beat === 2 && f > back ? 'push the other way' : cen ? 'centred: keeps its tilt' : f > a ? 'stick = rotation speed' : undefined} />
		</Stage>
	);
};

/* ------------------------------ sizes and uses ------------------------------ */

export const Sizes: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-10/Sizes', beat, beats);
	const {fps} = useVideoConfig();
	if (beat === 1) {
		const it: [string, string, string][] = [['🏁', 'Racing', 'for racing'], ['🎬', 'Film', 'for film'], ['🔍', 'Inspection', 'to inspect']];
		return (
			<Stage>
				{it.map(([e, t, q], i) => <g key={t} transform={`translate(${310 + i * 540} 260) scale(${pop(f, fps, c(q))})`}><rect x={-240} y={-210} width={480} height={420} rx={34} fill="white" stroke={BLUE} strokeWidth={6} /><Em x={0} y={-50} size={170}>{e}</Em><text y={110} fontSize={58} fontWeight={800} textAnchor="middle" fill={BLUE}>{t}</text>{i === 2 ? <text y={168} fontSize={38} fontWeight={700} textAnchor="middle" fill={colors.ink}>roofs, bridges, tanks</text> : null}</g>)}
				<FpvQuad x={linear(f, 0, beats[1].dur) * 1500 + 100} y={560 + Math.sin(f / 9) * 14} s={0.3} rot={90} f={f} />
			</Stage>
		);
	}
	const at = [c('A whoop'), c('A three-inch'), c('A five-inch')];
	const bad = c('it can injure');
	const now = at.filter((q) => f >= q).length - 1;
	const rows: [string, string, number, number][] = [['Whoop', 'tiny, ducted, indoors', 0.42, 270], ['3-inch', '3 in = 7.6 cm', 0.72, 790], ['5-inch', '5 in = 12.7 cm', 1.2, 1370]];
	return (
		<Stage>
			{rows.map(([n, d, s, x], i) => <g key={n} opacity={tween(f, at[i] - 6, at[i] + 6)}>
				<ellipse cx={x} cy={270} rx={i === 2 ? 285 : 225} ry={245} fill={i === now ? '#D7E8F6' : '#EFE8D8'} />
				<g transform={`translate(${x} 270) scale(${pop(f, fps, at[i])})`}><FpvQuad x={0} y={0} s={s} f={f} duct={i === 0} /></g>
				{i ? <g><path d={`M ${x - 100 * s - 76 * s} ${270 - 90 * s} H ${x - 100 * s + 76 * s}`} stroke={BLUE} strokeWidth={9} /><path d={`M ${x - 176 * s} ${270 - 90 * s - 16} v 32 M ${x - 24 * s} ${270 - 90 * s - 16} v 32`} stroke={BLUE} strokeWidth={7} /></g> : null}
				<Txt x={x} y={568} size={58} color={i === 2 && f > bad ? colors.bad : BLUE}>{n}</Txt><Txt x={x} y={618} size={40}>{d}</Txt>
			</g>)}
			<Pill x={1370} y={30} text="⚠️ fast, can injure badly" size={42} color={colors.bad} s={pop(f, fps, bad)} />
		</Stage>
	);
};

/* ------------------------------ rules ------------------------------ */

export const Rules: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-10/Rules', beat, beats);
	const {fps} = useVideoConfig();
	const topic = useTopic();
	if (beat === 0) {
		const ob = c('an observer');
		const see = c('watches the drone');
		const talk = c('can always');
		const no = c('FPV is not');
		const away = tween(f, no, no + 50);
		const dx = mix(1050 + Math.sin(f / 24) * 40, 1402, away);
		const dy = mix(170, 390, away * away);
		return (
			<Stage>
				<rect x={20} y={10} width={1660} height={610} rx={30} fill="#D9EDF9" /><path d="M 20 520 H 1680 V 590 Q 1680 620 1650 620 H 50 Q 20 620 20 590 Z" fill="#B7CDA0" />
				<Person x={250} y={575} s={1.25} view="side" shirt="#1F6FB2" armL={[45, 50]} armR={[45, 50]} hold={<Controller x={74} y={-190} s={0.16} />} />
				<rect x={258} y={214} width={62} height={46} rx={12} fill="#28332E" /><path d="M 212 234 H 262" stroke="#28332E" strokeWidth={14} />
				<Txt x={240} y={150} size={42} color={topic.accent}>pilot: goggles</Txt>
				<g opacity={tween(f, ob - 6, ob + 6)}><Person x={500} y={575} s={1.25} view="side" shirt="#D9771A" armL={[14, 0]} armR={[14, 0]} /><Txt x={530} y={95} size={42} color={RUST}>observer: own eyes</Txt></g>
				<path d={`M 550 236 L ${Math.min(dx - 100, 1286)} ${dy}`} stroke={away > 0.6 ? colors.bad : colors.good} strokeWidth={9} strokeDasharray="22 14" opacity={tween(f, see, see + 10)} />
				<DroneSide x={dx} y={dy} s={0.48} f={f} tilt={away > 0.02 && away < 0.98 ? 12 : 0} />
				{f > talk && f < no ? <g transform={`translate(375 ${330 + Math.sin(f / 5) * 4}) scale(${pop(f, fps, talk)})`}><Em x={0} y={0} size={90}>💬</Em></g> : null}
				<rect x={1290} y={260} width={90} height={260} fill="#A79F8D" opacity={tween(f, no - 10, no)} /><rect x={1380} y={210} width={130} height={310} fill="#8F8775" opacity={tween(f, no - 10, no)} />
				<g opacity={tween(f, no, no + 12)}><Mark x={690} y={400} ok={false} r={42} s={pop(f, fps, no)} /><Txt x={750} y={416} size={50} anchor="start" color={colors.bad}>flying out of sight</Txt></g>
			</Stage>
		);
	}
	if (beat === 1) {
		const it: [string, string][] = [['Radio licence?', 'need a radio'], ['Power limit?', 'limit the power'], ['Which channels?', 'the channels'], ['Check your own authority', 'Check your']];
		return (
			<Stage>
				<FpvQuad x={390} y={320} s={1.1} f={f} /><Waves x={390} y={240} dir={-60} f={f} reach={230} color={RUST} /><Waves x={390} y={240} dir={-120} f={f} reach={230} color={RUST} />
				<Txt x={390} y={580} size={50} color={RUST}>VTX = radio transmitter</Txt>
				{it.map(([t, q], i) => <g key={t} transform={`translate(800 ${90 + i * 145})`} opacity={tween(f, c(q) - 4, c(q) + 8)}><rect y={-54} width={850} height={108} rx={24} fill={i === 3 ? topic.accent : 'white'} stroke={topic.accent} strokeWidth={6} /><text x={44} y={19} fontSize={54} fontWeight={800} fill={i === 3 ? 'white' : colors.ink}>{t}</text></g>)}
			</Stage>
		);
	}
	const lost = c('control link is lost');
	const stop = c('it stops the');
	const test = c('Test it');
	const off = c('switch off');
	const chk = c('check what');
	const bench = f > test - 6;
	const drop = tween(f, stop, stop + 22);
	if (!bench) return (
		<Stage>
			<rect x={20} y={10} width={1660} height={600} rx={30} fill="#D9EDF9" /><path d="M 20 520 H 1680 V 580 Q 1680 610 1650 610 H 50 Q 20 610 20 580 Z" fill="#B7CDA0" />
			<Controller x={340} y={370} s={0.75} />{f < lost ? <Waves x={600} y={300} dir={-10} f={f} reach={380} color={RUST} n={4} /> : <Mark x={790} y={250} ok={false} r={62} s={pop(f, fps, lost)} />}
			<Txt x={790} y={385} size={48} color={colors.bad} o={tween(f, lost, lost + 8)}>link lost</Txt>
			<DroneSide x={1280} y={mix(170, 480, drop * drop)} s={0.8} f={f} still={f > stop} tilt={drop * 10} /><Txt x={1280} y={90} size={48} o={tween(f, stop, stop + 8)}>example: motors stop, it drops</Txt>
		</Stage>
	);
	const run = f < off + 24;
	return (
		<Stage>
			<rect x={60} y={500} width={1580} height={36} rx={12} fill="#A9713B" /><rect x={160} y={536} width={36} height={84} fill="#7A5230" /><rect x={1500} y={536} width={36} height={84} fill="#7A5230" />
			<Controller x={380} y={340} s={0.8} /><rect x={270} y={90} width={220} height={78} rx={20} fill={f > off + 4 ? colors.bad : colors.good} /><Txt x={380} y={146} size={48} color="white">{f > off + 4 ? 'OFF' : 'ON'}</Txt>
			{f < off + 4 ? <Waves x={650} y={330} dir={0} f={f} reach={260} color={RUST} /> : <Mark x={790} y={330} ok={false} r={50} s={pop(f, fps, off + 4)} />}
			<g transform="translate(1220 440)">{[-1, 1].map((d) => <g key={d}><path d={`M ${d * 40} 0 L ${d * 200} -30`} stroke={DARK} strokeWidth={24} strokeLinecap="round" /><rect x={d * 200 - 28} y={-96} width={56} height={66} rx={8} fill="#AEB9B4" stroke={DARK} strokeWidth={6} />{[0, 1, 2].map((i) => <line key={i} x1={d * 200 - 24 + ((run ? f * 5 : 0) + i * 17) % 48} x2={d * 200 - 24 + ((run ? f * 5 : 0) + i * 17) % 48} y1={-90} y2={-36} stroke={DARK} strokeWidth={5} />)}<path d={`M ${d * 110} 0 L ${d * 124} 56`} stroke={DARK} strokeWidth={13} strokeLinecap="round" /></g>)}<rect x={-110} y={-44} width={220} height={74} rx={28} fill={topic.accent} stroke={DARK} strokeWidth={8} /></g>
			<g transform={`translate(1220 210) scale(${pop(f, fps, test)})`}><rect x={-220} y={-50} width={440} height={100} rx={24} fill={YEL} stroke="#B07A06" strokeWidth={6} /><text y={20} fontSize={56} fontWeight={800} textAnchor="middle" fill={colors.ink}>PROPS OFF</text></g>
			<Txt x={1220} y={602} size={48} color={run ? colors.muted : colors.good} o={tween(f, chk - 4, chk + 6)}>{run ? 'motors turning' : 'motors stopped ✓'}</Txt>
		</Stage>
	);
};

/* ------------------------------ answers ------------------------------ */

export const JobMatch: Visual = ({beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-10/JobMatch', 0, beats);
	const {fps} = useVideoConfig();
	const rows: [string, string, string][] = [['Hover in a classroom', 'Trainer drone', 'One, a'], ['Photograph a roof', 'Camera drone', 'Two, a'], ['Map a very large area', 'Fixed wing or VTOL', 'Three, a']];
	return (
		<Stage>
			{rows.map(([j, k, q], i) => {
				const y = 100 + i * 210;
				const a = c(q);
				return <g key={j}>
					<rect x={30} y={y - 85} width={640} height={170} rx={28} fill="white" stroke={colors.line} strokeWidth={6} /><Txt x={350} y={y + 17} size={52}>{j}</Txt>
					<Arr x1={695} y1={y} x2={850} y2={y} p={tween(f, a - 4, a + 10)} color={colors.good} w={16} />
					<g transform={`translate(1270 ${y}) scale(${pop(f, fps, a)})`}><rect x={-390} y={-85} width={780} height={170} rx={28} fill="#E3F3EA" stroke={colors.good} strokeWidth={6} />{i === 2 ? <PlaneTop x={-285} y={0} s={0.36} rot={90} f={f} /> : <DroneTop x={-285} y={0} s={i ? 0.36 : 0.28} f={f} guards={!i} />}<text x={-180} y={18} fontSize={54} fontWeight={800} fill={colors.good}>{k}</text></g>
				</g>;
			})}
		</Stage>
	);
};

/* quiz: tilted right in Acro, then the stick goes back to the centre */
export const TiltQuiz: Visual = ({beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-10/TiltQuiz', 0, beats);
	const {fps} = useVideoConfig();
	const mid = c('You centre');
	const st = tween(f, 14, 22) * (1 - tween(f, mid, mid + 12));
	const tilt = 25 * linear(f, 18, mid);
	return (
		<Stage h={240}>
			<rect x={250} y={0} width={1200} height={236} rx={26} fill="#E3F0F8" stroke={RUST} strokeWidth={6} /><Txt x={290} y={54} size={42} anchor="start" color={RUST}>Acro</Txt>
			<g transform="translate(540 118)"><circle r={88} fill="#28332E" /><circle cx={st * 44} r={36} fill={st > 0.1 ? YEL : '#D8DFDB'} stroke="white" strokeWidth={6} /></g>
			<DroneSide x={960} y={125} s={0.68} f={f} view="back" tilt={tilt} />
			<g transform={`translate(1310 120) scale(${pop(f, fps, mid + 14)})`}><circle r={52} fill={YEL} stroke="#B07A06" strokeWidth={5} /><text y={24} fontSize={70} fontWeight={800} textAnchor="middle" fill={colors.ink}>?</text></g>
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {TiltQuiz, LateVideo, Kinds, TwoLinks, LatencySum, AngleAcro, Sizes, Rules, JobMatch};
