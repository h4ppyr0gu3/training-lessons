import React from 'react';
import {useVideoConfig} from 'remotion';
import {colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import lesson from '../../lessons/12-11.json';
import {Arr, BLUE, Controller, DroneSide, DroneTop, Em, Mark, Pill, Stage, Turn, Txt, YEL, during, linear, mix, tween} from './12-01';
import {cuesFor} from './12-06';

/*
 * 12.11 Simulators to try. Own drawings only, no real logos or screens. Reusable:
 *   SimScreen   a simulator picture (800 x 450 units): sky, ground grid, marked pad, drone from behind, two on-screen sticks, ANGLE / ACRO buttons
 *   Screen      a laptop round any 800 x 450 picture     KeyCap   one keyboard key
 *   GoalArt     small path drawing for one practice step
 */

const DARK = '#1F2A24';
type V2 = [number, number];

export const KeyCap: React.FC<{x: number; y: number; t: string; on?: number; w?: number}> = ({x, y, t, on = 0, w = 84}) => (
	<g transform={`translate(${x} ${y + on * 6})`}>
		<rect x={-w / 2} y={-38} width={w} height={84} rx={14} fill="#B9B2A2" opacity={1 - on} />
		<rect x={-w / 2} y={-42} width={w} height={80} rx={14} fill={on > 0.3 ? YEL : 'white'} stroke={on > 0.3 ? '#8A5F00' : '#9A927F'} strokeWidth={5} />
		<text y={15} fontSize={44} fontWeight={800} textAnchor="middle" fill={colors.ink}>{t}</text>
	</g>
);

const MiniStick: React.FC<{x: number; y: number; v: V2}> = ({x, y, v}) => (
	<g transform={`translate(${x} ${y})`}>
		<circle r={66} fill="#0F1A15" opacity={0.45} stroke="white" strokeWidth={4} />
		<circle cx={v[0] * 36} cy={-v[1] * 36} r={27} fill="white" stroke={BLUE} strokeWidth={5} />
	</g>
);

/** gx, gy = drone place in the picture, tilt in degrees, crash 0..1 = lying on the ground. */
export const SimScreen: React.FC<{
	x: number; y: number; s?: number; id: string; f: number; gx?: number; gy?: number; tilt?: number; crash?: number; mode?: 'angle' | 'acro' | null;
	left?: V2; right?: V2; sticks?: boolean; ds?: number; spin?: number; children?: React.ReactNode;
}> = ({x, y, s = 1, id, f, gx = 400, gy = 220, tilt = 0, crash = 0, mode = null, left = [0, 0], right = [0, 0], sticks = true, ds = 0.62, spin = 0, children}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<defs><clipPath id={`sim-${id}`}><rect width={800} height={450} rx={14} /></clipPath></defs>
		<g clipPath={`url(#sim-${id})`}>
			<rect width={800} height={450} fill="#BFE0F2" /><rect y={250} width={800} height={200} fill="#8FA79A" />
			<g stroke="#A9BDB2" strokeWidth={4}>{Array.from({length: 17}).map((_, i) => <line key={i} x1={400 + (i - 8) * 60} y1={250} x2={400 + (i - 8) * 210} y2={450} />)}{[262, 284, 320, 376].map((k) => <line key={k} x1={0} x2={800} y1={k} y2={k} />)}</g>
			<ellipse cx={400} cy={372} rx={104} ry={24} fill="none" stroke="white" strokeWidth={8} />
			<ellipse cx={gx} cy={375} rx={70} ry={12} fill="#1F2A24" opacity={0.28} />
			<g transform={`translate(${gx} ${mix(gy, 340, crash)}) scale(${Math.cos(spin)} 1)`}><DroneSide x={0} y={0} s={ds} f={f} view="back" tilt={tilt + crash * 38} still={crash > 0.6} /></g>
			{crash > 0.7 ? <g stroke={colors.bad} strokeWidth={9} strokeLinecap="round">{[0, 60, 120, 180, 240, 300].map((a) => <line key={a} x1={gx + 120 * Math.cos((a * Math.PI) / 180)} y1={325 + 60 * Math.sin((a * Math.PI) / 180)} x2={gx + 160 * Math.cos((a * Math.PI) / 180)} y2={325 + 82 * Math.sin((a * Math.PI) / 180)} />)}</g> : null}
			{sticks ? <><MiniStick x={96} y={354} v={left} /><MiniStick x={704} y={354} v={right} /></> : null}
			{mode ? (['angle', 'acro'] as const).map((m, i) => (
				<g key={m} transform={`translate(${310 + i * 180} 42)`}><rect x={-82} y={-28} width={164} height={56} rx={14} fill={mode === m ? YEL : 'white'} stroke={DARK} strokeWidth={4} /><text y={13} fontSize={36} fontWeight={800} textAnchor="middle" fill={colors.ink}>{m.toUpperCase()}</text></g>
			)) : null}
			{children}
		</g>
		<rect width={800} height={450} rx={14} fill="none" stroke={DARK} strokeWidth={12} />
	</g>
);

export const Screen: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-20} y={-20} width={840} height={490} rx={26} fill="#2C3833" />{children}
		<path d="M -90 470 H 890 L 850 508 H -50 Z" fill="#8A9891" />
	</g>
);

const Code: React.FC<{x: number; y: number; size?: number; color?: string; o?: number; children: React.ReactNode}> = ({x, y, size = 38, color = colors.ink, o = 1, children}) => (
	<text x={x} y={y} fontSize={size} fontWeight={700} fontFamily={mono} fill={color} opacity={o} style={{whiteSpace: 'pre'}}>{children}</text>
);

/* ------------------------------ hook ------------------------------ */

export const ErrorIsFree: Visual = ({beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-11/ErrorIsFree', 0, beats);
	const {fps} = useVideoConfig();
	const a1 = c('A real drone crash');
	const a2 = c('In a simulator');
	const o1 = 1 - tween(f, a1 - 8, a1);
	const o2 = tween(f, a1, a1 + 8) * (1 - tween(f, a2 - 8, a2));
	const o3 = tween(f, a2, a2 + 8);
	const fall = tween(f, a1 + 6, a1 + 30);
	const key = c('press one key');
	const crash = tween(f, a2 + 2, a2 + 16) * (1 - tween(f, key + 8, key + 14));
	return (
		<Stage w={760} h={460}>
			{o1 > 0 ? <g opacity={o1}>
				<rect width={760} height={450} rx={24} fill="#1E2420" /><rect width={760} height={60} rx={24} fill="#2C3430" /><Code x={28} y={42} size={32} color="#AEB8B1">Python</Code>
				<Code x={30} y={130} size={42} color="#E8EDE9" o={tween(f, 6, 12)}>{'>>> print(5 / 0)'}</Code>
				<Code x={30} y={190} size={35} color="#FF8A80" o={tween(f, c('read the error') - 4, c('read the error') + 4)}>ZeroDivisionError: division by zero</Code>
				<Code x={30} y={280} size={42} color="#E8EDE9" o={tween(f, c('ran it again') - 8, c('ran it again'))}>{'>>> print(5 / 2)'}</Code>
				<Code x={30} y={340} size={42} color="#8EC5FF" o={tween(f, c('ran it again') + 6, c('ran it again') + 12)}>2.5</Code>
				<Pill x={560} y={390} text="cost: 0" size={46} color={colors.good} s={pop(f, fps, c('cost nothing'))} />
			</g> : null}
			{o2 > 0 ? <g opacity={o2}>
				<rect width={760} height={450} rx={24} fill="#DCEBF5" /><path d="M 0 370 H 760 V 426 Q 760 450 736 450 H 24 Q 0 450 0 426 Z" fill="#B7AE9C" />
				<DroneSide x={330} y={mix(90, 322, fall)} s={0.9} f={f} view="back" tilt={mix(0, 28, fall)} still={fall > 0.9} />
				{fall > 0.95 ? <><path d="M 520 330 l 70 -26 l 12 16 z M 130 350 l -66 -18 l 4 -20 z" fill="#4F6C66" /><Mark x={640} y={90} ok={false} r={50} s={pop(f, fps, a1 + 30)} /></> : null}
				<Pill x={390} y={422} text="broken parts, or an injury" size={40} color={colors.bad} s={pop(f, fps, c('can break'))} />
			</g> : null}
			{o3 > 0 ? <g opacity={o3}>
				<SimScreen x={0} y={0} s={0.94} id="hook" f={f} gy={mix(330, 190, tween(f, c('fly again'), c('fly again') + 20))} crash={crash} sticks={false} />
				<g transform="translate(660 350) scale(1.4)"><KeyCap x={0} y={0} t="R" on={during(f, key, key + 14, 4)} /></g>
			</g> : null}
		</Stage>
	);
};

/* ------------------------------ fpv0 ------------------------------ */

const KEYS: [string, number, number][] = [['W', 1160, 130], ['A', 1064, 226], ['S', 1160, 226], ['D', 1256, 226], ['↑', 1500, 130], ['←', 1404, 226], ['↓', 1500, 226], ['→', 1596, 226], ['R', 1160, 430]];

export const Fpv0: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-11/Fpv0', beat, beats);
	const {fps} = useVideoConfig();
	const bob = Math.sin(f / 14) * 8;
	if (beat === 0) {
		const open = c('Open');
		const typed = Math.floor(linear(f, 8, 34) * 8);
		const show = tween(f, open, open + 12);
		const phone = tween(f, c('on a phone') - 4, c('on a phone') + 10);
		return (
			<Stage>
				<Screen x={90} y={80} s={0.92}>
					<rect width={800} height={450} fill="white" /><rect width={800} height={60} fill="#DCE6EF" /><rect x={70} y={9} width={660} height={42} rx={21} fill="white" /><Code x={96} y={42} size={36}>{'fpv0.com'.slice(0, typed)}</Code>
					{show > 0 ? <g opacity={show}><SimScreen x={53} y={62} s={0.86} id="lap" f={f} gy={200 + bob} mode="acro" /></g> : null}
				</Screen>
				<g opacity={phone} transform={`translate(${mix(60, 0, phone)} 0)`}>
					<rect x={1010} y={300} width={560} height={300} rx={36} fill="#1F2A24" /><SimScreen x={1050} y={315} s={0.6} id="ph" f={f + 20} gy={210 + bob} mode="acro" />
				</g>
				{[['free', 'It is free'], ['no account', 'no account'], ['4 GB of memory', 'four gigabytes']].map(([t, q], i) => <g key={t}><Mark x={1090} y={60 + i * 80} ok r={28} s={pop(f, fps, c(q))} /><Txt x={1140} y={76 + i * 80} size={48} anchor="start" o={tween(f, c(q), c(q) + 8)}>{t}</Txt></g>)}
			</Stage>
		);
	}
	if (beat === 1) {
		const press = c('press ANGLE');
		const p0 = c('push the right');
		const p1 = c('let go');
		const angle = f > press + 14;
		const push = tween(f, p0, p0 + 10) * (1 - tween(f, p1 + 4, p1 + 12));
		const t = 24 * tween(f, p0 + 4, p0 + 22) * (1 - tween(f, p1 + 8, p1 + 26));
		const cur = tween(f, press - 16, press + 6);
		return (
			<Stage>
				<SimScreen x={60} y={20} s={1.33} id="ang" f={f} gx={400 + t * 2} gy={195 + bob * 0.5} tilt={t} mode={angle ? 'angle' : 'acro'} right={[push, 0]} ds={0.85} />
				<g transform={`translate(${mix(800, 478, cur)} ${mix(420, 88, cur)}) scale(${1 - 0.15 * during(f, press + 8, press + 16, 4)})`}>{f < p0 - 4 ? <path d="M 0 0 L 0 62 L 16 48 L 28 76 L 42 70 L 30 43 L 52 42 Z" fill="white" stroke={DARK} strokeWidth={6} strokeLinejoin="round" /> : null}</g>
				{!angle ? <><Txt x={1420} y={130} size={64} color={colors.bad}>Acro</Txt><Txt x={1420} y={190} size={44}>harder mode</Txt></> : null}
				{angle ? <g opacity={tween(f, press + 14, press + 24)}><Txt x={1420} y={130} size={64} color={colors.good}>ANGLE</Txt><Txt x={1420} y={190} size={44}>start with this</Txt></g> : null}
				{f > p0 ? <Pill x={1420} y={320} text={f < p1 + 4 ? 'push: it tilts' : 'let go'} size={46} /> : null}
				<Pill x={1420} y={430} text="level again" size={50} color={colors.good} s={pop(f, fps, c('goes level'))} />
			</Stage>
		);
	}
	if (beat === 2) {
		const w = [c('W and S'), c('A and D'), c('The arrow'), c('R puts')];
		const wave = (a: number, b: number) => (f > a && f < b - 3 ? Math.sin(((f - a) / Math.max(1, b - a)) * Math.PI * 2) : 0);
		const thr = wave(w[0], w[1]);
		const yaw = wave(w[1], w[2]);
		const mid = mix(w[2], w[3], 0.5);
		const pit = wave(w[2], mid);
		const rol = wave(mid, w[3]);
		const r = f > w[3];
		const on = (k: string) => ({W: thr, S: -thr, A: -yaw, D: yaw, '↑': pit, '↓': -pit, '←': -rol, '→': rol, R: r ? during(f, w[3], w[3] + 24, 4) : 0} as Record<string, number>)[k];
		const word = f >= w[3] ? 'back to start' : f >= w[2] ? 'pitch and roll' : f >= w[1] ? 'yaw' : f >= w[0] ? 'throttle' : 'Mode 2';
		return (
			<Stage>
				<SimScreen x={40} y={40} s={1.18} id="key" f={f} gx={400 + rol * 120} gy={(r ? mix(200, 330, tween(f, w[3] + 4, w[3] + 14)) : 210 - thr * 70)} tilt={rol * 16} spin={yaw * 1.1} mode="angle" left={[yaw, thr]} right={[rol, pit]} ds={0.8 - pit * 0.2} />
				<g opacity={0.25 + 0.75 * tween(f, c('On a keyboard'), c('On a keyboard') + 12)}>
					{KEYS.map(([t, x, y]) => <KeyCap key={t} x={x} y={y} t={t} on={Math.max(0, Math.min(1, on(t) * 1.6))} />)}
					<Txt x={1160} y={330} size={40} color={colors.muted}>left stick</Txt><Txt x={1500} y={330} size={40} color={colors.muted}>right stick</Txt><Txt x={1225} y={445} size={40} color={colors.muted} anchor="start">back to the start</Txt>
				</g>
				<Pill x={1330} y={560} text={word} size={56} bg={YEL} stroke="#B07A06" />
			</Stage>
		);
	}
	const ins = c('Install');
	const mb = c('only about');
	const off = c('without internet');
	const fly = tween(f, ins + 6, ins + 40);
	return (
		<Stage>
			<Screen x={90} y={90} s={0.72}><rect width={800} height={450} fill="white" /><rect width={800} height={60} fill="#DCE6EF" /><Code x={40} y={44} size={40}>fpv0.com</Code><SimScreen x={53} y={62} s={0.86} id="i1" f={f} gy={200 + bob} mode="angle" /></Screen>
			<Arr x1={780} y1={260} x2={960} y2={260} p={fly} color={BLUE} w={18} />
			<Pill x={846} y={180} text="about 1.4 MB" size={40} s={pop(f, fps, mb)} />
			<rect x={1010} y={110} width={640} height={350} rx={42} fill="#1F2A24" />
			{f < off - 20 ? <g><rect x={1050} y={130} width={560} height={310} rx={14} fill="#DCEEFF" /><g transform={`translate(1330 270) scale(${pop(f, fps, ins + 36)})`}><rect x={-75} y={-75} width={150} height={150} rx={34} fill={BLUE} /><DroneTop x={0} y={0} s={0.3} f={f} /></g><Txt x={1330} y={400} size={40} o={tween(f, ins + 40, ins + 50)}>installed</Txt></g>
				: <SimScreen x={1050} y={128} s={0.7} id="i2" f={f} gx={400 + Math.sin(f / 16) * 110} gy={190} tilt={Math.cos(f / 16) * 11} mode="angle" />}
			<g opacity={tween(f, off - 14, off - 4)}><Em x={1230} y={550} size={90}>🌐</Em><path d="M 1186 596 L 1274 504" stroke={colors.bad} strokeWidth={14} strokeLinecap="round" /><Txt x={1300} y={567} size={50} anchor="start" color={colors.good}>still flies</Txt></g>
		</Stage>
	);
};

/* ------------------------------ two programs ------------------------------ */

const Memory: React.FC<{x: number; y: number; n: number; p: number; color: string}> = ({x, y, n, p, color}) => (
	<g>{Array.from({length: 8}).map((_, i) => <rect key={i} x={x + i * 54} y={y} width={46} height={66} rx={8} fill={i < n * p ? color : 'white'} stroke={i < n ? color : colors.line} strokeWidth={5} />)}</g>
);
const Card: React.FC<{on: number; o?: number}> = ({on, o = 1}) => {
	const topic = useTopic();
	return <rect y={0} width={1560} height={300} rx={30} fill="white" opacity={o} stroke={on > 0.5 ? topic.accent : colors.line} strokeWidth={6} />;
};

export const TwoPrograms: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-11/TwoPrograms', beat, beats);
	const {fps} = useVideoConfig();
	const A = beat === 0;
	const g = (q: string) => tween(f, c(q), c(q) + 14);
	const row = (sky: boolean) => {
		const live = sky ? !A : A;
		if (sky && A) return null;
		const m = live ? g(sky ? 'eight gigabytes' : 'Four gigabytes') : 1;
		const v = live ? g(sky ? 'graphics card' : 'no separate') : 1;
		const fr = live ? g(sky ? 'free on Steam' : 'free for personal') : 1;
		return (
			<g transform={`translate(70 ${sky ? 330 : 10})`} opacity={live ? 1 : 0.75}>
				<Card on={live ? 1 : 0} />
				<SimScreen x={26} y={36} s={0.51} id={sky ? 'sd' : 'sh'} f={f} gx={400 + Math.sin(f / 18) * (sky ? 170 : 80)} gy={185} tilt={Math.cos(f / 18) * (sky ? 24 : 10)} sticks={false} ds={0.75} />
				<Txt x={470} y={66} size={54} anchor="start" color={BLUE}>{sky ? 'FPV.SkyDive' : 'Static Horizon'}</Txt>
				<Txt x={470} y={146} size={44} anchor="start">Memory</Txt><Memory x={660} y={98} n={sky ? 8 : 4} p={m} color={sky ? '#C2560C' : colors.good} /><Txt x={1110} y={148} size={50} anchor="start" o={m}>{sky ? '8 GB' : '4 GB'}</Txt>
				<Txt x={470} y={214} size={44} anchor="start" o={v} color={sky ? '#C2560C' : colors.good}>{sky ? 'Needs a graphics card' : 'No separate graphics card needed'}</Txt>
				<Txt x={470} y={272} size={44} anchor="start" o={fr}>{sky ? 'Free on Steam' : 'Free for personal use'}</Txt>
			</g>
		);
	};
	return (
		<Stage>
			{row(false)}{row(true)}
			{A ? <g transform={`translate(850 470) scale(${pop(f, fps, c('A paid'))})`}><rect x={-560} y={-62} width={1120} height={124} rx={28} fill="#FFF3C9" stroke="#B07A06" strokeWidth={5} /><text y={17} fontSize={48} fontWeight={800} textAnchor="middle" fill={colors.ink}>Paid training centre? Ask the author first.</text></g> : null}
		</Stage>
	);
};

/* ------------------------------ the Tello library ------------------------------ */

const PROG = ['from djitellopySim import Tello', '', 'drone = Tello()', 'drone.connect()', 'drone.takeoff()', 'drone.move_forward(100)', 'drone.rotate_clockwise(90)', 'drone.land()'];

export const TelloSim: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-11/TelloSim', beat, beats);
	const {fps} = useVideoConfig();
	const ch = beat === 0 ? c('change the import') : 0;
	const to = beat === 0 ? c('to D J I tello pie sim') : -100;
	const cue = beat === 1 ? [c('Connect'), c('Take off'), c('Move forward'), c('Turn ninety'), c('Land')] : [];
	const cur = beat === 1 ? cue.filter((q) => f >= q - 3).length - 1 : -1;
	const seg = (i: number, len: number) => (beat === 1 ? tween(f, cue[i], cue[i] + len) : 0);
	const up = seg(1, 24) - seg(4, 26);
	const fwd = seg(2, 40);
	const rot = seg(3, 26);
	const side = rot > 0.5;
	const sq = Math.max(0.12, Math.abs(Math.cos(rot * Math.PI)));
	const ds = mix(0.62, 0.42, fwd);
	const fx = mix(1330, 1330, fwd);
	const floor = mix(505, 400, fwd);
	const pip = beat === 0 ? c('Install it') : 0;
	const cmd = 'python -m pip install djitellopy-sim';
	return (
		<Stage>
			<rect x={20} y={20} width={900} height={500} rx={20} fill="white" stroke="#CFC6B4" strokeWidth={5} /><rect x={20} y={20} width={900} height={56} rx={20} fill="#E4DCCB" /><Code x={46} y={60} size={34} color={colors.muted}>flight.py</Code>
			{PROG.map((l, i) => {
				const hot = i === 0 ? (beat === 0 ? tween(f, ch, ch + 10) : 0) : cur >= 0 && i - 3 === cur ? 1 : 0;
				const y = 126 + i * 50;
				const old = i === 0 && beat === 0 && f < to;
				return <g key={i}>{hot ? <rect x={32} y={y - 38} width={876} height={52} rx={10} fill="#FCE9A8" opacity={hot} /> : null}<Code x={46} y={y} size={40} color={i === 0 && !old && beat === 0 ? colors.good : colors.ink}>{old ? 'from djitellopy import Tello' : l}</Code></g>;
			})}
			{beat === 0 ? <g opacity={tween(f, pip - 8, pip)}><rect x={20} y={545} width={900} height={86} rx={18} fill="#1E2420" /><Code x={44} y={602} size={40} color="#E8EDE9">{cmd.slice(0, Math.floor(linear(f, pip, pip + 40) * cmd.length))}</Code></g> : <Pill x={470} y={585} text="the other lines do not change" size={44} color={colors.good} s={pop(f, fps, 6)} />}
			<defs><clipPath id="ts-win"><rect x={980} y={76} width={700} height={480} /></clipPath></defs>
			<rect x={970} y={20} width={720} height={546} rx={20} fill="#2C3833" /><Txt x={1000} y={60} size={34} anchor="start" color="white">simulator window</Txt>
			<g clipPath="url(#ts-win)">
				<rect x={980} y={76} width={700} height={480} fill="#E8EEF2" /><rect x={980} y={330} width={700} height={226} fill="#C9D3CD" />
				<g stroke="#AAB8B0" strokeWidth={4}>{Array.from({length: 15}).map((_, i) => <line key={i} x1={1330 + (i - 7) * 60} y1={330} x2={1330 + (i - 7) * 190} y2={556} />)}{[346, 372, 410, 470].map((k) => <line key={k} x1={980} x2={1680} y1={k} y2={k} />)}</g>
				{fwd > 0.02 ? <><line x1={1330} y1={505} x2={1330} y2={floor} stroke={BLUE} strokeWidth={9} strokeDasharray="16 12" /><Txt x={1360} y={470} size={42} color={BLUE} anchor="start" o={fwd}>100 cm</Txt></> : null}
				<ellipse cx={fx} cy={floor + 4} rx={115 * ds * 1.4} ry={18 * ds} fill="#1F2A24" opacity={0.3} />
				<g transform={`translate(${fx} ${floor - 36 * ds - up * 190}) scale(${rot > 0 && rot < 1 ? sq : 1} 1)`}><DroneSide x={0} y={0} s={ds} f={f} guards view={side ? 'side' : 'back'} still={beat === 0 || up < 0.03} /></g>
				{rot > 0.02 && cur === 3 ? <Turn x={fx} y={floor - 36 * ds - 190} r={118} from={-150} sweep={90 * rot} color={BLUE} w={12} /> : null}
			</g>
			{beat === 0 ? <Txt x={1330} y={620} size={44} o={tween(f, c('without a drone'), c('without a drone') + 10)}>no real drone needed</Txt> : <Txt x={1330} y={620} size={46} color={BLUE}>{['connected', 'takes off', 'forward 100 cm', 'turns 90° right', 'lands'][cur] ?? ''}</Txt>}
		</Stage>
	);
};

/* ------------------------------ SITL ------------------------------ */

const WP: V2[] = [[620, 300], [780, 170], [1010, 210], [1060, 380], [820, 420]];
const box = (x: number, y: number, w: number, h: number, col: string, a: string, b: string, s: number) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill="white" stroke={col} strokeWidth={7} /><text y={-h / 2 + 62} fontSize={50} fontWeight={800} textAnchor="middle" fill={col}>{a}</text><text y={-h / 2 + 116} fontSize={40} fontWeight={600} textAnchor="middle" fill={colors.ink}>{b}</text></g>
);

export const Sitl: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-11/Sitl', beat, beats);
	const {fps} = useVideoConfig();
	const topic = useTopic();
	if (beat === 0) {
		const r = c('The real flight');
		const p = c('controls a pretend');
		const flow = (i: number) => ((f / 60 + i / 3) % 1);
		return (
			<Stage>
				<Pill x={850} y={50} text="Mission Planner: free, for Windows" size={46} s={pop(f, fps, 4)} />
				<Txt x={850} y={165} size={62} color={topic.accent} o={tween(f, c('software in'), c('software in') + 10)}>SITL = software in the loop</Txt>
				{box(400, 380, 520, 300, colors.good, 'REAL flight code', 'measure, compare, correct', pop(f, fps, r))}
				{f > r ? <Txt x={400} y={490} size={42} color={colors.muted}>runs on your computer</Txt> : null}
				{box(1300, 380, 520, 300, '#C2560C', 'PRETEND drone', 'motors and sensors', pop(f, fps, p))}
				{f > p ? <DroneSide x={1300} y={490 + Math.sin(f / 10) * 5} s={0.42} f={f} /> : null}
				{f > p + 8 ? <>
					<Arr x1={680} y1={320} x2={1020} y2={320} p={tween(f, p + 8, p + 26)} color={BLUE} w={13} /><Txt x={850} y={292} size={38} color={BLUE}>motor speeds</Txt>
					<Arr x1={1020} y1={450} x2={680} y2={450} p={tween(f, p + 20, p + 38)} color={BLUE} w={13} /><Txt x={850} y={510} size={38} color={BLUE}>height, tilt</Txt>
					{f > p + 40 ? [0, 1, 2].map((i) => <g key={i}><circle cx={690 + flow(i) * 280} cy={320} r={11} fill={YEL} /><circle cx={1010 - flow(i) * 280} cy={450} r={11} fill={YEL} /></g>) : null}
				</> : null}
			</Stage>
		);
	}
	const tab = c('Open the Simulation');
	const mod = c('Choose the frame');
	const clk = c('Then click');
	const way = c('Put waypoints');
	const fly = c('watch the drone');
	const end = beats[beat].dur - 16;
	const plan = f >= way - 6;
	const t = linear(f, fly, end) * WP.length;
	const k = Math.min(WP.length - 1, Math.floor(t));
	const A = WP[k];
	const B = WP[(k + 1) % WP.length];
	const q = Math.min(1, t - k);
	const ang = (Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / Math.PI + 90;
	const stepAt = [tab, mod, clk, way];
	return (
		<Stage>
			<rect x={520} y={10} width={1150} height={610} rx={20} fill="#2C3833" />
			{['Plan', 'Simulation'].map((n, i) => { const on = i === 1 ? f > tab + 6 && !plan : plan; return <g key={n}><rect x={545 + i * 270} y={26} width={250} height={60} rx={12} fill={on ? YEL : '#51615A'} /><Txt x={670 + i * 270} y={69} size={40} color={on ? colors.ink : 'white'}>{n}</Txt></g>; })}
			<rect x={536} y={98} width={1118} height={506} rx={8} fill={plan ? '#DDE8CF' : 'white'} />
			{!plan && f > tab + 6 ? <g>
				<Txt x={590} y={176} size={44} anchor="start">Model</Txt><rect x={750} y={128} width={330} height={70} rx={10} fill={f > mod ? '#FFF3C9' : 'white'} stroke={f > mod ? '#B07A06' : '#9A927F'} strokeWidth={5} /><Txt x={775} y={177} size={42} anchor="start" o={tween(f, mod + 10, mod + 18)}>quad frame</Txt><path d="M 1036 154 l 24 0 l -12 18 z" fill={colors.ink} />
				{['plane', 'multirotor', 'rover'].map((n, i) => { const on = i === 1 && f > clk; return <g key={n} transform={`translate(${710 + i * 340} 400) scale(${on ? 1.06 : 1})`}><rect x={-150} y={-130} width={300} height={260} rx={24} fill={on ? '#FFF3C9' : '#F4F1EA'} stroke={on ? '#B07A06' : '#CFC6B4'} strokeWidth={6} />{i === 1 ? <DroneTop x={0} y={-24} s={0.36} f={f} still={!on} /> : <Em x={0} y={-24} size={120}>{i ? '🚙' : '✈️'}</Em>}<Txt x={0} y={108} size={42}>{n}</Txt></g>; })}
			</g> : null}
			{plan ? <g>
				<path d="M 536 470 Q 800 520 1000 480 T 1654 440" fill="none" stroke="#9CC7E4" strokeWidth={46} /><path d="M 1180 98 L 1290 604" stroke="#F6F1E4" strokeWidth={26} /><rect x={1340} y={170} width={210} height={150} fill="#C5D9A2" />
				{WP.map(([x, y], i) => { const on = pop(f, fps, way + 4 + i * 8); const n = WP[(i + 1) % WP.length]; return <g key={i}><line x1={x + 100} y1={y} x2={n[0] + 100} y2={n[1]} stroke={BLUE} strokeWidth={7} strokeDasharray="16 10" opacity={tween(f, way + 14 + i * 8, way + 22 + i * 8)} /><g transform={`translate(${x + 100} ${y}) scale(${on})`}><circle r={30} fill="white" stroke={BLUE} strokeWidth={6} /><text y={14} fontSize={38} fontWeight={800} textAnchor="middle" fill={BLUE}>{i + 1}</text></g></g>; })}
				{f > fly - 6 ? <DroneTop x={mix(A[0], B[0], q) + 100} y={mix(A[1], B[1], q)} s={0.24} rot={ang} f={f} /> : null}
			</g> : null}
			{['Simulation tab', 'Model first', 'Click multirotor', 'Add waypoints'].map((n, i) => <g key={n} opacity={tween(f, stepAt[i] - 4, stepAt[i] + 8)}><circle cx={64} cy={90 + i * 130} r={36} fill={topic.accent} /><Txt x={64} y={105 + i * 130} size={42} color="white">{i + 1}</Txt><Txt x={116} y={105 + i * 130} size={46} anchor="start">{n}</Txt></g>)}
			<Txt x={30} y={612} size={40} anchor="start" color="#C2560C" o={tween(f, c('stronger'), c('stronger') + 10)}>needs a stronger PC</Txt>
		</Stage>
	);
};

/* ------------------------------ practice plan ------------------------------ */

/** Path of one practice step, t from 0 to 1, about 200 x 150 units round 0, 0. */
const pathAt = (k: number, t: number): V2 => {
	if (k === 1) { const s = (t % 1) * 4; const i = Math.floor(s) % 4; const C: V2[] = [[-70, 55], [-70, -55], [70, -55], [70, 55]]; const q = s - Math.floor(s); return [mix(C[i][0], C[(i + 1) % 4][0], q), mix(C[i][1], C[(i + 1) % 4][1], q)]; }
	if (k === 2) return [Math.sin(t * Math.PI * 2) * 85, Math.sin(t * Math.PI * 4) * 48];
	return [0, 0];
};
export const GoalArt: React.FC<{k: number; f: number; t: number}> = ({k, f, t}) => {
	const [x, y] = pathAt(k, t);
	return (
		<g>
			{k === 0 ? <><line x1={-80} x2={80} y1={66} y2={66} stroke={colors.muted} strokeWidth={6} /><DroneSide x={0} y={-6 + Math.sin(f / 11) * 4} s={0.4} f={f} view="back" /></> : null}
			{k === 1 ? <rect x={-70} y={-55} width={140} height={110} fill="none" stroke={BLUE} strokeWidth={6} strokeDasharray="12 9" /> : null}
			{k === 2 ? <path d={Array.from({length: 41}).map((_, i) => `${i ? 'L' : 'M'} ${pathAt(2, i / 40).join(' ')}`).join(' ')} fill="none" stroke={BLUE} strokeWidth={6} strokeDasharray="12 9" /> : null}
			{k === 1 || k === 2 ? <DroneTop x={x} y={y} s={0.16} f={f} /> : null}
			{k === 3 ? <><path d="M -60 70 H 60" stroke={colors.good} strokeWidth={14} strokeLinecap="round" /><DroneSide x={0} y={mix(-50, 42, Math.min(1, (t % 1) * 1.4))} s={0.36} f={f} view="back" /></> : null}
			{k === 4 ? <DroneSide x={Math.sin(f / 16) * 26} y={0} s={0.44} f={f} view="front" tilt={Math.cos(f / 16) * 6} /> : null}
			{k === 5 ? <g transform={`rotate(${t * 360})`}><DroneSide x={0} y={0} s={0.4} f={f} view="back" /></g> : null}
		</g>
	);
};
const STEPS = [['Hover', '30 seconds'], ['Square', ''], ['Figure of eight', ''], ['Land on a mark', ''], ['Nose-in', 'left and right reversed'], ['Acro', 'last']];

export const PracticePlan: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-11/PracticePlan', beat, beats);
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = beat === 0 ? [c('One, hover'), c('Two, fly'), c('Three, fly'), c('Four, land'), 1e6, 1e6] : [-99, -99, -99, -99, c('Five'), c('Six')];
	const tick = beat === 0 ? c('three times') : -99;
	const now = at.filter((a) => f >= a).length - 1;
	return (
		<Stage>
			{STEPS.map(([n, sub], i) => {
				const on = f >= at[i];
				const cur = i === now && !(beat === 0 && f >= tick);
				return (
					<g key={n} transform={`translate(${285 + (i % 3) * 565} ${155 + Math.floor(i / 3) * 325}) scale(${on ? 0.92 + 0.08 * pop(f, fps, at[i]) : 0.92})`} opacity={on ? 1 : 0.35}>
						<rect x={-265} y={-148} width={530} height={296} rx={28} fill="white" stroke={cur ? topic.accent : i === 5 && on ? '#C2560C' : colors.line} strokeWidth={cur ? 9 : 6} />
						<circle cx={-215} cy={-98} r={32} fill={topic.accent} /><Txt x={-215} y={-83} size={42} color="white">{i + 1}</Txt>
						<Txt x={-168} y={-82} size={46} anchor="start">{n}</Txt>
						{sub ? <Txt x={-168} y={-36} size={36} anchor="start" color={colors.muted}>{sub}</Txt> : null}
						{on ? <g transform={`translate(${i > 3 ? 0 : -95} 52)`}><GoalArt k={i} f={f} t={Math.max(0, f - at[i]) / 75} /></g> : null}
						{i < 4 ? [0, 1, 2].map((k) => { const s = beat === 1 ? 1 : pop(f, fps, tick + k * 14 + i * 4); return <g key={k}><circle cx={95 + k * 62} cy={90} r={25} fill="white" stroke={colors.line} strokeWidth={5} /><Mark x={95 + k * 62} y={90} ok r={27} s={s} /></g>; }) : null}
					</g>
				);
			})}
		</Stage>
	);
};

/* ------------------------------ sticks, permission ------------------------------ */

export const RealSticks: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cuesFor(lesson, '12-11/RealSticks', beat, beats);
	const {fps} = useVideoConfig();
	if (beat === 0) {
		const s = c('A stick can');
		const u = c('So a USB');
		const v = f < s ? 0 : 0.5 - 0.5 * Math.cos((f - s) / 24);
		const k = f > 4 && Math.floor(f / 22) % 2 === 0 ? 1 : 0;
		const meter = (x: number, p: number, col: string) => <g><rect x={x} y={150} width={70} height={300} rx={14} fill="white" stroke={colors.line} strokeWidth={6} /><rect x={x + 8} y={442 - 284 * p} width={54} height={284 * p} rx={8} fill={col} /><Txt x={x + 35} y={505} size={42} color={col}>{`${Math.round(p * 100)}%`}</Txt></g>;
		return (
			<Stage>
				<Txt x={330} y={80} size={52}>Key: on or off</Txt>
				<g transform="translate(240 290) scale(1.9)"><KeyCap x={0} y={0} t="W" on={k} /></g>{meter(420, k, '#C2560C')}
				<g opacity={tween(f, s - 8, s + 4)}><Txt x={1160} y={80} size={52}>Stick: 0 to 100%</Txt><Controller x={1010} y={300} s={1} left={[0, v * 2 - 1]} hi="left" />{meter(1440, v, colors.good)}</g>
				<g opacity={tween(f, u, u + 10)}><Pill x={1010} y={570} text="USB controller, or radio as a joystick" size={46} color={colors.good} s={pop(f, fps, u)} /></g>
				{f > u ? <Mark x={1590} y={570} ok r={40} s={pop(f, fps, u + 10)} /> : null}
			</Stage>
		);
	}
	const no = c('not permission');
	const law = c('The law');
	return (
		<Stage>
			<SimScreen x={60} y={80} s={0.82} id="ok" f={f} gx={400 + Math.sin(f / 18) * 120} gy={185} tilt={Math.cos(f / 18) * 12} mode="angle" /><Txt x={388} y={515} size={48}>simulator</Txt><Mark x={690} y={100} ok r={46} s={pop(f, fps, 6)} />
			<Arr x1={750} y1={270} x2={930} y2={270} p={tween(f, 14, 30)} color={colors.muted} w={16} />{f > no ? <g transform={`translate(840 270) scale(${pop(f, fps, no)})`}><path d="M -46 -46 L 46 46 M 46 -46 L -46 46" stroke={colors.bad} strokeWidth={22} strokeLinecap="round" /></g> : null}
			<rect x={970} y={80} width={660} height={370} rx={18} fill="#CDE7F6" /><path d="M 970 370 H 1630 V 432 Q 1630 450 1612 450 H 988 Q 970 450 970 432 Z" fill="#A9C98A" /><DroneSide x={1300} y={324} s={0.7} f={f} still view="back" /><Txt x={1300} y={515} size={48}>outside</Txt>
			<g transform={`translate(1300 190) scale(${pop(f, fps, law)})`}><rect x={-300} y={-58} width={600} height={116} rx={22} fill="white" stroke={colors.bad} strokeWidth={6} /><text y={16} fontSize={44} fontWeight={800} textAnchor="middle" fill={colors.ink}>Law + trainer's rules</text></g>
			<Pill x={850} y={595} text="Check your own authority's rules first" size={46} s={pop(f, fps, law + 14)} />
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {ErrorIsFree, Fpv0, TwoPrograms, TelloSim, Sitl, PracticePlan, RealSticks};
