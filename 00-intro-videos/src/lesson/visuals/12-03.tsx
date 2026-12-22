import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import lessonJson from '../../lessons/12-03.json';
import {Arr, BLUE, CCW, CW, DroneSide, DroneTop, MOTOR_DIR, MOTOR_XY, Mark, Pill, Prop, Sky, Stage, Turn, Txt, YEL, during, linear, mix, spinTo, tween} from './12-01';
import {cuesFor, quizReveal} from './12-06';

/*
 * How a drone flies. Reusable:
 *   MotorPlan   the four motors from above with a speed bar beside each one (speeds 0 to 1, 0.5 = hover)
 *   CodeCard    dark code panel; lines appear at given frames, `hot` lines are lit
 */

export const HOVER = 0.5;

/** Frames at which the given phrases of the narration start. */
const phrases = (visual: string, beat: number, beats: {dur: number}[], words: string[]) => {
	const cue = cuesFor(lessonJson, `12-03/${visual}`, beat, beats);
	const all = words.map((w) => cue(w));
	return (i: number) => all[i] ?? beats[beat].dur;
};

/** x, y = centre; about 760 wide and 600 tall at s=1. speeds: [FL, FR, BL, BR]. */
export const MotorPlan: React.FC<{x: number; y: number; s?: number; speeds: number[]; spins: number[]; bars?: number; arrows?: number; chip?: number; rot?: number; front?: boolean; hot?: string}> = ({x, y, s = 1, speeds, spins, bars = 1, arrows = 0, chip = 0, rot = 0, front = true, hot}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{front ? <><Arr x1={0} y1={-178} x2={0} y2={-232} color={colors.muted} w={10} /><text x={0} y={-248} fontSize={40} fontWeight={800} fill={colors.muted} textAnchor="middle">FRONT</text></> : null}
		<DroneTop x={0} y={10} s={1.08} rot={rot} spins={spins} pairs arrows={arrows} chip={chip} glow={speeds.map((v) => Math.max(0, Math.min(1, (v - HOVER) * 2.6)))} />
		{bars > 0 ? MOTOR_XY.map(([mx, my], i) => {
			const d = mx < 0 ? -1 : 1;
			const H = 190;
			const v = speeds[i];
			const fast = v > HOVER + 0.08;
			const col = fast ? (hot ?? YEL) : v < HOVER - 0.08 ? '#A9B7C2' : BLUE;
			return (
				<g key={i} transform={`translate(${d * 322} ${my * 1.08 + 10})`} opacity={bars}>
					<rect x={-29} y={-H / 2} width={58} height={H} rx={14} fill="white" stroke="#9A927F" strokeWidth={5} />
					<rect x={-22} y={H / 2 - 7 - v * (H - 14)} width={44} height={v * (H - 14)} rx={9} fill={col} />
					<path d="M -36 0 H 36" stroke={colors.muted} strokeWidth={4} strokeDasharray="9 7" />
				</g>
			);
		}) : null}
	</g>
);

/** Dark code panel. show[i] = frame when line i appears; hot = indexes of lit lines. */
export const CodeCard: React.FC<{x: number; y: number; w: number; lines: string[]; show?: number[]; hot?: number[]; f: number; size?: number; title?: string}> = ({x, y, w, lines, show, hot = [], f, size = 40, title}) => {
	const lh = size * 1.42;
	const top = title ? 58 : 14;
	return (
		<g transform={`translate(${x} ${y})`}>
			<rect width={w} height={top + lines.length * lh + 26} rx={22} fill="#1E2420" />
			{title ? <><path d={`M 0 48 V 22 Q 0 0 22 0 H ${w - 22} Q ${w} 0 ${w} 22 V 48 Z`} fill="#2C3430" /><text x={26} y={35} fontSize={30} fontFamily={mono} fill="#AEB8B1">{title}</text></> : null}
			{lines.map((l, i) => {
				const o = show ? linear(f, show[i], show[i] + 8) : 1;
				const on = hot.includes(i);
				return (
					<g key={i} opacity={o}>
						{on ? <rect x={12} y={top + i * lh + 6} width={w - 24} height={lh} rx={9} fill="#4A4320" /> : null}
						<text x={28} y={top + i * lh + lh * 0.82} fontSize={size} fontFamily={mono} fontWeight={700} fill={on ? '#FFD76A' : '#E8EDE9'} style={{whiteSpace: 'pre'}}>{l}</text>
					</g>
				);
			})}
		</g>
	);
};

/* hook: a loop holds the drone in the air */
export const LoopHook: Visual = ({beatFrame: f, beats}) => {
	const at = phrases('LoopHook', 0, beats, ['A drone stays', 'measures', 'compares', 'corrects', 'the speed of four']);
	const d = tween(f, at(0) - 6, at(0) + 12);
	const run = f >= at(3) + 20;
	const hot = f < at(1) ? [] : run ? [1 + (Math.floor((f - at(3)) / 7) % 3)] : f >= at(3) ? [3] : f >= at(2) ? [2] : [1];
	const wob = Math.sin(f / 9) * 12 * (run ? 0.25 : 1);
	const m = linear(f, at(4), at(4) + 12);
	return (
		<Stage w={760} h={460}>
			<CodeCard x={0} y={40} w={370} title="Python" size={36} f={f} hot={hot} lines={['while flying:', '    measure()', '    compare()', '    correct()']} show={[6, 14, 22, 30]} />
			<g opacity={d}>
				<Sky x={400} w={360} h={460} ground={44} r={28} />
				<path d="M 420 210 H 740" stroke={colors.muted} strokeWidth={4} strokeDasharray="12 10" />
				<DroneSide x={580} y={210 + wob} s={0.72} f={f} tilt={wob * 0.4} view="back" air={[40 + wob, 40 - wob]} />
				<Pill x={580} y={372} text="4 motor speeds" size={34} bg={YEL} stroke="#B07A06" s={m} />
			</g>
		</Stage>
	);
};

/* thrust against weight */
export const ThrustWeight: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const Force: React.FC<{x: number; y: number; up: number; down: number}> = ({x, y, up, down}) => (
		<>
			<Arr x1={x} y1={y - 44} x2={x} y2={y - 44 - up} color={colors.good} w={24} />
			<Arr x1={x} y1={y + 44} x2={x} y2={y + 44 + down} color={colors.bad} w={24} />
		</>
	);
	if (beat === 0) {
		const at = phrases('ThrustWeight', 0, beats, ['pushes air down', 'The air pushes', 'thrust', 'Weight pulls']);
		const air = 74 * tween(f, at(0), at(0) + 14);
		return (
			<Stage>
				<Sky ground={60} />
				<DroneSide x={850} y={300} s={1.4} f={f} view="front" air={air > 4 ? [air, air] : undefined} />
				<Txt x={420} y={420} size={48} color={BLUE} o={linear(f, at(0), at(0) + 10)}>air goes down</Txt>
				<Arr x1={850} y1={225} x2={850} y2={60} p={tween(f, at(1), at(1) + 20)} color={colors.good} w={26} />
				<Pill x={1060} y={110} text="thrust" size={60} color={colors.good} s={f >= at(2) ? pop(f, fps, at(2)) : 0} />
				<Arr x1={850} y1={365} x2={850} y2={530} p={tween(f, at(3), at(3) + 20)} color={colors.bad} w={26} />
				<Pill x={1060} y={480} text="weight" size={60} color={colors.bad} s={f >= at(3) ? pop(f, fps, at(3)) : 0} />
			</Stage>
		);
	}
	if (beat === 1) {
		const at = phrases('ThrustWeight', 1, beats, ['More thrust', 'Less thrust', 'When thrust', 'hover']);
		const y = 330 - 130 * tween(f, at(0), at(1) - 4) + 230 * tween(f, at(1), at(2) - 6) - 120 * tween(f, at(2) - 6, at(2) + 20);
		const mode = f < at(1) ? 0 : f < at(2) ? 1 : 2;
		const up = 110 + 70 * tween(f, at(0), at(0) + 12) - 125 * tween(f, at(1), at(1) + 12) + 55 * tween(f, at(2), at(2) + 12);
		const rows: [string, string][] = [['thrust > weight', 'climbs'], ['thrust < weight', 'sinks'], ['thrust = weight', 'hovers']];
		return (
			<Stage>
				<Sky w={820} ground={60} />
				<Force x={410} y={y} up={up} down={110} />
				<DroneSide x={410} y={y} s={1} f={f} view="front" />
				<Txt x={550} y={y - 95} size={42} anchor="start" color={colors.good}>thrust</Txt>
				<Txt x={550} y={y + 115} size={42} anchor="start" color={colors.bad}>weight</Txt>
				{rows.map(([a, b], i) => {
					const on = i === mode && f >= at(0);
					return (
						<g key={a} transform={`translate(880 ${40 + i * 200}) scale(${f >= at(i) ? 0.9 + 0.1 * pop(f, fps, at(i)) : 0.9})`} opacity={f >= at(i) ? 1 : 0.25}>
							<rect width={800} height={160} rx={28} fill={on ? '#FCE9A8' : 'white'} stroke={on ? '#B07A06' : colors.line} strokeWidth={6} />
							<Txt x={40} y={100} size={58} anchor="start">{a}</Txt><Txt x={760} y={100} size={58} anchor="end" color={BLUE}>{b}</Txt>
						</g>
					);
				})}
			</Stage>
		);
	}
	const at = phrases('ThrustWeight', 2, beats, ['eighty', 'each motor', 'twenty']);
	const q = linear(f, at(1), at(1) + 14);
	const g = linear(f, at(2), at(2) + 10);
	return (
		<Stage>
			<DroneTop x={430} y={320} s={1.15} f={f} glow={[q, q, q, q]} />
			{MOTOR_XY.map(([mx, my], i) => <Pill key={i} x={430 + mx * 2.1} y={320 + my * 1.75} text="20 g" size={48} color={BLUE} s={g} />)}
			<Txt x={1230} y={170} size={64} o={linear(f, at(0), at(0) + 10)}>Tello: about 80 g</Txt>
			<Txt x={1230} y={330} size={100} color={BLUE} o={q}>{g > 0.5 ? '80 ÷ 4 = 20 g' : '80 ÷ 4 = ?'}</Txt>
			<Txt x={1230} y={440} size={50} color={colors.muted} o={g}>each motor lifts a quarter</Txt>
		</Stage>
	);
};

/* torque reaction */
export const TorqueDemo: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	if (beat === 0) {
		const at = phrases('TorqueDemo', 0, beats, ['The motor turns', 'The propeller pushes', 'turning force', 'torque']);
		const body = -110 * tween(f, at(1), beats[0].dur);
		return (
			<Stage>
				<g transform={`translate(600 320) rotate(${body})`}>
					<rect x={-300} y={-62} width={600} height={124} rx={40} fill="#4B5C54" stroke="#33413B" strokeWidth={8} />
					<circle cx={-245} r={14} fill="#FFD76A" /><circle cx={245} r={14} fill="#B9C4BF" />
					<circle r={56} fill="#AEB9B4" stroke="#5F6E67" strokeWidth={8} />
				</g>
				<g transform="translate(600 320)"><Prop r={200} angle={f * 23} color={CW} /><circle r={18} fill="white" /></g>
				<Turn x={600} y={320} r={222} from={-150} sweep={120 * tween(f, at(0), at(0) + 20)} color={CW} w={18} />
				<Turn x={600} y={320} r={300} from={150} sweep={-120 * tween(f, at(1), at(1) + 24)} color={CCW} w={18} />
				<Pill x={1310} y={160} text="propeller: clockwise" size={46} color={CW} s={pop(f, fps, at(0) + 4)} />
				<Pill x={1310} y={300} text="body: counter-clockwise" size={46} color={CCW} s={f >= at(1) ? pop(f, fps, at(1)) : 0} />
				<Txt x={1310} y={470} size={76} color={colors.ink} o={linear(f, at(2), at(2) + 10)}>torque</Txt>
				<Txt x={1310} y={535} size={48} w={600} o={linear(f, at(2), at(2) + 10)}>= a turning force</Txt>
			</Stage>
		);
	}
	const at = phrases('TorqueDemo', 1, beats, ['all four', 'the body would']);
	const t = Math.max(0, f - at(1));
	const rot = -Math.min(t * t * 0.05, 45 + (t - 30) * 3);
	return (
		<Stage>
			<DroneTop x={600} y={320} s={1.15} rot={t > 0 ? rot : 0} spins={[0, 1, 2, 3].map((i) => MOTOR_DIR[i] * (f * 23 + i * 40))} />
			{MOTOR_XY.map(([mx, my], i) => {
				const a = ((t > 0 ? rot : 0) * Math.PI) / 180;
				return <Turn key={i} x={600 + 1.15 * (mx * Math.cos(a) - my * Math.sin(a))} y={320 + 1.15 * (mx * Math.sin(a) + my * Math.cos(a))} r={118} from={200} sweep={140 * tween(f, at(0), at(0) + 14)} color={CW} w={12} />;
			})}
			<Pill x={1310} y={200} text="4 propellers clockwise" size={46} color={CW} s={pop(f, fps, at(0))} />
			{t > 0 ? <><Turn x={600} y={320} r={308} from={-60} sweep={-100 * tween(f, at(1), at(1) + 20)} color={colors.bad} w={18} /><Pill x={1310} y={350} text="the body spins!" size={56} color={colors.bad} s={pop(f, fps, at(1))} /><Mark x={1310} y={490} ok={false} r={56} s={pop(f, fps, at(1) + 14)} /></> : null}
		</Stage>
	);
};

/* two clockwise, two counter-clockwise */
export const TwoEachWay: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = phrases('TwoEachWay', beat, beats, ['two propellers', 'two spin counter', 'on the same']);
	const cw = tween(f, at(0), at(0) + 14);
	const ccw = tween(f, at(1), at(1) + 14);
	const di = tween(f, at(2), at(2) + 24);
	const names = ['front left', 'front right', 'back left', 'back right'];
	return (
		<Stage>
			<g transform="translate(850 330) scale(1.12)">
				<Arr x1={0} y1={-158} x2={0} y2={-212} color={colors.muted} w={10} />
				<text x={0} y={-226} fontSize={38} fontWeight={800} fill={colors.muted} textAnchor="middle">FRONT</text>
				<path d="M -205 -198 L 205 218" stroke={CW} strokeWidth={56} strokeLinecap="round" opacity={0.26} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - di} style={{visibility: di > 0 ? 'visible' : 'hidden'}} />
				<path d="M 205 -198 L -205 218" stroke={CCW} strokeWidth={56} strokeLinecap="round" opacity={0.26} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - di} style={{visibility: di > 0 ? 'visible' : 'hidden'}} />
				<DroneTop x={0} y={10} s={1} spins={[0, 1, 2, 3].map((i) => f * 13 + i * 40)} pairs />
				{MOTOR_XY.map(([mx, my], i) => {
					const p = MOTOR_DIR[i] > 0 ? cw : ccw;
					return <g key={i} transform={`translate(${mx} ${my + 10})`}><Turn x={0} y={0} r={106} from={MOTOR_DIR[i] > 0 ? 200 : -20} sweep={MOTOR_DIR[i] * 140 * p} color={MOTOR_DIR[i] > 0 ? CW : CCW} w={13} /></g>;
				})}
			</g>
			{names.map((n, i) => <Txt key={n} x={i % 2 ? 1150 : 550} y={i < 2 ? 200 : 500} size={40} anchor={i % 2 ? 'start' : 'end'} color={MOTOR_DIR[i] > 0 ? CW : CCW} o={MOTOR_DIR[i] > 0 ? cw : ccw}>{n}</Txt>)}
			<g transform={`translate(190 345) scale(${pop(f, fps, at(0))})`}><rect x={-185} y={-88} width={370} height={176} rx={28} fill={CW} /><text y={-14} fontSize={78} fontWeight={800} fill="white" textAnchor="middle">2</text><text y={52} fontSize={50} fontWeight={800} fill="white" textAnchor="middle">clockwise</text></g>
			<g transform={`translate(1488 345) scale(${pop(f, fps, at(1))})`}><rect x={-210} y={-88} width={420} height={176} rx={28} fill={CCW} /><text y={-14} fontSize={78} fontWeight={800} fill="white" textAnchor="middle">2</text><text y={52} fontSize={43} fontWeight={800} fill="white" textAnchor="middle">counter-clockwise</text></g>
		</Stage>
	);
};

/* the four motor speeds and what the drone does */
type Move = 'computer' | 'climb' | 'pitch' | 'roll' | 'yaw';
const MOVE_CUES: Record<Move, string[]> = {
	computer: ['small computer', 'sets a new', 'hundreds'],
	climb: ['All four motors', 'All four slower', 'Thrust equal'],
	pitch: ['The back two', 'The nose', 'the drone moves', 'This is called'],
	roll: ['The left two', 'The drone tilts', 'moves right', 'This is called'],
	yaw: ['the clockwise pair', 'The torques', 'Speed up the other', 'This is called'],
};
export const DroneMotors: Visual = ({beat, beatFrame: f, beats, moves = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const D = beats[beat].dur;
	const move = (moves as Move[])[beat];
	const at = phrases('DroneMotors', beat, beats, MOVE_CUES[move]);
	const ease = (t: number, c: number) => tween(t, c, c + 14);
	/** speed of motor i at time t */
	const sp = (i: number, t: number): number => {
		const back = i > 1;
		const left = i % 2 === 0;
		const cw = MOTOR_DIR[i] > 0;
		switch (move) {
			case 'computer': return HOVER + (t > at(1) ? Math.sin(t / 4.5 + i * 1.9) * 0.3 * ease(t, at(1)) : 0);
			case 'climb': return HOVER + 0.36 * (ease(t, at(0)) - ease(t, at(1) - 4)) - 0.28 * (ease(t, at(1) - 4) - ease(t, at(2)));
			case 'pitch': return HOVER + (back ? 0.36 : -0.2) * ease(t, back ? at(0) : at(0) + 10);
			case 'roll': return HOVER + (left ? 0.36 : -0.2) * ease(t, left ? at(0) : at(0) + 10);
			case 'yaw': return HOVER + (cw ? 1 : -1) * (0.32 * ease(t, at(0)) - 0.64 * ease(t, at(2)));
			default: return HOVER;
		}
	};
	const speeds = [0, 1, 2, 3].map((i) => sp(i, f));
	const spins = [0, 1, 2, 3].map((i) => spinTo(f, (t) => sp(i, t) * 0.9) + i * 40);
	const chip = move === 'computer' ? 0.5 + 0.5 * Math.sin(f / 5) : 0.01;
	const word = {computer: '', climb: f < at(1) - 4 ? 'climb' : f < at(2) ? 'descend' : 'hover', pitch: 'pitch', roll: 'roll', yaw: 'yaw'}[move];
	const wordAt = {computer: 0, climb: f < at(1) - 4 ? at(0) : f < at(2) ? at(1) - 4 : at(2), pitch: at(3), roll: at(3), yaw: at(3)}[move];
	const cx = 1240;
	let world: React.ReactNode = null;
	const caption = {computer: '', climb: 'from the side', pitch: 'from the side', roll: 'from behind', yaw: 'from above'}[move];
	if (move === 'climb') {
		const y = 350 - 170 * tween(f, at(0), at(1) - 6) + 250 * tween(f, at(1) - 2, at(2) - 4) - 110 * tween(f, at(2) - 4, at(2) + 22);
		const v = speeds[0];
		world = <><DroneSide x={cx} y={y + Math.sin(f / 10) * 3} f={f} air={[24 + v * 74, 24 + v * 74]} /><Arr x1={1560} y1={v > 0.55 ? 330 : 230} x2={1560} y2={v > 0.55 ? 180 : 380} color={v > 0.55 ? colors.good : '#8A5F00'} w={18} o={Math.min(1, Math.abs(v - 0.5) * 6)} /></>;
	} else if (move === 'pitch' || move === 'roll') {
		const tilt = 17 * tween(f, at(1), at(1) + 18);
		const go = tween(f, at(2) - 4, D);
		world = <><g opacity={0.25 * Math.min(1, go * 4)}><DroneSide x={1010} y={270} s={0.82} f={0} still view={move === 'pitch' ? 'side' : 'back'} /></g>
			<DroneSide x={1010 + go * 420} y={270 + Math.sin(f / 10) * 3} s={0.82} f={f} tilt={tilt} view={move === 'pitch' ? 'side' : 'back'} air={[24 + speeds[move === 'pitch' ? 2 : 0] * 74, 24 + speeds[1] * 74]} />
			{move === 'pitch' && tilt > 5 ? <Txt x={1010 + go * 420 + 140} y={176} size={40} color={BLUE} o={1 - go * 2}>nose down</Txt> : null}
			<Arr x1={1000} y1={480} x2={1000 + 480 * go} y2={480} color={colors.good} w={18} /></>;
	} else if (move === 'yaw') {
		const r = -120 * tween(f, at(1), at(2) - 8) + 190 * tween(f, at(2) + 8, D - 6);
		const leftTurn = f < at(2);
		world = <><DroneTop x={cx} y={300} s={0.86} rot={r} pairs spins={spins} />
			<Turn x={cx} y={300} r={236} from={-90} sweep={leftTurn ? -100 * tween(f, at(1), at(1) + 24) : 100 * tween(f, at(2) + 10, at(2) + 34)} color={colors.good} w={17} />
			<Txt x={leftTurn ? 950 : 1530} y={76} size={46} color={colors.good} o={leftTurn ? tween(f, at(1), at(1) + 12) : tween(f, at(2) + 10, at(2) + 22)}>{leftTurn ? 'turn left' : 'turn right'}</Txt></>;
	}
	const ruleTxt = {computer: '', climb: f < at(1) - 4 ? 'All 4 faster' : f < at(2) ? 'All 4 slower' : 'Thrust = weight', pitch: 'Back 2 faster', roll: 'Left 2 faster', yaw: f < at(2) ? 'Clockwise pair faster' : 'Other pair faster'}[move];
	const slide = move === 'computer' ? 470 : 0;
	return (
		<Stage>
			{move !== 'computer' ? <>
				{move === 'yaw' ? <rect x={800} y={0} width={890} height={560} rx={30} fill="#CFE3AC" /> : <Sky x={800} y={0} w={890} h={560} ground={56} />}
				<Txt x={830} y={536} size={36} anchor="start" color={colors.muted}>{caption}</Txt>
				{world}
				<g transform={`translate(${cx} 604) scale(${pop(f, fps, wordAt)})`}><rect x={-170} y={-42} width={340} height={84} rx={24} fill={topic.accent} /><text y={19} fontSize={56} fontWeight={800} fill="white" textAnchor="middle">{word}</text></g>
			</> : null}
			<MotorPlan x={380 + slide} y={300} s={0.96} speeds={speeds} spins={spins} bars={move === 'computer' ? tween(f, at(1) - 10, at(1) + 6) : 1} arrows={1} chip={chip} />
			{ruleTxt ? <Pill x={380} y={596} text={ruleTxt} size={46} bg={YEL} stroke="#B07A06" s={pop(f, fps, move === 'climb' ? wordAt : f >= at(2) && move === 'yaw' ? at(2) : at(0))} /> : null}
			{move === 'computer' ? <>
				<g opacity={appear(f, at(0))}><Arr x1={1330} y1={120} x2={905} y2={290} p={tween(f, at(0), at(0) + 18)} color="#B07A06" w={10} /><Txt x={1345} y={112} size={44} anchor="start">flight controller</Txt></g>
				<Pill x={850} y={598} text="A new speed for each motor, hundreds of times a second" size={42} s={pop(f, fps, at(2))} />
			</> : null}
		</Stage>
	);
};

/* which motors speed up: four cards */
export const MotorTable: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = phrases('MotorTable', 0, beats, ['Climb', 'Forward', 'Right', 'Turn left']);
	const cards: [string, string, string, number[]][] = [
		['Climb', 'throttle', 'all 4 faster', [1, 1, 1, 1]], ['Forward', 'pitch', 'back 2 faster', [0, 0, 1, 1]],
		['Right', 'roll', 'left 2 faster', [1, 0, 1, 0]], ['Turn left', 'yaw', 'clockwise 2 faster', [1, 0, 0, 1]],
	];
	return (
		<Stage>
			{cards.map(([t, n, r, g], i) => {
				const on = f >= at(i);
				const now = on && (i === 3 || f < at(i + 1));
				return (
					<g key={t} transform={`translate(${212 + i * 425} 0)`} opacity={on ? 1 : 0.3}>
						<rect x={-200} y={8} width={400} height={620} rx={30} fill={now ? topic.soft : 'white'} stroke={now ? topic.accent : colors.line} strokeWidth={6} />
						<Txt x={0} y={82} size={62} color={topic.accent}>{t}</Txt><Txt x={0} y={132} size={42} color={colors.muted} w={600}>{n}</Txt>
						<DroneTop x={0} y={345} s={0.72} pairs spins={g.map((v, k) => f * (on ? (v ? 40 : 14) : 14) + k * 40)} glow={g.map((v) => (on ? v * pop(f, fps, at(i)) : 0))} />
						<Txt x={0} y={585} size={42} o={on ? 1 : 0}>{r}</Txt>
					</g>
				);
			})}
		</Stage>
	);
};

/* the control loop: diagram, then the same loop in Python with its real output */
const CODE = ['target = 100', 'height = 0', '', 'for step in range(5):', '    error = target - height', '    height = height + 0.5 * error', '    print(step + 1, height)'];
const HEIGHTS = [50, 75, 87.5, 93.75, 96.875];
const PRINTED = ['50.0', '75.0', '87.5', '93.75', '96.875'];
export const ControlLoop: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	if (beat === 0) {
		const at = phrases('ControlLoop', 0, beats, ['Measure', 'Compare', 'The difference', 'Correct', 'Then start']);
		const pts: [string, string, number, number][] = [['1. Measure', 'the height', 420, 90], ['2. Compare', 'with the target', 640, 460], ['3. Correct', 'the motor speeds', 200, 460]];
		const nowI = f >= at(4) ? Math.floor((f - at(4)) / 9) % 3 : f >= at(3) ? 2 : f >= at(1) ? 1 : f >= at(0) ? 0 : -1;
		const drop = tween(f, 10, at(0)) - tween(f, at(3), at(3) + 40);
		const y = 210 + 170 * drop;
		return (
			<Stage>
				<Arr x1={500} y1={175} x2={590} y2={370} p={tween(f, at(1) - 10, at(1))} color={topic.accent} w={16} />
				<Arr x1={448} y1={460} x2={396} y2={460} p={tween(f, at(3) - 10, at(3))} color={topic.accent} w={16} />
				<Arr x1={225} y1={370} x2={335} y2={175} p={tween(f, at(4), at(4) + 12)} color={topic.accent} w={16} />
				{pts.map(([t, sub, x, yy], i) => <g key={t} transform={`translate(${x} ${yy}) scale(${i === nowI ? 1.05 : 0.97})`} opacity={f >= at([0, 1, 3][i]) - 4 ? 1 : 0.35}><rect x={-190} y={-78} width={380} height={156} rx={28} fill={i === nowI ? '#FCE9A8' : 'white'} stroke={i === nowI ? '#B07A06' : topic.accent} strokeWidth={6} /><Txt x={0} y={-8} size={54}>{t}</Txt><Txt x={0} y={48} size={40} w={600}>{sub}</Txt></g>)}
				<Sky x={900} w={800} ground={60} />
				<path d="M 930 210 H 1670" stroke={colors.good} strokeWidth={6} strokeDasharray="20 14" /><Txt x={940} y={190} size={42} anchor="start" color={colors.good}>target</Txt>
				{[0, 1, 2].map((k) => <Arr key={k} x1={960 + ((f * 5 + k * 60) % 110)} y1={350 + k * 55} x2={1060 + ((f * 5 + k * 60) % 110)} y2={350 + k * 55} color="#7FA9C9" w={9} o={0.8} />)}
				<Txt x={1060} y={530} size={40} color={BLUE}>wind</Txt>
				<DroneSide x={1330} y={y + Math.sin(f / 9) * 3} s={0.86} f={f} view="back" tilt={8 * drop * Math.sin(f / 6)} air={f >= at(3) ? [30 + 60 * during(f, at(3), at(3) + 40), 30 + 60 * during(f, at(3), at(3) + 40)] : undefined} />
				{f >= at(2) && drop > 0.12 ? <><Arr x1={1590} y1={y} x2={1590} y2={218} color={colors.bad} w={12} /><Txt x={1570} y={(y + 230) / 2 + 12} size={46} anchor="end" color={colors.bad}>error</Txt></> : null}
			</Stage>
		);
	}
	if (beat === 1) {
		const at = phrases('ControlLoop', 1, beats, ['The target', 'The drone starts', 'finds the error', 'adds half']);
		const hot = f >= at(3) ? [5] : f >= at(2) ? [4] : f >= at(1) ? [1] : f >= at(0) ? [0] : [];
		const notes: [number, string, number][] = [[0, 'where we want to be (cm)', 0], [1, 'where we are now', 1], [2, 'how far away?', 4], [3, 'close half of the gap', 5]];
		return (
			<Stage>
				<CodeCard x={10} y={40} w={975} title="hover.py" size={48} f={f} lines={CODE} hot={hot} show={CODE.map((_, i) => 4 + i * 5)} />
				{notes.map(([c, t, line]) => <g key={t} transform={`translate(1000 ${98 + line * 68 + 34})`} opacity={linear(f, at(c), at(c) + 10)}><path d="M 0 0 L 26 -16 V 16 Z" fill="#B07A06" /><rect x={24} y={-34} width={660} height={66} rx={16} fill="#FCE9A8" stroke="#B07A06" strokeWidth={4} /><Txt x={50} y={14} size={44} anchor="start">{t}</Txt></g>)}
			</Stage>
		);
	}
	const at = phrases('ControlLoop', 2, beats, ['Fifty', 'Seventy-five', 'Eighty-seven', 'Ninety-three', 'Each correction']);
	const step = [at(0), at(1), at(2), at(3), at(4)];
	const X = (k: number) => 960 + k * 128;
	const Y = (h: number) => 560 - h * 4.4;
	return (
		<Stage>
			<CodeCard x={20} y={20} w={700} title="python hover.py" size={62} f={f} lines={PRINTED.map((v, i) => `${i + 1} ${v}`)} show={step} hot={step.map((_, i) => i).filter((i) => f >= step[i] && (i === 4 || f < step[i + 1]))} />
			<path d={`M ${X(0) - 40} 80 V 560 H 1660`} fill="none" stroke={colors.ink} strokeWidth={6} />
			<path d={`M ${X(0) - 40} ${Y(100)} H 1660`} stroke={colors.good} strokeWidth={6} strokeDasharray="20 14" />
			<Txt x={X(0) - 56} y={Y(100) + 14} size={40} anchor="end" color={colors.good}>100</Txt><Txt x={X(0) - 56} y={Y(50) + 14} size={40} anchor="end">50</Txt><Txt x={X(0) - 56} y={Y(0) + 6} size={40} anchor="end">0</Txt>
			<Txt x={1640} y={Y(100) - 22} size={42} anchor="end" color={colors.good}>target</Txt>
			{[0, ...HEIGHTS].map((h, i, all) => {
				const p = i === 0 ? 1 : tween(f, step[i - 1], step[i - 1] + 16);
				if (p <= 0) return null;
				return <g key={i}>{i ? <line x1={X(i - 1)} y1={Y(all[i - 1])} x2={mix(X(i - 1), X(i), p)} y2={mix(Y(all[i - 1]), Y(h), p)} stroke={topic.accent} strokeWidth={9} strokeLinecap="round" /> : null}<circle cx={X(i)} cy={Y(h)} r={15 * (p > 0.95 ? 1 : 0)} fill={topic.accent} stroke="white" strokeWidth={4} /><Txt x={X(i)} y={606} size={40} o={p}>{i}</Txt></g>;
			})}
			<Txt x={1330} y={650} size={38} color={colors.muted}>step</Txt>
			<Pill x={1370} y={430} text="corrections get smaller" size={42} bg={YEL} stroke="#B07A06" s={f >= at(4) ? pop(f, fps, at(4)) : 0} />
		</Stage>
	);
};

/* try: be the drone with your hand */
const HandSide: React.FC<{tilt: number; dy?: number}> = ({tilt, dy = 0}) => (
	<g transform={`translate(0 ${dy}) rotate(${tilt})`}>
		<path d="M -92 -14 H 6 Q 92 -14 98 -2 Q 98 10 6 14 H -92 Z" fill="#8A5B34" stroke="#4A2C18" strokeWidth={5} strokeLinejoin="round" />
		<path d="M -26 6 Q 6 34 34 26" fill="none" stroke="#4A2C18" strokeWidth={20} strokeLinecap="round" /><path d="M -26 6 Q 6 34 34 26" fill="none" stroke="#8A5B34" strokeWidth={12} strokeLinecap="round" />
		<rect x={-116} y={-21} width={36} height={42} rx={8} fill="#D9771A" />
	</g>
);
const HandTop: React.FC<{rot: number}> = ({rot}) => (
	<g transform={`rotate(${rot})`}>
		{[-27, -9, 9, 27].map((x, i) => <path key={x} d={`M ${x} -8 V ${[-60, -76, -72, -54][i]}`} stroke="#4A2C18" strokeWidth={20} strokeLinecap="round" />)}
		<path d="M 26 26 L 56 -10" stroke="#4A2C18" strokeWidth={22} strokeLinecap="round" />
		<rect x={-39} y={-26} width={78} height={78} rx={22} fill="#8A5B34" stroke="#4A2C18" strokeWidth={5} />
		{[-27, -9, 9, 27].map((x, i) => <path key={x} d={`M ${x} -8 V ${[-60, -76, -72, -54][i]}`} stroke="#8A5B34" strokeWidth={13} strokeLinecap="round" />)}
		<path d="M 24 28 L 56 -10" stroke="#8A5B34" strokeWidth={15} strokeLinecap="round" /><rect x={-30} y={48} width={60} height={34} rx={8} fill="#D9771A" />
	</g>
);
/* the hand seen from behind the wrist */
const HandBack: React.FC<{tilt: number}> = ({tilt}) => (
	<g transform={`rotate(${tilt})`}><rect x={-72} y={-15} width={144} height={30} rx={15} fill="#8A5B34" stroke="#4A2C18" strokeWidth={5} /><rect x={-104} y={-4} width={44} height={20} rx={10} fill="#8A5B34" stroke="#4A2C18" strokeWidth={5} transform="rotate(-14 -72 4)" /><rect x={-35} y={-25} width={70} height={50} rx={17} fill="#D9771A" stroke="#9A4F0D" strokeWidth={4} /></g>
);
export const HandMoves: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const D = beats[0].dur;
	const at = phrases('HandMoves', 0, beats, ['climb', 'Forward:', 'Move right', 'Turn:', 'Say each']);
	const t = [at(0), at(1), at(2), at(3)];
	const cd = at(4);
	// after the voice, keep showing the moves in turn
	const per = (D - cd) / 4;
	const now = f < t[0] ? -1 : f < t[1] ? 0 : f < t[2] ? 1 : f < t[3] ? 2 : f < cd ? 3 : Math.min(3, Math.floor((f - cd) / per));
	const start = f >= cd ? cd + now * per : t[now] ?? 0;
	const p = now < 0 ? 0 : tween(f, start, start + 26);
	const v = (i: number) => (i === now ? p : 0);
	const items: [string, string, React.ReactNode][] = [
		['climb', 'lift up', <HandSide key="a" tilt={0} dy={26 - v(0) * 66} />],
		['pitch', 'front down', <HandSide key="b" tilt={v(1) * 24} />],
		['roll', 'tip right', <HandBack key="c" tilt={v(2) * 26} />],
		['yaw', 'twist', <HandTop key="d" rot={v(3) * 70 * Math.cos(Math.max(0, f - start - 26) / 24)} />],
	];
	return (
		<Stage w={1040} h={300}>
			{items.map(([w, h, el], i) => (
				<g key={w} transform={`translate(${130 + i * 260} 0)`} opacity={now === i || now < 0 ? 1 : 0.5}>
					<rect x={-122} y={4} width={244} height={290} rx={24} fill={now === i ? topic.soft : 'white'} stroke={now === i ? topic.accent : colors.line} strokeWidth={6} />
					<g transform="translate(0 112) scale(0.94)">{el}</g>
					<Txt x={0} y={236} size={46} color={topic.accent}>{w}</Txt><Txt x={0} y={277} size={34} color={colors.muted} w={600}>{h}</Txt>
				</g>
			))}
		</Stage>
	);
};

/* quiz */
export const ForwardQuiz: Visual = ({beatFrame: f, beats}) => {
	const r = quizReveal(lessonJson, beats[0].dur);
	const on = tween(f, r, r + 14);
	const spd = [0.5 - on * 0.2, 0.5 - on * 0.2, 0.5 + on * 0.36, 0.5 + on * 0.36];
	const go = linear(f, r + 14, r + 110);
	return (
		<Stage w={1500} h={250}>
			<g><MotorPlan x={330} y={128} s={0.42} speeds={spd} spins={[0, 1, 2, 3].map((i) => f * 28 + i * 40)} hot="#4CB97A" /></g>
			<Txt x={95} y={215} size={40} color={colors.good} o={on}>back 2</Txt>
			<Sky x={620} y={0} w={860} h={250} ground={30} r={22} />
			<DroneSide x={790 + go * 420} y={130} s={0.62} f={f} tilt={on * 17} air={[20 + spd[2] * 70, 20 + spd[0] * 70]} />
			<Arr x1={1010 + go * 260} y1={60} x2={1120 + go * 260} y2={60} color={on ? colors.good : BLUE} w={14} />
			{on < 0.5 ? <Txt x={1265} y={78} size={52} color={BLUE}>forward?</Txt> : null}
		</Stage>
	);
};

export const visuals = {LoopHook, ThrustWeight, TorqueDemo, TwoEachWay, DroneMotors, MotorTable, ControlLoop, HandMoves, ForwardQuiz};
