import React from 'react';
import {interpolate} from 'remotion';
import {colors, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Emo, GREEN_SOFT, RED_SOFT, RobotGrid, Stage, Txt, Verdict, WATER, clamp, ez} from './2-01';
import {Calc, HAND, PEN, calcGeom, typed} from './3-01';
import type {CellSpec} from './3-01';
import {cueClock, hookCue, lerp} from './6-01';
import {G, Pill, popAt} from './7-01';
import {FlowLine} from './10-03';
import lessonJson from '../../lessons/10-01.json';

/* ==================================================================== */
/* Exported for other AI lessons:                                        */
/*  <StepList x y w steps at f/>  numbered steps that light up one by one */
/*  <SackFig label/>              a sack with a blue weight label         */
/* ==================================================================== */

export type ListStep = {text: string; val?: string; code?: boolean};

/** (x, y) = top left. at[i] = frame at which step i lights; end = when the last one is done. */
export const StepList: React.FC<{x: number; y: number; w: number; steps: ListStep[]; at: number[]; end?: number; f: number; rowH?: number; size?: number; o?: number}> = ({x, y, w, steps, at, end = Infinity, f, rowH = 110, size = 48, o = 1}) => {
	const topic = useTopic();
	return (
		<g transform={`translate(${x} ${y})`} opacity={o}>
			{steps.map((s, i) => {
				const on = f >= at[i] && f < (at[i + 1] ?? end);
				const done = f >= (at[i + 1] ?? end);
				const cy = i * rowH + rowH / 2;
				return (
					<g key={i} transform={`translate(${on ? 10 : 0} ${cy})`}>
						<rect x={0} y={-rowH / 2 + 7} width={w} height={rowH - 14} rx={22} fill={on ? '#FFF2C9' : done ? topic.soft : 'white'} stroke={on || done ? topic.accent : '#C9CFDD'} strokeWidth={on ? 8 : 5} />
						<circle cx={56} cy={0} r={32} fill={done ? colors.good : on ? topic.accent : '#B7B3C2'} />
						<Txt x={56} y={2} size={40} fill="white">{done ? '✓' : i + 1}</Txt>
						<Txt x={110} y={2} size={size} anchor="start">{s.text}</Txt>
						{s.val ? <Txt x={w - 28} y={2} size={size * 1.1} anchor="end" fill={BLUE} o={ez(f, at[i] + 6, at[i] + 16)}>{s.val}</Txt> : null}
					</g>
				);
			})}
		</g>
	);
};

/* ---------------- hook ---------------- */

const RECIPE = ['1. Take a cup.', '2. Add 1 tea bag.', '3. Pour hot water.'];

const RecipeHook: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const a = 12;
	const b = cue('By the end');
	const p = interpolate(f, [a, b], [0, 3], clamp);
	const row = Math.min(2, Math.floor(p));
	const q = Math.min(1, p - row);
	return (
		<Stage w={760} h={460}>
			<g transform="translate(380 270) rotate(-2)">
				<rect x={-260} y={-160} width={520} height={340} rx={10} fill="#FFFDF4" stroke="#C9B787" strokeWidth={6} />
				{[0, 1, 2].map((i) => <path key={i} d={`M-236 ${-52 + i * 90} H236`} stroke="#B9D2E8" strokeWidth={4} />)}
				{RECIPE.map((t, i) => (
					<Txt key={t} x={-226} y={-80 + i * 90} size={52} anchor="start" fill={PEN} ff={HAND}>
						{t.slice(0, Math.round(t.length * Math.max(0, Math.min(1, p - i))))}
					</Txt>
				))}
				{p < 3 ? <Emo x={-190 + q * 400} y={-54 + row * 90 + Math.sin(f / 2) * 3} size={104}>✍🏾</Emo> : null}
			</g>
			<Pill x={380} y={52} s={popAt(f, cue('the word'))} size={60}>{f >= b ? 'algorithm' : '?'}</Pill>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* AlgorithmIs: same start, same steps, same answer, every time          */
/* ------------------------------------------------------------------ */

const AlgorithmIs: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-01/AlgorithmIs', beat, beats);
	const t = [cue('Same start'), cue('same steps'), cue('same answer')];
	const ev = cue('Every time');
	const xs = [270, 850, 1430];
	const names = ['Same start', 'Same steps', 'Same answer'];
	const runLen = 26;
	// first run follows the words, then two quick runs
	const first = f < t[1] ? ez(f, t[0] + 10, t[1]) : 1 + ez(f, t[1] + 14, t[2] + 4);
	const quick = (f - ev) / runLen;
	const pos = f >= ev ? (quick >= 2 ? 2 : (quick % 1) * 2) : first;
	const runs = f < t[2] + 4 ? 0 : 1 + Math.max(0, Math.min(2, Math.floor(quick)));
	const x = lerp(xs[0], xs[2], pos / 2);
	return (
		<Stage>
			<G x={850} y={70} s={popAt(f, 6)}>
				<Txt x={0} y={0} size={74}><tspan fill={topic.accent}>Exact steps</tspan>, written by people 👩🏾‍🌾</Txt>
			</G>
			{[0, 1].map((i) => <FlowLine key={i} a={[xs[i] + 190, 330]} b={[xs[i + 1] - 200, 330]} p={ez(f, t[i + 1] - 12, t[i + 1])} />)}
			{xs.map((cx, i) => (
				<G key={i} x={cx} y={330} s={popAt(f, 14 + i * 8)} o={lerp(0.28, 1, ez(f, t[i] - 4, t[i] + 6))}>
					<rect x={-175} y={-150} width={350} height={300} rx={36} fill="white" stroke={topic.accent} strokeWidth={6} />
					{i === 0 ? (
						<g>
							<path d="M-46 92 V-96" stroke="#5A3A20" strokeWidth={14} strokeLinecap="round" />
							<path d={`M-40 -94 Q10 ${-120 + Math.sin(f / 7) * 8} 84 -72 Q20 ${-50 + Math.sin(f / 7) * 8} -40 -14 Z`} fill={colors.good} />
						</g>
					) : i === 1 ? (
						[0, 1, 2].map((k) => {
							const lit = pos > 0.72 + k * 0.18 && pos < 1.9;
							return (
								<g key={k} transform={`translate(0 ${-84 + k * 84})`}>
									<circle cx={-112} cy={0} r={27} fill={lit ? topic.accent : '#B7B3C2'} />
									<Txt x={-112} y={2} size={34} fill="white">{k + 1}</Txt>
									<rect x={-66} y={-13} width={[200, 150, 180][k]} height={26} rx={13} fill={lit ? topic.accent : '#D8D3E2'} />
								</g>
							);
						})
					) : (
						<g>
							{[0, 1, 2].map((k) => (runs > k ? <Verdict key={k} x={runs === 1 ? 0 : -96 + k * 96} y={0} ok s={runs === 1 ? 1.7 : 1} r={42} /> : null))}
						</g>
					)}
					<Txt x={0} y={204} size={56}>{names[i]}</Txt>
				</G>
			))}
			{f >= t[0] + 6 && pos < 1.98 ? <circle cx={x} cy={330 - 172} r={24} fill="#F2B705" stroke="white" strokeWidth={6} /> : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* TeaSteps: StepList, with a cup that fills beside it                   */
/* ------------------------------------------------------------------ */

const TeaSteps: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-01/TeaSteps', beat, beats);
	const at = [cue('Take a cup'), cue('Add one'), cue('Pour hot')];
	const end = cue('That is');
	const cup = popAt(f, at[0]);
	const bag = ez(f, at[1] + 4, at[1] + 24);
	const pour = ez(f, at[2] + 8, at[2] + 14) * (1 - ez(f, end - 4, end + 2));
	const level = ez(f, at[2] + 14, end);
	const tilt = ez(f, at[2], at[2] + 10) * (1 - ez(f, end, end + 12));
	return (
		<Stage>
			<StepList x={20} y={30} w={840} steps={[{text: 'Take a cup'}, {text: 'Add 1 tea bag'}, {text: 'Pour hot water'}]} at={at} end={end} f={f} rowH={140} size={62} />
			<Pill x={440} y={540} s={popAt(f, end)} size={68}>= an algorithm</Pill>
			<rect x={980} y={560} width={660} height={26} rx={10} fill="#A9793F" />
			<G x={1240} y={560} s={cup * 2.3}>
				<path d="M52 -86 Q98 -88 94 -52 Q90 -22 50 -28" stroke="#5C6B7A" strokeWidth={13} fill="none" />
				<path d="M-55 -110 H55 L48 -8 Q46 0 38 0 H-38 Q-46 0 -48 -8 Z" fill="white" />
				{level > 0.02 ? <rect x={-47} y={-8 - 86 * level} width={94} height={86 * level + 2} rx={6} fill={level > 0.7 ? '#B4652A' : '#D29A5E'} /> : null}
				{bag > 0 ? (
					<g transform={`translate(0 ${-110 * (1 - bag)})`} opacity={Math.min(1, bag * 4)}>
						<path d="M-8 -66 Q-20 -112 -64 -116" stroke="#8A7B5C" strokeWidth={4} fill="none" />
						<rect x={-82} y={-128} width={26} height={24} rx={4} fill="#F2B632" />
						<rect x={-26} y={-66} width={38} height={46} rx={6} fill="#C99A5B" stroke="#8A6234" strokeWidth={4} />
					</g>
				) : null}
				<path d="M-55 -110 H55 L48 -8 Q46 0 38 0 H-38 Q-46 0 -48 -8 Z" fill="none" stroke="#5C6B7A" strokeWidth={7} strokeLinejoin="round" />
				{level > 0.6 ? [-22, 4, 28].map((dx, i) => <path key={dx} d={`M${dx} -122 q${Math.sin(f / 9 + i) * 12} -14 0 -28`} stroke="#B9C2CB" strokeWidth={5} fill="none" strokeLinecap="round" opacity={(level - 0.6) * 2} />) : null}
			</G>
			<G x={1270} y={208} s={1.35} o={ez(f, at[2] - 8, at[2])}>
				{pour > 0 ? <path d={`M-2 2 Q-8 40 -8 ${lerp(20, 210, pour)}`} stroke={WATER} strokeWidth={13} fill="none" strokeLinecap="round" /> : null}
				<g transform={`rotate(${-32 * tilt})`}>
					<path d="M0 0 L46 62 L70 36 L14 -8 Z" fill="#7E8A96" />
					<path d="M58 -8 Q104 -96 150 -8" stroke="#3A4450" strokeWidth={13} fill="none" />
					<path d="M52 0 Q104 -34 156 0 L170 84 Q104 100 38 84 Z" fill="#9AA5B1" />
					<ellipse cx={104} cy={-12} rx={34} ry={9} fill="#7E8A96" />
					<circle cx={104} cy={-26} r={9} fill="#3A4450" />
				</g>
			</G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* RobotAgain: the robot game from Programming, right, then one wrong     */
/* ------------------------------------------------------------------ */

const RobotAgain: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-01/RobotAgain', beat, beats);
	const D = beats[beat].dur;
	const good = ['F', 'F', 'R', 'F', 'F', 'P'];
	const wrong = ['F', 'F', 'L', 'F', 'F', 'P'];
	const go = beat === 1 ? cue('It followed') : 0;
	const said = ['Forward, forward, turn', 'forward, turn right', 'turn right', 'forward, forward, pick', 'forward, pick', 'pick up'].map((p) => cue(p) - 6);
	const person = beat === 2 ? cue('person') : 0;
	const modes = [
		{mode: 'run', program: good, at: said, done: said[5] + 20, len: D},
		{mode: 'run', program: wrong, at: [0, 1, 2, 3, 4, 5].map((i) => go - 6 + i * 20), len: D},
		{mode: 'crashed', program: wrong, bad: 2, len: (107 * D) / Math.max(20, cue('mistake'))},
	];
	return (
		<>
			<RobotGrid beat={beat} beatFrame={f} beats={beats} cols={3} rows={3} goal={[2, 2]} modes={modes} />
			{beat === 2 ? (
				<Stage>
					<G x={1650} y={96} s={popAt(f, person)}><Emo x={0} y={0} size={110}>✍🏾</Emo></G>
				</Stage>
			) : null}
		</>
	);
};

/* ------------------------------------------------------------------ */
/* FeeFormula: =B2*3/100, step by step                                   */
/* ------------------------------------------------------------------ */

const FeeFormula: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-01/FeeFormula', beat, beats);
	const F = '=B2*3/100';
	const t0 = cue('you wrote');
	const t1 = cue('This one');
	const at = [cue('Read the'), cue('Multiply'), cue('Divide'), cue('gives a fee')];
	const enter = cue('thirty');
	const text = typed(F, f, t0, t1 + 20);
	const g = calcGeom({x: 0, y: 40, w: 920, h: 80 + 56 + 3 * 112, cols: [['A', 262], ['B', 242], ['C', 350]], rows: 3, rowH: 112, hdrH: 56, hdrW: 66, barH: 80});
	const cell = (a: string): CellSpec | string | undefined => {
		if (a === 'A1') return 'Member';
		if (a === 'B1') return 'Amount';
		if (a === 'C1') return 'Fee 3%';
		if (a === 'A2') return 'Amina';
		if (a === 'B2') return {v: '1000', bg: f >= at[0] && f < at[1] ? '#FCE9A8' : undefined};
		if (a === 'C2') return f >= enter ? {v: '30', bg: GREEN_SOFT, bold: true} : {v: text, mono: true, side: 'l', color: colors.ink, caret: true};
		return undefined;
	};
	return (
		<>
			<Calc g={g} fs={56} cell={cell} sel="C2" bar={text} />
			<Stage>
				<StepList x={985} y={36} w={690} steps={[{text: 'Read B2', val: '1000'}, {text: '× 3', val: '3000'}, {text: '÷ 100', val: '30'}, {text: 'Show it in C2', val: '30'}]} at={at} end={enter + 24} f={f} rowH={122} size={54} />
				<Pill x={460} y={580} s={popAt(f, cue('That is an'))} size={54}>A formula is an algorithm</Pill>
			</Stage>
		</>
	);
};

/* ------------------------------------------------------------------ */
/* SackSort: find the lightest, move it, again, stop                     */
/* ------------------------------------------------------------------ */

const KG = [12, 7, 20, 3, 15, 9];

export const SackFig: React.FC<{x: number; y: number; s?: number; label: string; hot?: 'look' | 'best' | 'done'}> = ({x, y, s = 1, label, hot}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{hot === 'best' ? <ellipse cx={0} cy={-8} rx={98} ry={104} fill="#F2B705" opacity={0.42} /> : null}
		<path d="M-26 -78 L-44 -104 Q0 -90 44 -104 L26 -78 Z" fill="#C9A56A" stroke="#A98C4E" strokeWidth={5} strokeLinejoin="round" />
		<path d="M-26 -76 H26 C70 -56 88 30 66 80 H-66 C-88 30 -70 -56 -26 -76 Z" fill="#D9BC84" stroke={hot === 'look' ? BLUE : hot === 'done' ? colors.good : '#A98C4E'} strokeWidth={hot ? 9 : 5} />
		<path d="M-28 -76 H28" stroke="#7A5230" strokeWidth={9} strokeLinecap="round" />
		<rect x={-54} y={-32} width={108} height={74} rx={12} fill="white" />
		<Txt x={0} y={6} size={58} fill={BLUE}>{label}</Txt>
	</g>
);

const SackSort: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-01/SackSort', beat, beats);
	const slotX = (i: number) => 120 + i * 205;
	// rounds: when scanning starts, when the lightest moves
	let left = KG.map((_, i) => i);
	const stop = beat === 1 ? cue('Then stop') + 20 : 0;
	const per = stop / 5;
	const rounds = KG.map((_, r) => {
		const order = [...left];
		const win = order.reduce((a, b) => (KG[b] < KG[a] ? b : a));
		left = left.filter((i) => i !== win);
		const from = beat === 0 ? (r === 0 ? cue('Look at every') : 1e6) : r === 0 ? -200 : (r - 1) * per;
		const move = beat === 0 ? (r === 0 ? cue('Move it') : 1e6) : r === 0 ? -100 : from + per * (r === 5 ? 0.2 : 0.66);
		return {order, win, from, move, slide: beat === 0 ? 26 : per * 0.3};
	});
	let tally = 0;
	const counts = rounds.map((R) => {
		const n = R.order.length;
		const p = interpolate(f, [R.from, Math.max(R.from + 1, R.move - 4)], [0, n], clamp);
		const j = f < R.from ? -1 : Math.min(n - 1, Math.floor(p));
		const c = Math.max(0, j);
		tally += c;
		return {j, c, n};
	});
	const cur = rounds.reduce((k, R, i) => (f >= R.from ? i : k), -1);
	const R = cur >= 0 ? rounds[cur] : undefined;
	const j = cur >= 0 ? counts[cur].j : -1;
	const best = R && j >= 0 ? R.order.slice(0, j + 1).reduce((a, b) => (KG[b] < KG[a] ? b : a)) : -1;
	const moving = R ? f >= R.move : false;
	const done = beat === 1 && f >= rounds[5].move + rounds[5].slide;
	const total = beat === 1 ? popAt(f, cue('about fifteen')) : 0;
	return (
		<Stage>
			<rect x={10} y={254} width={1250} height={16} rx={8} fill="#CDB98C" />
			<rect x={10} y={584} width={1250} height={16} rx={8} fill={topic.accent} opacity={0.55} />
			<Txt x={14} y={326} size={42} anchor="start" fill={topic.accent}>New row: lightest first</Txt>
			{KG.map((kg, i) => {
				const r = rounds.findIndex((q) => q.win === i);
				const t = ez(f, rounds[r].move, rounds[r].move + rounds[r].slide);
				const enter = beat === 0 ? popAt(f, 2 + i * 4) : 1;
				const looking = !moving && R && j >= 0 && R.order[j] === i;
				return (
					<SackFig
						key={i}
						x={lerp(slotX(i), slotX(r), t)}
						y={lerp(172, 502, t) - Math.sin(t * Math.PI) * 24}
						s={enter * (looking ? 1.08 : 1)}
						label={String(kg)}
						hot={t >= 1 ? 'done' : i === best ? 'best' : looking ? 'look' : undefined}
					/>
				);
			})}
			{R && !moving && j >= 0 ? <Emo x={slotX(R.order[j]) + 24} y={48 + Math.sin(f / 4) * 4} size={70}>👀</Emo> : null}
			<G x={1490} y={300} s={1}>
				<rect x={-190} y={-290} width={380} height={590} rx={32} fill="white" stroke={topic.accent} strokeWidth={5} />
				<Txt x={0} y={-244} size={46}>Compares</Txt>
				{counts.slice(0, 5).map((c, i) => (
					<g key={i} opacity={c.j >= 0 ? 1 : 0.25}>
						<Txt x={-150} y={-176 + i * 66} size={36} anchor="start" fill={colors.muted}>Round {i + 1}</Txt>
						<Txt x={146} y={-176 + i * 66} size={52} anchor="end" fill={BLUE}>{c.j >= 0 ? c.c : '·'}</Txt>
					</g>
				))}
				<path d="M-160 144 H160" stroke={colors.ink} strokeWidth={5} />
				<Txt x={-150} y={214} size={46} anchor="start">Total</Txt>
				<g transform={`translate(110 214) scale(${1 + 0.35 * total})`}><Txt x={0} y={0} size={72} fill={BLUE}>{tally}</Txt></g>
			</G>
			<G x={640} y={130} s={done ? popAt(f, rounds[5].move + rounds[5].slide) : 0}>
				<Emo x={-150} y={0} size={110}>🛑</Emo>
				<Txt x={-70} y={2} size={70} anchor="start">Stop. Sorted.</Txt>
			</G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* ThreeRules: exact, in order, stops                                    */
/* ------------------------------------------------------------------ */

const ThreeRules: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-01/ThreeRules', beat, beats);
	const t = [cue('Every step'), cue('The steps are'), cue('And it stops')];
	const two = cue('Two spoons');
	const some = cue('not some');
	const miss = cue('If one is');
	const bug = cue('has a bug');
	const swap = ez(f, t[1] + 26, t[1] + 50);
	const spin = f < t[2] + 34 ? f * 7 : (t[2] + 34) * 7;
	const xs = [285, 850, 1415];
	const names = ['Exact', 'In order', 'Stops'];
	return (
		<Stage>
			{xs.map((x, i) => {
				const gone = i === 1 ? ez(f, miss, miss + 14) : 0;
				return (
					<G key={i} x={x} y={270} s={popAt(f, t[i])}>
						<rect x={-260} y={-240} width={520} height={480} rx={40} fill={gone > 0.5 ? RED_SOFT : 'white'} stroke={gone > 0.5 ? colors.bad : topic.accent} strokeWidth={7} strokeDasharray={gone > 0.5 ? '24 16' : undefined} />
						<g opacity={1 - gone * 0.88}>
							<circle cx={-196} cy={-180} r={36} fill={topic.accent} />
							<Txt x={-196} y={-178} size={46} fill="white">{i + 1}</Txt>
							<Txt x={-136} y={-178} size={66} anchor="start">{names[i]}</Txt>
							{i === 0 ? (
								<>
									<G x={0} y={-50} s={popAt(f, two)}>
										<rect x={-220} y={-56} width={440} height={112} rx={22} fill={GREEN_SOFT} stroke={colors.good} strokeWidth={5} />
										<Emo x={-164} y={0} size={62}>🥄</Emo><Emo x={-106} y={0} size={62}>🥄</Emo>
										<Txt x={54} y={2} size={52} fill={colors.good}>2 spoons</Txt>
									</G>
									<G x={0} y={110} s={popAt(f, some)}>
										<rect x={-220} y={-56} width={440} height={112} rx={22} fill={RED_SOFT} stroke={colors.bad} strokeWidth={5} />
										<Txt x={0} y={2} size={52} fill={colors.bad}>some sugar</Txt>
										<path d={`M-160 6 H${lerp(-160, 160, ez(f, some + 10, some + 24))}`} stroke={colors.bad} strokeWidth={9} strokeLinecap="round" opacity={f > some + 10 ? 1 : 0} />
									</G>
								</>
							) : null}
							{i === 1
								? [['Boil water', '🔥'], ['Pour', '🫖'], ['Drink', '☕']].map(([w, e], k) => {
										const start = [1, 0, 2][k];
										const yy = -76 + lerp(start, k, swap) * 108;
										return (
											<g key={w} transform={`translate(${Math.sin(swap * Math.PI) * (k === 0 ? 30 : k === 1 ? -30 : 0)} ${yy})`}>
												<rect x={-220} y={-46} width={440} height={92} rx={20} fill={swap >= 1 ? GREEN_SOFT : topic.soft} stroke={swap >= 1 ? colors.good : topic.accent} strokeWidth={5} />
												<Emo x={-164} y={0} size={58}>{e}</Emo>
												<Txt x={-110} y={2} size={50} anchor="start">{w}</Txt>
											</g>
										);
									})
								: null}
							{i === 2 ? (
								<g transform="translate(0 50)">
									<g transform={`rotate(${spin})`} fill="none" stroke={topic.accent} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round">
										<path d="M0 -118 A118 118 0 1 1 -102 -59" />
										<path d="M-108 -108 L-102 -59 L-54 -68" />
									</g>
									<G x={0} y={0} s={popAt(f, t[2] + 34)}><Emo x={0} y={0} size={140}>🛑</Emo></G>
								</g>
							) : null}
						</g>
						{gone > 0 ? <G x={0} y={20} s={popAt(f, miss)}><Txt x={0} y={0} size={86} fill={colors.bad}>missing!</Txt></G> : null}
					</G>
				);
			})}
			<G x={850} y={576} s={popAt(f, bug)}>
				<Emo x={-170} y={0} size={92}>🐛</Emo>
				<Txt x={-100} y={2} size={68} anchor="start" fill={colors.bad}>= a bug</Txt>
			</G>
		</Stage>
	);
};

/* ---------------- try picture ---------------- */

const FiveSteps: Visual = ({beatFrame: f}) => {
	const p = interpolate(f, [30, 330], [0, 5], clamp);
	const row = Math.min(4, Math.floor(p));
	const w = [470, 400, 520, 360, 440];
	return (
		<Stage w={1000} h={300}>
			<rect x={4} y={4} width={680} height={292} rx={12} fill="#FFFDF4" stroke="#C9B787" strokeWidth={6} />
			{w.map((len, i) => {
				const q = Math.max(0, Math.min(1, p - i));
				const pts = Array.from({length: 40}, (_, k) => `${86 + (k / 39) * len * q} ${36 + i * 57 + Math.sin(k * 1.25 * q + i) * 8}`);
				return (
					<g key={i}>
						<Txt x={46} y={36 + i * 57} size={42} fill={BLUE}>{i + 1}</Txt>
						<path d={`M80 ${60 + i * 57} H664`} stroke="#B9D2E8" strokeWidth={3} />
						{q > 0 ? <path d={'M' + pts.join(' L')} stroke={PEN} strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
					</g>
				);
			})}
			{p < 5 ? <Emo x={124 + (p - row) * w[row]} y={36 + row * 57} size={84}>✍🏾</Emo> : <Verdict x={640} y={262} ok r={30} />}
			{['🌽', '🐐', '💧', '🧺'].map((e, i) => <Emo key={e} x={780 + (i % 2) * 130} y={86 + Math.floor(i / 2) * 130} size={96 * popAt(f, 20 + i * 8)}>{e}</Emo>)}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {RecipeHook, AlgorithmIs, TeaSteps, RobotAgain, FeeFormula, SackSort, ThreeRules, FiveSteps};
