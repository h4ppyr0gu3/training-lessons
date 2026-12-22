import React from 'react';
import {useVideoConfig} from 'remotion';
import {colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import lessonJson from '../../lessons/12-08.json';
import {Arr, BLUE, Bubble, DroneSide, DroneTop, Em, Mark, Person, Stage, TickList, Turn, Txt, YEL, during, linear, mix, tween} from './12-01';
import {Waves, cuesFor, quizReveal} from './12-06';
import {Term} from './2-08';
import type {TermItem} from './2-08';

/*
 * 12.8 Programming a drone. Reusable:
 *   CodeBox     white editor window (SVG): coloured Python, any line can glow
 *   FloorPath   top-down floor grid (1 square = 50 cm); the drone flies `at` steps:
 *               each side = 1 step forward + 1 step turning right, so 8 steps close a square
 *   Key         keyboard key
 */

const KW = '#B5520A';
const STR = '#2E7D4F';
const tokens = (t: string): [string, string][] =>
	(t.match(/#.*|"[^"]*"|\b(?:from|import|if|else|for|in|try|finally|def|with|as)\b|\b\d+\b|\w+|[^\w"#]+/g) ?? []).map((w) => [
		w,
		w[0] === '#' ? colors.muted : w[0] === '"' ? STR : /^(from|import|if|else|for|in|try|finally|def|with|as)$/.test(w) ? KW : /^\d+$/.test(w) ? BLUE : colors.ink,
	]);

export const CodeText: React.FC<{x: number; y: number; t: string; size: number; shown?: number; o?: number}> = ({x, y, t, size, shown = t.length, o = 1}) => {
	let left = shown;
	return (
		<text x={x} y={y} fontSize={size} fontFamily={mono} fontWeight={600} opacity={o} style={{whiteSpace: 'pre'}}>
			{tokens(t).map(([w, c], i) => {
				const part = w.slice(0, Math.max(0, left));
				left -= w.length;
				return part ? <tspan key={i} fill={c}>{part}</tspan> : null;
			})}
		</text>
	);
};
/** lines[i] typed so far = shown[i] (default all); hot[i] 0..1 = glow. Line k sits at y + 78 + (k + .5) * lh. */
export const CodeBox: React.FC<{x: number; y: number; w: number; h: number; title?: string; lines: string[]; size?: number; lh?: number; shown?: (i: number) => number; hot?: (i: number) => number; hotColor?: string; children?: React.ReactNode}> = ({x, y, w, h, title = 'square.py', lines, size = 38, lh = 50, shown, hot, hotColor = '#FCE9A8', children}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect width={w} height={h} rx={20} fill="white" stroke="#CFC6B4" strokeWidth={5} />
		<path d={`M 3 56 V 20 Q 3 3 20 3 H ${w - 20} Q ${w - 3} 3 ${w - 3} 20 V 56 Z`} fill="#E4DCCB" />
		<text x={26} y={41} fontSize={34} fontWeight={700} fontFamily={mono} fill={colors.muted}>{title}</text>
		{lines.map((l, i) => {
			const g = hot?.(i) ?? 0;
			const cy = 78 + (i + 0.5) * lh;
			return (
				<g key={i}>
					{g > 0.01 ? <rect x={10} y={cy - lh / 2} width={w - 20} height={lh} rx={10} fill={hotColor} opacity={g} /> : null}
					<CodeText x={26} y={cy + size * 0.33} t={l} size={size} shown={shown?.(i)} />
				</g>
			);
		})}
		{children}
	</g>
);
export const Key: React.FC<{x: number; y: number; t: string; w?: number; s?: number; down?: number}> = ({x, y, t, w = 150, s = 1, down = 0}) => {
	const topic = useTopic();
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<rect x={-w / 2} y={-62} width={w} height={136} rx={22} fill="#C9C0AE" />
			<rect x={-w / 2} y={-70 + down * 12} width={w} height={124} rx={22} fill={down > 0.3 ? topic.soft : 'white'} stroke={down > 0.3 ? topic.accent : '#B8AF9C'} strokeWidth={6} />
			<text y={12 + down * 12} fontSize={56} fontWeight={800} textAnchor="middle" fill={colors.ink}>{t}</text>
		</g>
	);
};

/* ------------------------------ the floor ------------------------------ */

const CORNERS: [number, number][] = [[0, 1], [0, 0], [1, 0], [1, 1], [0, 1]];
/** Place and heading after `step` steps (0 to 8). Units: sides of the square. */
export const squareAt = (step: number) => {
	const q = Math.min(7.9999, Math.max(0, step));
	const k = Math.floor(q / 2);
	const part = q - k * 2;
	const go = step >= 8 ? 1 : Math.min(1, part);
	const turn = step >= 8 ? 1 : Math.max(0, part - 1);
	const [a, b] = [CORNERS[k], CORNERS[k + 1]];
	return {x: mix(a[0], b[0], go), y: mix(a[1], b[1], go), rot: (k + turn) * 90, side: k, go, turn};
};
export const FloorPath: React.FC<{x: number; y: number; w: number; h: number; cell: number; ox: number; oy: number; step: number; clip: string; hover?: number; f: number; icon?: 'drone' | 'finger'; ds?: number; labels?: boolean; children?: React.ReactNode}> = ({x, y, w, h, cell, ox, oy, step, clip, hover = 1, f, icon = 'drone', ds = 0.42, labels = true, children}) => {
	const topic = useTopic();
	const p = squareAt(step);
	const px = ox + p.x * cell;
	const py = oy + p.y * cell;
	const pts = CORNERS.slice(0, p.side + 1).map(([a, b]) => `${ox + a * cell} ${oy + b * cell}`).concat(`${px} ${py}`);
	const lines = (n: number, o: number) => Array.from({length: n}).map((_, i) => o + i * cell);
	return (
		<g transform={`translate(${x} ${y})`}>
			<clipPath id={clip}><rect width={w} height={h} rx={26} /></clipPath>
			<g clipPath={`url(#${clip})`}>
				<rect width={w} height={h} fill="#EFE6D2" />
				{lines(9, (ox % cell) - cell).map((v) => <line key={`v${v}`} x1={v} x2={v} y1={0} y2={h} stroke="#D8CBB0" strokeWidth={5} />)}
				{lines(9, (oy % cell) - cell).map((v) => <line key={`h${v}`} y1={v} y2={v} x1={0} x2={w} stroke="#D8CBB0" strokeWidth={5} />)}
				<rect x={ox - cell * 0.36} y={oy + cell * 0.64} width={cell * 0.72} height={cell * 0.72} fill="none" stroke="#B07A06" strokeWidth={8} strokeDasharray="22 12" />
				<path d={`M ${pts.join(' L ')}`} fill="none" stroke={topic.accent} strokeWidth={13} strokeDasharray="3 24" strokeLinecap="round" />
				{icon === 'drone' ? (
					<>
						<ellipse cx={px + 26 * hover} cy={py + 30 * hover} rx={cell * 0.26} ry={cell * 0.26} fill="#000" opacity={0.08 * hover} />
						<DroneTop x={px} y={py} s={ds * (0.86 + 0.14 * hover)} rot={p.rot} f={hover > 0.02 ? f : 0} still={hover <= 0.02} />
					</>
				) : null}
				{p.turn > 0.02 && p.turn < 0.98 ? <Turn x={px} y={py} r={cell * 0.5} from={p.rot - 90 - p.turn * 90} sweep={p.turn * 90} color={colors.good} w={13} /> : null}
				{children}
			</g>
			<rect width={w} height={h} rx={26} fill="none" stroke="#CFC4AE" strokeWidth={6} />
			{icon === 'finger' ? <g transform={`translate(${px} ${py})`}><circle r={16} fill={colors.bad} opacity={0.55} /><Em x={6} y={46} size={100}>👆🏾</Em></g> : null}
			{labels ? <Txt x={w - 22} y={h - 22} size={34} anchor="end" color="#7A6A48">1 square = 50 cm</Txt> : null}
		</g>
	);
};

/* ================================ hook ================================ */

export const CatAndDrone: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-08/CatAndDrone', 0, beats);
	const today = cue('Today the');
	const wrong = cue('And if');
	const wall = cue('hits a real');
	const chk = cue('So we check');
	const cat = squareAt(((f / 14) % 8 + 8) % 8);
	const dStep = f < wrong ? (Math.max(0, f - today) / 13) % 8 : 0;
	const d = squareAt(dStep);
	const crash = tween(f, wrong + 4, wall + 6);
	const D = linear(f, today - 6, today + 8);
	const back = tween(f, chk, chk + 16);
	const rx = 405;
	return (
		<Stage w={760} h={460}>
			<rect x={0} y={30} width={345} height={340} rx={24} fill="white" stroke="#3D7EE8" strokeWidth={8} />
			<rect x={92} y={108} width={160} height={160} fill="none" stroke="#C9D8F2" strokeWidth={9} strokeDasharray="4 18" strokeLinecap="round" />
			<Em x={92 + cat.x * 160} y={108 + cat.y * 160} size={104} flip={cat.side < 2}>🐈</Em>
			<Txt x={172} y={420} size={42}>Scratch cat</Txt>
			<g opacity={D}>
				<rect x={rx} y={30} width={345} height={340} rx={24} fill="#EFE6D2" stroke="#B9A67C" strokeWidth={8} />
				<rect x={rx + 316} y={34} width={26} height={332} fill="#A5552F" />
				{f < wrong ? <rect x={rx + 92} y={118} width={150} height={150} fill="none" stroke="#1F6FB2" strokeWidth={9} strokeDasharray="4 18" strokeLinecap="round" /> : null}
				{f < wrong
					? <DroneTop x={rx + 92 + d.x * 150} y={118 + d.y * 150} s={0.34} rot={d.rot} f={f} />
					: <DroneTop x={mix(mix(rx + 92, rx + 262, crash), rx + 150, back)} y={mix(268, 200, crash)} s={0.34} rot={90 + (f > wall + 6 && back < 0.5 ? Math.sin(f) * 7 : 0)} f={f} />}
				{f > wall + 4 && back < 0.5 ? <Em x={rx + 296} y={200} size={120} s={pop(f, fps, wall + 4)}>💥</Em> : null}
				{back > 0 ? <><Em x={rx + 200} y={290} size={96} s={back}>🔍</Em><Mark x={rx + 80} y={100} ok s={back} r={42} /></> : null}
				<Txt x={rx + 172} y={420} size={42} color="#1F6FB2">Real drone</Txt>
			</g>
		</Stage>
	);
};

/* ================================ blocks to Python ================================ */

const ROWS: {b: string; c: string; ink: string; py: string; ind: number; cue: string}[] = [
	{b: 'take off', c: '#2F8F5B', ink: 'white', py: 'tello.takeoff()', ind: 0, cue: 'take off'},
	{b: 'repeat 4 times', c: '#FFAB19', ink: '#2B1C00', py: 'for side in range(4):', ind: 0, cue: 'repeat four'},
	{b: 'fly forward 50 cm', c: '#3D7EE8', ink: 'white', py: '    tello.move_forward(50)', ind: 1, cue: 'fly forward'},
	{b: 'turn right 90 degrees', c: '#7A4FC9', ink: 'white', py: '    tello.rotate_clockwise(90)', ind: 1, cue: 'turn right'},
	{b: 'land', c: '#2F8F5B', ink: 'white', py: 'tello.land()', ind: 0, cue: 'then land'},
];
export const BlocksToPython: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-08/BlocksToPython', beat, beats);
	const D = beats[beat].dur;
	const Y = (i: number) => 92 + i * 104;
	const at = (i: number) => (beat === 0 ? cue(ROWS[i].cue) : 12 + i * ((D * 0.72) / 5));
	return (
		<Stage>
			<Txt x={20} y={42} size={44} anchor="start" color={colors.muted}>Blocks</Txt>
			{beat === 0 ? null : <Txt x={860} y={42} size={44} anchor="start" color={colors.muted} o={linear(f, 0, 10)}>Python</Txt>}
			{(() => {
				const s = beat === 0 ? (f >= at(1) ? pop(f, fps, at(1)) : 0) : 1;
				return <path d={`M 0 ${Y(1) + 60} H 44 V ${Y(3) + 98} H 420 V ${Y(3) + 116} H 0 Z`} fill="#FFAB19" opacity={s} />;
			})()}
			{ROWS.map((r, i) => {
				const s = beat === 0 ? (f >= at(i) ? pop(f, fps, at(i)) : 0) : 1;
				const x = r.ind * 54;
				const w = 640 - r.ind * 54;
				const on = beat === 1 ? linear(f, at(i), at(i) + 8) : 0;
				const cy = Y(i) + 44 + (i === 4 ? 24 : 0);
				return (
					<g key={i}>
						{s > 0.01 ? <g transform={`translate(${x - (1 - s) * 200} ${cy})`} opacity={Math.min(1, s * 1.5)}><rect y={-44} width={w} height={92} rx={16} fill={r.c} stroke="rgba(0,0,0,0.18)" strokeWidth={4} /><text x={30} y={18} fontSize={48} fontWeight={800} fill={r.ink}>{r.b}</text></g> : null}
						{beat === 1 ? (
							<>
								<Arr x1={660} y1={cy} x2={836} y2={cy} p={on} color={r.c} w={13} />
								<g opacity={on}>
									<rect x={855} y={cy - 44} width={845} height={92} rx={16} fill="white" stroke={r.c} strokeWidth={6} />
									<rect x={855} y={cy - 44} width={18} height={92} rx={8} fill={r.c} />
									<CodeText x={895} y={cy + 15} t={r.py} size={46} shown={Math.floor(linear(f, at(i) + 4, at(i) + Math.min(24, D * 0.14)) * r.py.length + 0.01)} />
								</g>
							</>
						) : null}
					</g>
				);
			})}
			{beat === 0 && f > at(0) ? <DroneMini f={f} at={at} /> : null}
		</Stage>
	);
};
/** The drone acts out each block as it is read. */
const DroneMini: React.FC<{f: number; at: (i: number) => number}> = ({f, at}) => {
	const step = f < at(2) ? 0 : f < at(3) ? tween(f, at(2), at(2) + 22) : f < at(4) - 40 ? 1 + tween(f, at(3), at(3) + 18) : 2 + 6 * linear(f, at(4) - 40, at(4) - 2);
	const hover = tween(f, at(0), at(0) + 16) * (1 - tween(f, at(4) + 6, at(4) + 22));
	return <FloorPath x={880} y={30} w={780} h={590} cell={250} ox={260} oy={170} step={step} hover={hover} f={f} clip="mini" ds={0.46} />;
};

/* ================================ first lines ================================ */

const FIRST = [
	'from djitellopy import Tello',
	'',
	'tello = Tello()',
	'tello.connect()',
	'',
	'battery = tello.get_battery()',
	'print("Battery:", battery, "%")',
	'',
	'if battery < 50:',
	'    print("Below 50 %. Not flying.")',
];
const Gauge: React.FC<{x: number; y: number; v: number; s?: number}> = ({x, y, v, s = 1}) => {
	const c = v < 50 ? colors.bad : colors.good;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<rect x={-50} y={-158} width={100} height={26} rx={8} fill="#5F6E67" />
			<rect x={-95} y={-135} width={190} height={290} rx={24} fill="white" stroke="#5F6E67" strokeWidth={9} />
			<rect x={-80} y={-120 + 260 * (1 - v / 100)} width={160} height={260 * (v / 100)} rx={12} fill={c} />
			<line x1={-112} x2={112} y1={10} y2={10} stroke={colors.ink} strokeWidth={6} strokeDasharray="12 9" />
			<text x={124} y={23} fontSize={42} fontWeight={800} fill={colors.ink}>50%</text>
			<text y={-28} fontSize={62} fontWeight={800} textAnchor="middle" fill={v > 72 ? 'white' : colors.ink}>{Math.round(v)}%</text>
		</g>
	);
};
export const FirstLines: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-08/FirstLines', beat, beats);
	const p = (at: number) => (f >= at ? pop(f, fps, at) : 0);
	const start: Record<number, [number, number]> = {0: [0, beat === 0 ? cue('The first line') : 0], 2: [1, beat === 1 ? 8 : 0], 3: [1, beat === 1 ? cue('and connect') : 0], 5: [2, beat === 2 ? cue('We read') : 0], 6: [2, beat === 2 ? cue('and print') : 0], 8: [3, beat === 3 ? cue('Below fifty') : 0], 9: [3, beat === 3 ? cue('our class') : 0]};
	const shown = (i: number) => {
		const st = start[i];
		if (!st) return 0;
		if (beat > st[0]) return FIRST[i].length;
		if (beat < st[0]) return 0;
		return Math.floor(Math.max(0, f - st[1]) / 0.95);
	};
	const hot = (i: number) => {
		const st = start[i];
		if (!st || st[0] !== beat) return 0;
		const later = Object.values(start).filter((q) => q[0] === beat && q[1] > st[1]).map((q) => q[1]);
		return during(f, st[1], later.length ? Math.min(...later) - 8 : 99999, 8);
	};
	const CX = 1482;
	let side: React.ReactNode;
	if (beat === 0) {
		const line = cue('The first line');
		const lib = cue('A library is');
		side = (
			<>
				<g transform={`translate(${CX} 0) scale(${p(line)})`}>
					<rect x={-205} y={36} width={410} height={96} rx={20} fill={topic.accent} /><text y={100} fontSize={50} fontWeight={800} fontFamily={mono} textAnchor="middle" fill="white">djitellopy</text>
				</g>
				<rect x={CX - 205} y={150} width={410} height={400} rx={20} fill="white" stroke={topic.accent} strokeWidth={6} opacity={linear(f, lib - 8, lib)} />
				{['connect()', 'get_battery()', 'get_height()', 'takeoff()', 'land()'].map((t, i) => <g key={t} opacity={linear(f, lib + i * 9, lib + i * 9 + 8)}><rect x={CX - 185} y={168 + i * 74} width={370} height={62} rx={12} fill={topic.soft} /><text x={CX} y={211 + i * 74} fontSize={40} fontWeight={700} fontFamily={mono} textAnchor="middle" fill={colors.ink}>{t}</text></g>)}
				<Txt x={CX} y={608} size={42} color={topic.accent} o={linear(f, lib + 20, lib + 30)}>code others wrote</Txt>
			</>
		);
	} else if (beat === 1) {
		const c = cue('and connect');
		side = (
			<>
				<DroneSide x={CX} y={150 + Math.sin(f / 10) * 3} s={0.95} still guards />
				<Txt x={CX} y={278} size={52} color={topic.accent} o={linear(f, 20, 30)}>tello</Txt>
				<g opacity={linear(f, c, c + 10)}>
					<Waves x={CX} y={490} dir={-90} f={f} reach={120} n={3} />
					<rect x={CX - 120} y={480} width={240} height={110} rx={12} fill="#2C3833" /><rect x={CX - 106} y={492} width={212} height={86} rx={6} fill="#DCEEFF" /><path d={`M ${CX - 150} 590 H ${CX + 150} L ${CX + 136} 612 H ${CX - 136} Z`} fill="#8A9891" />
					<Txt x={CX} y={550} size={42}>Wi-Fi ✓</Txt>
				</g>
			</>
		);
	} else {
		// drone sends its data; then the 50 % rule
		const read = beat === 2 ? cue('We read') : 0;
		const no = beat === 3 ? cue('do not fly') : 0;
		const v = beat === 2 ? 87 * tween(f, read, read + 22) : mix(87, 20, tween(f, 4, 30));
		side = beat === 2 ? (
			<>
				<DroneSide x={CX} y={90 + Math.sin(f / 10) * 3} s={0.62} still guards />
				<Waves x={CX} y={120} dir={90} f={f} reach={70} n={2} />
				<Txt x={CX - 135} y={196} size={38} color={topic.accent}>telemetry</Txt>
				<Gauge x={CX - 25} y={390} v={v} s={0.95} />
				<Txt x={CX - 25} y={604} size={48} color={colors.good} o={linear(f, read + 20, read + 30)}>87: go on</Txt>
			</>
		) : (
			<>
				<Gauge x={CX - 25} y={210} v={v} s={1} />
				<Mark x={CX - 25} y={440} ok={false} s={p(no)} r={52} />
				<Txt x={CX - 25} y={560} size={48} color={colors.bad} o={linear(f, no, no + 8)}>Do not fly!</Txt>
			</>
		);
	}
	return (
		<Stage>
			<CodeBox x={0} y={16} w={1240} h={604} lines={FIRST} size={44} lh={51} shown={shown} hot={hot} />
			{side}
		</Stage>
	);
};

/* ================================ fly the square ================================ */

const FN = ['def fly_square(side_cm):', '    for side in range(4):', '        tello.move_forward(side_cm)', '        tello.rotate_clockwise(90)', '        print("Height:", tello.get_height(), "cm")'];
const FNC = [...FN, '', 'fly_square(50)'];
/** fly_square(side_cm): name, loop, limits, call. */
export const FlySquare: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-08/FlySquare', beat, beats);
	const D = beats[beat].dur;
	let step = 0;
	let hover = beat === 0 ? 0 : 1;
	let hot: number[] = [];
	let foot: React.ReactNode = null;
	if (beat === 0) {
		const nm = cue('a name');
		const val = cue('is a value');
		hot = [0];
		foot = (
			<>
				<g transform={`translate(245 555) scale(${f >= nm ? pop(f, fps, nm) : 0})`}><rect x={-225} y={-56} width={450} height={112} rx={24} fill={topic.soft} stroke={topic.accent} strokeWidth={5} /><text y={-6} fontSize={42} fontWeight={700} fontFamily={mono} textAnchor="middle" fill={colors.ink}>fly_square</text><Txt x={0} y={40} size={38}>the name</Txt></g>
				<g transform={`translate(735 555) scale(${f >= val ? pop(f, fps, val) : 0})`}><rect x={-225} y={-56} width={450} height={112} rx={24} fill="#FCE9A8" stroke="#B07A06" strokeWidth={5} /><text y={-6} fontSize={42} fontWeight={700} fontFamily={mono} textAnchor="middle" fill={colors.ink}>side_cm</text><Txt x={0} y={40} size={38}>a value we pass in</Txt></g>
			</>
		);
	} else if (beat === 1) {
		const fw = cue('move forward');
		const tr = cue('turn ninety');
		const hd = cue('and print');
		step = tween(f, fw, tr - 4) + tween(f, tr, hd - 4) + 6 * linear(f, hd + 24, D - 4);
		const sub = f < fw ? 1 : f < tr ? 2 : f < hd ? 3 : 4;
		hot = [1, sub];
		foot = (
			<g transform={`translate(490 555) scale(${f >= hd ? pop(f, fps, hd) : 0})`}><rect x={-380} y={-52} width={760} height={104} rx={20} fill="#1E2420" /><text y={16} fontSize={48} fontWeight={700} fontFamily={mono} textAnchor="middle" fill="#FFE27A">Height: 80 cm</text></g>
		);
	} else if (beat === 2) {
		const lo = cue('from twenty');
		const hi = cue('to five');
		step = 0;
		hot = [2];
		const X = (cm: number) => 60 + cm * 1.6;
		foot = (
			<g>
				<rect x={60} y={540} width={850} height={26} rx={13} fill="#F3C9C2" />
				<rect x={X(20)} y={540} width={(X(500) - X(20)) * tween(f, lo, hi + 10)} height={26} rx={13} fill={colors.good} />
				<Txt x={X(20) + 6} y={614} size={48} color={BLUE} o={linear(f, lo, lo + 8)}>20</Txt><Txt x={X(500)} y={614} size={48} color={BLUE} o={linear(f, hi, hi + 8)}>500 cm</Txt>
				<g opacity={linear(f, hi + 4, hi + 14)}><circle cx={X(50)} cy={553} r={18} fill={BLUE} stroke="white" strokeWidth={5} /><Txt x={X(50) + 10} y={522} size={42} anchor="start">our 50 ✓</Txt></g>
			</g>
		);
	} else {
		const call = cue('we call');
		hover = tween(f, call, call + 14);
		step = 8 * linear(f, call + 14, D - 14);
		hot = f >= call ? [6] : [];
		foot = <Txt x={490} y={590} size={46} color={topic.accent} o={linear(f, call, call + 10)}>50 → side_cm: every side is 50 cm</Txt>;
	}
	const lap = step >= 8 ? 4 : squareAt(step).side + 1;
	const lines = beat === 3 ? FNC : FN;
	return (
		<Stage>
			<CodeBox x={0} y={6} w={1090} h={beat === 3 ? 500 : 450} lines={lines} size={37} lh={beat === 3 ? 57 : 66} hot={(i) => (hot.includes(i) ? (i === 1 && hot.length > 1 && hot[1] !== 1 ? 0.35 : 1) : 0)} shown={beat === 3 ? (i) => (i === 6 ? Math.floor(Math.max(0, f - cue('we call')) / 1.2) : lines[i].length) : beat === 0 ? (i) => Math.floor(Math.max(0, f - 6 - i * 22) / 0.9) : undefined} />
			{foot}
			<FloorPath x={1110} y={6} w={590} h={630} cell={250} ox={170} oy={185} step={step} hover={hover} f={f} clip="floor" ds={0.48} />
			{beat === 1 || beat === 3 ? <g transform="translate(1590 78)"><rect x={-90} y={-46} width={180} height={92} rx={22} fill="white" stroke={topic.accent} strokeWidth={5} /><Txt x={0} y={16} size={48}><tspan fill={BLUE}>{lap}</tspan> of 4</Txt></g> : null}
		</Stage>
	);
};

/** try / finally: the normal run. */
export const AlwaysLand: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-08/AlwaysLand', beat, beats);
	const to = beat === 0 ? cue('takes off') : 0;
	const sq = beat === 0 ? cue('flies the square') : 0;
	const er = beat === 1 ? cue('even after') : 0;
	const ld = beat === 1 ? cue('So the') : 0;
	const line = beat === 0 ? (f < to ? 1 : f < sq ? 2 : 3) : f < ld ? 4 : 5;
	const y = beat === 0 ? mix(494, 190, tween(f, to, to + 26)) : mix(190, 494, tween(f, ld + 8, ld + 44));
	const x = beat === 0 ? 1350 + Math.sin(linear(f, sq, beats[0].dur) * Math.PI * 2) * 130 : 1350;
	const flying = beat === 0 ? f > to : f < ld + 44;
	return (
		<Stage>
			<CodeBox x={0} y={10} w={985} h={604} lines={SAFE} size={44} lh={62} hot={(i) => (i === line ? 1 : 0)} hotColor={beat === 1 ? '#CDEBD9' : '#FCE9A8'} />
			{beat === 1 ? <g transform={`translate(640 ${10 + 78 + 3.5 * 62}) scale(${f >= er ? pop(f, fps, er) : 0})`}><rect x={-20} y={-34} width={270} height={68} rx={16} fill="white" stroke={colors.bad} strokeWidth={5} /><Txt x={115} y={14} size={40} color={colors.bad}>an error</Txt></g> : null}
			<rect x={1020} y={560} width={660} height={14} rx={7} fill="#C9B88F" /><rect x={1200} y={546} width={300} height={16} fill="#F2B632" />
			<DroneSide x={x} y={y + (flying ? Math.sin(f / 9) * 5 : 0)} s={1.05} f={f} still={!flying} />
			{beat === 1 ? <><Txt x={1350} y={80} size={50} color={colors.good} o={linear(f, ld, ld + 10)}>finally → land</Txt><Mark x={1610} y={480} ok s={f >= ld + 46 ? pop(f, fps, ld + 46) : 0} r={46} /></> : null}
		</Stage>
	);
};

/* ================================ terminal ================================ */

const P0 = 'amina@laptop3:~$ ';
const P1 = 'amina@laptop3:~/programs$ ';
const P2 = '~/programs/drone-code$ ';
const GREY = '#93A09A';
const I = (t: string) => ({t: `[INFO] tello.py - ${t}`, c: GREY});
export const RunIt: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-08/RunIt', beat, beats);
	const p = (at: number) => (f >= at ? pop(f, fps, at) : 0);
	const D = beats[beat].dur;
	const own = (t: string) => ({t: <b style={{fontSize: 46, color: '#FFE27A'}}>{t}</b>});
	const out = [I("438 - Send command: 'command'"), I("462 - Response command: 'ok'"), own('Battery: 87 %'), I("438 - Send command: 'takeoff'"), {t: '…', c: GREY}, own('Height: 80 cm'), own('Landed')];
	const last = beat === 3 ? cue('Our own') : 0;
	const n = beat < 3 ? 0 : f >= last ? 7 : Math.min(6, 1 + Math.floor(f / Math.max(5, (last * 0.6) / 6)));
	const items: TermItem[] = [];
	const wifi = beat === 0;
	const op = beat === 0 ? cue('Open the') : 0;
	if (beat === 0) items.push({p: P0, cmd: '', at: Infinity});
	else {
		items.push({p: P0, cmd: 'cd programs', at: beat === 1 ? 10 : undefined, cpf: 1.6});
		items.push({p: P1, cmd: 'cd drone-code', at: beat === 1 ? D * 0.5 : undefined, cpf: 1.6});
		items.push({p: P2, cmd: beat >= 2 ? 'python square.py' : '', at: beat === 1 ? Infinity : beat === 2 ? 10 : undefined, cpf: 2, enterAt: beat === 2 ? cue('and press') + 14 : undefined, out: beat === 3 ? out.slice(0, n) : undefined});
	}
	const term = beat === 0 ? p(op) : 1;
	const press = beat === 2 ? during(f, cue('and press') + 6, cue('and press') + 16, 4) : 0;
	return (
		<>
			{term > 0.01 ? <Term x={0} y={14} w={1180} h={624} items={items} f={f} fs={38} lines={11} scale={term} /> : null}
			<Stage>
				<g transform="translate(1215 4)">
					<rect width={485} height={beat === 3 ? 270 : 300} rx={28} fill="white" stroke={topic.accent} strokeWidth={5} />
					<Txt x={30} y={58} size={42} anchor="start" color={colors.muted}>Laptop Wi-Fi</Txt>
					<rect x={22} y={84} width={441} height={86} rx={16} fill={wifi && f < 26 ? '#F1ECE1' : '#E3F3EA'} />
					<Txt x={42} y={140} size={42} anchor="start">TELLO-xxxxxx</Txt>
					<Mark x={420} y={127} ok s={wifi ? p(26) : 1} r={27} />
					<g opacity={0.45}><Txt x={42} y={226} size={38} anchor="start" w={600}>home Wi-Fi</Txt></g>
				</g>
				{beat === 0 && f < op + 6 ? <g opacity={1 - linear(f, op - 6, op + 6)}><TickList x={190} y={60} w={760} title="Pre-flight checklist" rows={['Area clear', 'Spotter chosen', 'Propellers', 'Battery']} at={[8, 18, 28, 38]} f={f} rowH={98} size={52} /></g> : null}
				{beat === 0 ? <><DroneSide x={1457} y={450} s={0.85} still guards /><Waves x={1457} y={395} dir={-90} f={f} reach={60} spread={90} n={2} o={linear(f, 26, 36)} /><Txt x={1457} y={590} size={40} o={linear(f, 26, 36)}>The drone is the Wi-Fi</Txt></> : null}
				{beat === 1 ? (
					<g>
						{['🏠 home', '📂 programs', '📂 drone-code'].map((t, i) => {
							const a = i === 0 ? 1 : p(i === 1 ? 36 : D * 0.5 + 34);
							const cur = i === (f < 36 ? 0 : f < D * 0.5 + 34 ? 1 : 2);
							return <g key={t} transform={`translate(${1225 + i * 46} ${390 + i * 92}) scale(${a})`}><rect y={-42} width={380} height={78} rx={16} fill={cur ? topic.soft : 'white'} stroke={cur ? topic.accent : colors.line} strokeWidth={5} /><Txt x={22} y={14} size={42} anchor="start">{t}</Txt></g>;
						})}
					</g>
				) : null}
				{beat === 2 ? (
					<>
						<Key x={1457} y={420} t="Enter ⏎" w={280} down={press} />
						<Txt x={1457} y={560} size={36} w={600}>Linux: python3 square.py</Txt>
						<Txt x={1457} y={612} size={36} w={600}>Windows: py also works</Txt>
					</>
				) : null}
				{beat === 3 ? (
					<>
						<g transform={`translate(1215 300) scale(${p(cue('the library talking'))})`}><rect width={485} height={150} rx={24} fill="#E9EDEB" stroke={GREY} strokeWidth={5} /><text x={26} y={62} fontSize={42} fontWeight={700} fontFamily={mono} fill="#5B6660">[INFO]</text><Txt x={186} y={62} size={40} anchor="start" color={colors.muted}>= library</Txt><Txt x={26} y={122} size={42} anchor="start" color={colors.good}>Normal ✓</Txt></g>
						<g transform={`translate(1215 474) scale(${p(last)})`}><rect width={485} height={150} rx={24} fill="#FFF3C9" stroke="#B07A06" strokeWidth={5} /><Txt x={26} y={62} size={42} anchor="start">Our own print()</Txt><Txt x={26} y={122} size={40} anchor="start" w={600}>Landed comes last</Txt></g>
						<Arr x1={1205} y1={575} x2={640} y2={575} p={tween(f, last + 8, last + 24)} color="#F2B632" w={13} />
					</>
				) : null}
			</Stage>
		</>
	);
};

/* ================================ stop ================================ */

const SAFE = ['else:', '    try:', '        tello.takeoff()', '        fly_square(50)', '    finally:', '        tello.land()', '        print("Landed")'];
export const StopButton: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-08/StopButton', beat, beats);
	const p = (at: number) => (f >= at ? pop(f, fps, at) : 0);
	if (beat === 0) {
		const sh = cue('If the spotter');
		const pr = cue('press Control');
		const st = cue('to stop');
		const k = during(f, pr + 8, pr + 40, 4);
		const fly = Math.min(f, pr + 12);
		return (
			<Stage>
				<rect x={0} y={590} width={1000} height={12} rx={6} fill="#C9B88F" />
				<Person x={130} y={590} s={1.15} shirt="#D9771A" armR={f > sh ? [140, 10] : [14, 0]} mouth={f > sh ? 'open' : 'smile'} />
				<Bubble x={270} y={90} w={270} h={110} text="LAND!" size={62} s={p(cue('Land') - 4)} tail={[165, 215]} color={colors.bad} />
				<rect x={960} y={120} width={40} height={470} fill="#A5552F" />
				<DroneSide x={mix(470, 730, fly / Math.max(1, pr + 12))} y={330 + Math.sin(f / 9) * 6} s={0.9} f={f} tilt={f < pr + 12 ? 7 : 0} />
				<Txt x={650} y={520} size={42} color={colors.ink} o={linear(f, st, st + 10)}>The square stops: it hovers</Txt>
				<Txt x={210} y={632} size={38} color={colors.muted}>spotter</Txt>
				<Key x={1230} y={270} t="Ctrl" w={210} down={k} s={1.15} /><Txt x={1390} y={292} size={76}>+</Txt><Key x={1520} y={270} t="C" w={150} down={k} s={1.15} />
				<Em x={mix(1560, 1545, k)} y={mix(430, 372, Math.max(linear(f, 10, 24) * 0.5, k))} size={160}>👆🏾</Em>
				<Txt x={1375} y={110} size={50} color={topic.accent} o={linear(f, 6, 16)}>Hand near the keys</Txt>
				<g transform={`translate(1375 560) scale(${p(st)})`}><rect x={-290} y={-46} width={580} height={92} rx={20} fill="#1E2420" /><text y={15} fontSize={44} fontWeight={700} fontFamily={mono} textAnchor="middle" fill="#FF8A80">^C  program stops</text></g>
			</Stage>
		);
	}
	if (beat === 1) {
		const jump = cue('sends');
		const j = tween(f, jump - 6, jump + 14);
		const land = tween(f, jump + 14, jump + 44);
		const Y = (i: number) => 10 + 78 + (i + 0.5) * 62;
		return (
			<Stage>
				<CodeBox x={0} y={10} w={985} h={604} lines={SAFE} size={44} lh={62} hot={(i) => (i === 3 ? 1 - j : i === 4 ? during(f, 6, jump - 6) : i === 5 ? j : 0)} hotColor={f > jump ? '#CDEBD9' : '#FCE9A8'} />
				<g><Mark x={690} y={Y(3)} ok={false} r={26} s={p(8)} /><Txt x={726} y={Y(3) + 13} size={38} anchor="start" color={colors.bad}>Ctrl + C</Txt></g>
				<path d={`M 800 ${Y(3) + 32} C 860 ${Y(4)} 840 ${Y(5)} 640 ${Y(5)}`} fill="none" stroke={colors.good} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - j} opacity={j > 0 ? 1 : 0} />
				{j > 0.95 ? <path d={`M 606 ${Y(5)} l 34 -20 v 40 Z`} fill={colors.good} /> : null}
				<rect x={1020} y={560} width={660} height={14} rx={7} fill="#C9B88F" /><rect x={1200} y={546} width={300} height={16} fill="#F2B632" />
				<DroneSide x={1350} y={mix(190 + Math.sin(f / 9) * 6, 494, land)} s={1.05} f={f} still={land > 0.99} />
				<Txt x={1350} y={80} size={50} color={colors.good} o={linear(f, jump + 8, jump + 18)}>finally → land</Txt>
				<Mark x={1610} y={480} ok s={p(jump + 46)} r={46} />
				<Txt x={1350} y={626} size={42} o={land}>Landing starts, even after Ctrl + C</Txt>
			</Stage>
		);
	}
	const near = Math.min(1, linear(f, 6, 26));
	return (
		<Stage>
			<DroneSide x={600} y={320 + Math.sin(f / 9) * 6} s={1.9} f={f} />
			<circle cx={866} cy={225} r={190} fill={colors.bad} opacity={0.13 + 0.06 * Math.sin(f / 4)} /><circle cx={334} cy={225} r={190} fill={colors.bad} opacity={0.13 + 0.06 * Math.sin(f / 4)} />
			<Em x={mix(1420, 1140, near)} y={230} size={210} r={-90}>🖐🏾</Em>
			<Mark x={1290} y={110} ok={false} s={p(22)} r={66} />
			<Txt x={1390} y={480} size={64} color={colors.bad} o={linear(f, 14, 24)}>Never grab.</Txt>
			<Txt x={1390} y={560} size={54} color={colors.good} o={linear(f, 26, 36)}>Stay back.</Txt>
		</Stage>
	);
};

/* ================================ try, answer, quiz ================================ */

const TRY_CODE = ['for side in range(4):', '    tello.move_forward(side_cm)', '    tello.rotate_clockwise(90)'];
export const FingerTrace: Visual = ({beatFrame: f, beats}) => {
	const cue = cuesFor(lessonJson, '12-08/FingerTrace', 0, beats);
	const a = cue('move your finger');
	const step = f < a ? 0 : ((f - a) / 21) % 9;
	const s = squareAt(step);
	const line = f < a || step >= 8 ? -1 : s.turn > 0 ? 2 : 1;
	return (
		<svg width="100%" height="100%" viewBox="0 0 1000 300" style={{overflow: 'visible'}}>
			<CodeBox x={0} y={0} w={642} h={264} lines={TRY_CODE} size={34} lh={56} hot={(i) => (i === line ? 1 : 0)} />
			<FloorPath x={656} y={0} w={344} h={300} cell={140} ox={105} oy={72} step={Math.min(8, step)} f={f} clip="try" icon="finger" labels={false}>
				<g transform={`translate(${105 + s.x * 140} ${72 + s.y * 140}) rotate(${s.rot})`}><path d="M 0 -52 L 16 -26 L -16 -26 Z" fill={YEL} stroke="#8A5F00" strokeWidth={4} /></g>
			</FloorPath>
		</svg>
	);
};
export const PathAnswer: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-08/PathAnswer', 0, beats);
	const a = cue('Four sides');
	const b = cue('back to');
	const step = 8 * linear(f, 6, b + 6);
	const s = squareAt(step);
	const sides = step >= 8 ? 4 : s.side + (s.go >= 1 ? 1 : 0);
	const turns = step >= 8 ? 4 : s.side;
	const row = (y: number, t: string, n: number, c: string) => (
		<g opacity={linear(f, a - 6, a + 4)}>
			<Txt x={60} y={y} size={54} anchor="start">{t}</Txt>
			{[0, 1, 2, 3].map((k) => <circle key={k} cx={390 + k * 84} cy={y - 18} r={32} fill={k < n ? c : 'white'} stroke={c} strokeWidth={6} />)}
		</g>
	);
	return (
		<Stage>
			{row(170, 'Sides', sides, '#1F6FB2')}
			{row(290, 'Turns', turns, colors.good)}
			<Txt x={60} y={420} size={50} anchor="start" o={linear(f, b, b + 10)}><tspan fill={BLUE}>4 × 90° = 360°</tspan>: a full turn</Txt>
			<g transform={`translate(330 530) scale(${f >= b + 8 ? pop(f, fps, b + 8) : 0})`}><rect x={-270} y={-56} width={540} height={112} rx={26} fill="#E3F3EA" stroke={colors.good} strokeWidth={6} /><Txt x={0} y={20} size={56} color={colors.good}>Back at the start ✓</Txt></g>
			<FloorPath x={870} y={6} w={830} h={630} cell={250} ox={280} oy={185} step={step} f={f} clip="ans" ds={0.48} />
		</Stage>
	);
};
export const TooSmall: Visual = ({beatFrame: f, beats}) => {
	const rev = quizReveal(lessonJson, beats[0].dur);
	const e = f >= rev + 4;
	const X = (cm: number) => 1180 + cm * 1.0;
	return (
		<Stage w={1700} h={240}>
			<rect x={0} y={0} width={1080} height={232} rx={24} fill={e ? '#1E2420' : 'white'} stroke={e ? '#1E2420' : '#CFC6B4'} strokeWidth={5} />
			{e ? (
				<>
					<text x={36} y={74} fontSize={36} fontFamily={mono} fill={GREY}>…</text>
					<text x={36} y={132} fontSize={43} fontWeight={700} fontFamily={mono} fill="#FF8A80">Command &apos;forward 5&apos; was unsuccessful</text>
					<text x={36} y={192} fontSize={36} fontFamily={mono} fill="#E8EDE9">The program stops.</text>
				</>
			) : <><CodeText x={50} y={140} t="fly_square(5)" size={76} shown={Math.floor(Math.max(0, f - 16) / 2)} /></>}
			<rect x={X(0)} y={120} width={500} height={26} rx={13} fill="#F3C9C2" /><rect x={X(20)} y={120} width={480} height={26} rx={6} fill={e ? colors.good : '#C9D1CD'} />
			<Txt x={X(5) - 2} y={78} size={44} color={colors.bad}>5</Txt><path d={`M ${X(5)} 88 V 116`} stroke={colors.bad} strokeWidth={9} />
			<Txt x={X(20) + 14} y={200} size={44} color={BLUE} o={e ? 1 : 0}>20</Txt><Txt x={X(500)} y={200} size={44} anchor="end" color={BLUE} o={e ? 1 : 0}>500 cm</Txt>
			{e ? null : <Txt x={X(250)} y={200} size={40} color={colors.muted}>allowed moves?</Txt>}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {CatAndDrone, BlocksToPython, FirstLines, FlySquare, AlwaysLand, RunIt, StopButton, FingerTrace, PathAnswer, TooSmall};
