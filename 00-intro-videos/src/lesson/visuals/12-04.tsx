import React from 'react';
import {useVideoConfig} from 'remotion';
import {colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import lessonJson from '../../lessons/12-04.json';
import {Arr, BLUE, Controller, DroneSide, DroneTop, Em, Mark, Person, Pill, STICK_DX, Sky, Stage, Turn, Txt, YEL, during, linear, mix, tween} from './12-01';
import {Waves, cuesFor, quizReveal} from './12-06';

/*
 * The controls. Reusable:
 *   StickLabels   the four control words above and below the sticks, for Mode 1 or Mode 2
 *   Above         a field seen from above with a drone on it (nose up = away from you)
 */

type V2 = [number, number];
/** Frames at which the given phrases of the narration start. */
const phrases = (visual: string, beat: number, beats: {dur: number}[], words: string[]) => {
	const cue = cuesFor(lessonJson, `12-04/${visual}`, beat, beats);
	const all = words.map((w) => cue(w));
	return (i: number) => all[i] ?? beats[beat].dur;
};

/* hook: the transmitter sends four numbers */
export const TransmitHook: Visual = ({beatFrame: f, beats}) => {
	const at = phrases('TransmitHook', 0, beats, ['The transmitter', 'four numbers', 'The flight controller']);
	const on = linear(f, at(0) - 4, at(0) + 8);
	const n = linear(f, at(1), at(1) + 10);
	const v = [0.6 * Math.sin(f / 22), 0.7 * Math.sin(f / 15 + 1), 0.6 * Math.sin(f / 18 + 2), 0.5 * Math.sin(f / 13 + 4)];
	return (
		<Stage w={760} h={460}>
			<Controller x={170} y={300} s={0.5} left={on > 0.5 ? [v[1], v[0]] : [0, 0]} right={on > 0.5 ? [v[3], v[2]] : [0, 0]} />
			<Waves x={230} y={190} dir={-20} f={f} reach={210} n={4} spread={40} o={on} />
			<DroneSide x={600 + (on > 0.5 ? v[3] * 30 : 0)} y={120 - (on > 0.5 ? v[0] * 34 : 0)} s={0.68} f={f} tilt={on > 0.5 ? v[3] * 14 : 0} view="back" />
			<g opacity={n}>
				{['throttle', 'yaw', 'pitch', 'roll'].map((w, i) => <g key={w} transform={`translate(${470 + (i % 2) * 190} ${310 + Math.floor(i / 2) * 92})`}><rect x={-88} y={-40} width={176} height={80} rx={14} fill="white" stroke={BLUE} strokeWidth={4} /><Txt x={0} y={-8} size={30} color={colors.muted}>{w}</Txt><Txt x={0} y={28} size={36} color={BLUE}>{Math.round(v[i] * 100)}</Txt></g>)}
			</g>
			{f >= at(2) ? <Pill x={600} y={228} text="flight controller" size={30} bg={YEL} stroke="#B07A06" s={linear(f, at(2), at(2) + 8)} /> : null}
		</Stage>
	);
};

/* four words with your body */
const WORDS = ['Throttle', 'Yaw', 'Pitch', 'Roll'];
const MEANS = ['up and down', 'turn on the spot', 'tilt forward or back', 'tilt left or right'];
const SAY = [['Throttle', 'Lift your'], ['Yaw', 'Turn your head'], ['Pitch', 'Nod your'], ['Roll', 'Lean your']];
export const FourWords: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = phrases('FourWords', beat, beats, SAY[beat]);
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
				{beat === 1 ? <Person x={400} y={562} s={1.34} view="back" shirt="#D9771A" turn={yawP} /> : null}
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

const SHOW_CUES: Record<string, [string, string[]]> = {
	left: ['Mode 2: two sticks', ['the left stick', 'Push it up', 'Push it left']],
	right: ['Mode 2: two sticks', ['The right stick', 'Push it up', 'Pull it down', 'Push it left']],
	mode1: ['Another way: Mode 1', ['Mode 1', 'throttle and', 'Choose one', 'In our class']],
};
export const SticksDemo: Visual = ({beat, beatFrame: f, beats, shows = []}) => {
	const {fps} = useVideoConfig();
	const show = (shows as string[])[beat];
	const [heading, words] = SHOW_CUES[show];
	// two scenes use this visual, so look only at the right one
	const cue = cuesFor({...lessonJson, scenes: lessonJson.scenes.filter((x) => x.heading === heading)}, '12-04/SticksDemo', beat, beats);
	const at = (i: number) => (i < words.length ? cue(words[i]) : beats[beat].dur);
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
				<Pill x={1480} y={330} text="Choose one mode" size={48} bg={YEL} stroke="#B07A06" s={during(f, at(2), at(3) - 8, 8)} />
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

/* ------------------------------ sticks set targets ------------------------------ */

export const TargetDemo: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	if (beat === 0) {
		const at = phrases('TargetDemo', 0, beats, ['They set targets', 'Push the right', 'halfway', 'fifteen', 'The flight controller']);
		const st = 0.5 * tween(f, at(1), at(1) + 24);
		const target = f >= at(3) ? 15 : 0;
		const t = Math.max(0, f - at(4));
		const now = f >= at(4) ? 15 * (1 - Math.pow(0.5, t / 14)) : 0;
		const box = (x: number, name: string, v: string, col: string, o: number) => <g transform={`translate(${x} 510)`} opacity={o}><rect x={-180} y={-80} width={360} height={160} rx={26} fill="white" stroke={col} strokeWidth={6} /><Txt x={0} y={-24} size={44} color={colors.muted}>{name}</Txt><Txt x={0} y={50} size={72} color={col}>{v}</Txt></g>;
		return (
			<Stage>
				<Controller x={400} y={220} s={0.98} right={[0, st]} hi={f >= at(1) ? 'right' : null} />
				<Txt x={400} y={470} size={46} o={linear(f, at(2), at(2) + 8)}>stick at 50%</Txt>
				<Txt x={400} y={530} size={42} color={colors.muted} o={linear(f, at(2), at(2) + 8)}>maximum tilt: 30°</Txt>
				<Sky x={820} y={0} w={870} h={390} ground={44} />
				<path d="M 1010 210 H 1500" stroke="#8FB0C8" strokeWidth={5} strokeDasharray="16 12" />
				{target ? <path d={`M ${1255 - 245 * Math.cos(0.262)} ${210 - 245 * Math.sin(0.262)} L ${1255 + 245 * Math.cos(0.262)} ${210 + 245 * Math.sin(0.262)}`} stroke={colors.good} strokeWidth={7} strokeDasharray="20 12" /> : null}
				<DroneSide x={1255} y={210} s={1} f={f} tilt={now} view="side" />
				{box(1050, 'Target', `${target}°`, colors.good, linear(f, at(0), at(0) + 10))}
				{box(1460, 'Now', `${Math.round(now)}°`, BLUE, linear(f, at(0), at(0) + 10))}
			</Stage>
		);
	}
	const at = phrases('TargetDemo', 1, beats, ['Let go', 'In self-levelling', 'the drone goes level', 'In rate mode', 'Beginners use']);
	const st = 0.5 * (1 - tween(f, at(0), at(0) + 10));
	const lev = 15 * (1 - tween(f, at(2) - 10, at(2) + 22));
	const card = (x: number, name: string, tilt: number, words: string, on: number, good: boolean) => (
		<g opacity={0.3 + 0.7 * on}>
			<Sky x={x} y={0} w={560} h={400} ground={44} />
			<path d={`M ${x + 60} 230 H ${x + 500}`} stroke="#8FB0C8" strokeWidth={5} strokeDasharray="16 12" />
			<DroneSide x={x + 280} y={230} s={0.95} f={f} tilt={tilt} view="side" />
			<Txt x={x + 280} y={70} size={50}>{name}</Txt>
			<Pill x={x + 280} y={470} text={words} size={46} color={good ? colors.good : colors.bad} s={f >= (good ? at(2) : at(3)) + 10 ? pop(f, fps, (good ? at(2) : at(3)) + 10) : 0} />
		</g>
	);
	return (
		<Stage>
			<Controller x={245} y={220} s={0.72} right={[0, st]} hi="right" />
			<Txt x={245} y={410} size={46} o={linear(f, at(0), at(0) + 8)}>stick released</Txt>
			{card(530, 'Self-levelling', lev, 'goes level', linear(f, at(1), at(1) + 10), true)}
			{card(1130, 'Rate (acro)', 15, 'stays tilted', linear(f, at(3), at(3) + 10), false)}
			<Mark x={810} y={585} ok s={f >= at(4) ? pop(f, fps, at(4)) : 0} r={40} />
			<Txt x={870} y={602} size={48} anchor="start" color={colors.good} o={linear(f, at(4), at(4) + 10)}>for beginners</Txt>
		</Stage>
	);
};

/* ------------------------------ orientation, from above ------------------------------ */

const LCOL = '#1F6FB2';
const RCOL = '#C2560C';
/** The pilot from above, looking up the picture. */
const PilotTop: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -62 0 L -44 -66 L 0 -74 L 44 -66 L 62 0" fill="none" stroke="#6B4226" strokeWidth={20} strokeLinejoin="round" />
		<ellipse rx={84} ry={38} fill="#D9771A" /><circle r={34} fill="#1E1712" />
		<rect x={-44} y={-96} width={88} height={38} rx={10} fill="#46544D" />
	</g>
);
export const FacingYou: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const words = [['The drone', 'Push roll right', 'it moves'], ['it faces you', 'Its right', 'Push roll right', 'so you see'], ['Push forward', 'it comes', 'So beginners', 'Small, slow']][beat];
	const at = phrases('FacingYou', beat, beats, words);
	const turn = beat === 0 ? 0 : beat === 1 ? tween(f, at(0) - 12, at(0) + 16) : 1 - tween(f, at(2), at(2) + 26);
	const push = beat === 0 ? tween(f, at(1), at(1) + 12) : beat === 1 ? tween(f, at(2), at(2) + 12) : 0;
	const fwd = beat === 2 ? tween(f, at(0), at(0) + 12) * (1 - tween(f, at(2) - 10, at(2))) : 0;
	const mv = beat === 0 ? tween(f, at(2) - 8, beats[0].dur - 4) : beat === 1 ? -tween(f, at(3) - 14, beats[1].dur - 4) : 0;
	const come = beat === 2 ? tween(f, at(1) - 10, at(1) + 24) * (1 - tween(f, at(2) + 4, at(2) + 30)) : 0;
	const FX = 570;
	const x = FX + mv * 210;
	const y = 190 + come * 90;
	const rot = 180 * turn;
	const settled = turn < 0.02 || turn > 0.98;
	const swapped = turn > 0.5;
	const side = (d: -1 | 1) => d * Math.cos((rot * Math.PI) / 180) * 215;
	const chip = (cx: number, cy: number, t: string, col: string, w = 210) => <g transform={`translate(${cx} ${cy})`}><rect x={-w / 2} y={-34} width={w} height={68} rx={18} fill={col} /><text y={14} fontSize={42} fontWeight={800} fill="white" textAnchor="middle">{t}</text></g>;
	return (
		<Stage>
			<rect width={1140} height={640} rx={30} fill="#CFE3AC" />
			<g stroke="#B9D592" strokeWidth={5}>{Array.from({length: 15}).map((_, i) => <path key={i} d={`M ${i * 78 + 24} 4 V 636`} />)}</g>
			<Txt x={24} y={46} size={36} anchor="start" color={colors.muted}>from above</Txt>
			<DroneTop x={x} y={y} s={0.62} rot={rot} f={f} />
			<g transform={`translate(${x} ${y}) rotate(${rot})`}><Arr x1={0} y1={-72} x2={0} y2={-140} color="#8A5F00" w={13} /></g>
			{settled ? <>{chip(x + side(-1), y, 'its left', LCOL, 180)}{chip(x + side(1), y, 'its right', RCOL, 200)}</> : null}
			<PilotTop x={FX} y={560} />
			{chip(FX - 330, 560, 'your left', LCOL)}{chip(FX + 330, 560, 'your right', RCOL, 230)}
			{Math.abs(mv) > 0.03 ? <Arr x1={FX} y1={390} x2={FX + mv * 300} y2={390} color={beat === 1 ? colors.bad : colors.good} w={20} /> : null}
			{come > 0.05 ? <Arr x1={FX + 250} y1={250} x2={FX + 250} y2={250 + 150 * come} color={colors.bad} w={20} /> : null}
			<Controller x={1425} y={190} s={0.8} right={[push, fwd]} hi={push > 0.1 || fwd > 0.1 ? 'right' : null} />
			<Txt x={1425} y={395} size={50}>{fwd > 0.1 ? 'pitch: forward' : push > 0.1 ? 'roll: right' : ' '}</Txt>
			{beat < 2 ? <Pill x={1425} y={500} text={beat === 0 ? 'you see: right' : 'you see: left'} size={50} color={beat === 0 ? colors.good : colors.bad} s={Math.abs(mv) > 0.1 ? pop(f, fps, (beat === 0 ? at(2) : at(3)) + 4) : 0} />
				: f < at(2) ? <Pill x={1425} y={500} text="towards you!" size={50} color={colors.bad} s={f >= at(1) ? pop(f, fps, at(1)) : 0} />
				: <><Mark x={1425} y={470} ok r={50} s={pop(f, fps, at(2) + 14)} /><Txt x={1425} y={580} size={50} color={colors.good} o={linear(f, at(3), at(3) + 8)}>small and slow</Txt></>}
			{swapped && settled && beat === 1 && f < at(2) ? <Txt x={1425} y={500} size={50} color={colors.bad}>opposite sides</Txt> : null}
		</Stage>
	);
};

/* try: thumbs */
export const ThumbMoves: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const D = beats[0].dur;
	const at = phrases('ThumbMoves', 0, beats, ['Take off', 'Turn right', 'Forward', 'Land', 'Ask someone']);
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
export const FacingQuiz: Visual = ({beatFrame: f, beats}) => {
	const r = quizReveal(lessonJson, beats[0].dur);
	const cue = phrases('FacingQuiz', 0, beats, ['You push']);
	const push = tween(f, cue(0), cue(0) + 12);
	const go = tween(f, r + 8, r + 70);
	return (
		<Stage w={1500} h={250}>
			<rect width={900} height={250} rx={24} fill="#CFE3AC" />
			<DroneTop x={450 - go * 210} y={78} s={0.33} rot={180} f={f} />
			<g transform={`translate(${450 - go * 210} 78)`}><Arr x1={0} y1={38} x2={0} y2={82} color="#8A5F00" w={9} /></g>
			<PilotTop x={450} y={222} s={0.55} />
			<Txt x={250} y={226} size={38} color={LCOL}>your left</Txt><Txt x={655} y={226} size={38} color={RCOL}>your right</Txt>
			{go > 0 ? <Arr x1={560 - go * 210 - 210} y1={150} x2={560 - go * 210 - 210 - 110} y2={150} p={go} color={colors.good} w={13} /> : <Txt x={690} y={98} size={64} color={BLUE} o={push}>?</Txt>}
			<Controller x={1190} y={138} s={0.62} right={[push, 0]} hi={push > 0.1 ? 'right' : null} />
		</Stage>
	);
};

export const visuals = {TransmitHook, FourWords, SticksDemo, TargetDemo, FacingYou, ThumbMoves, FacingQuiz};
