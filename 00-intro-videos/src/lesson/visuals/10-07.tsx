import React from 'react';
import {random} from 'remotion';
import {colors, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Emo, GREEN_SOFT, Stage, Txt, Verdict, ez} from './2-01';
import {HAND, PEN} from './3-01';
import {cueClock, hookCue, lerp} from './6-01';
import {G, Pill, popAt, tryCue} from './7-01';
import {LoopRing} from './10-04';
import lessonJson from '../../lessons/10-07.json';

/* ==================================================================== */
/* NEXT-WORD KIT (exported). SVG.                                          */
/*  <NextBars rows p/>     one bar per word with its chance; (x, y) = TOP   */
/*                         LEFT; pick = row that is lit, picked = chosen    */
/*  <Sentence words/>      the words so far and a blinking gap              */
/*  <Slip word/>, <Cup/>   paper slips and the cup they are pulled from     */
/* ==================================================================== */

const AMBER = '#E09F1F';
const YEL = '#FCE9A8';
export type Chance = {w: string; pct: number};

export const NextBars: React.FC<{x: number; y: number; rows: Chance[]; p?: (i: number) => number; pick?: number; picked?: boolean; w?: number; gap?: number; label?: number; size?: number; max?: number; o?: number}> = ({x, y, rows, p = () => 1, pick = -1, picked, w = 760, gap = 92, label = 270, size = 54, max = 45, o = 1}) => {
	const topic = useTopic();
	return (
		<g transform={`translate(${x} ${y})`} opacity={o}>
			{rows.map((r, i) => {
				const q = p(i);
				if (q <= 0.01) return null;
				const on = i === pick;
				const len = Math.max(10, ((w - label - 130) * r.pct * q) / max);
				return (
					<g key={r.w} transform={`translate(0 ${i * gap + gap / 2})`} opacity={Math.min(1, q * 2) * (picked && !on ? 0.45 : 1)}>
						{on ? <rect x={-14} y={-gap / 2 + 4} width={w + 20} height={gap - 8} rx={18} fill={picked ? GREEN_SOFT : YEL} stroke={picked ? colors.good : '#F2B705'} strokeWidth={5} /> : null}
						<Txt x={label - 24} y={0} size={size} anchor="end">{r.w}</Txt>
						<rect x={label} y={-gap * 0.3} width={len} height={gap * 0.6} rx={12} fill={on && picked ? colors.good : topic.accent} />
						<Txt x={label + len + 16} y={1} size={size * 0.96} fill={BLUE} anchor="start">{Math.round(r.pct * q)}%</Txt>
					</g>
				);
			})}
		</g>
	);
};

/** Words in boxes on one line; the last can be new (p = 0..1). gap = show the blinking gap. */
export const Sentence: React.FC<{x: number; y: number; words: string[]; size?: number; lit?: (i: number) => number; o?: (i: number) => number; gap?: boolean; f?: number; mark?: number}> = ({x, y, words, size = 76, lit, o, gap = true, f = 0, mark = -1}) => {
	const topic = useTopic();
	const adv = (w: string) => w.split('').reduce((n, c) => n + ('il.,|'.includes(c) ? 0.29 : 'frtsj'.includes(c) ? 0.42 : 'mwMW'.includes(c) ? 0.86 : 0.58), 0) * size + size * 0.62;
	let cx = x;
	return (
		<g>
			{words.map((w, i) => {
				const ww = adv(w);
				const at = cx;
				cx += ww;
				const l = lit?.(i) ?? 0;
				const v = o?.(i) ?? 1;
				return v <= 0 ? null : (
					<g key={i} opacity={v}>
						{l > 0 || i === mark ? <rect x={at} y={y - size * 0.66} width={ww - 6} height={size * 1.3} rx={16} fill={i === mark ? GREEN_SOFT : YEL} stroke={i === mark ? colors.good : 'none'} strokeWidth={5} opacity={i === mark ? 1 : l} /> : null}
						<Txt x={at + (ww - 6) / 2} y={y} size={size}>{w}</Txt>
					</g>
				);
			})}
			{gap ? (
				<g transform={`translate(${cx + 8} ${y})`}>
					<rect x={0} y={-size * 0.62} width={size * 2.6} height={size * 1.24} rx={16} fill="white" stroke={topic.accent} strokeWidth={6} strokeDasharray="16 11" opacity={0.65 + 0.35 * Math.sin(f / 6)} />
					<Txt x={size * 1.3} y={2} size={size * 0.9} fill={topic.accent} o={0.6 + 0.4 * Math.sin(f / 6)}>?</Txt>
				</g>
			) : null}
		</g>
	);
};

export const Slip: React.FC<{x: number; y: number; word: string; s?: number; r?: number; o?: number; hot?: boolean}> = ({x, y, word, s = 1, r = 0, o = 1, hot}) => (
	<G x={x} y={y} s={s} r={r} o={o}>
		<rect x={-104} y={-38} width={208} height={76} rx={6} fill={hot ? YEL : '#FFFDF4'} stroke={hot ? AMBER : '#C9B787'} strokeWidth={hot ? 7 : 4} />
		<Txt x={0} y={2} size={word.length > 7 ? 42 : 52} fill={PEN} ff={HAND}>{word}</Txt>
	</G>
);

const Cup: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
	<G x={x} y={y} s={s}>
		<ellipse cx={0} cy={-120} rx={190} ry={34} fill="#3E2C5C" />
		{children}
		<path d="M-190 -120 Q0 -52 190 -120 L148 150 Q0 186 -148 150 Z" fill="#6A4C93" />
		<path d="M-190 -120 Q0 -52 190 -120" fill="none" stroke="#8E74B2" strokeWidth={14} strokeLinecap="round" />
		<path d="M-140 -60 L-116 110" stroke="white" strokeWidth={16} strokeLinecap="round" opacity={0.2} />
	</G>
);

const MAIZE: Chance[] = [{w: 'ready', pct: 41}, {w: 'dry', pct: 22}, {w: 'green', pct: 15}, {w: 'tall', pct: 12}, {w: 'expensive', pct: 10}];

/* ------------------------------------------------------------------ */
/* NextWord                                                             */
/* ------------------------------------------------------------------ */

const NextWord: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-07/NextWord', beat, beats);
	if (beat === 0) {
		const read = cue('The maize');
		const ask = cue('Then it asks');
		const step = 9;
		return (
			<Stage>
				<Emo x={150} y={150} size={170}>🤖</Emo>
				<g opacity={ez(f, 4, 16)}>
					<rect x={270} y={50} width={1360} height={200} rx={40} fill="white" stroke={topic.accent} strokeWidth={6} />
					<Sentence x={320} y={152} size={96} words={['The', 'maize', 'is']} f={f} lit={(i) => (f >= read + i * step && f < read + (i + 1) * step + 4 ? 1 : 0)} gap={f >= ask} />
				</g>
				<Txt x={950} y={320} size={48} fill={colors.muted} o={ez(f, cue('the words so far'), cue('the words so far') + 10)}>the words so far</Txt>
				<G x={850} y={480} s={popAt(f, cue('what word'))}>
					<rect x={-580} y={-80} width={1160} height={160} rx={44} fill={topic.accent} />
					<Txt x={0} y={2} size={68} fill="white">What word usually comes next?</Txt>
				</G>
			</Stage>
		);
	}
	const at = [cue('Ready,'), cue('Dry,'), cue('Green,'), cue('Tall,'), cue('Expensive,')];
	const note = cue('These are');
	return (
		<Stage>
			<Sentence x={60} y={64} size={84} words={['The', 'maize', 'is']} f={f} />
			<NextBars x={80} y={146} rows={MAIZE} p={(i) => ez(f, at[i], at[i] + 18)} w={1180} gap={96} label={320} size={64} pick={at.findIndex((t, i) => f >= t && f < (at[i + 1] ?? note))} />
			<G x={1490} y={240} s={popAt(f, 6)}>
				<rect x={-180} y={-120} width={360} height={240} rx={40} fill="white" stroke={topic.accent} strokeWidth={6} />
				<Txt x={0} y={-42} size={46}>chance =</Txt>
				<Txt x={0} y={26} size={46}>how likely</Txt>
			</G>
			<G x={1490} y={440} s={popAt(f, note)}><rect x={-180} y={-34} width={360} height={68} rx={34} fill={YEL} /><Txt x={0} y={1} size={38}>Example numbers</Txt></G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* PickSlip                                                             */
/* ------------------------------------------------------------------ */

const SLIPS = ['ready', 'dry', 'ready', 'green', 'ready', 'tall', 'dry', 'ready', 'green', 'expensive'];

const PickSlip: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-07/PickSlip', beat, beats);
	const most = cue('Ready has');
	const not = cue('but it is');
	const like = cue('It is like');
	const cup = cue('from a cup');
	const more = cue('where ready');
	const roll = Math.floor(Math.max(0, f - 4) / 5) % 5;
	const pick = f < most - 14 ? roll : f < not ? 0 : f < like ? [1, 3, 2, 0][Math.floor((f - not) / 14) % 4] : 0;
	const picked = (f >= most - 14 && f < not) || f >= more + 10;
	const px = 1330;
	const pull = ez(f, more + 4, more + 34);
	const inCup = (i: number) => ez(f, like + 8 + i * 3, like + 30 + i * 3);
	return (
		<Stage>
			<NextBars x={20} y={60} rows={MAIZE} w={830} gap={100} label={290} size={58} pick={pick} picked={picked} />
			{f >= not && f < like ? <Pill x={430} y={600} s={popAt(f, not)} size={46} bg={AMBER}>Not always “ready”</Pill> : null}
			{f >= like - 6 ? (
				<>
					<Cup x={px} y={440} s={popAt(f, like - 6)}>
						{SLIPS.map((w, i) => {
							const t = inCup(i);
							if (t < 1) return null;
							if (i === 0 && pull > 0) return null;
							return <Slip key={i} x={-132 + (i % 5) * 66} y={-158 - (i % 3) * 22 - (i > 4 ? 14 : 0)} r={-70 + ((i * 47) % 38) - 19 + (i % 2 ? 150 : 0) * 0} s={0.72} word={w} hot={w === 'ready' && f >= more} />;
						})}
					</Cup>
					{SLIPS.map((w, i) => {
						const t = inCup(i);
						return t < 1 ? <Slip key={i} x={lerp(985 + (i % 4) * 204, px, t)} y={lerp(70 + Math.floor(i / 4) * 96, 270, t) - Math.sin(t * Math.PI) * 40} s={lerp(0.92, 0.72, t)} r={-70 * t} o={ez(f, like - 6, like + 4)} word={w} hot={w === 'ready'} /> : null;
					})}
					{pull > 0 ? (
						<g transform={`translate(${px} ${lerp(270, 70, pull)})`}>
							<Slip x={0} y={0} s={lerp(0.8, 1.7, pull)} r={lerp(-60, 0, pull)} word="ready" hot />
							<Emo x={210} y={40} size={150} rot={-60}>🤏🏾</Emo>
						</g>
					) : null}
					<Txt x={px} y={626} size={42} fill={BLUE} o={ez(f, cup + 20, cup + 30)}>4 of 10 papers say “ready”</Txt>
				</>
			) : (
				<G x={px} y={300} s={popAt(f, 4)}>
					<circle r={190} fill="white" stroke="#6A4C93" strokeWidth={9} />
					<Txt x={0} y={-50} size={52} fill={colors.muted}>Pick:</Txt>
					<Txt x={0} y={34} size={74} fill={picked ? colors.good : colors.ink}>{MAIZE[pick].w}</Txt>
				</G>
			)}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* AddRepeat                                                            */
/* ------------------------------------------------------------------ */

const ROUNDS: Chance[][] = [
	[{w: 'for', pct: 50}, {w: 'to', pct: 30}, {w: 'now', pct: 20}],
	[{w: 'harvest', pct: 40}, {w: 'sell', pct: 30}, {w: 'eat', pct: 20}, {w: 'the', pct: 10}],
	[{w: 'today', pct: 40}, {w: 'tomorrow', pct: 30}, {w: 'market', pct: 20}, {w: 'goats', pct: 10}],
];
const STEPS = ['Words so far', 'Chances', 'Pick', 'Add'];

const AddRepeat: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-07/AddRepeat', beat, beats);
	const add0 = cue('The maize is ready');
	const again = cue('What comes');
	const sh = [cue('For,'), cue('to, now'), cue('now.')];
	const pk = cue('Pick.');
	const ad = cue('Add.');
	const rep = cue('Repeat.');
	const end = cue('until the answer');
	const mid = (rep + end) / 2;
	const R = [
		{from: sh[0], pick: pk, add: ad},
		{from: rep, pick: lerp(rep, mid, 0.5), add: lerp(rep, mid, 0.75)},
		{from: mid, pick: lerp(mid, end, 0.5), add: lerp(mid, end, 0.75)},
	];
	const words = ['The', 'maize', 'is', 'ready', 'for', 'harvest', 'today.'];
	const n = 3 + [add0, ...R.map((r) => r.add)].filter((t) => f >= t).length;
	const cur = f >= R[2].from ? 2 : f >= R[1].from ? 1 : 0;
	const r = R[cur];
	const step = f < add0 + 20 ? 3 : f < again + 10 ? 0 : f < r.pick ? (cur === 0 && f < sh[0] ? 0 : 1) : f < r.add ? 2 : 3;
	const fin = f >= end;
	const justAdded = [add0, ...R.map((q) => q.add)].findIndex((t) => f >= t && f < t + 24);
	return (
		<Stage>
			<rect x={0} y={0} width={1700} height={136} rx={34} fill="white" stroke={topic.accent} strokeWidth={6} />
			<Sentence x={30} y={70} size={74} words={words.slice(0, n)} f={f} gap={!fin} mark={justAdded >= 0 ? 3 + justAdded : -1} o={(i) => (i === n - 1 && justAdded >= 0 ? ez(f, [add0, ...R.map((q) => q.add)][justAdded], [add0, ...R.map((q) => q.add)][justAdded] + 8) : 1)} />
			{!fin && f >= sh[0] - 4 ? (
				<g key={cur}>
					<NextBars x={40} y={176} rows={ROUNDS[cur]} w={880} gap={106} label={320} size={62} max={52} p={(i) => (cur === 0 ? ez(f, sh[i], sh[i] + 10) : ez(f, r.from + i * 2, r.from + 8 + i * 2))} pick={f >= r.pick ? 0 : -1} picked={f >= r.pick} />
				</g>
			) : null}
			{!fin && f < sh[0] - 4 && f >= again - 4 ? <Txt x={480} y={360} size={66} fill={topic.accent} o={ez(f, again, again + 8)}>What comes after “ready”?</Txt> : null}
			{fin ? (
				<G x={480} y={360} s={popAt(f, end + 4)}>
					<rect x={-370} y={-92} width={740} height={184} rx={44} fill={GREEN_SOFT} stroke={colors.good} strokeWidth={8} />
					<Verdict x={-280} y={0} ok r={46} />
					<Txt x={60} y={2} size={66} fill={colors.good}>Answer finished</Txt>
				</G>
			) : null}
			{/* the loop */}
			<g transform="translate(1310 390)">
				<ellipse rx={235} ry={165} fill="none" stroke={topic.soft} strokeWidth={26} />
				{!fin ? <circle cx={Math.sin((step * Math.PI) / 2) * 235} cy={-Math.cos((step * Math.PI) / 2) * 165} r={26} fill={AMBER} /> : null}
				{[45, 135, 225, 315].map((d) => {
					const t = (d * Math.PI) / 180;
					const a = (Math.atan2(Math.sin(t) * 165, Math.cos(t) * 235) * 180) / Math.PI;
					return <path key={d} d="M-18 -20 L6 0 L-18 20" fill="none" stroke={topic.accent} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${Math.sin(t) * 235} ${-Math.cos(t) * 165}) rotate(${a})`} />;
				})}
				{STEPS.map((s, i) => {
					const on = !fin && i === step;
					return <Pill key={s} x={[0, 250, 0, -250][i]} y={[-165, 0, 165, 0][i]} size={on ? 52 : 46} bg={on ? topic.accent : 'white'} ink={on ? 'white' : colors.ink} border={topic.accent}>{s}</Pill>;
				})}
				<Emo x={0} y={0} size={96}>{fin ? '✅' : '🔁'}</Emo>
			</g>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* WordPieces                                                           */
/* ------------------------------------------------------------------ */

const WordPieces: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-07/WordPieces', beat, beats);
	const un = cue('Unripe');
	const two = cue('two pieces');
	const a = cue('un, and');
	const b = cue('ripe. For');
	const close = cue('For us');
	const s = ez(f, two, two + 22);
	return (
		<Stage>
			<G x={850} y={200} s={popAt(f, Math.min(un, 24))}>
				<g transform={`translate(${lerp(0, -90, s)} 0)`}>
					<rect x={-380} y={-120} width={302} height={240} rx={s > 0 ? 36 : 0} fill={topic.accent} />
					<Txt x={lerp(-160, -229, s)} y={0} size={160} fill="white">un</Txt>
				</g>
				<g transform={`translate(${lerp(0, 90, s)} 0)`}>
					<rect x={-79} y={-120} width={460} height={240} rx={s > 0 ? 36 : 0} fill={s > 0.05 ? '#1F7A8C' : topic.accent} />
					<Txt x={lerp(88, 151, s)} y={0} size={160} fill="white">ripe</Txt>
				</g>
				<Txt x={-79} y={0} size={110} fill={topic.accent} o={s}>+</Txt>
			</G>
			<Txt x={530} y={380} size={56} fill={topic.accent} o={ez(f, a, a + 8)}>piece 1</Txt>
			<Txt x={1092} y={380} size={56} fill="#1F7A8C" o={ez(f, b, b + 8)}>piece 2</Txt>
			<G x={850} y={530} s={popAt(f, close)}>
				<rect x={-560} y={-70} width={1120} height={140} rx={40} fill="white" stroke={topic.accent} strokeWidth={7} />
				<Txt x={0} y={2} size={62}>“Next word” is close enough for us.</Txt>
			</G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* TextTraining                                                         */
/* ------------------------------------------------------------------ */

const TextTraining: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-07/TextTraining', beat, beats);
	const tr = cue('Training.');
	const read = cue('It read');
	const guess = cue('It guessed');
	const chk = cue('checked');
	const turnAt = cue('and turned');
	const same = cue('The same loop');
	const flow = ez(f, read - 6, read + 10);
	const lit = f >= same ? Math.floor((f - same) / 14) % 4 : f >= turnAt ? 2 : f >= chk ? 1 : 0;
	return (
		<Stage>
			{f < read ? (
				<g opacity={1 - ez(f, read - 8, read)}>
					<NextBars x={70} y={80} rows={MAIZE.slice(0, 3)} w={760} gap={110} label={250} size={62} />
					<Txt x={450} y={500} size={70} fill={colors.bad}>Who set these?</Txt>
				</g>
			) : (
				<g opacity={flow}>
					{Array.from({length: 26}, (_, i) => {
						const t = ((f - read) * 0.012 + random(`p${i}`)) % 1;
						const y = 20 + random(`y${i}`) * 170;
						return (
							<g key={i} transform={`translate(${lerp(-60, 830, t)} ${lerp(y, 130, t * t)}) rotate(${(random(`r${i}`) - 0.5) * 40}) scale(${lerp(0.95, 0.35, t)})`} opacity={Math.min(1, t * 6) * Math.min(1, (1 - t) * 6)}>
								<rect x={-42} y={-54} width={84} height={108} rx={6} fill="white" stroke="#BDB8AD" strokeWidth={4} />
								{[-34, -16, 2, 20, 38].map((v, k) => <path key={v} d={`M-28 ${v} H${k % 2 ? 14 : 28}`} stroke="#9AA5B1" strokeWidth={6} strokeLinecap="round" />)}
							</g>
						);
					})}
					<Txt x={430} y={250} size={44} fill={colors.muted}>books · websites · news</Txt>
				</g>
			)}
			{f >= guess - 6 ? (
				<G x={440} y={440} s={popAt(f, guess - 6)}>
					<rect x={-430} y={-140} width={860} height={290} rx={36} fill="white" stroke={topic.accent} strokeWidth={6} />
					<Txt x={-390} y={-86} size={56} anchor="start">The goat eats …</Txt>
					<Txt x={-390} y={6} size={48} anchor="start" fill={colors.muted}>guess:</Txt>
					<G x={-120} y={6} s={popAt(f, guess + 8)}><Pill x={0} y={0} size={50} bg="white" ink={colors.bad} border={colors.bad}>stones</Pill></G>
					<Verdict x={30} y={6} ok={false} r={32} s={popAt(f, chk + 6)} />
					<Txt x={-390} y={94} size={48} anchor="start" fill={colors.muted}>real:</Txt>
					<G x={-120} y={94} s={popAt(f, chk)}><Pill x={0} y={0} size={50} bg="white" ink={colors.good} border={colors.good}>grass</Pill></G>
					<Emo x={270} y={40} size={150}>🐐</Emo>
				</G>
			) : null}
			{f >= tr && f < same ? (
				<g opacity={1 - ez(f, same - 6, same)}>
					<Txt x={1310} y={30} size={56} o={ez(f, tr, tr + 8)}>Training</Txt>
					{Array.from({length: 70}, (_, i) => {
						const x = 1000 + (i % 10) * 69;
						const y = 110 + Math.floor(i / 10) * 66;
						const live = ez(f, turnAt, turnAt + 10);
						return (
							<g key={i} transform={`translate(${x} ${y}) rotate(${((i * 53) % 220) - 110 + Math.sin(f / 7 + i) * 50 * live})`} opacity={ez(f, tr + (i % 13), tr + 8 + (i % 13))}>
								<circle r={26} fill={topic.accent} />
								<circle r={19} fill="#F7F2E8" />
								<path d="M0 0 V-17" stroke={colors.bad} strokeWidth={6} strokeLinecap="round" />
							</g>
						);
					})}
					<Txt x={1310} y={600} size={52} fill={topic.accent} o={ez(f, turnAt, turnAt + 10)}>billions of dials</Txt>
				</g>
			) : null}
			{f >= same ? (
				<g>
					<LoopRing x={1290} y={270} s={0.75 * popAt(f, same)} lit={lit} f={f} turn={50 + Math.sin(f / 8) * 14} />
					<G x={1310} y={560} s={popAt(f, cue('as the bean'))}><Emo x={-282} y={0} size={80}>🫘</Emo><Txt x={40} y={2} size={48}>same as the bean game</Txt></G>
				</g>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* SureWrong                                                            */
/* ------------------------------------------------------------------ */

const DAYS: Chance[] = [{w: 'Saturday', pct: 40}, {w: 'Monday', pct: 30}, {w: 'Friday', pct: 20}, {w: 'Sunday', pct: 10}];

const Board: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => (
	<G x={x} y={y} s={s}>
		{glow > 0 ? <rect x={-262} y={-182} width={524} height={364} rx={28} fill="#F2B705" opacity={0.4 * glow} /> : null}
		<rect x={-240} y={-160} width={480} height={320} rx={16} fill="#B98F55" stroke="#8A623A" strokeWidth={14} />
		<g transform="rotate(-2)">
			<rect x={-190} y={-120} width={380} height={240} rx={6} fill="#FFFDF4" />
			<circle cx={0} cy={-104} r={13} fill={colors.bad} />
			<Txt x={0} y={-56} size={44}>Co-op meeting</Txt>
			<Txt x={0} y={20} size={76} fill={BLUE}>Thursday</Txt>
			<Txt x={0} y={84} size={38} fill={colors.muted}>all members</Txt>
		</g>
	</G>
);

const SureWrong: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-07/SureWrong', beat, beats);
	if (beat === 0) {
		const ask = cue('our co-op');
		const common = cue('Saturday is');
		const say = cue('so it may');
		const real = cue('Our meeting is');
		const wrong = cue('on Thursday');
		return (
			<Stage>
				<Sentence x={20} y={60} size={72} words={f >= say ? ['Our', 'co-op', 'meeting', 'is', 'on', 'Saturday'] : ['Our', 'co-op', 'meeting', 'is', 'on']} gap={f < say} f={f} o={() => ez(f, ask - 10, ask)} mark={-1} />
				<NextBars x={30} y={150} rows={DAYS} w={960} gap={106} label={340} size={62} max={44} p={(i) => ez(f, common - 8 + i * 4, common + 12 + i * 4)} pick={f >= common + 14 ? 0 : -1} picked={f >= say} />
				<Verdict x={1430} y={60} ok={false} s={popAt(f, wrong)} r={56} />
				<Board x={1390} y={330} s={1.05 * popAt(f, real)} glow={ez(f, wrong, wrong + 10)} />
				<Pill x={1390} y={572} s={popAt(f, wrong + 12)} size={44} bg={colors.bad}>No “Thursday” in its list</Pill>
			</Stage>
		);
	}
	const likely = cue('It picked');
	const notf = cue('not a checked');
	const sure = cue('And it sounds');
	return (
		<Stage>
			<Board x={250} y={190} s={0.92} />
			<Emo x={850} y={190} size={220}>🤖</Emo>
			<path d="M500 190 H720" stroke={colors.muted} strokeWidth={12} strokeDasharray="20 18" strokeLinecap="round" opacity={ez(f, 6, 16)} />
			<Verdict x={610} y={190} ok={false} r={54} s={popAt(f, 16)} />
			<Txt x={611} y={286} size={40} fill={colors.bad} o={ez(f, 18, 28)}>never saw it</Txt>
			<G x={1340} y={180} s={popAt(f, sure)}>
				<rect x={-320} y={-130} width={640} height={230} rx={44} fill="white" stroke={topic.accent} strokeWidth={8} />
				<path d="M-316 -30 L-376 10 L-316 34" fill="white" stroke={topic.accent} strokeWidth={8} strokeLinejoin="round" />
				<rect x={-318} y={-24} width={12} height={54} fill="white" />
				<Txt x={0} y={-60} size={54}>“Your meeting is</Txt>
				<Txt x={0} y={14} size={54}>on Saturday.”</Txt>
				<G x={250} y={110} s={popAt(f, sure + 14)}><Emo x={0} y={0} size={110}>😎</Emo></G>
			</G>
			<G x={450} y={500} s={popAt(f, likely)}>
				<rect x={-390} y={-90} width={780} height={180} rx={40} fill={YEL} stroke={AMBER} strokeWidth={7} />
				<Emo x={-300} y={0} size={100}>🎲</Emo>
				<Txt x={60} y={2} size={66}>a likely word</Txt>
			</G>
			<G x={1250} y={500} s={popAt(f, notf)}>
				<rect x={-390} y={-90} width={780} height={180} rx={40} fill="#F1ECE1" stroke={colors.muted} strokeWidth={7} />
				<Emo x={-300} y={0} size={100}>🔎</Emo>
				<Txt x={50} y={2} size={62} fill={colors.muted}>a checked fact</Txt>
				<path d="M-190 6 H290" stroke={colors.bad} strokeWidth={12} strokeLinecap="round" />
			</G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* PictureAI                                                            */
/* ------------------------------------------------------------------ */

const SKIN = '#7A4A2C';
const SixHand: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} stroke={SKIN} strokeLinecap="round" fill="none">
		<path d="M-34 0 L-52 -78 M-16 -8 L-24 -100 M4 -10 L6 -106 M24 -8 L36 -98 M40 0 L62 -78" strokeWidth={19} />
		<path d="M46 34 L92 4" strokeWidth={21} />
		<rect x={-44} y={-22} width={92} height={92} rx={28} fill={SKIN} stroke="none" />
	</g>
);

const PictureAI: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-07/PictureAI', beat, beats);
	const learned = cue('also learned');
	const often = cue('It often');
	const at = [cue('hands,'), cue('writing'), cue('shadows')];
	const made = ez(f, often - 24, often - 4);
	const ring = (i: number, cx: number, cy: number, rx: number, ry: number) => <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={colors.bad} strokeWidth={13} opacity={ez(f, at[i], at[i] + 8)} strokeDasharray={2000} strokeDashoffset={lerp(2000, 0, ez(f, at[i], at[i] + 26))} />;
	return (
		<Stage>
			{made < 1 ? (
				<g opacity={1 - made}>
					{Array.from({length: 40}, (_, i) => {
						const s = popAt(f, learned - 8 + (i % 10) * 2 + Math.floor(i / 10) * 3);
						return (
							<G key={i} x={95 + (i % 10) * 168} y={76 + Math.floor(i / 10) * 156} s={s}>
								<rect x={-72} y={-66} width={144} height={132} rx={12} fill={['#DDEFD9', '#F3E2CF', '#DCE8F6', '#F6E3EA'][(i * 7) % 4]} stroke="white" strokeWidth={6} />
								<Emo x={0} y={2} size={88}>{['🐐', '🌽', '👩🏾', '🏠', '🐓', '👨🏿', '🌳', '🥭', '🚲'][(i * 5) % 9]}</Emo>
							</G>
						);
					})}
				</g>
			) : null}
			{made > 0 ? (
				<g opacity={made}>
					<defs><clipPath id="pai7"><rect x={330} y={10} width={1040} height={610} rx={20} /></clipPath></defs>
					<rect x={316} y={-4} width={1068} height={638} rx={28} fill="white" stroke={colors.line} strokeWidth={5} />
					<g clipPath="url(#pai7)">
						<rect x={330} y={10} width={1040} height={610} fill="#BFE0F2" />
						<rect x={330} y={420} width={1040} height={200} fill="#C9A86A" />
						<circle cx={1290} cy={90} r={52} fill="#F6C343" />
						{/* shop with a nonsense sign */}
						<rect x={820} y={210} width={330} height={240} fill="#D98E5F" />
						<rect x={796} y={126} width={378} height={100} rx={10} fill="#FFF7E0" stroke="#8A4B2A" strokeWidth={7} />
						<g transform="translate(985 178)">
							<Txt x={-126} y={0} size={68} fill="#8A4B2A">M</Txt>
							<g transform="translate(-62 0) scale(-1 1)"><Txt x={0} y={0} size={68} fill="#8A4B2A">R</Txt></g>
							<Txt x={-8} y={0} size={68} fill="#8A4B2A">k</Txt>
							<g transform="translate(44 0) rotate(180)"><Txt x={0} y={0} size={68} fill="#8A4B2A">A</Txt></g>
							<Txt x={92} y={0} size={68} fill="#8A4B2A">t</Txt>
							<g transform="translate(132 0) rotate(90)"><Txt x={0} y={0} size={68} fill="#8A4B2A">E</Txt></g>
						</g>
						<rect x={940} y={300} width={96} height={150} fill="#6B3F22" />
						{/* tree: sun on the right, shadow also on the right */}
						<ellipse cx={1268} cy={506} rx={70} ry={17} fill="#000" opacity={0.36} />
						<rect x={1190} y={370} width={30} height={136} fill="#6B4A2C" />
						<circle cx={1205} cy={330} r={74} fill="#4E9A4B" />
						{/* seller waving with six fingers */}
						<path d="M520 390 Q408 380 414 280" stroke={SKIN} strokeWidth={36} strokeLinecap="round" fill="none" />
						<SixHand x={412} y={214} s={0.95} />
						<path d="M500 620 V430 Q500 366 590 366 Q680 366 680 430 V620 Z" fill="#C8553D" />
						<path d="M668 410 Q730 470 700 560" stroke={SKIN} strokeWidth={34} strokeLinecap="round" fill="none" />
						<rect x={570} y={330} width={40} height={50} fill={SKIN} />
						<circle cx={590} cy={270} r={74} fill={SKIN} />
						<path d="M514 262 Q516 184 590 184 Q664 184 666 262 Q590 214 514 262 Z" fill="#6A4C93" />
						<circle cx={565} cy={272} r={8} fill="white" /><circle cx={615} cy={272} r={8} fill="white" />
						<path d="M560 306 Q590 330 620 306" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" />
					</g>
					{ring(0, 430, 178, 96, 112)}
					{ring(1, 985, 176, 216, 82)}
					{ring(2, 1270, 508, 90, 40)}
					<G x={150} y={176} s={popAt(f, at[0] + 6)}><rect x={-140} y={-70} width={280} height={140} rx={28} fill="#FBE4E0" stroke={colors.bad} strokeWidth={7} /><Txt x={0} y={-26} size={50} fill={colors.bad}>Hand:</Txt><Txt x={0} y={30} size={48}>6 fingers</Txt></G>
					<G x={1546} y={176} s={popAt(f, at[1] + 6)}><rect x={-140} y={-70} width={280} height={140} rx={28} fill="#FBE4E0" stroke={colors.bad} strokeWidth={7} /><Txt x={0} y={-26} size={50} fill={colors.bad}>Writing:</Txt><Txt x={0} y={30} size={46}>not a word</Txt></G>
					<G x={1546} y={506} s={popAt(f, at[2] + 6)}><rect x={-140} y={-70} width={280} height={140} rx={28} fill="#FBE4E0" stroke={colors.bad} strokeWidth={7} /><Txt x={0} y={-26} size={50} fill={colors.bad}>Shadow:</Txt><Txt x={0} y={30} size={44}>wrong side</Txt></G>
				</g>
			) : null}
		</Stage>
	);
};

/* ---------------- hook, try ---------------- */

const Keys: React.FC<{x: number; y: number; w: number; h?: number}> = ({x, y, w, h = 40}) => (
	<g>
		{['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((row, r) =>
			row.split('').map((c, i) => {
				const cw = w / 10;
				const cx = x + (i - (row.length - 1) / 2) * cw;
				return (
					<g key={c}>
						<rect x={cx - cw / 2 + 3} y={y + r * (h + 7)} width={cw - 6} height={h} rx={7} fill="white" stroke="#C6CBD2" strokeWidth={2} />
						<Txt x={cx} y={y + r * (h + 7) + h / 2 + 1} size={h * 0.66} w={600}>{c}</Txt>
					</g>
				);
			}),
		)}
	</g>
);

const TAPS = [
	['will', 'am', 'have'],
	['not', 'going', 'here'],
	['home', 'to', 'back'],
	['a', 'the', 'be'],
	['shop', 'market', 'farm'],
];

const PhoneWrites: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = hookCue(lessonJson, beats[0].dur);
	const sug = cue('It suggests');
	const t0 = cue('Tap it');
	const t2 = cue('Again.');
	const t3 = t2 + (cue('Your phone is') - t2) / 2;
	const end = cue('A chatbot');
	const wr = cue('Your phone is');
	const at = [t0 + 4, t2 + 4, t3 + 4, wr + 6, lerp(wr, end, 0.6)];
	const n = at.filter((t) => f >= t).length;
	const text = ['I', ...TAPS.slice(0, n).map((t) => t[1])].join(' ');
	const last = at[n - 1] ?? -99;
	const press = Math.max(0, 1 - Math.abs(f - last - 2) / 7);
	const big = popAt(f, end);
	const fy = 196;
	return (
		<Stage w={760} h={460}>
			<g transform={`translate(${lerp(120, 0, ez(f, end - 12, end))} 0)`}>
				<rect x={0} y={0} width={520} height={460} rx={44} fill="#26302B" />
				<rect x={18} y={20} width={484} height={420} rx={26} fill="#E8EBF0" />
				<rect x={38} y={42} width={444} height={106} rx={26} fill="#D9F2DF" />
				<Txt x={58} y={96} size={text.length > 20 ? 34 : 42} anchor="start" w={700}>{(f < 26 ? '' : text) + (Math.floor(f / 9) % 2 ? '|' : '')}</Txt>
				{n < 5 ? TAPS[n].map((w, i) => (
					<G key={w} x={108 + i * 152} y={fy} s={popAt(f, n ? last + 6 : sug)}>
						<rect x={-70} y={-32} width={140} height={64} rx={16} fill={i === 1 ? topic.accent : 'white'} stroke={topic.accent} strokeWidth={4} />
						<Txt x={0} y={1} size={38} fill={i === 1 ? 'white' : colors.ink}>{w}</Txt>
					</G>
				)) : null}
				<Keys x={260} y={256} w={470} h={48} />
				{f >= sug + 6 && n < 5 ? <Emo x={284} y={fy + 58 - press * 18} size={92}>👆🏾</Emo> : null}
			</g>
			<G x={645} y={210} s={big}>
				<Emo x={0} y={-30} size={190}>🤖</Emo>
				<Txt x={0} y={104} size={42}>same way,</Txt>
				<Txt x={0} y={152} size={42} fill={topic.accent}>much bigger</Txt>
			</G>
		</Stage>
	);
};

const TapMiddle: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = tryCue(lessonJson, beats[0].dur);
	const ty = cue('type the word');
	const tap = cue('Tap the middle');
	const read = cue('Read your');
	const n = f < tap ? 0 : Math.min(10, Math.floor(((f - tap) / (read - tap)) * 10) + 1);
	const phase = ((f - tap) / ((read - tap) / 10)) % 1;
	const press = f >= tap && f < read ? Math.max(0, 1 - phase * 3) : 0;
	return (
		<Stage w={1000} h={300}>
			<rect x={0} y={4} width={760} height={292} rx={30} fill="#E8EBF0" stroke="#26302B" strokeWidth={9} />
			<rect x={26} y={24} width={708} height={76} rx={20} fill="white" />
			<Txt x={50} y={63} size={48} anchor="start" w={700}>{(f >= ty + 10 ? 'I' : '') + (n ? ' …' : '') + (Math.floor(f / 10) % 2 ? '|' : '')}</Txt>
			{[0, 1, 2].map((i) => (
				<g key={i}>
					<rect x={26 + i * 240} y={112} width={228} height={64} rx={16} fill={i === 1 ? topic.accent : 'white'} stroke={i === 1 && f >= tap ? '#F2B705' : topic.accent} strokeWidth={i === 1 && f >= tap ? 9 : 4} />
					<Txt x={140 + i * 240} y={145} size={36} fill={i === 1 ? 'white' : '#9AA5B1'}>{i === 1 ? 'middle' : '...'}</Txt>
				</g>
			))}
			<Keys x={380} y={190} w={706} h={27} />
			<G x={420} y={212 - press * 16} s={popAt(f, tap - 8)}><Emo x={0} y={0} size={96}>👆🏾</Emo></G>
			<G x={885} y={130} s={popAt(f, tap)}>
				<circle r={92} fill="white" stroke={topic.accent} strokeWidth={8} />
				<Txt x={0} y={-14} size={84} fill={BLUE}>{n}</Txt>
				<Txt x={0} y={48} size={34} fill={colors.muted}>taps</Txt>
			</G>
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {NextWord, PickSlip, AddRepeat, WordPieces, TextTraining, SureWrong, PictureAI, PhoneWrites, TapMiddle};
