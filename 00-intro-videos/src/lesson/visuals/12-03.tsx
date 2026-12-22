import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Arr, BLUE, CCW, CW, DroneSide, DroneTop, MOTOR_DIR, MOTOR_XY, Pill, Sky, Stage, Turn, Txt, YEL, cueAt, linear, mix, spinTo, tween} from './12-01';

/*
 * How a drone flies. Reusable:
 *   MotorPlan   the four motors from above with a speed bar beside each one (speeds 0 to 1, 0.5 = hover)
 *   Hawk        a flapping hawk
 */

export const HOVER = 0.5;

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

export const Hawk: React.FC<{x: number; y: number; s?: number; flap: number}> = ({x, y, s = 1, flap}) => {
	const w = flap * 74;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			{[-1, 1].map((d) => <path key={d} d={`M ${d * 14} -12 Q ${d * 84} ${-42 + w * 0.55} ${d * 176} ${-14 + w} Q ${d * 158} ${14 + w * 0.9} ${d * 134} ${12 + w * 0.8} Q ${d * 122} ${30 + w * 0.7} ${d * 102} ${22 + w * 0.6} Q ${d * 70} ${36 + w * 0.3} ${d * 14} 24 Z`} fill="#7A4B27" stroke="#4A2C15" strokeWidth={5} strokeLinejoin="round" />)}
			<path d="M -26 -8 Q -28 42 -11 60 L -22 98 L 22 98 L 11 60 Q 28 42 26 -8 Q 20 -30 0 -30 Q -20 -30 -26 -8 Z" fill="#9A6535" stroke="#4A2C15" strokeWidth={5} strokeLinejoin="round" />
			<circle cy={-34} r={24} fill="#C48A50" stroke="#4A2C15" strokeWidth={5} /><circle cx={-9} cy={-38} r={4} fill="#1E1712" /><circle cx={9} cy={-38} r={4} fill="#1E1712" /><path d="M -7 -30 L 7 -30 L 0 -14 Z" fill={YEL} />
		</g>
	);
};

/* hook */
export const HawkAndDrone: Visual = ({beatFrame: f, beats, cues}) => {
	const at = cueAt(cues, 0, beats[0].dur);
	const strong = tween(f, at(0), at(0) + 10);
	const flap = Math.sin(f / mix(5, 2.8, strong));
	const rise = tween(f, at(0), at(1) + 40);
	const d = tween(f, at(2) - 6, at(2) + 14);
	const push = tween(f, at(3), at(3) + 14);
	const up = tween(f, at(4), at(4) + 34);
	const flow = (x: number, y: number, n: number, o: number) => (
		<g opacity={o}>{Array.from({length: n}).map((_, i) => { const t = (f / 24 + i * 0.37) % 1; return <Arr key={i} x1={x + (i - (n - 1) / 2) * 62} y1={y + t * 36} x2={x + (i - (n - 1) / 2) * 62} y2={y + 66 + t * 36} color="#4E9FCE" w={10} o={1 - t * 0.6} />; })}</g>
	);
	return (
		<Stage w={760} h={460}>
			<Sky w={760} h={460} ground={48} r={28} />
			<Hawk x={190} y={mix(235, 118, rise)} s={0.92} flap={flap} />
			{flow(190, mix(345, 228, rise), 4, strong)}
			<g opacity={d}>
				<DroneSide x={560} y={mix(260, 128, up)} s={0.86} f={f} view="front" />
				{[-120, 120].map((dx) => <React.Fragment key={dx}>{flow(560 + dx, mix(290, 158, up), 2, push)}</React.Fragment>)}
			</g>
		</Stage>
	);
};

/* the ugali pot from above, with two people stirring */
export const UgaliPot: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const same = tween(f, at(1), at(1) + 12);
	const pot = f < at(2) - 4 ? 0 : f < at(3) - 6 ? Math.pow(Math.min(40, f - at(2) + 4), 2) / 80 * 2.4 + Math.max(0, f - at(2) - 36) * 2.4 : 0;
	const potEnd = (() => { const k = at(3) - 6 - at(2); return Math.pow(Math.min(40, k + 4), 2) / 80 * 2.4 + Math.max(0, k - 36) * 2.4; })();
	const second = f >= at(3) - 6;
	const calm = tween(f, at(3) - 6, at(3) + 24);
	const potRot = second ? potEnd + 26 * (1 - Math.pow(1 - calm, 2)) : pot;
	const a = f * 4.2 * Math.min(1, f / 20);
	const b = second ? -(f - at(3) + 6) * 4.2 + at(3) * 4.2 : a;
	const cx = 850;
	const cy = 320;
	const stick = (deg: number, side: number, col: string) => {
		const r = 62;
		const ox = cx + side * 58;
		const tx = ox + Math.cos((deg * Math.PI) / 180) * r;
		const ty = cy + Math.sin((deg * Math.PI) / 180) * r;
		const hx = cx + side * 420 + Math.cos((deg * Math.PI) / 180) * 26;
		const hy = cy + Math.sin((deg * Math.PI) / 180) * 26;
		return (
			<g>
				{/* person from above: shoulders, arms, head */}
				<path d={`M ${cx + side * 520} ${cy - 62} L ${hx} ${hy} L ${cx + side * 520} ${cy + 62}`} fill="none" stroke="#6B4226" strokeWidth={26} strokeLinejoin="round" strokeLinecap="round" />
				<ellipse cx={cx + side * 555} cy={cy} rx={52} ry={104} fill={col} stroke="rgba(0,0,0,.15)" strokeWidth={4} />
				<circle cx={cx + side * 545} cy={cy} r={46} fill="#1E1712" />
				<path d={`M ${hx + side * 30} ${hy} L ${tx} ${ty}`} stroke="#A8733E" strokeWidth={20} strokeLinecap="round" /><ellipse cx={tx} cy={ty} rx={24} ry={17} fill="#8A5B2C" />
				<circle cx={hx} cy={hy} r={19} fill="#6B4226" />
			</g>
		);
	};
	const turning = !second && f > at(2);
	return (
		<Stage>
			{/* fire */}
			{Array.from({length: 14}).map((_, i) => { const t = (i / 14) * Math.PI * 2; const r = 232 + Math.sin(f / 4 + i * 2) * 11; return <path key={i} d={`M ${cx + Math.cos(t - 0.16) * 205} ${cy + Math.sin(t - 0.16) * 205} L ${cx + Math.cos(t) * r} ${cy + Math.sin(t) * r} L ${cx + Math.cos(t + 0.16) * 205} ${cy + Math.sin(t + 0.16) * 205} Z`} fill={i % 2 ? '#F2691E' : '#FFB52E'} />; })}
			<g transform={`translate(${cx} ${cy}) rotate(${potRot})`}>
				{[0, 180].map((d) => <path key={d} transform={`rotate(${d})`} d="M 196 -34 Q 262 0 196 34" fill="none" stroke="#2C3430" strokeWidth={20} />)}
				<circle r={207} fill="#4A5650" stroke="#2C3430" strokeWidth={9} /><circle r={176} fill="#FBF3D9" />
				<path d="M -110 -50 q 50 -30 90 6 M 20 90 q 50 20 90 -26 M -96 74 q 30 30 60 18" stroke="#E5D5A2" strokeWidth={11} fill="none" strokeLinecap="round" />
			</g>
			{stick(a, -1, '#8E3FB0')}{stick(b + 180, 1, '#2C82C9')}
			{/* which way each one stirs */}
			<g opacity={tween(f, 16, 30)}><Turn x={330} y={95} r={52} from={-160} sweep={270} color={CW} w={13} /></g>
			<g opacity={tween(f, 16, 30)}><Turn x={1370} y={95} r={52} from={second ? -20 : -160} sweep={second ? -270 : 270} color={second ? CCW : CW} w={13} /></g>
			<Pill x={850} y={50} text={second ? 'Opposite ways' : 'The same way'} size={52} s={second ? pop(f, fps, at(3) - 4) : same} color={second ? colors.good : colors.ink} />
			<Txt x={850} y={612} size={52} color={colors.bad} o={turning ? tween(f, at(2), at(2) + 10) : 0}>The pot turns!</Txt>
			<Txt x={850} y={612} size={52} color={colors.good} o={tween(f, at(4), at(4) + 10)}>The pot stays still</Txt>
		</Stage>
	);
};

/* two clockwise, two counter-clockwise */
export const TwoEachWay: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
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
type Move = 'brain' | 'climb' | 'pitch' | 'roll' | 'yaw';
export const DroneMotors: Visual = ({beat, beatFrame: f, beats, cues, moves = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const D = beats[beat].dur;
	const move = (moves as Move[])[beat];
	const ease = (t: number, c: number) => tween(t, c, c + 14);
	/** speed of motor i at time t */
	const sp = (i: number, t: number): number => {
		const back = i > 1;
		const left = i % 2 === 0;
		const cw = MOTOR_DIR[i] > 0;
		switch (move) {
			case 'brain': return HOVER + (t > at(1) ? Math.sin(t / 4.5 + i * 1.9) * 0.3 * ease(t, at(1)) : 0);
			case 'climb': return HOVER + 0.36 * (ease(t, at(0)) - ease(t, at(1) - 4)) - 0.28 * (ease(t, at(1) - 4) - ease(t, at(2)));
			case 'pitch': return HOVER + (back ? 0.36 : -0.2) * ease(t, back ? at(0) : at(0) + 10);
			case 'roll': return HOVER + (left ? 0.36 : -0.2) * ease(t, left ? at(0) : at(0) + 10);
			case 'yaw': return HOVER + (cw ? 1 : -1) * (0.32 * ease(t, at(0)) - 0.64 * ease(t, at(2)));
			default: return HOVER;
		}
	};
	const speeds = [0, 1, 2, 3].map((i) => sp(i, f));
	const spins = [0, 1, 2, 3].map((i) => spinTo(f, (t) => sp(i, t) * 0.9) + i * 40);
	const chip = move === 'brain' ? 0.5 + 0.5 * Math.sin(f / 5) : 0.01;
	const word = {brain: '', climb: f < at(1) - 4 ? 'climb' : f < at(2) ? 'come down' : 'hover', pitch: 'pitch', roll: 'roll', yaw: 'yaw'}[move];
	const wordAt = {brain: 0, climb: f < at(1) - 4 ? at(0) : f < at(2) ? at(1) - 4 : at(2), pitch: at(3), roll: at(3), yaw: at(3)}[move];
	const cx = 1240;
	let world: React.ReactNode = null;
	const caption = {brain: '', climb: 'from the side', pitch: 'from the side', roll: 'from behind', yaw: 'from above'}[move];
	if (move === 'climb') {
		const y = 350 - 170 * tween(f, at(0), at(1) - 6) + 250 * tween(f, at(1) - 2, at(2) - 4) - 110 * tween(f, at(2) - 4, at(2) + 22);
		const v = speeds[0];
		world = <><DroneSide x={cx} y={y + Math.sin(f / 10) * 3} f={f} air={[24 + v * 74, 24 + v * 74]} /><Arr x1={1560} y1={v > 0.55 ? 330 : 230} x2={1560} y2={v > 0.55 ? 180 : 380} color={v > 0.55 ? colors.good : '#8A5F00'} w={18} o={Math.min(1, Math.abs(v - 0.5) * 6)} /></>;
	} else if (move === 'pitch' || move === 'roll') {
		const tilt = 17 * tween(f, at(1), at(1) + 18);
		const go = tween(f, at(2) - 4, D);
		world = <><g opacity={0.25 * Math.min(1, go * 4)}><DroneSide x={1010} y={270} s={0.82} f={0} still view={move === 'pitch' ? 'side' : 'back'} /></g>
			<DroneSide x={1010 + go * 420} y={270 + Math.sin(f / 10) * 3} s={0.82} f={f} tilt={tilt} view={move === 'pitch' ? 'side' : 'back'} air={[24 + speeds[move === 'pitch' ? 2 : 0] * 74, 24 + speeds[1] * 74]} />
			{move === 'pitch' && tilt > 5 ? <Txt x={1010 + go * 420 + 140} y={176} size={40} color={BLUE} o={1 - go * 2}>nose dips</Txt> : null}
			<Arr x1={1000} y1={480} x2={1000 + 480 * go} y2={480} color={colors.good} w={18} /></>;
	} else if (move === 'yaw') {
		const r = -120 * tween(f, at(1), at(2) - 8) + 190 * tween(f, at(2) + 8, D - 6);
		const leftTurn = f < at(2);
		world = <><DroneTop x={cx} y={300} s={0.86} rot={r} pairs spins={spins} />
			<Turn x={cx} y={300} r={236} from={-90} sweep={leftTurn ? -100 * tween(f, at(1), at(1) + 24) : 100 * tween(f, at(2) + 10, at(2) + 34)} color={colors.good} w={17} />
			<Txt x={leftTurn ? 950 : 1530} y={76} size={46} color={colors.good} o={leftTurn ? tween(f, at(1), at(1) + 12) : tween(f, at(2) + 10, at(2) + 22)}>{leftTurn ? 'turn left' : 'turn right'}</Txt></>;
	}
	const ruleTxt = {brain: '', climb: f < at(1) - 4 ? 'All 4 faster' : f < at(2) ? 'All 4 slower' : 'Just enough push', pitch: 'Back 2 faster', roll: 'Left 2 faster', yaw: f < at(2) ? 'Clockwise pair faster' : 'Other pair faster'}[move];
	const slide = move === 'brain' ? 470 : 0;
	return (
		<Stage>
			{move !== 'brain' ? <>
				{move === 'yaw' ? <rect x={800} y={0} width={890} height={560} rx={30} fill="#CFE3AC" /> : <Sky x={800} y={0} w={890} h={560} ground={56} />}
				<Txt x={830} y={536} size={36} anchor="start" color={colors.muted}>{caption}</Txt>
				{world}
				<g transform={`translate(${cx} 604) scale(${pop(f, fps, wordAt)})`}><rect x={-170} y={-42} width={340} height={84} rx={24} fill={topic.accent} /><text y={19} fontSize={56} fontWeight={800} fill="white" textAnchor="middle">{word}</text></g>
			</> : null}
			<MotorPlan x={380 + slide} y={300} s={0.96} speeds={speeds} spins={spins} bars={move === 'brain' ? tween(f, at(1) - 10, at(1) + 6) : 1} arrows={1} chip={chip} />
			{ruleTxt ? <Pill x={380} y={596} text={ruleTxt} size={46} bg={YEL} stroke="#B07A06" s={pop(f, fps, move === 'climb' ? wordAt : f >= at(2) && move === 'yaw' ? at(2) : at(0))} /> : null}
			{move === 'brain' ? <>
				<g opacity={appear(f, at(0))}><Arr x1={1330} y1={120} x2={905} y2={290} p={tween(f, at(0), at(0) + 18)} color="#B07A06" w={10} /><Txt x={1350} y={112} size={50} anchor="start">the brain</Txt></g>
				<Pill x={850} y={598} text="A new speed for each motor, many times a second" size={42} s={pop(f, fps, at(2))} />
			</> : null}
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
export const HandMoves: Visual = ({beatFrame: f, beats, cues}) => {
	const topic = useTopic();
	const D = beats[0].dur;
	const at = cueAt(cues, 0, D);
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
export const ForwardQuiz: Visual = ({beatFrame: f, beats, cues}) => {
	const r = cueAt(cues, 0, beats[0].dur)(0);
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

export const visuals = {HawkAndDrone, UgaliPot, TwoEachWay, DroneMotors, HandMoves, ForwardQuiz};
