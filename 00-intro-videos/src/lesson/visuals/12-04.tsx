import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Arr, BLUE, CCW, Controller, DroneSide, DroneTop, Em, HOLD_ARMS, HeldController, Mark, Person, Pill, STICK_DX, Sky, Stage, Turn, Txt, YEL, cueAt, during, linear, mix, tween} from './12-01';

/*
 * The controls. Reusable:
 *   StickLabels   the four control words above and below the sticks, for Mode 1 or Mode 2
 *   Above         a field seen from above with a drone on it (nose up = away from you)
 */

type V2 = [number, number];

/* hook */
export const BikeAndDrone: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const g = (i: number) => tween(f, at(i), at(i) + 12);
	const d = tween(f, at(1) - 4, at(1) + 12);
	const ver = g(2);
	const turn = tween(f, at(3), at(3) + 22);
	const hop = Math.sin(f / 9) * 16 * ver;
	const arrows = (cx: number, cy: number, r: number, p: number, col: string) => (
		<>
			<Arr x1={cx - r} y1={cy} x2={cx - r - 62} y2={cy} p={p} color={col} w={12} /><Arr x1={cx + r} y1={cy} x2={cx + r + 62} y2={cy} p={p} color={col} w={12} />
			<Arr x1={cx + r * 0.62} y1={cy - r * 0.55} x2={cx + r * 0.62 + 44} y2={cy - r * 0.55 - 44} p={p} color={col} w={12} /><Arr x1={cx - r * 0.62} y1={cy + r * 0.55} x2={cx - r * 0.62 - 44} y2={cy + r * 0.55 + 44} p={p} color={col} w={12} />
		</>
	);
	return (
		<Stage w={760} h={460}>
			<rect width={360} height={460} rx={26} fill="#E6EFD6" /><rect x={400} width={360} height={460} rx={26} fill="#D9EDF9" opacity={d} />
			<Em x={180} y={212} size={150} s={pop(f, fps, 4)}>🚲</Em>
			{arrows(180, 212, 88, g(0), colors.muted)}
			<Txt x={180} y={428} size={44} o={g(0)}>4 ways</Txt>
			<g opacity={d}>
				<DroneTop x={580} y={212 + hop} s={0.33} f={f} rot={turn * 360 * linear(f, at(3), at(3) + 80)} />
				{arrows(580, 212, 88, d, colors.muted)}
				<Arr x1={580} y1={118} x2={580} y2={44} p={ver} color={BLUE} w={16} /><Arr x1={580} y1={306} x2={580} y2={380} p={ver} color={BLUE} w={16} />
				<Turn x={580} y={212} r={92} from={-55} sweep={-250 * turn} color={CCW} w={11} />
				<Txt x={580} y={428} size={40} o={ver}>+ up, down{turn > 0.5 ? ', turn' : ''}</Txt>
			</g>
		</Stage>
	);
};

/* four words with your body */
const WORDS = ['Throttle', 'Yaw', 'Pitch', 'Roll'];
const MEANS = ['up and down', 'turn on the spot', 'forward and back', 'slide sideways'];
export const FourWords: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const D = beats[beat].dur;
	const said = at(0);
	const go = at(1);
	const p = tween(f, go, go + 24);
	const rock = Math.sin(Math.max(0, f - go - 10) / 17);
	const yawP = beat === 1 && f > go ? Math.sin((f - go) / 20) : 0;
	const pitchP = beat === 2 && f > go ? Math.max(0, Math.sin((f - go) / 17)) : 0;
	const rollP = beat === 3 && f > go ? Math.sin(Math.min(Math.PI / 2, (f - go) / 16)) : 0;
	const slide = beat === 3 ? tween(f, go + 6, Math.min(D, go + 70)) : 0;
	return (
		<Stage>
			{WORDS.map((w, i) => {
				const on = i < beat || (i === beat && f >= said - 4);
				const now = i === beat && on;
				return <g key={w} transform={`translate(${232 + i * 412} 40) scale(${now ? 1 + 0.06 * pop(f, fps, said - 4) : beat === 0 && f < said ? 1 + 0.05 * Math.max(0, Math.sin(f / 5 - i * 1.2)) : 1})`}><rect x={-180} y={-38} width={360} height={76} rx={24} fill={now ? topic.accent : on ? topic.soft : 'white'} stroke={on ? topic.accent : '#CFC4AE'} strokeWidth={5} /><text y={18} fontSize={50} fontWeight={800} textAnchor="middle" fill={now ? 'white' : on ? topic.accent : '#A79F8D'}>{w}</text></g>;
			})}
			<rect x={60} y={108} width={680} height={470} rx={30} fill="#F1E6CF" /><path d="M 60 530 H 740 V 548 Q 740 578 710 578 H 90 Q 60 578 60 548 Z" fill="#CDBF9F" />
			{beat === 0 ? <Person x={400} y={562} s={1.3} view="front" shirt="#D9771A" armL={[mix(14, 165, p * (0.75 + 0.25 * rock)), 0]} armR={[mix(14, 165, p * (0.75 + 0.25 * rock)), 0]} /> : null}
			{beat === 1 ? <><Person x={400} y={562} s={1.34} view="back" shirt="#D9771A" hat turn={yawP} />
				<Em x={650} y={490} size={86} o={appear(f, at(2))}>🐐</Em><Txt x={650} y={424} size={52} color={colors.bad} o={appear(f, at(2)) * (1 - appear(f, at(2) + 50))}>?</Txt></> : null}
			{beat === 2 ? <Person x={400} y={562} s={1.42} view="side" shirt="#D9771A" nod={34 * pitchP} /> : null}
			{beat === 3 ? <Person x={400} y={562} s={1.42} view="back" shirt="#D9771A" lean={17 * rollP} armL={[14 + 18 * rollP, 0]} armR={[14 + 18 * rollP, 0]} /> : null}
			{beat === 1 ? <rect x={800} y={108} width={840} height={470} rx={30} fill="#CFE3AC" /> : <Sky x={800} y={108} w={840} h={470} ground={50} />}
			{beat === 0 ? <><DroneSide x={1220} y={mix(480, 230, p * (0.75 + 0.25 * rock))} s={0.95} f={f} view="back" air={p > 0.1 ? [50, 50] : undefined} />
				<Arr x1={1530} y1={420} x2={1530} y2={230} p={p} color={BLUE} w={18} /></> : null}
			{beat === 1 ? <><DroneTop x={1220} y={342} s={0.86} f={f} rot={yawP * 75} /><Turn x={1220} y={342} r={222} from={-120} sweep={(yawP >= 0 ? 1 : -1) * 70 * Math.min(1, Math.abs(yawP) * 2)} color={BLUE} w={17} /></> : null}
			{beat === 2 ? <DroneSide x={1080 + pitchP * 260} y={320} s={0.95} f={f} tilt={18 * pitchP} view="side" /> : null}
			{beat === 2 ? <Arr x1={1080} y1={480} x2={1400} y2={480} p={pitchP} color={BLUE} w={18} /> : null}
			{beat === 3 ? <><DroneSide x={1040 + slide * 340} y={320} s={0.95} f={f} tilt={16 * rollP} view="back" /><Arr x1={1040} y1={480} x2={1400} y2={480} p={slide} color={BLUE} w={18} /></> : null}
			<Pill x={850} y={612} text={`${WORDS[beat]}: ${MEANS[beat]}`} size={44} bg={YEL} stroke="#B07A06" s={pop(f, fps, said + 6)} />
		</Stage>
	);
};

/* ------------------------------ the sticks ------------------------------ */

const UpDown: React.FC<{x: number; y: number; h?: boolean; color: string}> = ({x, y, h, color}) => (
	<g transform={`translate(${x} ${y}) rotate(${h ? 90 : 0})`}><path d="M 0 -26 L 13 -8 H 5 V 8 H 13 L 0 26 L -13 8 H -5 V -8 H -13 Z" fill={color} /></g>
);
/** Words round a Controller drawn at x, y, scale s. Mode 2: throttle + yaw left. Mode 1: pitch + yaw left. */
export const StickLabels: React.FC<{x: number; y: number; s: number; mode: 1 | 2; hi?: string; o?: number; size?: number}> = ({x, y, s, mode, hi, o = 1, size = 46}) => {
	const L = [['left', 'v', mode === 2 ? 'throttle' : 'pitch'], ['left', 'h', 'yaw'], ['right', 'v', mode === 2 ? 'pitch' : 'throttle'], ['right', 'h', 'roll']];
	return (
		<g opacity={o}>
			{L.map(([side, dir, w]) => {
				const on = w === hi;
				const cx = x + (side === 'left' ? -1 : 1) * STICK_DX * s * (dir === 'v' ? 1.12 : 1.2);
				const cy = dir === 'v' ? y - 142 * s - size * 1.05 : y + 164 * s + size * 1.05;
				const wd = w.length * size * 0.56 + size * 2.2;
				return <g key={side + dir} transform={`translate(${cx} ${cy}) scale(${on ? 1.12 : 1})`}><rect x={-wd / 2} y={-size * 0.8} width={wd} height={size * 1.6} rx={size * 0.4} fill={on ? YEL : 'white'} stroke={on ? '#8A5F00' : '#9A927F'} strokeWidth={5} /><UpDown x={-wd / 2 + size * 0.85} y={0} h={dir === 'h'} color={on ? '#8A5F00' : colors.muted} /><text x={size * 0.6} y={size * 0.33} fontSize={size} fontWeight={800} textAnchor="middle" fill={colors.ink}>{w}</text></g>;
			})}
		</g>
	);
};

/** Field from above. The drone's place is px, py from -1 to 1 (py up = away from you). */
export const Above: React.FC<{x: number; y: number; w: number; h: number; px?: number; py?: number; rot?: number; f: number; s?: number; label?: boolean; id?: string}> = ({x, y, w, h, px = 0, py = 0, rot = 0, f, s = 0.42, label = true, id = 'a'}) => (
	<g>
		<defs><clipPath id={`above-${id}`}><rect x={x} y={y} width={w} height={h} rx={26} /></clipPath></defs>
		<rect x={x} y={y} width={w} height={h} rx={26} fill="#CFE3AC" />
		<g clipPath={`url(#above-${id})`} stroke="#B3CF88" strokeWidth={5}>{Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${x + i * 70 + 35} ${y} V ${y + h} M ${x} ${y + i * 70 + 35} H ${x + w}`} />)}</g>
		<DroneTop x={x + w / 2 + px * (w / 2 - 240 * s)} y={y + h / 2 - py * (h / 2 - 240 * s)} s={s} rot={rot} f={f} />
		{label ? <><rect x={x + 14} y={y + h - 56} width={214} height={44} rx={12} fill="white" opacity={0.9} /><Txt x={x + 121} y={y + h - 23} size={34} color={colors.muted}>from above</Txt></> : null}
	</g>
);

const hold = (f: number, a: number, b: number) => tween(f, a, a + 8) - tween(f, b - 8, b);

export const SticksDemo: Visual = ({beat, beatFrame: f, beats, cues, shows = []}) => {
	const {fps} = useVideoConfig();
	const show = (shows as string[])[beat];
	const at = cueAt(cues, beat, beats[beat].dur);
	const D = beats[beat].dur;
	let left: V2 = [0, 0];
	let right: V2 = [0, 0];
	let hi: string | undefined;
	let mode: 1 | 2 = 2;
	let height = 0;
	let rot = 0;
	let px = 0;
	let py = 0;
	let tilt = 0;
	let act = '';
	let actAt = 0;
	if (show === 'left') {
		const up0 = at(1);
		const up1 = at(2) - 6;
		const y0 = at(2);
		const mid = mix(y0, D, 0.45);
		const u = hold(f, up0, up1);
		const l = hold(f, y0, mid);
		const r = hold(f, mid, D - 4);
		left = [r - l, u];
		height = tween(f, up0 + 4, up1);
		rot = -75 * tween(f, y0 + 4, mid - 4) + 150 * tween(f, mid + 2, D - 6);
		hi = f >= y0 ? 'yaw' : f >= up0 ? 'throttle' : undefined;
		[act, actAt] = f >= mid ? ['turns right', mid] : f >= y0 ? ['turns left', y0] : f >= up0 ? ['climbs', up0] : ['', 0];
	} else if (show === 'right') {
		height = 1;
		const u0 = at(1);
		const d0 = at(2);
		const s0 = at(3);
		const mid = mix(s0, D, 0.4);
		const u = hold(f, u0, d0 - 4);
		const d = hold(f, d0, s0 - 4);
		const l = hold(f, s0, mid);
		const r = hold(f, mid, D - 4);
		right = [r - l, u - d];
		py = tween(f, u0 + 4, d0 - 4) - tween(f, d0 + 4, s0 - 2);
		px = -0.75 * tween(f, s0 + 4, mid - 2) + 1.65 * tween(f, mid + 2, D - 6);
		tilt = 15 * (u - d);
		hi = f >= s0 ? 'roll' : f >= u0 ? 'pitch' : undefined;
		[act, actAt] = f >= mid ? ['slides right', mid] : f >= s0 ? ['slides left', s0] : f >= d0 ? ['goes back', d0] : f >= u0 ? ['goes forward', u0] : ['', 0];
	}
	const cx = 430;
	const cy = 318;
	const cs = 1.18;
	if (show === 'mode1') {
		const one = tween(f, at(0) - 6, at(0) + 10) * (1 - tween(f, at(3) - 6, at(3) + 10));
		mode = one > 0.5 ? 1 : 2;
		const flick = 1 - 2 * Math.abs(one > 0.5 ? 1 - one : one);
		const thr = during(f, at(1), at(1) + 34, 8);
		const rol = during(f, at(1) + 34, at(2) - 4, 8);
		const lab = <StickLabels x={850} y={330} s={1.25} mode={mode} hi={thr > 0.3 ? 'throttle' : rol > 0.3 ? 'roll' : undefined} o={flick} size={54} />;
		return (
			<Stage>
				{lab}
				<Controller x={850} y={330} s={1.25} right={[rol * Math.sin(f / 7), thr * Math.sin(f / 7)]} hi={thr > 0.2 || rol > 0.2 ? 'right' : null} />
				<g transform={`translate(230 330) scale(${pop(f, fps, mode === 1 ? at(0) : at(3) > f ? 0 : at(3))})`}><rect x={-170} y={-70} width={340} height={140} rx={30} fill={mode === 1 ? '#7B6BA8' : colors.good} /><text y={28} fontSize={78} fontWeight={800} fill="white" textAnchor="middle">Mode {mode}</text></g>
				<Mark x={1440} y={330} ok r={80} s={pop(f, fps, at(3) + 6)} />
				<Txt x={1440} y={470} size={52} color={colors.good} o={tween(f, at(3) + 6, at(3) + 16)}>our class</Txt>
				<Txt x={230} y={480} size={44} color={colors.muted} o={during(f, at(0) + 6, at(2), 8)}>some pilots</Txt>
				<Pill x={1480} y={330} text="Pick one mode" size={48} bg={YEL} stroke="#B07A06" s={during(f, at(2), at(3) - 8, 8)} />
			</Stage>
		);
	}
	const gy = 410;
	return (
		<Stage>
			<StickLabels x={cx} y={cy} s={cs} mode={mode} hi={hi} />
			<Controller x={cx} y={cy} s={cs} left={left} right={right} hi={show === 'left' ? 'left' : 'right'} />
			<defs><clipPath id="sd-side"><rect x={880} y={10} width={390} height={500} rx={26} /></clipPath></defs>
			<g clipPath="url(#sd-side)">
				<Sky x={880} y={10} w={390} h={500} ground={60} r={26} />
				<DroneSide x={1075 + (show === 'right' ? py * 70 : 0)} y={mix(gy, 175, height) + Math.sin(f / 11) * 3 * height} s={0.6} f={f} tilt={tilt} view="side" still={show === 'left' && f < at(1)} />
			</g>
			<rect x={894} y={458} width={240} height={42} rx={12} fill="white" opacity={0.9} /><Txt x={1014} y={490} size={34} color={colors.muted}>from the side</Txt>
			<Above x={1300} y={10} w={390} h={500} px={px} py={py} rot={rot} f={f} s={0.46} />
			{act ? <Pill x={1285} y={575} text={act} size={56} color={colors.good} s={pop(f, fps, actAt + 4)} /> : null}
		</Stage>
	);
};

/* ------------------------------ facing you ------------------------------ */

const Cow: React.FC<{x: number; y: number; s?: number; back: boolean; sq?: number; f: number}> = ({x, y, s = 1, back, sq = 1, f}) => (
	<g transform={`translate(${x} ${y}) scale(${s * sq} ${s})`}>
		{[-62, 62].map((d) => <g key={d}><rect x={d - 20} y={-90} width={40} height={90} rx={12} fill="#F4F0E8" stroke="#3A332C" strokeWidth={5} /><rect x={d - 21} y={-20} width={42} height={22} rx={6} fill="#3A332C" /></g>)}
		<ellipse cy={-150} rx={108} ry={92} fill="#F8F4EC" stroke="#3A332C" strokeWidth={6} />
		<path d="M -100 -178 Q -60 -236 -20 -212 Q -8 -168 -52 -146 Q -92 -140 -100 -178 Z M 42 -98 Q 92 -124 102 -138 Q 98 -84 58 -76 Q 36 -80 42 -98 Z" fill="#3A332C" />
		{back ? <>
			<path d={`M 0 -232 Q ${10 + Math.sin(f / 8) * 20} -180 ${Math.sin(f / 8) * 26} -112`} fill="none" stroke="#3A332C" strokeWidth={11} strokeLinecap="round" /><ellipse cx={Math.sin(f / 8) * 27} cy={-100} rx={12} ry={24} fill="#3A332C" />
			<path d="M -36 -78 Q 0 -44 36 -78 Z" fill="#F0B0A8" stroke="#3A332C" strokeWidth={4} />
			<path d="M -46 -236 q -14 -20 -34 -14 q 6 24 30 26 Z M 46 -236 q 14 -20 34 -14 q -6 24 -30 26 Z" fill="#3A332C" />
		</> : <>
			<path d="M -44 -262 Q -76 -280 -72 -316 Q -44 -304 -28 -278 Z M 44 -262 Q 76 -280 72 -316 Q 44 -304 28 -278 Z" fill="#E8D9B0" stroke="#3A332C" strokeWidth={5} />
			<path d="M -50 -244 Q -96 -262 -106 -232 Q -78 -212 -48 -222 Z M 50 -244 Q 96 -262 106 -232 Q 78 -212 48 -222 Z" fill="#3A332C" />
			<path d="M -54 -262 Q 0 -300 54 -262 Q 58 -210 40 -164 L -40 -164 Q -58 -210 -54 -262 Z" fill="#F8F4EC" stroke="#3A332C" strokeWidth={6} /><path d="M -50 -262 Q -30 -284 -10 -280 Q -8 -230 -36 -222 Q -54 -230 -50 -262 Z" fill="#3A332C" />
			<circle cx={-26} cy={-232} r={8} fill="white" /><circle cx={-26} cy={-232} r={5} fill="#111" /><circle cx={26} cy={-232} r={7} fill="#111" />
			<ellipse cy={-164} rx={48} ry={30} fill="#F0B0A8" stroke="#3A332C" strokeWidth={5} /><circle cx={-17} cy={-168} r={6} fill="#3A332C" /><circle cx={17} cy={-168} r={6} fill="#3A332C" />
		</>}
	</g>
);
const LCOL = '#1F6FB2';
const RCOL = '#C2560C';
export const BackTowards: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	if (beat === 2) {
		const t = linear(f, 10, beats[beat].dur);
		return (
			<Stage>
				<g transform={`translate(430 230) rotate(${tween(f, 4, 26) * 38})`}>
					<path d="M -80 -110 H 74 L 122 -128 L 88 -70 Q 108 20 84 100 H -84 Q -112 10 -80 -110 Z" fill="#8FB7D3" stroke="#3E6A88" strokeWidth={8} strokeLinejoin="round" /><path d="M -88 -70 Q -178 -60 -166 20 Q -156 74 -92 70" fill="none" stroke="#3E6A88" strokeWidth={20} />
				</g>
				<path d={`M 583 200 Q 612 220 612 ${mix(200, 470, tween(f, 20, 40))}`} fill="none" stroke="white" strokeWidth={13} strokeLinecap="round" opacity={f > 20 ? 1 : 0} />
				<path d={`M 612 230 V ${mix(230, 540 - t * 90, tween(f, 26, 44))}`} fill="none" stroke="#E9E2D2" strokeWidth={4} opacity={f > 26 ? 1 : 0} />
				<path d="M 520 420 L 536 575 H 688 L 704 420" fill="#EAF6FD" stroke="#7FA9C9" strokeWidth={8} strokeLinejoin="round" />
				<path d={`M ${524 + (1 - t) * 10} ${560 - t * 90} H ${700 - (1 - t) * 10} L 686 570 H 538 Z`} fill="white" stroke="#D9D2C2" strokeWidth={3} />
				<Controller x={1010} y={400} s={0.62} left={[0, 0.25 + 0.35 * t]} hi="left" />
				<Sky x={1270} y={40} w={400} h={540} ground={60} /><DroneSide x={1470} y={mix(480, 220, t)} s={0.68} f={f} view="back" />
				<Arr x1={1630} y1={440} x2={1630} y2={440 - 200 * t} color={colors.good} w={13} />
				<Pill x={850} y={110} text="Small and slow" size={70} bg={YEL} stroke="#B07A06" s={pop(f, fps, 4)} />
			</Stage>
		);
	}
	const cow = beat === 0;
	const t0 = cow ? at(1) - 4 : at(1) - 2;
	const tp = tween(f, t0, t0 + 30);
	const isBack = cow ? tp < 0.5 : tp >= 0.5;
	const sq = Math.max(0.06, Math.abs(Math.cos(tp * Math.PI)));
	const reach = cow ? 350 : 440;
	const tagX = (cow ? 1 : -1) * Math.cos(tp * Math.PI) * reach; // where its LEFT is: -tagX
	const showTags = cow ? tween(f, at(0) - 6, at(0) + 8) : 1;
	const y = 180;
	const tag = (x: number, t: string, col: string, o: number) => <g transform={`translate(${x} ${y})`} opacity={o}><rect x={-140} y={-46} width={280} height={92} rx={24} fill={col} /><text y={18} fontSize={52} fontWeight={800} fill="white" textAnchor="middle">{t}</text></g>;
	const swapped = !isBack;
	const link = (tp <= 0.02 || tp >= 0.98) ? showTags : 0;
	return (
		<Stage>
			<rect x={110} y={0} width={1480} height={640} rx={30} fill="#E3EED0" />
			{cow ? <Cow x={850} y={318} s={0.98} back={isBack} sq={sq} f={f} /> : <g transform={`translate(850 ${y + Math.sin(f / 11) * 6}) scale(${sq} 1)`}><DroneSide x={0} y={0} s={1.05} f={f} view={isBack ? 'back' : 'front'} /></g>}
			{tag(850 - tagX, 'its left', LCOL, showTags)}{tag(850 + tagX, 'its right', RCOL, showTags)}
			{/* you */}
			<defs><clipPath id="bt-you"><rect x={110} y={0} width={1480} height={640} rx={30} /></clipPath></defs>
			<g clipPath="url(#bt-you)"><Person x={850} y={735} s={1.02} view="back" shirt={cow ? '#8E3FB0' : '#D9771A'} hat={cow} armL={cow ? [20, 0] : HOLD_ARMS.armL} armR={cow ? [20, 0] : HOLD_ARMS.armR} hold={cow ? null : <HeldController />} /></g>
			<rect x={300} y={510} width={330} height={92} rx={24} fill="white" stroke={LCOL} strokeWidth={8} /><Txt x={465} y={574} size={52} color={LCOL}>your left</Txt>
			<rect x={1070} y={510} width={330} height={92} rx={24} fill="white" stroke={RCOL} strokeWidth={8} /><Txt x={1235} y={574} size={52} color={RCOL}>your right</Txt>
			<g opacity={link}>
				{[[LCOL, -1], [RCOL, 1]].map(([c, d]) => {
					const X = 850 + (d as number) * 385;
					const T = 850 + (swapped ? -1 : 1) * (d as number) * reach;
					return swapped ? <path key={d} d={`M ${X} 500 C ${X} 400 ${T} 370 ${T} 236`} fill="none" stroke={c as string} strokeWidth={11} strokeDasharray="4 19" strokeLinecap="round" /> : <path key={d} d={`M ${X} 500 L ${T} 236`} stroke={c as string} strokeWidth={11} strokeLinecap="round" />;
				})}
			</g>
			<Mark x={cow ? 1480 : 1480} y={340} ok={!swapped} r={62} s={cow ? (f > t0 + 26 ? pop(f, fps, at(2)) : tp > 0 ? 0 : pop(f, fps, at(0) + 8)) : f > t0 + 28 ? pop(f, fps, at(2)) : tp > 0 ? 0 : pop(f, fps, 14)} />
			<Txt x={230} y={350} size={44} color={swapped ? colors.bad : colors.good} o={link}>{swapped ? 'swapped!' : 'the same'}</Txt>
		</Stage>
	);
};

/* try: thumbs */
export const ThumbMoves: Visual = ({beatFrame: f, beats, cues}) => {
	const topic = useTopic();
	const D = beats[0].dur;
	const at = cueAt(cues, 0, D);
	const cd = at(4);
	const per = (D - cd) / 4;
	const now = f < at(0) ? -1 : f < at(1) ? 0 : f < at(2) ? 1 : f < at(3) ? 2 : f < cd ? 3 : Math.min(3, Math.floor((f - cd) / per));
	const start = f >= cd ? cd + now * per : at(Math.max(0, now));
	const slow = now === 0 || now === 3;
	const p = now < 0 ? 0 : tween(f, start, start + (slow ? 48 : 16));
	const moves: {t: string; h: string; l: V2; r: V2}[] = [
		{t: 'Take off', h: 'left up, slowly', l: [0, 1], r: [0, 0]}, {t: 'Turn right', h: 'left thumb right', l: [1, 0], r: [0, 0]},
		{t: 'Forward', h: 'right thumb up', l: [0, 0], r: [0, 1]}, {t: 'Land', h: 'left down, slowly', l: [0, -1], r: [0, 0]},
	];
	const m = now < 0 ? {l: [0, 0] as V2, r: [0, 0] as V2} : moves[now];
	const pad = (cx: number, v: V2, flip: boolean, name: string) => {
		const on = v[0] !== 0 || v[1] !== 0;
		return <g transform={`translate(${cx} 128)`}><circle r={118} fill={on ? topic.soft : 'white'} stroke={on ? topic.accent : colors.line} strokeWidth={8} />
			{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M 92 -12 L 108 0 L 92 12 Z" fill="#A79F8D" />)}
			<Em x={v[0] * p * 46} y={-v[1] * p * 46} size={118} flip={flip}>👍🏾</Em><Txt x={0} y={166} size={40} color={colors.muted}>{name}</Txt></g>;
	};
	return (
		<Stage w={1040} h={300}>
			{pad(135, m.l, true, 'left')}{pad(405, m.r, false, 'right')}
			{moves.map((k, i) => <g key={k.t} transform={`translate(560 ${2 + i * 75})`}><rect width={480} height={68} rx={16} fill={i === now ? topic.accent : 'white'} stroke={i === now ? topic.accent : colors.line} strokeWidth={4} /><text x={20} y={46} fontSize={38} fontWeight={800} fill={i === now ? 'white' : colors.ink}>{k.t}</text><text x={462} y={45} fontSize={32} fontWeight={600} textAnchor="end" fill={i === now ? 'white' : colors.muted}>{k.h}</text></g>)}
		</Stage>
	);
};

/* quiz */
export const SlideQuiz: Visual = ({beatFrame: f, beats, cues}) => {
	const r = cueAt(cues, 0, beats[0].dur)(0);
	const on = tween(f, r + 4, r + 16);
	const go = tween(f, r + 12, r + 75);
	return (
		<Stage w={1500} h={250}>
			<Controller x={330} y={136} s={0.66} right={[on, 0]} hi={on > 0.1 ? 'right' : null} />
			<Above x={680} y={0} w={800} h={250} px={-0.7 + go * 1.4} f={f} s={0.4} label={false} id="q" />
			<g opacity={1 - on}><Arr x1={930} y1={125} x2={1090} y2={125} color={BLUE} w={16} /><Txt x={1262} y={142} size={52} color={BLUE}>slide right?</Txt></g>
			<Txt x={1080} y={52} size={46} color={colors.good} o={go}>roll</Txt>
		</Stage>
	);
};

export const visuals = {BikeAndDrone, FourWords, SticksDemo, BackTowards, ThumbMoves, SlideQuiz};
