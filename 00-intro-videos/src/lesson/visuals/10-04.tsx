import React from 'react';
import {interpolate} from 'remotion';
import {colors, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Emo, GREEN_SOFT, Stage, Txt, Verdict, clamp, ez} from './2-01';
import {HAND, PEN} from './3-01';
import {cueClock, hookCue, lerp} from './6-01';
import {G, Pill, popAt, quizAnswerAt} from './7-01';
import lessonJson from '../../lessons/10-04.json';

/* ==================================================================== */
/* TRAINING KIT (exported). SVG.                                          */
/*  <Dial x y r value/>          a weight as a radio knob, 0 to 100        */
/*  <BeanChart x y w h slope/>   the five points, the guess line, red gaps */
/*  <GapBars rounds/>            total gap after each round                */
/*  <LoopRing lit/>              1 Guess → 2 Measure → 3 Turn → 4 Repeat    */
/* ==================================================================== */

export const BEANS: [number, number][] = [[1, 52], [2, 98], [3, 151], [4, 199], [5, 250]];
export const totalGap = (slope: number) => Math.round(BEANS.reduce((n, [k, y]) => n + Math.abs(y - slope * k), 0));

/** Steps through values: each [frame, value] is reached over `len` frames. */
export const stepTo = (f: number, start: number, moves: [number, number][], len = 16) => {
	let v = start;
	for (const [at, to] of moves) v = lerp(v, to, ez(f, at, at + len));
	return v;
};

export const Dial: React.FC<{x: number; y: number; r?: number; value: number; max?: number; s?: number; o?: number; numbers?: boolean; show?: boolean; glow?: number}> = ({x, y, r = 130, value, max = 100, s = 1, o = 1, numbers = true, show = true, glow = 0}) => {
	const topic = useTopic();
	const a = (v: number) => -135 + (270 * v) / max;
	const at = (deg: number, rad: number) => [Math.sin((deg * Math.PI) / 180) * rad, -Math.cos((deg * Math.PI) / 180) * rad];
	return (
		<G x={x} y={y} s={s} o={o}>
			{glow > 0 ? <circle r={r * 1.2} fill="#F2B705" opacity={0.35 * glow} /> : null}
			{Array.from({length: 11}, (_, i) => {
				const d = a((i * max) / 10);
				const p = at(d, r * 1.08);
				const q = at(d, r * (i % 2 ? 1.17 : 1.24));
				const n = at(d, r * 1.5);
				return (
					<g key={i}>
						<path d={`M${p[0]} ${p[1]} L${q[0]} ${q[1]}`} stroke={colors.ink} strokeWidth={r * 0.045} strokeLinecap="round" />
						{numbers && i % 2 === 0 ? <Txt x={n[0]} y={n[1]} size={r * 0.25} fill={colors.muted}>{(i * max) / 10}</Txt> : null}
					</g>
				);
			})}
			<circle r={r} cy={r * 0.06} fill="#000" opacity={0.15} />
			<circle r={r} fill={topic.accent} />
			<circle r={r * 0.8} fill="#F7F2E8" stroke="#3E2C5C" strokeWidth={r * 0.05} />
			<g transform={`rotate(${a(value)})`}>
				<path d={`M0 ${-r * 0.52} V${-r * 0.92}`} stroke={colors.bad} strokeWidth={r * 0.13} strokeLinecap="round" />
			</g>
			{show ? <Txt x={0} y={r * 0.06} size={r * 0.62} fill={BLUE}>{Math.round(value)}</Txt> : null}
		</G>
	);
};

export const BeanChart: React.FC<{x: number; y: number; w: number; h: number; slope?: number; line?: number; pts?: (number | undefined)[]; gaps?: number; hot?: number; small?: boolean; xMax?: number; yMax?: number; only?: number[]; children?: (px: (k: number) => number, py: (v: number) => number) => React.ReactNode}> = ({x, y, w, h, slope = 50, line = 1, pts, gaps = 0, hot, small, xMax = 6.5, yMax = 330, only, children}) => {
	const topic = useTopic();
	const px = (k: number) => (w * k) / xMax;
	const py = (v: number) => h - (h * Math.min(yMax, v)) / yMax;
	const endK = Math.min(xMax, yMax / Math.max(1, slope)) * line;
	const r = small ? 9 : 14;
	return (
		<g transform={`translate(${x} ${y})`}>
			<rect x={0} y={0} width={w} height={h} fill="white" opacity={0.75} />
			{[100, 200, 300].map((v) => (
				<g key={v}>
					<path d={`M0 ${py(v)} H${w}`} stroke={colors.line} strokeWidth={3} />
					{small ? null : <Txt x={-16} y={py(v)} size={34} anchor="end" fill={colors.muted}>{v}</Txt>}
				</g>
			))}
			<path d={`M0 -14 V${h} H${w + 14}`} stroke={colors.ink} strokeWidth={small ? 5 : 7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
			{small ? null : [1, 2, 3, 4, 5, 6].map((k) => <Txt key={k} x={px(k)} y={h + 32} size={hot === k ? 48 : 38} fill={hot === k ? BLUE : colors.ink}>{k}</Txt>)}
			{small ? null : <Txt x={w / 2} y={h + 80} size={36} fill={colors.muted}>kilograms of beans</Txt>}
			{small ? null : <Txt x={14} y={-4} size={34} anchor="start" fill={colors.muted}>money</Txt>}
			{line > 0 ? <path d={`M0 ${h} L${px(endK)} ${py(slope * endK)}`} stroke={topic.accent} strokeWidth={small ? 8 : 11} strokeLinecap="round" /> : null}
			{gaps > 0
				? BEANS.map(([k, v]) => {
						const a = py(v);
						const b = py(slope * k);
						return Math.abs(a - b) > 2 && (!only || only.includes(k)) ? <path key={k} d={`M${px(k)} ${a} V${lerp(a, b, gaps)}`} stroke={colors.bad} strokeWidth={small ? 6 : 10} strokeLinecap="round" /> : null;
					})
				: null}
			{BEANS.map(([k, v], i) => {
				const p = pts ? (pts[i] ?? 0) : 1;
				return p > 0 && (!only || only.includes(k)) ? <circle key={k} cx={px(k)} cy={lerp(-60, py(v), Math.min(1.05, p))} r={r} fill={BLUE} stroke="white" strokeWidth={4} /> : null;
			})}
			{children?.(px, py)}
		</g>
	);
};

/** One bar per round; at = frame it appears. 420 wide, (x, y) = top left. */
export const GapBars: React.FC<{x: number; y: number; f: number; rounds: {gap: number; at: number}[]; max?: number; bad?: boolean}> = ({x, y, f, rounds, max = 600}) => (
	<g transform={`translate(${x} ${y})`}>
		<Txt x={0} y={0} size={38} anchor="start" fill={colors.bad}>Total gap each round</Txt>
		{rounds.map((r, i) => {
			const p = ez(f, r.at, r.at + 14);
			return p > 0 ? (
				<g key={i} transform={`translate(0 ${48 + i * 50})`}>
					<Txt x={0} y={0} size={32} anchor="start" fill={colors.muted}>{i + 1}</Txt>
					<rect x={34} y={-17} width={Math.max(8, (330 * r.gap * p) / max)} height={34} rx={8} fill={colors.bad} opacity={0.85} />
					<Txt x={48 + Math.max(8, (330 * r.gap * p) / max)} y={1} size={36} anchor="start" fill={BLUE}>{r.gap}</Txt>
				</g>
			) : null;
		})}
	</g>
);

const TurnArrow: React.FC<{x: number; y: number; r: number; deg: number; o: number; down?: boolean}> = ({x, y, r, deg, o, down}) => {
	const a1 = -deg / 2;
	const a2 = deg / 2;
	const q = (d: number, rad = r) => `${Math.sin((d * Math.PI) / 180) * rad} ${-Math.cos((d * Math.PI) / 180) * rad}`;
	return (
		<G x={x} y={y} o={o}>
			<g transform={down ? 'scale(-1 1)' : undefined} stroke="#E09F1F" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round">
				<path d={`M${q(a1)} A${r} ${r} 0 0 1 ${q(a2)}`} />
				<path d={`M${q(a2 - 13, r + 24)} L${q(a2)} L${q(a2 - 13, r - 24)}`} />
			</g>
		</G>
	);
};

const CH = {x: 110, y: 24, w: 900, h: 500};
const DX = 1390;

/* ------------------------------------------------------------------ */
/* DialTraining: the book, the dial, the gaps, the turns (beats 1 to 4)  */
/* ------------------------------------------------------------------ */

const DialTraining: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-04/DialTraining', beat, beats);
	const row = beat === 0 ? ['one kilo', 'Two kilos', 'Three kilos', 'Four kilos', 'Five kilos'].map((p) => cue(p)) : [];
	const turns = [cue('Thirty'), cue('Forty-five'), cue('Fifty.')];
	const slope = beat === 3 ? stepTo(f, 10, [[turns[0], 30], [turns[1], 45], [turns[2], 50]]) : 10;
	const line = beat === 0 ? 0 : beat === 1 ? ez(f, cue('Think of'), cue('Think of') + 26) : 1;
	const allGaps = beat === 2 ? ez(f, cue('The red gaps'), cue('The red gaps') + 20) : beat === 3 ? 1 : 0;
	const four = beat === 2 ? 1 - allGaps : 0;
	const guess4 = beat === 2 ? popAt(f, cue('four kilos would')) * (1 - allGaps) : 0;
	const book4 = beat === 2 ? popAt(f, cue('one hundred')) * (1 - allGaps) : 0;
	const arrowOn = beat === 3 ? ez(f, cue('Far off') - 6, cue('Far off')) * (1 - ez(f, turns[0], turns[0] + 8)) : 0;
	const dialIn = beat === 1 ? popAt(f, cue('one number')) : 1;
	const dy = beat < 2 ? 260 : 190;
	return (
		<Stage>
			<BeanChart {...CH} slope={slope} line={line} pts={beat === 0 ? row.map((t) => popAt(f, t + 14)) : undefined} gaps={allGaps || (four && book4 > 0.5 ? ez(f, cue('Far too low'), cue('Far too low') + 14) : 0)} only={undefined}>
				{(px, py) => (
					<>
						{four && guess4 > 0 ? (
							<>
								<path d={`M${px(4)} ${CH.h} V${py(40)}`} stroke={BLUE} strokeWidth={5} strokeDasharray="10 10" />
								<circle cx={px(4)} cy={py(40)} r={17 * guess4} fill="white" stroke={BLUE} strokeWidth={8} />
								<Pill x={px(4) + 180} y={py(40) - 34} s={guess4} size={42} bg="white" ink={BLUE} border={BLUE}>guess: 40</Pill>
							</>
						) : null}
						{book4 > 0 ? <Pill x={px(4) - 165} y={py(199) - 12} s={book4} size={42} bg={BLUE}>book: 199</Pill> : null}
					</>
				)}
			</BeanChart>
			{beat === 0 ? (
				<G x={1370} y={300} s={popAt(f, 2)}>
					<rect x={-250} y={-280} width={500} height={540} rx={14} fill="#FFFDF4" stroke="#C9B787" strokeWidth={6} />
					<path d="M-250 -190 H250" stroke="#E39A9A" strokeWidth={4} />
					<Txt x={0} y={-232} size={46}>What buyers paid</Txt>
					{BEANS.map(([k, v], i) => {
						const p = ez(f, row[i], row[i] + 16);
						const lit = f >= row[i] && (i === 4 ? f < cue('These are') : f < row[i + 1]);
						return (
							<g key={k}>
								{lit ? <rect x={-238} y={-172 + i * 72} width={476} height={64} rx={12} fill="#FCE9A8" /> : null}
								<path d={`M-250 ${-104 + i * 72} H250`} stroke="#B9D2E8" strokeWidth={3} />
								<Txt x={-190} y={-140 + i * 72} size={52} anchor="start" fill={PEN} ff={HAND} o={p}>{`${k} kg`}</Txt>
								<Txt x={190} y={-140 + i * 72} size={52} anchor="end" fill={PEN} ff={HAND} o={p}>{v}</Txt>
							</g>
						);
					})}
					<Txt x={0} y={226} size={34} fill={colors.muted} o={ez(f, cue('These are'), cue('These are') + 10)}>example numbers</Txt>
				</G>
			) : (
				<>
					<Txt x={DX} y={beat < 2 ? 28 : 26} size={42} o={Math.min(1, dialIn) * (1 - arrowOn)}>Price per kg</Txt>
					<Dial x={DX} y={beat < 2 ? dy : 206} r={beat < 2 ? 130 : 100} value={slope} s={dialIn} glow={beat === 1 && f > cue('a weight') ? 1 : 0} />
				</>
			)}
			{beat === 1 ? (
				<>
					<Emo x={DX + 262} y={dy + 60} size={110} o={ez(f, cue('volume knob'), cue('volume knob') + 10)}>📻</Emo>
					<Pill x={DX} y={520} s={popAt(f, cue('a weight'))} size={64}>Dial = weight</Pill>
				</>
			) : null}
			{beat === 2 ? (
				<>
					<Txt x={DX} y={420} size={60} fill={BLUE} o={guess4}>4 × 10 = 40</Txt>
					<Txt x={DX} y={510} size={60} fill={colors.bad} o={ez(f, cue('Far too low'), cue('Far too low') + 10) * (1 - allGaps)}>Far too low</Txt>
					{allGaps > 0 ? (
						<G x={DX} y={470} o={allGaps}>
							<rect x={-230} y={-88} width={460} height={176} rx={30} fill="white" stroke={colors.bad} strokeWidth={6} />
							<Txt x={0} y={-44} size={42} fill={colors.bad}>Total gap</Txt>
							<Txt x={0} y={32} size={86} fill={BLUE}>{Math.round(600 * allGaps)}</Txt>
						</G>
					) : null}
				</>
			) : null}
			{beat === 3 ? (
				<>
					<TurnArrow x={DX} y={206} r={172} deg={120} o={ez(f, cue('Far off'), cue('Far off') + 8) * (1 - ez(f, cue('Close,') - 4, cue('Close,')))} />
					<TurnArrow x={DX} y={206} r={172} deg={34} o={ez(f, cue('Close,'), cue('Close,') + 8) * (1 - ez(f, turns[0] - 4, turns[0]))} />
					<GapBars x={1180} y={382} f={f} rounds={[{gap: 600, at: -30}, {gap: totalGap(30), at: turns[0] + 14}, {gap: totalGap(45), at: turns[1] + 14}, {gap: totalGap(50), at: turns[2] + 14}]} />
				</>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* LoopRing: guess → measure → turn → repeat; the small chart improves   */
/* ------------------------------------------------------------------ */

const LOOP = ['Guess', 'Measure how wrong', 'Turn the dial a little', 'Repeat'];

export const LoopRing: React.FC<{x: number; y: number; lit: number; turn?: number; s?: number; f?: number}> = ({x, y, lit, turn = 0, s = 1, f = 0}) => {
	const topic = useTopic();
	const pos: [number, number][] = [[0, -225], [290, 0], [0, 225], [-300, 0]];
	const rx = 330;
	const ry = 225;
	const p = (d: number) => [Math.sin((d * Math.PI) / 180) * rx, -Math.cos((d * Math.PI) / 180) * ry];
	const arc = (a: number, b: number) => Array.from({length: 19}, (_, i) => p(lerp(a, b, i / 18)));
	const spans: [number, number][] = [[34, 72], [108, 134], [226, 252], [288, 326]];
	return (
		<G x={x} y={y} s={s}>
			{spans.map(([a, b], i) => {
				const pts = arc(a, b);
				const e = pts[18];
				const q = pts[15];
				const an = (Math.atan2(e[1] - q[1], e[0] - q[0]) * 180) / Math.PI;
				const on = lit === i;
				return (
					<g key={i} stroke={on ? '#E09F1F' : topic.accent} strokeWidth={on ? 18 : 12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={on ? 1 : 0.45}>
						<path d={'M' + pts.map((k) => k.join(' ')).join(' L')} />
						<path d="M-26 -24 L0 0 L-26 24" transform={`translate(${e[0]} ${e[1]}) rotate(${an})`} />
					</g>
				);
			})}
			<Dial x={-70} y={0} r={60} value={turn} numbers={false} />
			{LOOP.map((t, i) => (
				<Pill key={t} x={pos[i][0]} y={pos[i][1]} size={42} s={lit === i ? 1.1 + 0.02 * Math.sin(f / 4) : 1} bg={lit === i ? topic.accent : 'white'} ink={lit === i ? 'white' : colors.ink} border={topic.accent}>
					{i + 1} {t}
				</Pill>
			))}
		</G>
	);
};

const LoopCircle: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-04/LoopCircle', beat, beats);
	const a = [cue('Guess.'), cue('Measure'), cue('Turn the'), cue('Repeat.')];
	const again = cue('Again and');
	const step = Math.max(8, (cue('good') + 14 - again) / 8);
	const times = [...a, ...Array.from({length: 8}, (_, i) => again + i * step)];
	const cur = times.filter((t) => f >= t).length - 1;
	const end = times[11] + step;
	const lit = f >= end ? -1 : cur < 0 ? -1 : cur % 4;
	const slope = stepTo(f, 10, [[times[2], 30], [times[6], 45], [times[10], 50]], 10);
	const round = Math.max(0, Math.floor(cur / 4));
	const gap = totalGap(slope);
	return (
		<Stage>
			<LoopRing x={460} y={300} lit={lit} turn={slope} f={f} />
			<BeanChart x={1090} y={40} w={560} h={380} small slope={slope} gaps={round > 0 || cur >= 1 ? 1 : 0} />
			<Txt x={1090} y={486} size={46} anchor="start">Round {Math.min(3, round + 1)}</Txt>
			<Txt x={1650} y={486} size={46} anchor="end" fill={colors.bad} o={cur >= 1 ? 1 : 0}>Total gap <tspan fill={BLUE}>{gap}</tspan></Txt>
			<G x={1370} y={572} s={popAt(f, end)}><Verdict x={-190} y={0} ok r={34} /><Txt x={-140} y={2} size={52} anchor="start" fill={colors.good}>Good guesses</Txt></G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* SmallTurns: too big a turn swings past the answer; small turns calm   */
/* ------------------------------------------------------------------ */

const SmallTurns: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-04/SmallTurns', beat, beats);
	const swing: [number, number][] = [[cue('jump past'), 64], [cue('then past'), 30], [cue('The misses'), 78], [cue('get bigger'), 11]];
	const calm = cue('Small turns');
	const n = 12;
	const small: [number, number][] = [[calm, 30], [calm + n, 42], [calm + 2 * n, 47], [calm + 3 * n, 50]];
	const isCalm = f >= calm;
	const slope = isCalm ? stepTo(f, 11, small, n - 2) : stepTo(f, 40, swing, 14);
	const done = calm + 4 * n + 4;
	return (
		<Stage>
			<BeanChart {...CH} slope={slope} gaps={1} />
			<Txt x={DX} y={26} size={42}>Price per kg</Txt>
			<Dial x={DX} y={206} r={100} value={slope} />
			{isCalm ? (
				<GapBars x={1180} y={382} f={f} rounds={small.map(([t, v]) => ({gap: totalGap(v), at: t + n - 4}))} />
			) : (
				<GapBars x={1180} y={382} f={f} rounds={[{gap: totalGap(40), at: -30}, ...swing.slice(0, 3).map(([t, v]) => ({gap: totalGap(v), at: t + 12}))]} />
			)}
			<Pill x={350} y={84} s={popAt(f, swing[0][0]) * (isCalm ? 0 : 1)} size={44} bg={colors.bad}>Big turns: too far!</Pill>
			<Pill x={410} y={84} s={popAt(f, calm)} size={44} bg={colors.good}>Small turns, many times</Pill>
			<Verdict x={1620} y={70} ok={false} s={isCalm ? 0 : popAt(f, cue('not smaller'))} r={56} />
			<Verdict x={1620} y={70} ok s={popAt(f, done)} r={56} />
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* BuyerAsks: 6 kg was never in the book                                */
/* ------------------------------------------------------------------ */

const BuyerAsks: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-04/BuyerAsks', beat, beats);
	const ask = cue('A buyer');
	const calc = cue('Six times');
	const ans = cue('three hundred');
	const up = ez(f, calc, ans);
	return (
		<Stage>
			<BeanChart {...CH} slope={50} hot={f >= ask ? 6 : undefined}>
				{(px, py) => (
					<>
						{f >= ask ? <path d={`M${px(6)} ${CH.h} V${lerp(CH.h, py(300), Math.max(0.12, up))}`} stroke={BLUE} strokeWidth={7} strokeDasharray="14 12" /> : null}
						<path d={`M${px(6)} ${py(300)} H${lerp(px(6), 0, ez(f, ans - 4, ans + 16))}`} stroke={BLUE} strokeWidth={7} strokeDasharray="14 12" opacity={f >= ans - 4 ? 1 : 0} />
						<circle cx={px(6)} cy={py(300)} r={24 * popAt(f, ans)} fill="white" stroke={BLUE} strokeWidth={12} />
						<Pill x={px(6) - 190} y={py(300) - 4} s={popAt(f, ans + 4)} size={50} bg={BLUE}>about 300</Pill>
					</>
				)}
			</BeanChart>
			<G x={DX} y={150} s={popAt(f, 2)} o={1}>
				<Emo x={-250} y={20} size={180}>👩🏾</Emo>
				<Pill x={90} y={10} s={popAt(f, cue('about fifty'))} size={48} bg="white" ink={BLUE} border={BLUE}>about 50 per kg</Pill>
			</G>
			<G x={DX} y={390} s={popAt(f, ask)}>
				<Emo x={240} y={0} size={170}>👨🏿</Emo>
				<Pill x={-60} y={-10} size={56}>6 kg, please</Pill>
				<Txt x={-60} y={64} size={36} fill={colors.muted} o={ez(f, cue('That was'), cue('That was') + 10)}>not in the book</Txt>
			</G>
			<Txt x={DX} y={556} size={72} fill={BLUE} o={ez(f, calc, calc + 10)}>{f >= ans ? '6 × 50 = 300' : '6 × 50 = ?'}</Txt>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* ManyDials: one dial → thousands → billions                           */
/* ------------------------------------------------------------------ */

const ManyDials: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-04/ManyDials', beat, beats);
	const t1 = cue('A model that');
	const t2 = cue('A chatbot');
	const hand = cue('Nobody');
	const comp = cue('The computer');
	const wall = (cols: number, rows: number, r: number, t: number, key: string) => {
		const cw = 1660 / cols;
		const ch = 430 / rows;
		return Array.from({length: cols * rows}, (_, i) => {
			const c = i % cols;
			const q = Math.floor(i / cols);
			const d = Math.hypot(c - cols / 2, (q - rows / 2) * 2) / cols;
			const p = Math.min(1, ez(f, t + d * 34, t + d * 34 + 10));
			if (p <= 0) return null;
			const live = f >= comp ? 1 : 0.35;
			const a = -100 + ((i * 53) % 200) + Math.sin(f / 9 + i * 0.9) * 46 * live;
			return (
				<g key={key + i} transform={`translate(${20 + (c + 0.5) * cw} ${8 + (q + 0.5) * ch}) scale(${p})`}>
					<circle r={r} fill={topic.accent} />
					<circle r={r * 0.74} fill="#F7F2E8" />
					<path d={`M0 0 V${-r * 0.66}`} stroke={colors.bad} strokeWidth={r * 0.2} strokeLinecap="round" transform={`rotate(${a})`} />
				</g>
			);
		});
	};
	const label = f < t1 ? 'Bean game: 1 dial' : f < t2 ? 'Leaf model: thousands of dials' : 'Chatbot: billions of dials';
	const at = f < t1 ? 4 : f < t2 ? t1 : t2;
	return (
		<Stage>
			{f < t1 + 6 ? <Dial x={850} y={225} r={140} value={50 + Math.sin(f / 10) * 3} s={popAt(f, 2)} o={1 - ez(f, t1, t1 + 6)} /> : null}
			<g opacity={1 - ez(f, t2, t2 + 8)}>{f >= t1 && f < t2 + 8 ? wall(16, 4, 42, t1, 'a') : null}</g>
			{f >= t2 ? wall(46, 12, 14.5, t2, 'b') : null}
			<G x={f >= hand ? 620 : 850} y={545} s={popAt(f, at)}><Txt x={0} y={0} size={64}>{label}</Txt></G>
			{f >= hand ? (
				f < comp ? (
					<G x={1380} y={545} s={popAt(f, hand)}><Emo x={-60} y={0} size={120}>🖐🏾</Emo><Verdict x={60} y={0} ok={false} r={44} /></G>
				) : (
					<G x={1380} y={545} s={popAt(f, comp)}><Emo x={-60} y={0} size={130}>💻</Emo><Verdict x={70} y={0} ok r={44} /></G>
				)
			) : null}
		</Stage>
	);
};

/* ---------------- hook, try, quiz pictures ---------------- */

const BeanStall: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const book = cue('But she has');
	return (
		<Stage w={760} h={460}>
			<Emo x={170} y={210} size={200}>👩🏾</Emo>
			<rect x={20} y={300} width={720} height={36} rx={8} fill="#A9793F" />
			<path d="M50 336 V450 M710 336 V450 M30 60 V300 M730 60 V300" stroke="#8A623A" strokeWidth={18} strokeLinecap="round" />
			{Array.from({length: 9}, (_, i) => <path key={i} d={`M${8 + i * 82.6} 20 h82.6 l0 58 q-41.3 38 -82.6 0 Z`} fill={i % 2 ? '#F7F2E8' : '#6A4C93'} stroke="#4C3570" strokeWidth={3} />)}
			<G x={385} y={300} s={popAt(f, 6)}>
				<path d="M-88 0 C-108 -60 -92 -130 -66 -140 H66 C92 -130 108 -60 88 0 Z" fill="#D9BC84" stroke="#A98C4E" strokeWidth={6} />
				<ellipse cx={0} cy={-140} rx={68} ry={20} fill="#7A3B20" />
				{[-40, -14, 14, 40].map((x, i) => <Emo key={x} x={x} y={-148 - (i % 2) * 8} size={36}>🫘</Emo>)}
				<Txt x={0} y={-62} size={76} fill={colors.bad}>?</Txt>
			</G>
			<G x={605} y={222} s={popAt(f, book)} r={-4}>
				<path d="M0 -88 Q-60 -108 -116 -88 V74 Q-60 54 0 74 Q60 54 116 74 V-88 Q60 -108 0 -88 Z" fill="#FFFDF4" stroke="#8A623A" strokeWidth={6} />
				<path d="M0 -88 V74" stroke="#C9B787" strokeWidth={4} />
				{BEANS.slice(0, 4).map(([k, v], i) => (
					<g key={k} opacity={ez(f, book + 10 + i * 8, book + 18 + i * 8)}>
						<Txt x={-58} y={-58 + i * 34} size={30} fill={PEN} ff={HAND}>{`${k} kg`}</Txt>
						<Txt x={58} y={-58 + i * 34} size={30} fill={PEN} ff={HAND}>{v}</Txt>
					</g>
				))}
			</G>
			<Txt x={380} y={400} size={50} fill={BLUE} o={ez(f, cue('Nobody'), cue('Nobody') + 10)}>Price per kg = ?</Txt>
		</Stage>
	);
};

const TryDial: Visual = ({beatFrame: f}) => (
	<Stage w={1000} h={300}>
		<Dial x={150} y={150} r={92} value={30} s={popAt(f, 20)} />
		<BeanChart x={370} y={14} w={320} h={262} small slope={30} only={[2]} xMax={3.2} yMax={130}>
			{(px, py) => (
				<>
					<path d={`M${px(2)} 262 V${py(60)}`} stroke={BLUE} strokeWidth={4} strokeDasharray="8 8" />
					<circle cx={px(2)} cy={py(60)} r={12 + 3 * Math.sin(f / 6)} fill="white" stroke={BLUE} strokeWidth={6} />
				</>
			)}
		</BeanChart>
		<Txt x={730} y={94} size={56} fill={BLUE} anchor="start">Book: 98</Txt>
		<Txt x={730} y={186} size={56} fill={BLUE} anchor="start">Guess: ?</Txt>
	</Stage>
);

const QuizHigh: Visual = ({beatFrame: f, beats}) => {
	const D = beats[0].dur;
	const ans = quizAnswerAt(lessonJson, D);
	const swap = ans + (D - 50 - ans) * 0.5;
	const slope = lerp(90, 55, ez(f, ans + 6, ans + 30));
	const late = f >= swap;
	return (
		<Stage w={1700} h={240}>
			{!late ? (
				<>
					<BeanChart x={330} y={12} w={420} h={214} small slope={slope} gaps={1} />
					<Dial x={990} y={122} r={80} value={slope} />
					<TurnArrow x={990} y={122} r={122} deg={70} down o={ez(f, ans, ans + 8)} />
					<Txt x={1170} y={120} size={54} anchor="start" fill={f >= ans + 20 ? colors.good : colors.bad}>{f >= ans + 20 ? 'Turn it down' : 'Far too high'}</Txt>
				</>
			) : (
				<G x={850} y={120} s={popAt(f, swap)}>
					<rect x={-700} y={-86} width={1400} height={172} rx={30} fill={GREEN_SOFT} stroke={colors.good} strokeWidth={6} />
					<Txt x={-660} y={2} size={46} anchor="start" fill={colors.good}>Try it:</Txt>
					<Txt x={-480} y={2} size={60} anchor="start" fill={BLUE}>30 × 2 = 60</Txt>
					<Txt x={-110} y={2} size={48} anchor="start">Book: 98. Too low → turn up</Txt>
				</G>
			)}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {DialTraining, LoopCircle, SmallTurns, BuyerAsks, ManyDials, BeanStall, TryDial, QuizHigh};
