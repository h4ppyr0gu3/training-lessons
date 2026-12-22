import React from 'react';
import {colors, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Emo, GREEN_SOFT, Stage, Txt, Verdict, ez} from './2-01';
import {CELL_TEXT, Calc, Ring, calcGeom} from './3-01';
import {cueClock, hookCue, lerp} from './6-01';
import {G, Pill, popAt} from './7-01';
import {FlowLine} from './10-03';
import {Dial, stepTo} from './10-04';
import lessonJson from '../../lessons/10-04b.json';

/* ==================================================================== */
/* PREDICTION KIT (exported). SVG; (x, y) = TOP LEFT.                      */
/*  <PredictTable cols rows ans/>  input columns → one answer column        */
/*     rowP(i) 0..1 slides a row in · lit(r, c) 0..1 yellow cell            */
/*     letters: 0..1 per column · face(r) 0 = up, 1 = card face down        */
/*     cell(r, c) replaces the words of one cell                            */
/*  <KgSack/> <Coin/> <TestEnvelope open/>                                  */
/* ==================================================================== */

const YEL = '#FCE9A8';
const AMBER = '#E09F1F';
export type PCol = {label: string; w: number; letter?: string};

export const PredictTable: React.FC<{
	x: number;
	y: number;
	cols: PCol[];
	rows: (string | number)[][];
	/** index of the answer column (thick line before it) */
	ans: number;
	rowH?: number;
	headH?: number;
	size?: number;
	headSize?: number;
	rowP?: (i: number) => number;
	lit?: (r: number, c: number) => number;
	letters?: (c: number) => number;
	face?: (r: number) => number;
	cell?: (r: number, c: number) => React.ReactNode | undefined;
	colO?: (c: number) => number;
	headLit?: (c: number) => number;
	o?: number;
	rowId?: boolean;
}> = ({x, y, cols, rows, ans, rowH = 48, headH = 56, size = 36, headSize = 32, rowP = () => 1, lit, letters, face, cell, colO = () => 1, headLit, o = 1, rowId = true}) => {
	const topic = useTopic();
	const xs = cols.reduce<number[]>((a, c) => [...a, a[a.length - 1] + c.w], [0]);
	const W = xs[xs.length - 1];
	const ink = (v: string | number, c: number) => (v === 'Yes' ? colors.good : v === 'No' ? colors.bad : c === 0 && rowId ? colors.muted : BLUE);
	const n = rows.reduce((k, _, i) => k + Math.min(1, rowP(i)), 0);
	return (
		<g transform={`translate(${x} ${y})`} opacity={o}>
			{letters
				? cols.map((c, i) => (c.letter ? (
						<G key={i} x={xs[i] + c.w / 2} y={-44} s={letters(i)}>
							<circle r={38} fill={i === ans ? AMBER : topic.accent} />
							<Txt x={0} y={-3} size={52} fill="white">{c.letter}</Txt>
						</G>
					) : null))
				: null}
			<rect x={0} y={0} width={W} height={headH + n * rowH} fill="white" />
			<rect x={xs[ans]} y={0} width={W - xs[ans]} height={headH + n * rowH} fill="#FFF7E0" />
			<rect x={0} y={0} width={W} height={headH} fill={topic.soft} />
			<rect x={xs[ans]} y={0} width={W - xs[ans]} height={headH} fill="#F6DFA6" />
			{headH > 0 && cols.map((c, i) => {
				const h = headLit?.(i) ?? 0;
				const lines = c.label.split('\n');
				return (
					<g key={i} opacity={colO(i)}>
						{h > 0 ? <rect x={xs[i]} y={0} width={c.w} height={headH} fill="#F2B705" opacity={0.55 * h} /> : null}
						{lines.map((l, k) => <Txt key={k} x={xs[i] + c.w / 2} y={headH / 2 + (k - (lines.length - 1) / 2) * headSize * 1.08} size={headSize} fill={CELL_TEXT}>{l}</Txt>)}
					</g>
				);
			})}
			{rows.map((r, i) => {
				const p = rowP(i);
				if (p <= 0.01) return null;
				const fd = face?.(i) ?? 0;
				const sy = Math.abs(Math.cos(fd * Math.PI));
				const down = fd > 0.5;
				return (
					<g key={i} transform={`translate(${(1 - Math.min(1, p)) * 160} ${headH + i * rowH})`} opacity={Math.min(1, p)}>
						<g transform={`translate(0 ${rowH / 2}) scale(1 ${Math.max(0.03, sy)}) translate(0 ${-rowH / 2})`}>
							{down ? (
								<>
									<rect x={2} y={2} width={W - 4} height={rowH - 4} rx={8} fill={topic.accent} />
									{Array.from({length: 12}, (_, k) => <circle key={k} cx={(W * (k + 0.5)) / 12} cy={rowH / 2} r={8} fill="white" opacity={0.35} />)}
								</>
							) : (
								r.map((v, c) => {
									const l = lit?.(i, c) ?? 0;
									const own = cell?.(i, c);
									return (
										<g key={c} opacity={colO(c)}>
											{l > 0 ? <rect x={xs[c] + 3} y={3} width={cols[c].w - 6} height={rowH - 6} rx={8} fill={YEL} stroke="#F2B705" strokeWidth={4} opacity={l} /> : null}
											{own !== undefined ? <g transform={`translate(${xs[c] + cols[c].w / 2} ${rowH / 2})`}>{own}</g> : <Txt x={xs[c] + cols[c].w / 2} y={rowH / 2 + 1} size={size + 5 * l} fill={ink(v, c)}>{v}</Txt>}
										</g>
									);
								})
							)}
						</g>
						<path d={`M0 ${rowH} H${W}`} stroke={colors.line} strokeWidth={3} />
					</g>
				);
			})}
			{xs.slice(1, -1).map((v, i) => (i + 1 === ans || cols[i + 1].w < 4 ? null : <path key={i} d={`M${v} 0 V${headH + n * rowH}`} stroke={colors.line} strokeWidth={3} />))}
			<rect x={0} y={0} width={W} height={headH + n * rowH} fill="none" stroke={topic.accent} strokeWidth={5} rx={6} />
			<path d={`M${xs[ans]} 0 V${headH + n * rowH}`} stroke={topic.accent} strokeWidth={9} />
		</g>
	);
};

export const KgSack: React.FC<{x: number; y: number; s?: number; o?: number; children?: React.ReactNode}> = ({x, y, s = 1, o = 1, children}) => (
	<G x={x} y={y} s={s} o={o}>
		<path d="M-120 140 C-146 60 -140 -70 -84 -112 L-96 -150 Q0 -128 96 -150 L84 -112 C140 -70 146 60 120 140 Q0 162 -120 140 Z" fill="#D9BC84" stroke="#A98C4E" strokeWidth={7} strokeLinejoin="round" />
		<path d="M-86 -110 Q0 -90 86 -110" stroke="#8A623A" strokeWidth={12} fill="none" strokeLinecap="round" />
		{children}
	</G>
);

export const Coin: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 24, o = 1}) =>
	o <= 0.01 ? null : (
		<g transform={`translate(${x} ${y})`} opacity={o}>
			<circle r={r} fill="#E8B923" stroke="#A97B10" strokeWidth={4} />
			<circle r={r * 0.62} fill="none" stroke="#A97B10" strokeWidth={3} />
		</g>
	);

/** 380 x 230, centre (x, y); open 0..1 lifts the flap. `inside` is drawn between back and front. */
export const TestEnvelope: React.FC<{x: number; y: number; open?: number; s?: number; children?: React.ReactNode}> = ({x, y, open = 0, s = 1, children}) => (
	<G x={x} y={y} s={s}>
		<rect x={-190} y={-110} width={380} height={230} rx={12} fill="#B98F55" />
		{open > 0.5 ? <path d={`M-186 -106 L0 ${lerp(30, -240, open)} L186 -106 Z`} fill="#D9B074" stroke="#8A623A" strokeWidth={5} strokeLinejoin="round" /> : null}
		{children}
		<path d="M-190 -104 L0 30 L190 -104 V108 Q190 120 178 120 H-178 Q-190 120 -190 108 Z" fill="#E2C08A" stroke="#8A623A" strokeWidth={5} strokeLinejoin="round" />
		{open <= 0.5 ? <path d={`M-186 -106 L0 ${lerp(30, -240, open)} L186 -106 Z`} fill="#D9B074" stroke="#8A623A" strokeWidth={5} strokeLinejoin="round" /> : null}
		<rect x={-84} y={36} width={168} height={68} rx={10} fill="white" stroke={colors.bad} strokeWidth={6} />
		<Txt x={0} y={71} size={50} fill={colors.bad}>TEST</Txt>
	</G>
);

const ExampleNote: React.FC<{x: number; y: number; o?: number; lit?: number}> = ({x, y, o = 1, lit = 0}) => (
	<G x={x} y={y} o={o} s={1 + 0.15 * lit}>
		<rect x={-168} y={-28} width={336} height={56} rx={28} fill={lit > 0.1 ? YEL : 'white'} stroke={colors.line} strokeWidth={3} />
		<Txt x={0} y={1} size={34} fill={colors.muted}>Example numbers</Txt>
	</G>
);

/* ---------------- the data (session 4) ---------------- */

export const SEASONS = [
	[1, 22, 1, 10, 1100],
	[2, 35, 3, 15, 2400],
	[3, 28, 2, 12, 1700],
	[4, 40, 4, 20, 3400],
	[5, 25, 0, 14, 1250],
	[6, 33, 5, 18, 3050],
	[7, 30, 2, 16, 2050],
	[8, 38, 3, 11, 2300],
	[9, 27, 4, 19, 2700],
	[10, 36, 1, 13, 1900],
];
const LEARNED = [45.3578, 226.8687, 77.8902, -963.4296];
const model = (d: number[], r: number[]) => d[0] * r[0] + d[1] * r[1] + d[2] * r[2] + d[3];

const BIGCOLS: PCol[] = [
	{label: 'Season', w: 140},
	{label: 'Rain days', w: 230, letter: 'w'},
	{label: 'Fertiliser bags', w: 280, letter: 'x'},
	{label: 'Seed kg', w: 220, letter: 'y'},
	{label: 'Harvest kg', w: 290, letter: 'z'},
];

/* ------------------------------------------------------------------ */
/* PastSeasons                                                          */
/* ------------------------------------------------------------------ */

const PastSeasons: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-04b/PastSeasons', beat, beats);
	const RX = 1450;
	const one = beat === 0 ? [cue('Season one'), cue('twenty-two'), cue('one bag'), cue('ten kilos'), cue('Harvest:')] : [];
	const note = beat === 0 ? cue('These are') : 0;
	const inp = beat === 1 ? cue('We call them') : 0;
	const ltr = beat === 1 ? [0, cue('w, x and y'), cue('x and y'), cue('and y'), cue('z.')] : [];
	const last = beat === 1 ? cue('The last') : 0;
	const slide = cue('two more');
	const flip = cue('in an envelope');
	const fly = cue('These are testing');
	const hidden = beat === 2 ? ez(f, flip, flip + 20) : 0;
	const gone = (i: number) => (beat === 2 ? ez(f, fly + i * 10, fly + 26 + i * 10) : 0);
	const known = beat === 1 ? ez(f, cue('things we know'), cue('things we know') + 14) * (1 - ez(f, last - 6, last + 4)) : 0;
	const TY = 100;
	return (
		<Stage>
			<PredictTable
				x={10}
				y={TY}
				cols={BIGCOLS}
				ans={4}
				rows={SEASONS.slice(0, 8)}
				rowP={(i) => (beat === 0 ? popAt(f, 4 + i * ((one[0] - 14) / 8)) : 1)}
				lit={(r, c) => (beat === 0 && r === 0 && f >= one[c] ? (c === 4 ? 1 : f < (one[c + 1] ?? 1e9) || c === 0 ? 1 : 0.45) : beat === 1 ? (c >= 1 && c <= 3 ? 0.55 * known : c === 4 ? 0.6 * ez(f, last, last + 12) : 0) : 0)}
				letters={(c) => (beat === 0 ? 0 : beat === 1 ? popAt(f, ltr[c]) : 1)}
			/>
			{beat === 0
				? [
						['🌧️', '22 rain days'],
						['🧪', '1 fertiliser bag'],
						['🌱', '10 kg of seed'],
					].map(([e, t], i) => (
						<G key={t} x={RX} y={70 + i * 118} s={popAt(f, one[i + 1])}>
							<rect x={-240} y={-50} width={480} height={100} rx={24} fill="white" stroke={topic.accent} strokeWidth={4} />
							{i === 1 ? (
								<g transform="translate(-190 4) scale(0.26)"><KgSack x={0} y={0}><Emo x={0} y={20} size={130}>🌿</Emo></KgSack></g>
							) : (
								<Emo x={-190} y={0} size={66}>{e}</Emo>
							)}
							<Txt x={-140} y={2} size={44} anchor="start" fill={BLUE}>{t}</Txt>
						</G>
					))
				: null}
			{beat === 0 ? (
				<>
					<FlowLine a={[RX, 366]} b={[RX + 0.1, 366]} p={0} />
					<path d={`M${RX} 366 V398 M${RX - 18} 384 L${RX} 402 L${RX + 18} 384`} stroke={AMBER} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ez(f, one[4] - 4, one[4] + 6)} />
					<KgSack x={RX} y={500} s={0.62 * popAt(f, one[4])}>
						<Emo x={0} y={-46} size={84}>🌽</Emo>
						<Txt x={0} y={62} size={64} fill={BLUE}>1100 kg</Txt>
					</KgSack>
				</>
			) : null}
			{beat === 0 ? <ExampleNote x={RX} y={620} o={ez(f, note, note + 10)} lit={ez(f, note, note + 8) * (1 - ez(f, note + 30, note + 44))} /> : null}
			{beat === 1 ? (
				<>
					<G x={RX} y={170} s={popAt(f, inp)}>
						<rect x={-230} y={-120} width={460} height={240} rx={34} fill={topic.accent} />
						<Txt x={0} y={-66} size={56} fill="white">Inputs</Txt>
						<Txt x={0} y={-14} size={38} fill="white">(also: features)</Txt>
						<Txt x={0} y={62} size={84} fill="white" o={ez(f, ltr[1], ltr[1] + 10)}>w, x, y</Txt>
					</G>
					<path d={`M${RX} 304 V${lerp(304, 380, ez(f, last, last + 14))} M${RX - 26} 356 L${RX} 384 L${RX + 26} 356`} stroke={AMBER} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ez(f, last, last + 6)} />
					<G x={RX} y={500} s={popAt(f, last + 6)}>
						<rect x={-230} y={-100} width={460} height={200} rx={34} fill={AMBER} />
						<Txt x={0} y={-50} size={56} fill="white">Answer</Txt>
						<Txt x={0} y={36} size={100} fill="white" o={ez(f, ltr[4] - 6, ltr[4] + 4)}>z</Txt>
					</G>
				</>
			) : null}
			{beat === 2 ? (
				<>
					<TestEnvelope x={RX} y={285} s={1.1 * popAt(f, 4)} open={ez(f, flip - 6, flip + 8) * (1 - ez(f, fly + 40, fly + 54))}>
						{[0, 1].map((i) => (gone(i) >= 0.98 ? <rect key={i} x={-160 + i * 12} y={-60 + i * 14} width={300} height={90} rx={8} fill={topic.accent} stroke="white" strokeWidth={3} /> : null))}
					</TestEnvelope>
					{[8, 9].map((k, i) => {
						const g = gone(i);
						const s = popAt(f, slide + i * 8);
						if (g >= 0.98 || s <= 0) return null;
						const y0 = TY + 56 + 384 + 6 + i * 50;
						return g > 0 ? (
							<g key={k} transform={`translate(${lerp(590, RX, g)} ${lerp(y0 + 24, 280, g) - Math.sin(g * Math.PI) * 90}) scale(${lerp(1, 0.28, g)} ${lerp(1, 1.6, g)})`}>
								<rect x={-580} y={-22} width={1160} height={44} rx={8} fill={topic.accent} stroke="white" strokeWidth={3} />
							</g>
						) : (
							<PredictTable key={k} x={10} y={y0} o={Math.min(1, s)} cols={BIGCOLS} ans={4} rows={[SEASONS[k]]} face={() => hidden} headH={0} />
						);
					})}
					<Pill x={RX} y={468} s={popAt(f, cue('The computer never'))} size={44} bg="white" ink={colors.bad} border={colors.bad}>never used to learn</Pill>
					<G x={RX} y={570} s={popAt(f, cue('so it can never'))}>
						<Emo x={-130} y={0} size={100}>💻</Emo>
						<Emo x={0} y={0} size={90}>📝</Emo>
						<Verdict x={120} y={0} ok={false} r={42} />
					</G>
				</>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* FourDials: real training rounds; guesses and misses are computed      */
/* ------------------------------------------------------------------ */

const ROUNDS: [string, number, number[]][] = [
	['1', 2156, [0, 0, 0, 0]],
	['10', 634, [70.9, 11.8, 36.8, 1.5]],
	['100', 276, [42.4, 62.3, 50, -6.2]],
	['1000', 105, [22.6, 275.7, 57.2, -49.4]],
	['100 000', 38, [43.4, 233.7, 76.2, -894.5]],
];
const DIALS = [
	{name: 'Rain', icon: '🌧️', max: 100},
	{name: 'Fertiliser', icon: '🌿', max: 400},
	{name: 'Seed', icon: '🌱', max: 130},
	{name: 'Start', icon: '🏁', max: 0},
];
const turn = (i: number, v: number) => (i === 3 ? 50 + v / 24 : (100 * v) / DIALS[i].max);
const one = (v: number) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(1);

const FourDials: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-04b/FourDials', beat, beats);
	const late = beat === 1;
	const names = late ? [0, 0, 0, 0] : [cue('rain,'), cue('fertiliser,'), cue('seed,'), cue('and a starting')];
	const g = late ? 0 : cue('Guess every');
	const m = late ? 0 : cue('Measure');
	const t = late ? 0 : cue('Turn all');
	const rep = late ? 0 : cue('Repeat');
	const step = late ? 1 : Math.max(20, (beats[beat].dur - rep - 26) / 3);
	const turns = [t + 4, rep, rep + step, rep + 2 * step];
	const D = LEARNED.map((v, i) => (late ? stepTo(f, ROUNDS[4][2][i], [[4, v]], 26) : stepTo(f, 0, turns.map((at, k) => [at, ROUNDS[k + 1][2][i]]), Math.min(26, step - 4))));
	const move = late ? ez(f, 0, 24) : 0;
	const phase = f < g ? -1 : f < m ? 0 : f < t ? 1 : f < rep ? 2 : 3;
	const cues = late ? [cue('Each extra'), cue('Each bag'), cue('Each kilo'), cue('The computer')] : [];
	const TY = 86;
	return (
		<Stage>
			{move < 1 ? (
				<g opacity={1 - move}>
					<Pill x={225} y={34} size={36} bg={AMBER}>8 rows, z is known</Pill>
					<PredictTable
						x={6}
						y={TY}
						cols={[{label: 'w', w: 92}, {label: 'x', w: 80}, {label: 'y', w: 92}, {label: 'z', w: 150}]}
						ans={3}
						rows={SEASONS.slice(0, 8).map((r) => r.slice(1))}
						rowId={false}
						rowH={58}
						headH={56}
						size={40}
						headSize={44}
					/>
					{f >= g || late ? (
						<g opacity={late ? 1 : ez(f, g, g + 10)}>
							<Txt x={520} y={TY + 28} size={42} fill={topic.accent}>Guess</Txt>
							<Txt x={625} y={TY + 28} size={42} fill={colors.bad} anchor="start" o={late ? 1 : ez(f, m, m + 8)}>Miss</Txt>
							{SEASONS.slice(0, 8).map((r, i) => {
								const v = model(D, r.slice(1, 4));
								const y = TY + 56 + 58 * i + 29;
								const p = late ? 1 : ez(f, m + i * 2, m + 12 + i * 2);
								return (
									<g key={i} opacity={late ? 1 : ez(f, g + i * 2, g + 8 + i * 2)}>
										<Txt x={520} y={y} size={42} fill={topic.accent}>{Math.round(v)}</Txt>
										<rect x={625} y={y - 18} width={Math.max(4, (Math.abs(v - r[4]) / 3400) * 175 * p)} height={36} rx={6} fill={colors.bad} opacity={p > 0 ? 0.85 : 0} />
									</g>
								);
							})}
						</g>
					) : null}
					<g opacity={late ? 1 : ez(f, g - 6, g + 4)}>
						{['Guess', 'Measure', 'Turn', 'Repeat'].map((s, i) => (
							<Pill key={s} x={[925, 1125, 1310, 1510][i]} y={332} size={40} s={phase === i ? 1.12 : 1} bg={phase === i ? topic.accent : 'white'} ink={phase === i ? 'white' : colors.ink} border={topic.accent}>{s}</Pill>
						))}
					</g>
					{late || f >= m ? (
						<g transform="translate(860 402)">
							<Txt x={0} y={0} size={38} anchor="start" fill={colors.bad}>Average miss</Txt>
							{ROUNDS.map(([r, miss], i) => {
								const p = late ? 1 : ez(f, i ? turns[i - 1] + Math.min(26, step - 4) - 6 : m + 6, i ? turns[i - 1] + Math.min(26, step - 4) + 6 : m + 18);
								if (p <= 0) return null;
								const w = Math.max(8, (miss / 2156) * 380 * p);
								return (
									<g key={r} transform={`translate(0 ${46 + i * 44})`}>
										<Txt x={0} y={0} size={33} anchor="start" fill={colors.muted}>{`Round ${r}`}</Txt>
										<rect x={240} y={-17} width={w} height={34} rx={7} fill={colors.bad} opacity={0.85} />
										<Txt x={254 + w} y={1} size={38} anchor="start" fill={BLUE}>{miss} kg</Txt>
									</g>
								);
							})}
						</g>
					) : null}
				</g>
			) : null}
			{DIALS.map((d, i) => {
				const x = lerp(930 + i * 208, 230 + i * 413, move);
				const y = lerp(150, 200, move);
				const r = lerp(66, 108, move);
				const on = late && f >= cues[i] && (i === 3 || f < cues[i + 1]);
				const v = D[i];
				return (
					<g key={d.name} opacity={late ? 1 : Math.min(1, popAt(f, names[i]))}>
						<Txt x={x} y={lerp(40, 34, move)} size={lerp(38, 50, move)}>{d.name}</Txt>
						<Dial x={x} y={y} r={r} value={turn(i, v)} numbers={false} show={false} s={late ? 1 : popAt(f, names[i])} glow={on && i < 3 ? 1 : 0} />
						{late ? null : <Emo x={x} y={y} size={r * 0.8}>{d.icon}</Emo>}
						{late ? <Emo x={x} y={y + 6} size={r * 0.75}>{d.icon}</Emo> : null}
						<Txt x={x} y={y + r * 1.24 + lerp(30, 44, move)} size={lerp(42, 68, move)} fill={BLUE}>{one(v)}</Txt>
					</g>
				);
			})}
			{late
				? [
						['1 more rain day', '+45 kg'],
						['1 more bag', '+227 kg'],
						['1 more kg of seed', '+78 kg'],
					].map(([a, b], i) => (
						<G key={a} x={230 + i * 413} y={490} s={popAt(f, cues[i])}>
							<rect x={-190} y={-74} width={380} height={148} rx={26} fill={GREEN_SOFT} stroke={colors.good} strokeWidth={5} />
							<Txt x={0} y={-34} size={40}>{a}</Txt>
							<Txt x={0} y={28} size={64} fill={BLUE}>{b}</Txt>
						</G>
					))
				: null}
			{late ? (
				<>
					<G x={1469} y={490} s={popAt(f, cues[2] + 16)}>
						<rect x={-190} y={-74} width={380} height={148} rx={26} fill="white" stroke={topic.accent} strokeWidth={5} />
						<Txt x={0} y={-30} size={40}>starting number</Txt>
						<Txt x={0} y={26} size={36} fill={colors.muted}>added once</Txt>
					</G>
					<Pill x={850} y={610} s={popAt(f, cues[3])} size={46}>The computer found these. Nobody typed them.</Pill>
				</>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* OpenEnvelope                                                         */
/* ------------------------------------------------------------------ */

const TinyModel: React.FC<{x: number; y: number; s?: number; busy?: number; f?: number}> = ({x, y, s = 1, busy = 0, f = 0}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s}>
			<rect x={-150} y={-84} width={300} height={168} rx={28} fill={topic.accent} />
			<Txt x={0} y={-44} size={44} fill="white">MODEL</Txt>
			{LEARNED.map((v, i) => (
				<g key={i} transform={`translate(${-99 + i * 66} 28) rotate(${-135 + 2.7 * turn(i, v) + busy * Math.sin(f / 4 + i) * 10})`}>
					<circle r={28} fill="#F7F2E8" stroke="#3E2C5C" strokeWidth={5} />
					<path d="M0 -6 V-22" stroke={colors.bad} strokeWidth={7} strokeLinecap="round" />
				</g>
			))}
		</G>
	);
};

const OpenEnvelope: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-04b/OpenEnvelope', beat, beats);
	const out = cue('Season nine');
	const pred = cue('two thousand six');
	const real = cue('The real');
	const close = cue('Close,');
	const T = [
		{r: SEASONS[8], out, flip: out + 14, pred, real: cue('two thousand seven'), close, guess: 2649, off: '51 kg off'},
		{r: SEASONS[9], out: out + 8, flip: close, pred: close + 14, real: close + 22, close: close + 28, guess: 1909, off: '9 kg off'},
	];
	const cols: PCol[] = [{label: 'w', w: 105}, {label: 'x', w: 90}, {label: 'y', w: 105}];
	return (
		<Stage>
			<TestEnvelope x={200} y={300} s={0.95} open={ez(f, 6, 24)}>
				{f < out ? <rect x={-150} y={-60} width={300} height={90} rx={8} fill={topic.accent} stroke="white" strokeWidth={3} /> : null}
			</TestEnvelope>
			<TinyModel x={960} y={300} f={f} s={popAt(f, 10)} busy={(f > out + 20 && f < pred) || (f > close && f < close + 14) ? 1 : 0} />
			<Txt x={1260} y={16} size={42} fill={topic.accent} o={ez(f, pred - 20, pred - 10)}>Predicted</Txt>
			<Txt x={1530} y={16} size={42} o={ez(f, real, real + 10)}>Really</Txt>
			{T.map((t, i) => {
				const y = i ? 465 : 135;
				const p = ez(f, t.out, t.out + 24);
				const face = 1 - ez(f, t.flip, t.flip + 16);
				const x = lerp(60, 430, p);
				return p > 0 ? (
					<g key={i}>
						<g transform={`translate(${x} ${lerp(220, y - 76, p)}) scale(${lerp(0.7, 1, p)})`}>
							<Txt x={150} y={-30} size={42} o={1 - face}>Season {t.r[0]}</Txt>
							<PredictTable x={0} y={0} cols={cols} ans={3} rows={[t.r.slice(1, 4)]} rowId={false} headH={56} rowH={84} size={56} headSize={44} />
							{face > 0.01 ? (
								<g transform={`translate(150 70) scale(1 ${Math.abs(Math.cos((1 - face) * Math.PI * 0.5))})`}>
									<rect x={-156} y={-76} width={312} height={152} rx={12} fill={topic.accent} stroke="white" strokeWidth={4} />
									<Txt x={0} y={2} size={60} fill="white">hidden</Txt>
								</g>
							) : null}
						</g>
						<FlowLine a={[742, y]} b={[800, i ? 340 : 262]} p={ez(f, t.flip + 12, t.flip + 24)} />
						<FlowLine a={[1116, i ? 340 : 262]} b={[1172, y]} p={ez(f, t.pred - 12, t.pred)} />
						<G x={1270} y={y} s={popAt(f, t.pred)}>
							<rect x={-94} y={-56} width={188} height={112} rx={22} fill="white" stroke={topic.accent} strokeWidth={6} />
							<Txt x={0} y={2} size={66} fill={BLUE}>{t.guess}</Txt>
						</G>
						<KgSack x={1530} y={y + 4} s={0.56 * popAt(f, t.real)}><Txt x={0} y={24} size={98} fill={BLUE}>{t.r[4]}</Txt></KgSack>
						<G x={1390} y={y + 140} s={popAt(f, t.close)}>
							<Verdict x={-210} y={0} ok r={34} />
							<Txt x={-160} y={2} size={46} anchor="start" fill={colors.good}>Close: {t.off}</Txt>
						</G>
					</g>
				) : null;
			})}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* PredictNew: table with known z → model; new row → dials → z            */
/* ------------------------------------------------------------------ */

const NEW = [32, 3, 15];
const PARTS = [1451, 681, 1168, -963]; // 32, 3, 15 through the learned dials; they add up to 2337

const PredictNew: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-04b/PredictNew', beat, beats);
	const a = beat === 0;
	const inn = a ? [cue('Thirty-two'), cue('three bags'), cue('fifteen')] : [0, 0, 0];
	const go = a ? 1e9 : cue('goes through');
	const add = a ? 1e9 : cue('adds up');
	const ans = a ? 1e9 : cue('about two');
	const cols: PCol[] = [{label: 'w', w: 105}, {label: 'x', w: 90}, {label: 'y', w: 105}, {label: 'z', w: 150}];
	const cx = [58, 155, 253];
	const ry = [168, 268, 368, 468];
	const NY = 478;
	const back = ez(f, ans + 26, ans + 56);
	const landed = back >= 1;
	const q = a ? popAt(f, inn[2] + 26) : 1;
	const pulse = 1 + 0.12 * Math.sin(f / 5);
	const flash = Math.floor((f - (ans - 20)) / 3);
	const sumShow = f >= ans ? '2337' : f >= ans - 20 ? String(1900 + ((flash * 173) % 800)) : '?';
	return (
		<Stage>
			<Txt x={231} y={18} size={38}>Past seasons: z is known</Txt>
			<PredictTable x={6} y={44} cols={cols} ans={3} rows={SEASONS.slice(0, 8).map((r) => r.slice(1))} rowId={false} rowH={40} headH={44} size={32} headSize={36} />
			<FlowLine a={[470, 210]} b={[610, 210]} p={1} f={f} run={a ? 1 : 0} />
			<Txt x={540} y={160} size={36} fill={topic.accent}>trained</Txt>
			{/* new row */}
			<G x={0} y={0} o={a ? ez(f, 6, 20) : 1}>
				<PredictTable
					x={6}
					y={NY - 42}
					cols={cols}
					ans={3}
					rows={[['', '', '', '']]}
					rowId={false}
					rowH={80}
					headH={40}
					headSize={36}
					cell={(_, c) =>
						c < 3 ? <Txt x={0} y={2} size={56} fill={BLUE} o={Math.min(1, a ? popAt(f, inn[c]) : 1)}>{NEW[c]}</Txt> : landed ? <Txt x={0} y={2} size={60} fill={BLUE}>2337</Txt> : <G s={q * pulse}><Txt x={0} y={2} size={72} fill={colors.bad}>?</Txt></G>
					}
				/>
				<Txt x={231} y={NY + 114} size={42} fill={topic.accent}>{landed ? 'New season: z predicted' : 'New season'}</Txt>
			</G>
			{/* model with four dials */}
			<rect x={626} y={38} width={440} height={516} rx={40} fill={topic.accent} />
			<Txt x={846} y={82} size={52} fill="white">MODEL</Txt>
			{DIALS.map((d, i) => {
				const on = f > go + 22 + i * 10 && f < go + 60 + i * 10;
				return (
					<g key={i} transform={`translate(0 ${ry[i]})`}>
						<rect x={650} y={-44} width={392} height={88} rx={20} fill={on ? YEL : 'white'} />
						<Emo x={696} y={0} size={54}>{d.icon}</Emo>
						<g transform={`translate(790 0) rotate(${-135 + 2.7 * turn(i, LEARNED[i]) + (on ? Math.sin(f / 2) * 6 : 0)})`}>
							<circle r={33} fill="#F7F2E8" stroke="#3E2C5C" strokeWidth={6} />
							<path d="M0 -7 V-26" stroke={colors.bad} strokeWidth={8} strokeLinecap="round" />
						</g>
						<Txt x={940} y={1} size={46} fill={BLUE}>{one(LEARNED[i])}</Txt>
					</g>
				);
			})}
			{/* tokens fly from the new row into their dial */}
			{NEW.map((v, i) => {
				const p = ez(f, go + i * 10 - 6, go + 24 + i * 10);
				if (p <= 0) return null;
				return (
					<g key={i} transform={`translate(${lerp(cx[i], 696, p)} ${lerp(NY + 40, ry[i], p) - Math.sin(p * Math.PI) * 30})`}>
						<circle r={42} fill="white" stroke={BLUE} strokeWidth={6} />
						<Txt x={0} y={1} size={46} fill={BLUE}>{v}</Txt>
					</g>
				);
			})}
			{/* kilos out */}
			{PARTS.map((v, i) => {
				const at = go + 34 + i * 10;
				return (
					<g key={i} opacity={ez(f, at, at + 10)}>
						<FlowLine a={[1076, ry[i]]} b={[1138, ry[i]]} p={ez(f, at, at + 10)} w={10} />
						<Txt x={1330} y={ry[i]} size={56} fill={v < 0 ? colors.bad : BLUE} anchor="end">{v < 0 ? `−${-v}` : `+${v}`}</Txt>
						<Txt x={1344} y={ry[i] + 4} size={36} fill={colors.muted} anchor="start">kg</Txt>
					</g>
				);
			})}
			<Txt x={1260} y={536} size={34} fill={colors.muted} o={ez(f, add, add + 10)}>rounded</Txt>
			<path d={`M1396 130 Q1424 130 1424 170 V280 Q1424 318 1450 318 Q1424 318 1424 356 V466 Q1424 506 1396 506`} stroke={topic.accent} strokeWidth={9} fill="none" strokeLinecap="round" opacity={ez(f, add, add + 12)} />
			<G x={1576} y={320} s={popAt(f, add + 4)}>
				<KgSack x={0} y={0} s={0.98}>
					<Txt x={0} y={-44} size={50} fill={CELL_TEXT}>z =</Txt>
					<Txt x={0} y={26} size={f >= ans ? 88 : 76} fill={f >= ans ? BLUE : colors.bad}>{sumShow}</Txt>
					<Txt x={0} y={98} size={44} fill={CELL_TEXT}>kg</Txt>
				</KgSack>
			</G>
			<Pill x={1576} y={562} s={popAt(f, ans + 8)} size={42} bg={AMBER}>about 2337 kg</Pill>
			{back > 0 && back < 1 ? <Pill x={lerp(1576, 381, back)} y={lerp(400, NY + 40, back) + Math.sin(back * Math.PI) * 190} size={50} bg="white" ink={BLUE} border={BLUE}>2337</Pill> : null}
			{a ? (
				<G x={1390} y={300} o={ez(f, 10, 24)}>
					<Txt x={0} y={-60} size={56}>w, x, y are known.</Txt>
					<Txt x={0} y={20} size={56} fill={colors.bad} o={ez(f, inn[2] + 20, inn[2] + 30)}>z = ?</Txt>
				</G>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* TrendCell: the formula in Calc                                       */
/* ------------------------------------------------------------------ */

const FORMULA = '=ROUND(TREND($E$2:$E$9,$B$2:$D$9,B12:D12),0)';
const HEAD = ['Season', 'Rain days', 'Fertiliser bags', 'Seed kg', 'Harvest kg', 'Predicted'];

const TrendCell: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const D = beats[0].dur;
	const g = calcGeom({x: 0, y: 0, w: 1180, h: 626, cols: [['A', 130], ['B', 170], ['C', 250], ['D', 150], ['E', 200], ['F', 214]], rows: 12, rowH: 40, hdrH: 40, hdrW: 60, title: 'seasons.ods - LibreOffice Calc', barH: 62});
	const n = Math.round(ez(f, 4, D * 0.32) * FORMULA.length);
	const done = f > D * 0.72;
	const parts: [string, string, string, string, string][] = [
		['E2', 'E9', AMBER, 'E2:E9', 'the known answers z'],
		['B2', 'D9', topic.accent, 'B2:D9', 'the inputs w, x, y'],
		['B12', 'D12', BLUE, 'B12:D12', 'the new w, x, y'],
	];
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<Calc
				g={g}
				fs={29}
				sel="F12"
				barHot={f < D * 0.4 ? 1 : 0}
				bar={FORMULA.slice(0, n)}
				cell={(ad) => {
					const c = 'ABCDEF'.indexOf(ad[0]);
					const r = Number(ad.slice(1));
					if (r === 1) return {v: HEAD[c], bold: true, color: CELL_TEXT};
					if (r <= 11) return c < 5 ? String(SEASONS[r - 2][c]) : undefined;
					if (r === 12) return c === 0 ? '11' : c < 4 ? String(NEW[c - 1]) : c === 5 && done ? {v: '2337', side: 'r', bg: YEL, bold: true} : undefined;
					return undefined;
				}}
			>
				{parts.map(([a, b, col], i) => <Ring key={a} r={g.range(a, b)} color={col} o={ez(f, D * (0.34 + i * 0.11), D * (0.34 + i * 0.11) + 8)} />)}
			</Calc>
			<Stage>
				{parts.map(([, , col, r, t], i) => (
					<G key={r} x={1450} y={110 + i * 142} s={popAt(f, D * (0.34 + i * 0.11))}>
						<rect x={-236} y={-60} width={472} height={120} rx={22} fill="white" stroke={col} strokeWidth={7} />
						<Txt x={0} y={-24} size={46} fill={col}>{r}</Txt>
						<Txt x={0} y={28} size={38}>{t}</Txt>
					</G>
				))}
				<G x={1450} y={552} s={popAt(f, D * 0.72)}>
					<rect x={-236} y={-66} width={472} height={132} rx={22} fill={GREEN_SOFT} stroke={colors.good} strokeWidth={7} />
					<Txt x={0} y={-24} size={40}>F12: predicted z</Txt>
					<Txt x={0} y={30} size={62} fill={BLUE}>2337</Txt>
				</G>
			</Stage>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* AdvertTable: harvest columns turn into advert columns                 */
/* ------------------------------------------------------------------ */

const PEOPLE = [
	['A', 34, 12, 90, 5, 'Yes'],
	['B', 52, 0, 20, 0, 'No'],
	['C', 27, 8, 150, 3, 'Yes'],
	['D', 45, 2, 40, 0, 'No'],
	['E', 38, 15, 60, 4, 'Yes'],
	['F', 23, 1, 200, 1, 'No'],
	['G', 41, 10, 30, 2, 'Yes'],
	['H', 60, 3, 10, 0, 'No'],
];
const ADCOLS: PCol[] = [{label: 'Person', w: 150}, {label: 'Age', w: 130}, {label: 'Farm pages\nliked', w: 220}, {label: 'Minutes\nonline', w: 200}, {label: 'Past\nclicks', w: 180}, {label: 'Clicked?', w: 230}];

const AdvertTable: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-04b/AdvertTable', beat, beats);
	const you = cue('The inputs are');
	const at = [you, cue('your age'), cue('the pages'), cue('your minutes'), cue('the adverts'), cue('The answer')];
	const click = cue('will this');
	const old = ['Season', 'Rain\ndays', 'Fertiliser\nbags', 'Seed\nkg', '', 'Harvest\nkg'];
	const flip = (c: number) => ez(f, at[c] - 4, at[c] + 14);
	const grow = flip(4);
	const w = [150, 150, 220, 200, lerp(0, 180, grow), 230];
	const isNew = (c: number) => flip(c) > 0.5;
	const seen = (c: number) => Math.abs(Math.cos(flip(c) * Math.PI));
	return (
		<Stage>
			<PredictTable
				x={6}
				y={14}
				cols={ADCOLS.map((c, i) => ({label: isNew(i) ? c.label : old[i], w: w[i]}))}
				ans={5}
				rowH={58}
				headH={90}
				size={42}
				headSize={35}
				rows={PEOPLE.map((p, r) => p.map((v, c) => (isNew(c) ? v : c === 4 ? '' : SEASONS[r][c === 5 ? 4 : c])))}
				colO={(c) => (c === 4 ? grow : 0.15 + 0.85 * seen(c))}
				lit={(_, c) => (c > 0 && f >= at[c] && f < (at[c + 1] ?? 1e9) ? 0.7 : 0)}
			/>
			<Pill x={lerp(360, 445, grow)} y={604} size={40} s={popAt(f, you)}>Inputs: you</Pill>
			<Pill x={lerp(835, 1000, grow)} y={604} size={40} s={popAt(f, at[5])} bg={AMBER}>Answer</Pill>
			<G x={1430} y={250} s={popAt(f, 8)}>
				<rect x={-150} y={-230} width={300} height={470} rx={38} fill="#26302B" />
				<rect x={-134} y={-212} width={268} height={434} rx={24} fill="#F6F9FF" />
				<rect x={-134} y={-212} width={268} height={62} rx={24} fill={topic.accent} />
				<Txt x={0} y={-180} size={36} fill="white">Free app</Txt>
				<Emo x={0} y={-78} size={120}>👩🏾</Emo>
				{[['🎂', 1], ['👍', 2], ['⏱️', 3], ['👆', 4]].map(([e, c], i) => (
					<G key={String(e)} x={-90 + i * 60} y={34} s={popAt(f, at[c as number])}><Emo x={0} y={0} size={48}>{e}</Emo></G>
				))}
				<G x={0} y={144} s={popAt(f, click)}>
					<rect x={-118} y={-62} width={236} height={124} rx={18} fill={YEL} stroke={AMBER} strokeWidth={5} />
					<Emo x={-66} y={0} size={70}>🌽</Emo>
					<Txt x={38} y={-22} size={34}>Seed</Txt>
					<Txt x={38} y={20} size={34}>advert</Txt>
				</G>
			</G>
			<Txt x={1430} y={550} size={46} fill={colors.bad} o={ez(f, click, click + 10)}>Will this person click?</Txt>
			<ExampleNote x={1430} y={610} />
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* WhoPays                                                              */
/* ------------------------------------------------------------------ */

const SeedShop: React.FC = () => (
	<g transform="translate(0 -20)">
		<rect x={-95} y={-50} width={190} height={145} fill="#F7E6C4" stroke="#8A623A" strokeWidth={5} />
		<rect x={-80} y={36} width={160} height={58} fill="#A9793F" />
		{[-46, 0, 46].map((x, i) => <g key={x} transform={`translate(${x} 16) scale(0.17)`}><KgSack x={0} y={0}><Emo x={0} y={20} size={150}>{['🌽', '🌱', '🫘'][i]}</Emo></KgSack></g>)}
		{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-115 + i * 46} -96 h46 v44 q-23 26 -46 0 Z`} fill={i % 2 ? 'white' : colors.good} stroke="#2A5C46" strokeWidth={3} />)}
	</g>
);

const WhoPays: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-04b/WhoPays', beat, beats);
	if (beat === 0) {
		const yes = cue('people most');
		const pay = cue('and the advertiser');
		const tapAt = cue('for each click');
		const ad = ez(f, yes + 14, yes + 44);
		const shop = [240, 440];
		const app = [820, 440];
		const ph = 1400;
		return (
			<Stage>
				<PredictTable
					x={6}
					y={8}
					cols={ADCOLS.map((c) => ({...c, w: c.w * 1.0 + (c.label === 'Clicked?' ? 80 : 0)}))}
					ans={5}
					rowH={78}
					headH={88}
					size={50}
					headSize={35}
					rowP={() => popAt(f, 2)}
					rows={[['I (new)', 30, 9, 120, 2, '']]}
					cell={(_, c) => (c === 0 ? <Txt x={0} y={1} size={38} fill={topic.accent}>I (new)</Txt> : c === 5 ? (f >= yes ? <G s={popAt(f, yes)}><Txt x={0} y={1} size={50} fill={colors.good}>Yes, likely</Txt></G> : <Txt x={0} y={2} size={66} fill={colors.bad}>?</Txt>) : undefined)}
				/>
				<TinyModel x={1440} y={96} s={popAt(f, 6)} busy={f < yes ? 1 : 0} f={f} />
				<path d="M1284 128 H1210" stroke={topic.accent} strokeWidth={0} />
				{/* seed shop pays the app */}
				<G x={shop[0]} y={shop[1]} s={popAt(f, 14)}>
					<SeedShop />
					<Txt x={0} y={118} size={42}>Seed shop</Txt>
					<Txt x={0} y={164} size={36} fill={colors.muted}>(the advertiser)</Txt>
				</G>
				<G x={app[0]} y={app[1]} s={popAt(f, 18)}>
					<rect x={-105} y={-120} width={210} height={210} rx={48} fill={topic.accent} />
					<Emo x={0} y={-14} size={120}>📱</Emo>
					<Txt x={0} y={118} size={42}>Free app</Txt>
				</G>
				{f >= pay ? (
					<>
						<Txt x={530} y={530} size={42} fill={CELL_TEXT} o={ez(f, pay, pay + 10)}>pays per click</Txt>
						<Txt x={530} y={576} size={42} fill={CELL_TEXT} o={ez(f, pay, pay + 10)}>or view</Txt>
						{Array.from({length: 7}, (_, i) => {
							const t = (((f - pay) * 0.02 - i / 7) % 1 + 1) % 1;
							return (f - pay) * 0.02 < i / 7 ? null : <Coin key={i} x={lerp(355, 700, t)} y={430 - Math.sin(t * Math.PI) * 60} o={Math.min(1, Math.sin(t * Math.PI) * 4)} r={28} />;
						})}
					</>
				) : null}
				{/* advert reaches the phone */}
				<G x={ph} y={430} s={popAt(f, 22)}>
					<rect x={-110} y={-195} width={220} height={390} rx={30} fill="#26302B" />
					<rect x={-97} y={-180} width={194} height={360} rx={20} fill="#F6F9FF" />
					{[-150, -128, 96, 118, 140].map((y) => <rect key={y} x={-78} y={y} width={y % 4 ? 156 : 120} height={12} rx={6} fill="#D8DEE6" />)}
				</G>
				<Emo x={1612} y={430} size={160}>👩🏾</Emo>
				<FlowLine a={[945, 430]} b={[1270, 430]} p={ad} />
				{ad > 0 ? (
					<G x={lerp(app[0], ph, ad)} y={lerp(410, 420, ad) - Math.sin(ad * Math.PI) * 70} s={lerp(0.5, 1, ad)}>
						<rect x={-86} y={-90} width={172} height={180} rx={16} fill={YEL} stroke={AMBER} strokeWidth={5} />
						<Emo x={0} y={-30} size={80}>🌽</Emo>
						<Txt x={0} y={44} size={36}>Buy seed</Txt>
					</G>
				) : null}
				{f >= tapAt ? <circle cx={ph} cy={450} r={20 + (f - tapAt) * 3} fill="none" stroke="#F2B705" strokeWidth={8} opacity={Math.max(0, 1 - (f - tapAt) / 24)} /> : null}
				<G x={ph + 22} y={490} s={popAt(f, tapAt - 6)}><Emo x={0} y={0} size={90}>👆🏾</Emo></G>
			</Stage>
		);
	}
	const small = 6;
	const cost = cue('But you pay');
	const att = cue('attention and');
	const data = cue('your data');
	const free = cue('If the app');
	const sold = cue('your attention is');
	const out = ez(f, free - 8, free + 6);
	return (
		<Stage>
			<g opacity={1 - out}>
				<G x={430} y={300} s={popAt(f, small)}>
					<rect x={-390} y={-260} width={780} height={520} rx={44} fill={GREEN_SOFT} stroke={colors.good} strokeWidth={7} />
					<Txt x={0} y={-200} size={58} fill={colors.good}>Good for us</Txt>
					<Emo x={-240} y={10} size={190}>👩🏾‍🌾</Emo>
					{[0, 1, 2].map((i) => (
						<g key={i} opacity={ez(f, 18 + i * 8, 28 + i * 8)}>
							<path d={`M-130 10 L${100} ${-105 + i * 112}`} stroke={colors.good} strokeWidth={8} strokeDasharray="18 14" strokeDashoffset={-f * 2} />
							<Emo x={170} y={-105 + i * 112} size={92}>{['👨🏿', '👵🏾', '🧑🏾'][i]}</Emo>
						</g>
					))}
					<Txt x={0} y={216} size={44}>Small sellers reach buyers</Txt>
				</G>
				<G x={1270} y={300} s={popAt(f, cost)}>
					<rect x={-390} y={-260} width={780} height={520} rx={44} fill="#FBE4E0" stroke={colors.bad} strokeWidth={7} />
					<Txt x={0} y={-200} size={58} fill={colors.bad}>The cost to us</Txt>
					<G x={-190} y={10} s={popAt(f, att)}><Emo x={0} y={-20} size={190}>👀</Emo><Txt x={0} y={130} size={46}>your attention</Txt></G>
					<G x={200} y={10} s={popAt(f, data)}>
						{['👍 maize', '👆 seeds', '⏱️ 120 min'].map((t, i) => <Pill key={t} x={0} y={-90 + i * 72} size={40} bg="white" ink={BLUE} border={BLUE}>{t}</Pill>)}
						<Txt x={0} y={130} size={46}>your data</Txt>
					</G>
				</G>
			</g>
			{out > 0 ? (
				<g opacity={out}>
					<Txt x={850} y={170} size={104} fill={CELL_TEXT}>If the app is free,</Txt>
					<g opacity={ez(f, sold, sold + 12)}>
						<Txt x={850} y={330} size={104} fill={CELL_TEXT}><tspan fill={colors.bad}>your attention</tspan> is what</Txt>
						<Txt x={850} y={460} size={104} fill={CELL_TEXT}>is being sold.</Txt>
						{Array.from({length: 6}, (_, i) => <Coin key={i} x={600 + i * 100} y={575 + Math.sin(f / 6 + i) * 10} r={34} />)}
					</g>
				</g>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* ClicksTeach                                                          */
/* ------------------------------------------------------------------ */

const ClicksTeach: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-04b/ClicksTeach', beat, beats);
	const acts = [
		{t: cue('like,'), icon: '👍', name: 'Like', row: ['You', 'liked', 'Maize tips']},
		{t: cue('click and'), icon: '👆🏾', name: 'Click', row: ['You', 'clicked', 'Seed advert']},
		{t: cue('share becomes'), icon: '', name: 'Share', row: ['You', 'shared', 'Goat video']},
	];
	const row = cue('a new training');
	const think = cue('Think before');
	return (
		<Stage>
			{acts.map((a, i) => {
				const press = Math.max(0, 1 - Math.abs(f - a.t - 4) / 7);
				const y = 100 + i * 170;
				return (
					<g key={a.name}>
						<G x={230} y={y} s={popAt(f, 2 + i * 4) * (1 - 0.1 * press)}>
							<rect x={-200} y={-64} width={400} height={128} rx={32} fill={f >= a.t ? topic.accent : 'white'} stroke={topic.accent} strokeWidth={6} />
							{a.icon ? <Emo x={-120} y={0} size={80}>{a.icon}</Emo> : <path d="M-152 30 Q-150 -14 -104 -14 V-36 L-70 -2 L-104 32 V10 Q-134 8 -152 30 Z" fill={f >= a.t ? 'white' : topic.accent} />}
							<Txt x={-40} y={2} size={60} anchor="start" fill={f >= a.t ? 'white' : colors.ink}>{a.name}</Txt>
						</G>
						{f >= a.t ? <circle cx={230} cy={y} r={70 + (f - a.t) * 7} fill="none" stroke="#F2B705" strokeWidth={8} opacity={Math.max(0, 1 - (f - a.t) / 20)} /> : null}
						<FlowLine a={[450, y]} b={[690, 180 + i * 96]} p={ez(f, a.t + 4, a.t + 18)} f={f} run={f < think ? 1 : 0} />
					</g>
				);
			})}
			<Txt x={1190} y={24} size={50}>Training rows about you</Txt>
			<PredictTable
				x={720}
				y={64}
				ans={2}
				cols={[{label: 'Who', w: 200}, {label: 'What', w: 280}, {label: 'About', w: 450}]}
				rows={acts.map((a) => a.row)}
				rowH={96}
				headH={70}
				size={54}
				headSize={42}
				rowP={(i) => (f < acts[i].t + 12 ? 0 : Math.min(1, popAt(f, acts[i].t + 12)))}
				lit={(r) => (f >= row && f < row + 40 ? 0.8 * Math.min(1, ez(f, row + r * 4, row + 8 + r * 4)) : 0)}
			/>
			<G x={1185} y={540} s={popAt(f, think)}>
				<rect x={-460} y={-74} width={920} height={148} rx={40} fill={YEL} stroke={AMBER} strokeWidth={7} />
				<Emo x={-370} y={0} size={104}>🤔</Emo>
				<Txt x={60} y={2} size={62}>Think before you click.</Txt>
			</G>
		</Stage>
	);
};

/* ---------------- hook, try, answer ---------------- */

const FieldHook: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const at = [cue('the rain'), cue('the fertiliser'), cue('the seed')];
	const pc = cue('A computer');
	return (
		<Stage w={760} h={460}>
			<defs><clipPath id="fh4b"><rect width={760} height={460} rx={36} /></clipPath></defs>
			<g clipPath="url(#fh4b)">
			<rect width={760} height={460} fill="#CBE3F2" />
			<path d="M0 300 Q380 250 760 300 V424 Q760 460 724 460 H36 Q0 460 0 424 Z" fill="#B58A4E" />
			{Array.from({length: 16}, (_, i) => <Emo key={i} x={40 + (i % 8) * 97 + (i > 7 ? 30 : 0)} y={i > 7 ? 420 : 340} size={62} rot={Math.sin(f / 20 + i) * 4}>🌽</Emo>)}
			</g>
			{['🌧️', '🌿', '🌱'].map((e, i) => {
				const s = popAt(f, at[i]);
				return (
					<g key={e}>
						<path d={`M${110} ${70 + i * 88} L${lerp(110, 330, ez(f, at[i] + 6, at[i] + 22))} ${lerp(70 + i * 88, 170, ez(f, at[i] + 6, at[i] + 22))}`} stroke="#6A4C93" strokeWidth={8} strokeDasharray="16 12" strokeDashoffset={-f * 2} opacity={f >= at[i] + 6 ? 1 : 0} />
						<G x={84} y={66 + i * 88} s={s}><circle r={42} fill="white" stroke="#6A4C93" strokeWidth={5} />{i === 1 ? <g transform="translate(0 2) scale(0.2)"><KgSack x={0} y={0}><Emo x={0} y={20} size={140}>🌿</Emo></KgSack></g> : <Emo x={0} y={0} size={50}>{e}</Emo>}</G>
					</g>
				);
			})}
			<KgSack x={440} y={180} s={0.95 * popAt(f, 6)}><G x={0} y={24} s={1 + 0.08 * Math.sin(f / 7)}><Txt x={0} y={0} size={150} fill={colors.bad}>?</Txt></G></KgSack>
			<G x={655} y={190} s={popAt(f, cue('An old'))}><Emo x={0} y={0} size={170}>👵🏾</Emo></G>
			<G x={655} y={350} s={popAt(f, pc)}><Emo x={0} y={0} size={140}>💻</Emo></G>
		</Stage>
	);
};

const BlankTable: Visual = ({beatFrame: f}) => {
	const topic = useTopic();
	return (
		<Stage w={1000} h={300}>
			{[0, 1, 2, 3].map((c) => (
				<G key={c} x={125 + c * 228 + (c === 3 ? 60 : 0)} y={0} s={popAt(f, 24 + c * 6)}>
					<Txt x={0} y={24} size={40} fill={c === 3 ? AMBER : topic.accent}>{c === 3 ? 'Answer' : `Input ${c + 1}`}</Txt>
					<rect x={-108} y={54} width={216} height={82} rx={14} fill={c === 3 ? '#F6DFA6' : topic.soft} stroke={c === 3 ? AMBER : topic.accent} strokeWidth={5} strokeDasharray="14 10" />
					<Txt x={0} y={96} size={56 + 5 * Math.sin(f / 7 - c)} fill={c === 3 ? AMBER : topic.accent}>?</Txt>
					{[0, 1].map((r) => <rect key={r} x={-108} y={144 + r * 60} width={216} height={52} rx={10} fill="white" stroke={colors.line} strokeWidth={4} />)}
				</G>
			))}
			<path d="M700 95 H738 M722 78 L740 95 L722 112" stroke={colors.ink} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
		</Stage>
	);
};

const LoanAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-04b/LoanAnswer', beat, beats);
	const a = [cue('top-ups'), cue('past loans')];
	const z = cue('The answer');
	const q = cue('will this');
	const seen = (c: number) => (c === 0 ? 1 : c === 1 ? ez(f, a[0], a[0] + 10) : c === 2 ? ez(f, a[1], a[1] + 10) : ez(f, z, z + 10));
	return (
		<Stage>
			<PredictTable
				x={10}
				y={90}
				ans={3}
				cols={[{label: 'Person', w: 200}, {label: 'Top-ups\na month', w: 260, letter: 'w'}, {label: 'Past loans\nrepaid', w: 290, letter: 'x'}, {label: 'Repaid\nthis loan?', w: 330, letter: 'z'}]}
				rows={[['A', 12, 3, 'Yes'], ['B', 2, 0, 'No'], ['C', 9, 2, 'Yes'], ['New', 10, 1, '?']]}
				rowH={92}
				headH={110}
				size={56}
				headSize={42}
				colO={seen}
				letters={(c) => popAt(f, [0, a[0], a[1], z][c])}
				lit={(r, c) => (r === 3 ? (c === 3 ? ez(f, q, q + 8) : 0.4) : c === 1 && f >= a[0] && f < a[1] ? 0.5 : c === 2 && f >= a[1] && f < z ? 0.5 : 0)}
				cell={(r, c) => (r === 3 && c === 3 ? <G s={1 + 0.12 * Math.sin(f / 5)}><Txt x={0} y={2} size={72} fill={colors.bad}>?</Txt></G> : undefined)}
			/>
			<G x={1400} y={250} s={popAt(f, 6)}>
				<rect x={-150} y={-220} width={300} height={450} rx={38} fill="#26302B" />
				<rect x={-134} y={-204} width={268} height={416} rx={24} fill="#F6F9FF" />
				<rect x={-134} y={-204} width={268} height={62} rx={24} fill={topic.accent} />
				<Txt x={0} y={-172} size={36} fill="white">Loan app</Txt>
				<Emo x={0} y={-50} size={140}>👨🏿</Emo>
				<G x={0} y={120} s={popAt(f, q)}>
					<Pill x={0} y={-24} size={42} bg={colors.good}>Loan</Pill>
					<Pill x={0} y={48} size={42} bg={colors.bad}>No loan</Pill>
				</G>
			</G>
			<Txt x={1400} y={534} size={46} fill={colors.bad} o={ez(f, q, q + 10)}>Will this person repay?</Txt>
			<ExampleNote x={1400} y={602} />
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {PastSeasons, FourDials, OpenEnvelope, PredictNew, TrendCell, AdvertTable, WhoPays, ClicksTeach, FieldHook, BlankTable, LoanAnswer};
