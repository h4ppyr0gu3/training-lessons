import React from 'react';
import {Easing, interpolate, useVideoConfig} from 'remotion';
import {appear, colors, font, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

/* ------------------------------------------------------------------ */
/* Shared drawing kit for topic 2 "unplugged" lessons (2-01 to 2-04).  */
/* Everything is drawn in one SVG of 1700 x 640.                       */
/* ------------------------------------------------------------------ */

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
export const RED_SOFT = '#FBE4E0';
export const GREEN_SOFT = '#E3F3EA';
export const WATER = '#4A9BD9';

/** Eased 0 → 1 between frames a and b (b is kept after a). */
export const ez = (f: number, a: number, b: number) =>
	interpolate(f, [a, Math.max(a + 0.001, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});

/**
 * Cue clock. `len` is the beat length the cues were measured on; if a new
 * voice is longer or shorter, every cue stretches with it.
 * T(f) = beat frame at which clip frame f is heard.
 */
export const cueClock = (dur: number, len: number) => (f: number) => ((f + 6) * dur) / len;

export const Stage: React.FC<{w?: number; h?: number; children: React.ReactNode}> = ({w = 1700, h = 640, children}) => (
	<svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible', fontFamily: font}}>
		{children}
	</svg>
);

export const Txt: React.FC<{
	x: number;
	y: number;
	size?: number;
	fill?: string;
	w?: number;
	anchor?: 'start' | 'middle' | 'end';
	o?: number;
	ff?: string;
	children: React.ReactNode;
}> = ({x, y, size = 40, fill = colors.ink, w = 800, anchor = 'middle', o = 1, ff, children}) => (
	<text x={x} y={y} fontSize={size} fontWeight={w} fill={fill} textAnchor={anchor} dominantBaseline="central" opacity={o} fontFamily={ff} style={{whiteSpace: 'pre'}}>
		{children}
	</text>
);

/** Emoji centred on x, y. flip mirrors it (🐐 faces left by default). */
export const Emo: React.FC<{x: number; y: number; size?: number; flip?: boolean; o?: number; rot?: number; children: React.ReactNode}> = ({
	x,
	y,
	size = 80,
	flip,
	o = 1,
	rot = 0,
	children,
}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1 : 1} 1)`} opacity={o}>
		<text fontSize={size} textAnchor="middle" dominantBaseline="central">
			{children}
		</text>
	</g>
);

export const Verdict: React.FC<{x: number; y: number; ok: boolean; s?: number; r?: number}> = ({x, y, ok, s = 1, r = 36}) => (
	<g transform={`translate(${x} ${y}) scale(${Math.max(0, s)})`}>
		<circle r={r} fill={ok ? colors.good : colors.bad} stroke="white" strokeWidth={5} />
		<path
			d={ok ? `M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.36} L${r * 0.48} ${-r * 0.34}` : `M${-r * 0.36} ${-r * 0.36} L${r * 0.36} ${r * 0.36} M${r * 0.36} ${-r * 0.36} L${-r * 0.36} ${r * 0.36}`}
			stroke="white"
			strokeWidth={r * 0.24}
			fill="none"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</g>
);

/** Speech bubble with a tail at (tx, ty). */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; tx: number; ty: number; s?: number; stroke?: string; children: React.ReactNode}> = ({
	x,
	y,
	w,
	h,
	tx,
	ty,
	s = 1,
	stroke = colors.ink,
	children,
}) => {
	const cx = Math.min(x + w - 60, Math.max(x + 60, tx));
	const below = ty > y + h / 2;
	const ey = below ? y + h - 3 : y + 3;
	return (
		<g transform={`translate(${tx} ${ty}) scale(${Math.max(0, s)}) translate(${-tx} ${-ty})`}>
			<rect x={x} y={y} width={w} height={h} rx={28} fill="white" stroke={stroke} strokeWidth={5} />
			<path d={`M${cx - 24} ${ey} L${tx} ${ty} L${cx + 24} ${ey}`} fill="white" stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
			<rect x={cx - 26} y={below ? ey - 8 : ey - 4} width={52} height={12} fill="white" />
			{children}
		</g>
	);
};

/* ---------------- people and things ---------------- */

/** Herd boy with hat and stick; feet at (0,0), about 250 tall. */
export const HerdBoyFig: React.FC<{x: number; y: number; s?: number; f?: number}> = ({x, y, s = 1, f = 0}) => {
	const blink = f % 95 > 90 ? 0.15 : 1;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<ellipse cx={0} cy={2} rx={60} ry={9} fill="#000" opacity={0.12} />
			<path d="M-18 -70 V-6 M18 -70 V-6" stroke="#6B4127" strokeWidth={18} strokeLinecap="round" />
			<path d="M-18 -4 h-12 M18 -4 h12" stroke="#5A3A20" strokeWidth={12} strokeLinecap="round" />
			<path d="M-36 -110 H36 L32 -52 H4 L0 -72 L-4 -52 H-32 Z" fill="#7A6A4A" />
			<rect x={-38} y={-182} width={76} height={84} rx={20} fill="#C8553D" />
			<path d="M-34 -166 L-52 -112" stroke="#6B4127" strokeWidth={16} strokeLinecap="round" />
			<path d="M34 -166 L58 -124" stroke="#6B4127" strokeWidth={16} strokeLinecap="round" />
			<path d="M62 -200 L62 0" stroke="#A9793F" strokeWidth={9} strokeLinecap="round" />
			<circle cx={0} cy={-212} r={34} fill="#6B4127" />
			<g transform={`translate(0 -212) scale(1 ${blink})`}>
				<circle cx={-12} cy={0} r={5} fill="white" />
				<circle cx={12} cy={0} r={5} fill="white" />
				<circle cx={-12} cy={0} r={2.8} fill="#1b1b1b" />
				<circle cx={12} cy={0} r={2.8} fill="#1b1b1b" />
			</g>
			<path d="M-9 -194 Q0 -189 9 -194" stroke="#2b170c" strokeWidth={3.5} fill="none" strokeLinecap="round" />
			<ellipse cx={0} cy={-234} rx={56} ry={11} fill="#E0B95B" />
			<path d="M-30 -236 Q-26 -268 0 -268 Q26 -268 30 -236 Z" fill="#E8C671" />
			<path d="M-30 -238 H30" stroke="#B5863B" strokeWidth={6} />
		</g>
	);
};

/** Laptop: screen box is (x, y, w, h); children are drawn in screen coordinates (0,0 = top left). */
export const LaptopFig: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode}> = ({x, y, w, h, children}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-16} y={-16} width={w + 32} height={h + 32} rx={20} fill="#3A4450" />
		<rect width={w} height={h} rx={8} fill="#F6F9FF" />
		{children}
		<path d={`M-60 ${h + 16} H${w + 60} L${w + 34} ${h + 46} H-34 Z`} fill="#9AA5B1" />
		<rect x={w / 2 - 50} y={h + 16} width={100} height={9} rx={4} fill="#7C8894" />
	</g>
);

/** The robot seen from above. rot 0 = facing up. About 110 px at s = 1. */
export const RobotTop: React.FC<{x: number; y: number; rot?: number; s?: number; sad?: boolean}> = ({x, y, rot = 0, s = 1, sad}) => {
	const topic = useTopic();
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
			<ellipse cx={0} cy={8} rx={56} ry={50} fill="#000" opacity={0.1} />
			<rect x={-55} y={-26} width={18} height={56} rx={7} fill="#2B333B" />
			<rect x={37} y={-26} width={18} height={56} rx={7} fill="#2B333B" />
			<path d="M0 -70 L24 -38 H-24 Z" fill="#F2B632" stroke="#C98F12" strokeWidth={3} strokeLinejoin="round" />
			<rect x={-42} y={-40} width={84} height={82} rx={24} fill={topic.accent} />
			<rect x={-30} y={4} width={60} height={26} rx={10} fill="white" opacity={0.22} />
			<circle cx={-17} cy={-16} r={12} fill="white" />
			<circle cx={17} cy={-16} r={12} fill="white" />
			{sad ? (
				<path d="M-23 -22 l12 12 m0 -12 l-12 12 M11 -22 l12 12 m0 -12 l-12 12" stroke="#1b1b1b" strokeWidth={4} strokeLinecap="round" />
			) : (
				<>
					<circle cx={-17} cy={-19} r={6} fill="#1b1b1b" />
					<circle cx={17} cy={-19} r={6} fill="#1b1b1b" />
				</>
			)}
		</g>
	);
};

/** The robot seen from the front, about 300 wide x 380 tall, centred on x, y. */
export const RobotFront: React.FC<{x: number; y: number; s?: number; look?: number; tilt?: number; mouth?: 'smile' | 'flat'; f?: number}> = ({
	x,
	y,
	s = 1,
	look = 0,
	tilt = 0,
	mouth = 'smile',
	f = 0,
}) => {
	const topic = useTopic();
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<ellipse cx={0} cy={194} rx={130} ry={16} fill="#000" opacity={0.1} />
			<rect x={-84} y={156} width={56} height={36} rx={12} fill="#2B333B" />
			<rect x={28} y={156} width={56} height={36} rx={12} fill="#2B333B" />
			<path d="M-104 50 q-46 30 -34 74 M104 50 q46 30 34 74" stroke="#8B97A5" strokeWidth={20} fill="none" strokeLinecap="round" />
			<rect x={-104} y={18} width={208} height={144} rx={30} fill={topic.accent} />
			<rect x={-56} y={52} width={112} height={66} rx={14} fill="white" opacity={0.92} />
			<path d="M0 64 l22 24 h-13 v20 h-18 v-20 h-13 Z" fill="#F2B632" />
			<g transform={`translate(${look} 0) rotate(${tilt} 0 0)`}>
				<path d="M0 -164 V-140" stroke="#8B97A5" strokeWidth={10} />
				<circle cx={0} cy={-172} r={14} fill={f % 30 < 15 ? '#F2B632' : '#E5534B'} />
				<rect x={-110} y={-142} width={220} height={150} rx={40} fill="#DCE4F2" stroke={topic.accent} strokeWidth={9} />
				<circle cx={-44 + look * 0.4} cy={-76} r={24} fill="white" stroke="#51607A" strokeWidth={5} />
				<circle cx={44 + look * 0.4} cy={-76} r={24} fill="white" stroke="#51607A" strokeWidth={5} />
				<circle cx={-44 + look} cy={-76} r={10} fill="#1b1b1b" />
				<circle cx={44 + look} cy={-76} r={10} fill="#1b1b1b" />
				<path d={mouth === 'smile' ? 'M-34 -34 Q0 -10 34 -34' : 'M-30 -26 H30'} stroke="#51607A" strokeWidth={8} fill="none" strokeLinecap="round" />
			</g>
		</g>
	);
};

/**
 * Village hand pump. Base centre at (0,0), about 270 tall. pump: -1 (handle up) … 1 (handle down).
 * The spout is on the right, its mouth at (104, -168).
 */
export const HandPump: React.FC<{x: number; y: number; s?: number; pump?: number; flow?: number; drop?: number}> = ({x, y, s = 1, pump = 0, flow = 0, drop = 80}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{flow > 0 ? (
			<path d={`M104 -166 Q108 -140 108 ${-166 + drop}`} stroke={WATER} strokeWidth={6 + 8 * flow} fill="none" strokeLinecap="round" opacity={0.9} />
		) : null}
		<rect x={-54} y={-16} width={108} height={20} rx={6} fill="#9A9488" />
		<rect x={-19} y={-210} width={38} height={200} rx={8} fill="#4E7D8C" />
		<path d="M10 -190 H88 Q104 -190 104 -168" stroke="#4E7D8C" strokeWidth={24} fill="none" strokeLinecap="butt" />
		<rect x={-27} y={-232} width={54} height={30} rx={8} fill="#3B626E" />
		<g transform={`translate(0 -236) rotate(${pump * -20})`}>
			<path d="M26 0 L-128 0" stroke="#7A5230" strokeWidth={15} strokeLinecap="round" />
		</g>
		<circle cx={0} cy={-236} r={12} fill="#2B454E" />
	</g>
);

/** See-through bucket, base centre at (0,0), w about 130, h 120. level 0..1; line draws the "full" mark. */
export const BucketFig: React.FC<{x: number; y: number; s?: number; level: number; line?: string; f?: number}> = ({x, y, s = 1, level, line, f = 0}) => {
	const h = 104 * level;
	const wl = 46 + (18 * h) / 120;
	const wob = Math.sin(f / 4) * 2.5;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<path d="M-64 -120 Q0 -196 64 -120" stroke="#8B97A5" strokeWidth={7} fill="none" />
			<path d="M-64 -120 L-46 0 H46 L64 -120 Z" fill="white" opacity={0.85} />
			{level > 0.01 ? <path d={`M${-wl} ${-h} Q${-wl / 2} ${-h - 4 + wob} 0 ${-h} T${wl} ${-h} L46 0 H-46 Z`} fill={WATER} /> : null}
			<path d="M-64 -120 L-46 0 H46 L64 -120 Z" fill="none" stroke="#5C6B7A" strokeWidth={8} strokeLinejoin="round" />
			{line ? <path d="M-84 -104 H84" stroke={line} strokeWidth={7} strokeDasharray="14 9" /> : null}
		</g>
	);
};

/* ---------------- command cards ---------------- */

export type Cmd = 'F' | 'L' | 'R' | 'P' | 'END' | string;
/** 'F' | 'L' | 'R' | 'P' | 'END' | 'REP4' (repeat 4 times) */
export const cmdLabel = (c: Cmd) =>
	c === 'F' ? 'FORWARD' : c === 'L' ? 'TURN LEFT' : c === 'R' ? 'TURN RIGHT' : c === 'P' ? 'PICK UP' : c === 'END' ? 'END' : `REPEAT ${c.slice(3)}`;

export const CmdIcon: React.FC<{cmd: Cmd; x: number; y: number; s?: number; color?: string}> = ({cmd, x, y, s = 1, color}) => {
	const topic = useTopic();
	const c = color ?? topic.accent;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			{cmd === 'F' ? <path d="M0 -40 L32 -2 H13 V38 H-13 V-2 H-32 Z" fill={c} /> : null}
			{cmd === 'L' || cmd === 'R' ? (
				<g transform={cmd === 'L' ? 'scale(-1 1)' : undefined}>
					<path d="M-24 24 A32 32 0 1 1 32 4" stroke={c} strokeWidth={14} fill="none" strokeLinecap="butt" />
					<path d="M10 0 H54 L32 30 Z" fill={c} />
				</g>
			) : null}
			{cmd === 'P' ? (
				<text fontSize={74} textAnchor="middle" dominantBaseline="central">
					✋🏾
				</text>
			) : null}
			{cmd.startsWith('REP') ? (
				<g>
					<path d="M-32 -6 A32 30 0 0 1 24 -22 M32 6 A32 30 0 0 1 -24 22" stroke={c} strokeWidth={12} fill="none" />
					<path d="M10 -14 L40 -10 L34 -40 Z M-10 14 L-40 10 L-34 40 Z" fill={c} />
				</g>
			) : null}
			{cmd === 'END' ? <rect x={-24} y={-24} width={48} height={48} rx={9} fill={c} /> : null}
		</g>
	);
};

export type CardState = 'idle' | 'on' | 'done' | 'bad' | 'good' | 'off';

export const CmdCard: React.FC<{
	cmd: Cmd;
	x: number;
	y: number;
	w?: number;
	h?: number;
	n?: number;
	state?: CardState;
	s?: number;
	sx?: number;
	o?: number;
	label?: number;
}> = ({cmd, x, y, w = 245, h = 180, n, state = 'idle', s = 1, sx = 1, o = 1, label = 34}) => {
	const topic = useTopic();
	const edge = state === 'bad' ? colors.bad : state === 'good' ? colors.good : state === 'idle' || state === 'off' ? '#C9CFDD' : topic.accent;
	const bg = state === 'bad' ? RED_SOFT : state === 'good' ? GREEN_SOFT : state === 'on' ? '#FFF2C9' : state === 'done' ? topic.soft : 'white';
	const text = cmdLabel(cmd) + (cmd.startsWith('REP') && w >= 300 ? ' TIMES' : '');
	const stack = w < 200 && label > 0; // narrow cards put long names on two lines
	const words = stack && text.includes(' ') ? text.split(' ') : [text];
	const k = Math.min(1.15, h / 180) * (stack ? 0.86 : 1);
	return (
		<g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${Math.max(0, s * sx)} ${Math.max(0, s)})`} opacity={(state === 'off' ? 0.4 : 1) * o}>
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={bg} stroke={edge} strokeWidth={state === 'on' ? 8 : 5} />
			<CmdIcon cmd={cmd} x={0} y={label ? (stack ? -h * 0.2 : -h * 0.14) : 0} s={k} color={state === 'bad' ? colors.bad : state === 'good' ? colors.good : undefined} />
			{label
				? words.map((t, i) => (
						<Txt key={i} x={0} y={h / 2 - label * 0.8 - (words.length - 1 - i) * label * 0.98} size={label} fill={state === 'bad' ? colors.bad : colors.ink}>
							{t}
						</Txt>
					))
				: null}
			{n !== undefined ? (
				<Txt x={-w / 2 + 24} y={-h / 2 + 28} size={32} fill={BLUE}>
					{n}
				</Txt>
			) : null}
		</g>
	);
};

/* ---------------- robot simulation ---------------- */

type Pose = {x: number; y: number; dir: number};
/** Poses after 0, 1, 2 … commands. x to the right, y up, dir in degrees (0 = up). */
export const simulate = (program: Cmd[], start: Pose = {x: 0, y: 0, dir: 0}): Pose[] => {
	const out = [start];
	for (const c of program) {
		const p = {...out[out.length - 1]};
		if (c === 'L') p.dir -= 90;
		if (c === 'R') p.dir += 90;
		if (c === 'F') {
			p.x += Math.round(Math.sin((p.dir * Math.PI) / 180));
			p.y += Math.round(Math.cos((p.dir * Math.PI) / 180));
		}
		out.push(p);
	}
	return out;
};

/** Smooth pose at frame f, when command i starts at cues[i] and takes `len` frames. */
export const poseAt = (poses: Pose[], cues: number[], f: number, len = 15): Pose => {
	let p = poses[0];
	for (let i = 0; i < poses.length - 1; i++) {
		const t = ez(f, cues[i], cues[i] + len);
		const a = poses[i];
		const b = poses[i + 1];
		if (t > 0) p = {x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, dir: a.dir + (b.dir - a.dir) * t};
	}
	return p;
};

/** Floor grid seen from above; bottom-left cell is (0,0). */
export const Board: React.FC<{x: number; y: number; cell: number; cols: number; rows: number; goal?: number[]; glow?: number}> = ({x, y, cell, cols, rows, goal, glow = 0}) => (
	<g>
		<rect x={x - 8} y={y - 8} width={cols * cell + 16} height={rows * cell + 16} rx={14} fill="#B9A67C" />
		{Array.from({length: cols * rows}).map((_, i) => {
			const c = i % cols;
			const r = Math.floor(i / cols);
			const isGoal = goal && goal[0] === c && goal[1] === rows - 1 - r;
			return (
				<rect
					key={i}
					x={x + c * cell + 4}
					y={y + r * cell + 4}
					width={cell - 8}
					height={cell - 8}
					rx={10}
					fill={isGoal ? '#CDE6F7' : (c + r) % 2 ? '#F1E7CD' : '#F8F1DF'}
					stroke={isGoal ? WATER : 'none'}
					strokeWidth={5 + glow * 7}
				/>
			);
		})}
	</g>
);

/* ------------------------------------------------------------------ */
/* RobotGrid: the robot game. props.cols, rows, goal [col,row] and      */
/* modes[beat]: {mode, program, at: [cue per card], done, len, bad, was} */
/*   intro   show robot, then goal                                     */
/*   run     cards light up while the robot does them                  */
/*   crashed robot lies outside the grid, the bad card is found        */
/*   bug     a bug sits on the bad card, then a spanner                */
/*   fix     the bad card flips to the right one and the program runs   */
/* ------------------------------------------------------------------ */

type GridMode = {mode: 'intro' | 'run' | 'crashed' | 'bug' | 'fix'; program: Cmd[]; at?: number[]; done?: number; len?: number; bad?: number; was?: Cmd};

export const RobotGrid: Visual = ({beat, beatFrame: f, beats, cols = 3, rows = 3, goal = [2, 2], modes = []}) => {
	const {fps} = useVideoConfig();
	const m = (modes as GridMode[])[beat];
	const C = cols as number;
	const R = rows as number;
	const G = goal as number[];
	const cell = 570 / R;
	const gx = 520 - (C * cell) / 2;
	const gy = 36;
	const len = m.len ?? beats[beat].dur;
	const T = cueClock(beats[beat].dur, len);
	const prog = m.program;
	const cues = prog.map((_, i) => T(m.at?.[i] ?? 20 + i * 22));
	const poses = simulate(prog);
	const off = poses.findIndex((p) => p.x < 0 || p.y < 0 || p.x >= C || p.y >= R);
	const crashes = off > 0;
	const running = m.mode === 'run' || m.mode === 'fix';
	const crashAt = crashes ? cues[off - 1] + 12 : Infinity;
	const steps = crashes ? prog.slice(0, off) : prog;
	const stepPoses = poses.slice(0, steps.length + 1);
	const step = Math.min(15, ...cues.slice(1).map((c, i) => Math.max(6, c - cues[i])));
	const pose = running ? poseAt(stepPoses, cues, f, step) : m.mode === 'intro' ? poses[0] : stepPoses[stepPoses.length - 1];
	const crashed = (running && f >= crashAt) || m.mode === 'crashed' || m.mode === 'bug';
	const cf = running ? f - crashAt : m.mode === 'crashed' ? f + 60 : f + 200;
	const goalStep = poses.findIndex((p) => p.x === G[0] && p.y === G[1]);
	const near = goalStep > 0 && running ? ez(f, cues[goalStep - 1], cues[goalStep - 1] + step) : 0;
	const px = (p: Pose) => gx + (p.x + 0.5) * cell - near * cell * 0.16;
	const py = (p: Pose) => gy + (R - 1 - p.y + 0.5) * cell;
	const pickAt = prog[prog.length - 1] === 'P' ? cues[prog.length - 1] : Infinity;
	const picked = running && !crashes ? ez(f, pickAt + 2, pickAt + 18) : 0;
	const doneAt = T(m.done ?? len * 0.86);
	const bounce = crashed ? Math.abs(Math.sin(cf / 6)) * 26 * Math.exp(-Math.max(0, cf) / 18) : 0;
	const enter = beat === 0 ? pop(f, fps, 2) : 1;

	// goal: pump at the right side of the goal square, bucket in front of the robot
	const gX = gx + (G[0] + 1) * cell - 6;
	const gY = gy + (R - 1 - G[1]) * cell + cell - 22;
	const showGoal = m.mode === 'intro' ? pop(f, fps, T(90)) : 1;
	const bucketFrom = {x: gX - 38, y: gY - 40};
	const bucketTo = {x: px(pose), y: py(pose) + 4};

	const cw = 245;
	const cardX = (i: number) => 900 + (i % 3) * (cw + 18);
	const cardY = (i: number) => 26 + Math.floor(i / 3) * 202;
	const flip = m.mode === 'fix' ? ez(f, T(18), T(42)) : 1;

	const state = (i: number): CardState => {
		const isBad = i === m.bad;
		if (m.mode === 'intro') return 'idle';
		if (m.mode === 'fix' && isBad) return flip < 0.5 ? 'bad' : 'good';
		if (m.mode === 'crashed') return isBad && f >= T(101) ? 'bad' : i < off ? (Math.floor((f - T(24)) / T(10)) === i ? 'on' : isBad ? 'bad' : 'done') : 'off';
		if (m.mode === 'bug') return isBad ? 'bad' : i < off ? 'done' : 'off';
		if (isBad) return 'bad';
		if (crashes && i >= off && f > crashAt) return 'off';
		if (f < cues[i]) return 'idle';
		const end = i + 1 < cues.length ? cues[i + 1] : doneAt;
		return f < end ? 'on' : 'done';
	};
	const active = (i: number) => running && f >= cues[i] && f < (cues[i + 1] ?? doneAt) && !(crashes && i >= off);

	const status = (() => {
		const at = (a: number, el: React.ReactNode) => (f >= a ? <g transform={`translate(1282 525) scale(${pop(f, fps, a)})`}>{el}</g> : null);
		if (m.mode === 'intro') {
			return (
				<>
					{f < T(90) ? at(T(66), <Txt x={0} y={0} size={58}>Facing up ↑</Txt>) : at(T(90), <Txt x={0} y={0} size={58} fill={BLUE}>Goal: the borehole</Txt>)}
				</>
			);
		}
		if (m.mode === 'crashed' && f < T(98)) return <Txt x={1282} y={525} size={96 + 10 * Math.max(0, 1 - f / 12)} fill={colors.bad}>CRASH!</Txt>;
		if (m.mode === 'crashed') return at(T(101), <Txt x={0} y={0} size={58} fill={colors.bad}>Card 3 is wrong</Txt>);
		if (m.mode === 'bug')
			return f < T(72)
				? at(T(30), <Txt x={0} y={0} size={62} fill={colors.bad}>🐛 Bug = a mistake</Txt>)
				: at(T(74), <Txt x={0} y={0} size={56}>🔧 Debug = find and fix it</Txt>);
		if (crashes) return at(crashAt, <Txt x={0} y={0} size={96} fill={colors.bad}>CRASH!</Txt>);
		return at(
			doneAt,
			<g>
				<Verdict x={-210} y={0} ok r={44} />
				<Txt x={-145} y={0} size={62} fill={colors.good} anchor="start">
					{m.mode === 'fix' ? 'Fixed!' : 'It arrives!'}
				</Txt>
			</g>,
		);
	})();

	return (
		<Stage>
			<g transform={`translate(520 320) scale(${enter}) translate(-520 -320)`}>
				<Board x={gx} y={gy} cell={cell} cols={C} rows={R} goal={showGoal > 0.05 ? G : undefined} glow={m.mode === 'intro' ? 0.5 + 0.5 * Math.sin(f / 6) : 0} />
				{m.mode === 'intro' ? (
					<g opacity={interpolate(f, [T(0), T(10), T(66), T(76)], [0, 1, 1, 0], clamp)}>
						<Txt x={gx - 24} y={py(poses[0])} size={40} anchor="end">
							Start →
						</Txt>
					</g>
				) : null}
				{/* trail */}
				{running
					? stepPoses.slice(1).map((p, i) =>
							steps[i] === 'F' && f > cues[i] ? (
								<line
									key={i}
									x1={gx + (stepPoses[i].x + 0.5) * cell}
									y1={py(stepPoses[i])}
									x2={gx + (stepPoses[i].x + (p.x - stepPoses[i].x) * ez(f, cues[i], cues[i] + step) + 0.5) * cell}
									y2={gy + (R - 1 - (stepPoses[i].y + (p.y - stepPoses[i].y) * ez(f, cues[i], cues[i] + step)) + 0.5) * cell}
									stroke="#F2B632"
									strokeWidth={12}
									strokeDasharray="4 22"
									strokeLinecap="round"
								/>
							) : null,
						)
					: null}
				<g transform={`translate(${gX} ${gY}) scale(${showGoal}) translate(${-gX} ${-gY})`}>
					<HandPump x={gX + 14} y={gY} s={0.56} />
				</g>
				<RobotTop x={px(pose)} y={py(pose) - bounce} rot={pose.dir + (crashed ? 14 * Math.exp(-Math.max(0, cf) / 14) * Math.sin(cf / 3) : 0)} s={1.02} sad={crashed} />
				<g opacity={showGoal}>
					<Emo x={bucketFrom.x + (bucketTo.x - bucketFrom.x) * picked} y={bucketFrom.y + (bucketTo.y - bucketFrom.y) * picked - Math.sin(picked * Math.PI) * 40} size={56}>
						🪣
					</Emo>
				</g>
				{crashed ? (
					<g>
						{[0, 1, 2, 3, 4].map((i) => {
							const t = Math.min(1, Math.max(0, cf) / 26);
							const a = (i / 5) * Math.PI * 2 + 0.4;
							return (
								<circle
									key={i}
									cx={px(pose) + Math.cos(a) * (30 + 74 * t)}
									cy={py(pose) + Math.sin(a) * (26 + 60 * t)}
									r={34 * (0.5 + t)}
									fill="#CDB98C"
									opacity={0.85 * (1 - t)}
								/>
							);
						})}
						<Emo x={px(pose) + 6} y={py(pose) - 96} size={66} rot={Math.sin(f / 5) * 14}>
							💫
						</Emo>
					</g>
				) : null}
			</g>
			{prog.map((c, i) => {
				const cardIn = m.mode === 'intro' ? 0 : beat === 0 || (beat === 1 && (modes as GridMode[])[0].mode === 'intro') ? pop(f, fps, 2 + i * 4) : 1;
				const isBad = i === m.bad;
				const showWas = m.mode === 'fix' && isBad && flip < 0.5;
				const wob = m.mode === 'bug' && isBad ? 1 + Math.sin(f / 5) * 0.02 : 1;
				return (
					<CmdCard
						key={i}
						cmd={showWas ? m.was! : c}
						x={cardX(i)}
						y={cardY(i)}
						w={cw}
						n={i + 1}
						state={state(i)}
						s={cardIn * wob * (active(i) ? 1.05 : 1)}
						sx={m.mode === 'fix' && isBad ? Math.abs(Math.cos(flip * Math.PI)) : 1}
					/>
				);
			})}
			{m.mode === 'bug' && m.bad !== undefined ? (
				<>
					<Emo x={cardX(m.bad) + interpolate(f, [T(10), T(34)], [330, 206], clamp)} y={cardY(m.bad) + 34 + Math.sin(f / 4) * 3} size={74}>
						🐛
					</Emo>
					<Emo x={cardX(m.bad) + 34} y={cardY(m.bad) + 92} size={84 * pop(f, fps, T(74))} rot={Math.sin(f / 6) * 12}>
						🔍
					</Emo>
				</>
			) : null}
			{status}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* HerdBoy (hook picture, 760 x 460)                                   */
/* ------------------------------------------------------------------ */

export const HerdBoy: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const k = beats[0].dur / 394;
	const say = (20 + 141) * k;
	const still = (20 + 208) * k;
	return (
		<Stage w={760} h={460}>
			<defs>
				<clipPath id="hb">
					<rect width={760} height={460} rx={34} />
				</clipPath>
			</defs>
			<g clipPath="url(#hb)">
				<rect width={760} height={460} fill="#CFE7F5" />
				<circle cx={90} cy={74} r={36} fill="#F7CF5A" />
				<path d="M0 210 Q180 160 380 200 T760 180 V460 H0 Z" fill="#C6D69A" />
				<path d="M0 270 Q300 230 760 280 V460 H0 Z" fill="#B3C77F" />
				<ellipse cx={650} cy={222} rx={74} ry={17} fill={WATER} />
				<Emo x={575} y={184} size={74}>🌳</Emo>
				<path d="M350 400 Q520 330 620 238" stroke="#E3D3A4" strokeWidth={18} strokeDasharray="4 30" strokeLinecap="round" fill="none" opacity={0.9} />
				{/* fence with an open gate */}
				{[20, 100, 180, 500, 580, 660, 740].map((x) => (
					<rect key={x} x={x - 7} y={292} width={14} height={90} rx={5} fill="#8A623A" />
				))}
				<path d="M0 316 H186 M0 350 H186 M494 316 H760 M494 350 H760" stroke="#A47848" strokeWidth={11} />
				{[
					[80, 396, 0],
					[190, 406, 9],
					[600, 398, 4],
					[700, 406, 14],
				].map(([x, y, o], i) => (
					<Emo key={i} x={x} y={y - Math.abs(Math.sin((f + o * 5) / 16)) * 5} size={92} flip={i < 2}>
						🐐
					</Emo>
				))}
				<HerdBoyFig x={340} y={440} s={1.12} f={f} />
			</g>
			<g transform={`translate(340 ${76 + Math.sin(f / 12) * 6}) scale(${pop(f, fps, say)})`}>
				<Txt x={0} y={0} size={110} fill={colors.bad}>?</Txt>
			</g>
			<g opacity={appear(f, still)}>
				<rect x={430} y={50} width={300} height={70} rx={22} fill="white" stroke={colors.ink} strokeWidth={4} />
				<Txt x={580} y={86} size={38}>He stands still.</Txt>
			</g>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* ProgramIs: herd boy = computer, then exact steps go into it         */
/* ------------------------------------------------------------------ */

const STEPS = ['Walk out of the gate', 'Turn left', 'Walk to the big tree', 'Turn right', 'Walk to the borehole'];

export const ProgramIs: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = cueClock(beats[beat].dur, [186, 181][beat]);
	const slide = beat === 0 ? ez(f, 4, T(28)) : 1;
	const tags: [string, number, boolean][] = [
		['⚡ very fast', 68, true],
		['💪🏾 never tired', 98, true],
		['knows nothing', 137, false],
	];
	const boyX = 850 - slide * 560;
	const lapX = 1180 + (1 - slide) * 700;
	const glow = beat === 1 && f > T(130) ? 0.5 + 0.5 * Math.sin((f - T(130)) / 5) : 0;
	return (
		<Stage>
			<HerdBoyFig x={boyX} y={600} s={1.75} f={f} />
			<Txt x={boyX} y={96} size={44} o={appear(f, beat ? -20 : 6)}>Herd boy</Txt>
			<LaptopFig x={lapX} y={150} w={430} h={330}>
				{beat === 0 ? (
					<g>
						<circle cx={160} cy={140} r={16} fill={colors.ink} />
						<circle cx={270} cy={140} r={16} fill={colors.ink} />
						<path d="M165 210 Q215 240 265 210" stroke={colors.ink} strokeWidth={10} fill="none" strokeLinecap="round" />
					</g>
				) : (
					<g>
						{STEPS.map((s, i) => (
							<g key={s} opacity={appear(f, T(84 + i * 9), 8)}>
								<Txt x={24} y={42 + i * 61} size={34} fill={BLUE} anchor="start">{i + 1}</Txt>
								<Txt x={58} y={42 + i * 61} size={34} anchor="start" w={700}>{s}</Txt>
							</g>
						))}
					</g>
				)}
			</LaptopFig>
			<Txt x={lapX + 215} y={96} size={44} o={slide}>Computer</Txt>
			{beat === 0 ? (
				<>
					<Txt x={760} y={90} size={90} fill={topic.accent} o={ez(f, T(22), T(34))}>=</Txt>
					{tags.map(([t, at, ok], i) => (
						<g key={t} transform={`translate(760 ${220 + i * 130}) scale(${pop(f, fps, T(at))})`}>
							<path d="M214 -26 L262 0 L214 26 Z" fill={ok ? colors.good : colors.bad} />
							<rect x={-220} y={-50} width={440} height={100} rx={24} fill={ok ? GREEN_SOFT : RED_SOFT} stroke={ok ? colors.good : colors.bad} strokeWidth={5} />
							<Txt x={0} y={2} size={50} fill={ok ? colors.ink : colors.bad}>{t}</Txt>
						</g>
					))}
				</>
			) : (
				<>
					{/* the steps travel to the computer */}
					{STEPS.map((s, i) => {
						const a = T(2 + i * 9);
						const go = ez(f, T(74 + i * 9), T(90 + i * 9));
						return (
							<g key={s} transform={`translate(${520 + go * 700} ${150 + i * 84 + Math.sin(go * Math.PI) * -30}) scale(${pop(f, fps, a) * (1 - go * 0.35)})`} opacity={1 - ez(f, T(84 + i * 9), T(92 + i * 9))}>
								<rect x={0} y={-36} width={490} height={72} rx={18} fill="white" stroke={topic.accent} strokeWidth={4} />
								<Txt x={24} y={2} size={38} fill={BLUE} anchor="start">{i + 1}</Txt>
								<Txt x={62} y={2} size={38} anchor="start" w={700}>{s}</Txt>
							</g>
						);
					})}
					<g transform={`translate(790 330) scale(${pop(f, fps, T(126))})`}>
						<rect x={-270} y={-110} width={540} height={220} rx={34} fill={topic.accent} stroke="#F2B632" strokeWidth={glow * 18} />
						<Txt x={0} y={-42} size={58} fill="white">Program =</Txt>
						<Txt x={0} y={38} size={72} fill="#FFE08A">exact steps</Txt>
					</g>
				</>
			)}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* RobotCommands: the four cards, each with a small demo               */
/* ------------------------------------------------------------------ */

export const RobotCommands: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = cueClock(beats[beat].dur, [136, 80, 142, 85][beat]);
	const cmds: Cmd[] = ['F', 'L', 'R', 'P'];
	const mine = [[], [0], [1, 2], [3]][beat];
	const tile = (cx: number, cy: number) => <rect key={cy} x={cx - 72} y={cy - 72} width={144} height={144} rx={12} fill="#F1E7CD" stroke="#B9A67C" strokeWidth={5} />;
	const intro = beat === 0 ? 1 - ez(f, T(48), T(60)) : 0;
	return (
		<Stage>
			{cmds.map((c, i) => {
				const x = 20 + i * 420;
				const cx = x + 200;
				const on = mine.includes(i);
				const seen = beat > 0 && (i === 0 || (i < 3 && beat >= 2) || beat === 3);
				const s = beat === 0 ? pop(f, fps, T(60 + i * 12)) : 1;
				// demo progress
				const fwd = i === 0 ? (beat === 1 ? ez(f, T(20), T(42)) : seen ? 1 : 0) : 0;
				const turn = beat === 2 ? ez(f, T(i === 1 ? 2 : 24), T(i === 1 ? 22 : 46)) : seen ? 1 : 0;
				const grab = beat === 3 && i === 3 ? ez(f, T(22), T(44)) : 0;
				return (
					<g key={c} transform={`translate(${cx} 320) scale(${s}) translate(${-cx} -320)`} opacity={beat === 0 || on ? 1 : 0.45}>
						<rect x={x} y={14} width={400} height={612} rx={30} fill="white" stroke={on ? topic.accent : '#C9CFDD'} strokeWidth={on ? 9 : 5} />
						<CmdIcon cmd={c} x={cx} y={82} s={1.15} />
						<Txt x={cx} y={176} size={52}>{cmdLabel(c)}</Txt>
						{i === 0 ? (
							<>
								{tile(cx, 316)}
								{tile(cx, 466)}
								<RobotTop x={cx} y={466 - 150 * fwd} s={0.92} />
								<Txt x={cx} y={582} size={42} fill={BLUE} o={beat > 1 ? 1 : beat === 1 ? appear(f, T(34)) : 0}>1 step</Txt>
							</>
						) : null}
						{i === 1 || i === 2 ? (
							<>
								{tile(cx, 390)}
								<path d={`M${cx} 280 A110 110 0 0 ${i === 1 ? 0 : 1} ${cx + (i === 1 ? -110 : 110)} 390`} stroke="#F2B632" strokeWidth={10} strokeDasharray="4 18" strokeLinecap="round" fill="none" opacity={turn} />
								<RobotTop x={cx} y={390} rot={(i === 1 ? -90 : 90) * turn} s={0.92} />
								<Txt x={cx} y={540} size={42} fill={BLUE} o={beat > 2 ? 1 : beat === 2 ? appear(f, T(56)) : 0}>quarter turn</Txt>
								<Txt x={cx} y={592} size={42} fill={colors.bad} o={beat > 2 ? 1 : beat === 2 ? appear(f, T(98)) : 0}>no step</Txt>
							</>
						) : null}
						{i === 3 ? (
							<>
								{tile(cx, 316)}
								{tile(cx, 466)}
								<RobotTop x={cx} y={466} s={0.92} />
								<Emo x={cx} y={316 + 156 * grab} size={86 - 30 * grab}>🥭</Emo>
								<Txt x={cx} y={582} size={42} fill={BLUE} o={beat === 3 ? appear(f, T(44)) : 0}>got it!</Txt>
							</>
						) : null}
					</g>
				);
			})}
			{beat === 0 ? (
				<g opacity={intro}>
					<RobotFront x={850} y={320 - Math.abs(Math.sin(f / 9)) * 14} s={1.4 * pop(f, fps, 2)} f={f} />
				</g>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* ABit: "Go forward a bit" → ERROR                                    */
/* ------------------------------------------------------------------ */

export const ABit: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = cueClock(beats[beat].dur, 236);
	const err = T(76);
	const shaking = f > err && f < T(160);
	const look = shaking ? Math.sin((f - err) / 3.4) * 16 : 0;
	return (
		<Stage>
			<Emo x={130} y={330} size={210}>👩🏾</Emo>
			<Bubble x={60} y={10} w={600} h={130} tx={190} ty={205} s={pop(f, fps, T(24))}>
				<Txt x={360} y={76} size={56}>Go forward <tspan fill={colors.bad}>a bit</tspan></Txt>
			</Bubble>
			<RobotFront x={960} y={410} s={1.08} look={look} mouth={f > err ? 'flat' : 'smile'} f={f} />
			<Bubble x={1090} y={10} w={570} h={150} tx={1110} ty={235} s={pop(f, fps, err)} stroke={colors.bad}>
				<Txt x={1340} y={88} size={100} fill={colors.bad} ff='"Ubuntu Mono", monospace'>ERROR</Txt>
				<Verdict x={1590} y={85} ok={false} r={42} />
			</Bubble>
			{/* how far is a bit? */}
			{[130, 230, 360].map((len, i) => (
				<g key={len} opacity={appear(f, T(112 + i * 10))}>
					<path d={`M300 ${300 + i * 80} H${300 + len - 26}`} stroke={colors.muted} strokeWidth={14} strokeLinecap="round" />
					<path d={`M${300 + len} ${300 + i * 80} l-34 -24 v48 Z`} fill={colors.muted} />
					<Txt x={300 + len + 40} y={300 + i * 80} size={56} fill={colors.bad}>?</Txt>
				</g>
			))}
			<Txt x={470} y={570} size={46} fill={colors.bad} o={appear(f, T(130))}>How far is “a bit”?</Txt>
			<g opacity={appear(f, T(156))}>
				<CmdCard cmd="F" x={1230} y={260} w={320} h={230} label={48} state="good" s={pop(f, fps, T(156))} />
				<Verdict x={1550} y={270} ok s={pop(f, fps, T(172))} r={44} />
				<Txt x={1390} y={560} size={52} fill={colors.good}>Exact: 1 step</Txt>
			</g>
		</Stage>
	);
};

/* ---------------- pictures for Try and Quiz ---------------- */

/** Frame of the answer inside a quiz picture. share = answer clip length / (question + answer clip length). */
export const quizReveal = (dur: number, share: number) => dur - 50 - (dur - 231) * share;

export const TryGrid: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	return (
		<Stage w={1000} h={300}>
			<Board x={10} y={8} cell={95} cols={2} rows={3} goal={[1, 2]} glow={0.5 + 0.5 * Math.sin(f / 8)} />
			<RobotTop x={10 + 47} y={8 + 95 * 2.5} s={0.58} />
			<HandPump x={186} y={92} s={0.3} />
			<Emo x={150} y={62} size={42}>🪣</Emo>
			{(['F', 'L', 'R', 'P'] as Cmd[]).map((c, i) => (
				<CmdCard key={c} cmd={c} x={262 + i * 184} y={62} w={174} h={176} label={29} s={pop(f, fps, 30 + i * 6)} />
			))}
		</Stage>
	);
};

export const QuizPair: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	return (
		<Stage w={1700} h={240}>
			{(['F', 'F', 'R', 'F'] as Cmd[]).map((c, i) => (
				<CmdCard key={i} cmd={c} n={i + 1} x={40 + i * 196} y={34} w={182} h={176} label={29} s={pop(f, fps, 16 + i * 6)} />
			))}
			<LaptopFig x={940} y={42} w={230} h={140}>
				<circle cx={80} cy={60} r={9} fill={colors.ink} />
				<circle cx={150} cy={60} r={9} fill={colors.ink} />
				<path d="M88 100 H142" stroke={colors.ink} strokeWidth={7} strokeLinecap="round" />
			</LaptopFig>
			<g transform={`translate(1450 105) scale(${pop(f, fps, 40)})`}>
				<circle cx={-215} cy={62} r={11} fill="white" stroke={colors.ink} strokeWidth={4} />
				<circle cx={-184} cy={42} r={17} fill="white" stroke={colors.ink} strokeWidth={4} />
				<ellipse cx={0} cy={0} rx={168} ry={88} fill="white" stroke={colors.ink} strokeWidth={5} />
				<Txt x={0} y={2} size={44}>You want tea?</Txt>
			</g>
		</Stage>
	);
};

export const visuals = {RobotGrid, HerdBoy, ProgramIs, RobotCommands, ABit, TryGrid, QuizPair};
