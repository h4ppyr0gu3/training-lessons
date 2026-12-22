import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Board, BucketFig, CmdCard, Emo, GREEN_SOFT, HandPump, RobotTop, Stage, Txt, Verdict, WATER, cueClock, ez, poseAt, quizReveal, simulate} from './2-01';
import type {CardState, Cmd} from './2-01';

/* ---------------- drawings ---------------- */

/** Plant, base at (0,0). wet 0 = dry and drooping, 1 = green and upright. */
const Plant: React.FC<{x: number; y: number; wet: number; s?: number}> = ({x, y, wet, s = 1}) => {
	const c = wet > 0.5 ? '#3E9B4F' : '#B08A4A';
	const droop = (1 - wet) * 38;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<ellipse cx={0} cy={4} rx={42} ry={13} fill={wet > 0.5 ? '#6B4A2E' : '#B9976A'} />
			<path d={`M0 0 Q${droop * 0.3} -50 ${droop * 0.5} ${-104 + droop}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />
			<g fill={c}>
				<path d={`M2 -36 q-34 ${-26 + droop * 0.9} -44 ${2 + droop * 0.6} q22 20 44 -2`} />
				<path d={`M4 -56 q34 ${-26 + droop * 0.9} 44 ${2 + droop * 0.6} q-22 20 -44 -2`} />
				<ellipse cx={droop * 0.5} cy={-108 + droop} rx={14} ry={22} />
			</g>
		</g>
	);
};

/** Watering can; the rose (spout end) is at (0,0), body to the right. */
const Can: React.FC<{x: number; y: number; pour: number; f: number}> = ({x, y, pour, f}) => (
	<g transform={`translate(${x} ${y})`}>
		{pour > 0.3
			? [-14, 0, 14, -7, 7].map((dx, i) => {
					const t = ((f * 1.6 + i * 6) % 24) / 24;
					return <path key={i} d={`M${dx - 6} ${18 + t * 74} v14`} stroke={WATER} strokeWidth={6} strokeLinecap="round" />;
				})
			: null}
		<g transform={`rotate(${-20 * pour})`}>
			<path d="M-4 0 L56 34 L64 14 L10 -12 Z" fill="#C8553D" />
			<path d="M-14 10 L14 -20" stroke="#9A3A27" strokeWidth={12} strokeLinecap="round" />
			<rect x={52} y={-28} width={84} height={82} rx={12} fill="#D9674F" />
			<path d="M62 -26 Q94 -84 134 -26" stroke="#9A3A27" strokeWidth={11} fill="none" />
		</g>
	</g>
);

/** The loop as a block that wraps its steps: header, steps, END. Height = 190 + items * 118. */
const LoopBlock: React.FC<{x: number; y: number; w?: number; head: string[]; items: {e: string; t: string}[]; active?: number; hotHead?: boolean; hotEnd?: boolean; s?: number; show?: number}> = ({
	x,
	y,
	w = 560,
	head,
	items,
	active = -1,
	hotHead,
	hotEnd,
	s = 1,
	show = 99,
}) => {
	const topic = useTopic();
	const hh = 48 + head.length * 56;
	const H = hh + items.length * 118 + 84;
	return (
		<g transform={`translate(${x + w / 2} ${y + H / 2}) scale(${Math.max(0, s)}) translate(${-w / 2} ${-H / 2})`}>
			<path
				d={`M24 0 H${w - 24} Q${w} 0 ${w} 24 V${hh - 20} Q${w} ${hh} ${w - 20} ${hh} H44 V${H - 72} H${w - 20} Q${w} ${H - 72} ${w} ${H - 52} V${H - 24} Q${w} ${H} ${w - 24} ${H} H24 Q0 ${H} 0 ${H - 24} V24 Q0 0 24 0 Z`}
				fill={topic.accent}
				stroke={hotHead || hotEnd ? '#F2B632' : 'none'}
				strokeWidth={10}
			/>
			{head.map((t, i) => (
				<Txt key={t} x={36} y={24 + 28 + i * 56} size={50} fill="white" anchor="start">
					{t}
				</Txt>
			))}
			{items.map((it, i) =>
				i < show ? (
					<g key={it.t}>
						<rect x={62} y={hh + 12 + i * 118} width={w - 72} height={98} rx={20} fill={active === i ? '#FFF2C9' : 'white'} stroke={active === i ? '#F2B632' : '#C9CFDD'} strokeWidth={active === i ? 8 : 4} />
						<Emo x={116} y={hh + 62 + i * 118} size={56}>
							{it.e}
						</Emo>
						<Txt x={164} y={hh + 62 + i * 118} size={46} anchor="start">
							{it.t}
						</Txt>
					</g>
				) : null,
			)}
			<Txt x={36} y={H - 35} size={44} fill={hotEnd ? '#FFE08A' : 'white'} anchor="start">
				END
			</Txt>
		</g>
	);
};

/* ------------------------------------------------------------------ */
/* RepeatCounter: ten plants, written by hand, then with a loop         */
/* ------------------------------------------------------------------ */

const PX = (i: number) => 736 + i * 100;

export const RepeatCounter: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = cueClock(beats[beat].dur, [319, 161, 143][beat]);
	// when each plant is watered (beat 2)
	const at = Array.from({length: 10}, (_, i) => T(i < 3 ? [31, 45, 59][i] : 66 + (i - 3) * 4.4));
	const count = beat === 2 ? at.filter((a) => f >= a).length : 0;
	const lineAt = Array.from({length: 10}, (_, i) => T(i === 0 ? 132 : i === 1 ? 180 : 214 + i * 6));
	const lines = beat === 0 ? lineAt.filter((a) => f >= a).length : 10;
	const fold = beat === 1 ? ez(f, T(4), T(44)) : beat === 2 ? 1 : 0;
	const block = beat === 1 ? pop(f, fps, T(36)) : beat === 2 ? 1 : 0;
	const canX = (() => {
		if (beat !== 2) return PX(0);
		let x = PX(0);
		for (let i = 1; i < 10; i++) x += 100 * ez(f, at[i] - (at[i] - at[i - 1]) * 0.7, at[i]);
		return x;
	})();
	const between = beat === 2 && count > 0 && count < 10 ? (f - at[count - 1]) / Math.max(1, at[count] - at[count - 1]) : 0;
	const done = beat === 2 && f > at[9] + 8;
	const active = beat === 1 ? (f > T(126) ? 1 : f > T(98) ? 0 : -1) : beat === 2 && count > 0 && !done ? (between < 0.5 ? 0 : 1) : -1;
	const stop = beat === 2 ? pop(f, fps, T(94)) : 0;
	const pourNow = beat === 2 ? (count > 0 && !done && between < 0.6 ? 1 : 0) : beat === 1 && active === 0 ? 1 : 0;
	return (
		<Stage>
			{/* the program */}
			{fold < 1 ? (
				<g transform={`translate(20 ${10 + fold * 220}) scale(1 ${1 - fold * 0.8})`} opacity={(beat === 0 ? ez(f, T(50), T(64)) : 1) * (1 - ez(fold, 0.7, 1))}>
					<rect x={0} y={0} width={590} height={624} rx={18} fill="white" stroke="#C9CFDD" strokeWidth={5} />
					{beat === 0
						? Array.from({length: 10}).map((_, i) => (
								<g key={`n${i}`}>
									<Txt x={66} y={36 + i * 61} size={38} fill="#C3C9D8" anchor="end">{i + 1}</Txt>
									<path d={`M88 ${60 + i * 61} H566`} stroke="#E6E9F1" strokeWidth={3} />
								</g>
							))
						: null}
					{beat === 0 && f < T(262) ? (
						<Emo x={f < T(160) ? 120 + 270 * ez(f, T(132), T(156)) : 540} y={16 + Math.max(0, lines - 1) * 61 + Math.sin(f / 2.5) * 4} size={64}>✏️</Emo>
					) : null}
					{Array.from({length: 10}).map((_, i) =>
						i < lines ? (
							<g key={i} opacity={beat === 0 ? appear(f, lineAt[i], 6) : 1}>
								<Txt x={66} y={36 + i * 61} size={38} fill={BLUE} anchor="end">{i + 1}</Txt>
								<Txt x={88} y={36 + i * 61} size={44} anchor="start" w={700}>Water the plant.</Txt>
								{i > 0 || beat > 0 || f > T(160) ? <Txt x={444} y={36 + i * 61} size={44} anchor="start" w={700}>Step.</Txt> : null}
							</g>
						) : null,
					)}
				</g>
			) : null}
			{block > 0 ? (
				<LoopBlock
					x={20}
					y={96}
					w={600}
					head={['REPEAT 10 TIMES']}
					items={[
						{e: '💧', t: 'Water the plant'},
						{e: '👣', t: 'Step'},
					]}
					show={beat === 2 ? 2 : f > T(120) ? 2 : f > T(94) ? 1 : 0}
					active={active}
					hotHead={beat === 1 && f > T(58) && f < T(98)}
					hotEnd={done}
					s={block}
				/>
			) : null}
			{/* the row of plants */}
			<rect x={680} y={486} width={1010} height={54} rx={27} fill="#D9C08E" />
			{Array.from({length: 10}).map((_, i) => {
				const wet = beat === 2 ? ez(f, at[i], at[i] + 12) : 0;
				const inn = beat === 0 ? pop(f, fps, 4 + i * 4) : 1;
				return (
					<g key={i}>
						<Plant x={PX(i)} y={500} wet={wet} s={inn * (1 + 0.12 * Math.sin(wet * Math.PI))} />
						<Txt x={PX(i)} y={580} size={38} fill={beat === 2 && i < count ? BLUE : '#A79F8E'}>{i + 1}</Txt>
					</g>
				);
			})}
			{beat > 0 ? <Can x={canX} y={326} pour={pourNow} f={f} /> : null}
			{beat === 0 ? (
				<>
					<Txt x={1186} y={140} size={76} o={appear(f, T(18)) * (1 - ez(f, T(246), T(254)))}>
						<tspan fill={BLUE}>10</tspan> dry plants
					</Txt>
					<g transform={`translate(1186 140) scale(${pop(f, fps, T(256))})`}>
						<Txt x={0} y={0} size={72} fill={colors.bad}>A whole page!</Txt>
					</g>
				</>
			) : null}
			{beat === 1 ? <Txt x={1186} y={140} size={72} o={appear(f, T(24))}>We write it once.</Txt> : null}
			{beat === 2 ? (
				<>
					<circle cx={1100} cy={140} r={112} fill="white" stroke={done ? colors.good : BLUE} strokeWidth={12} />
					<Txt x={1100} y={148} size={140} fill={BLUE}>{count}</Txt>
					<g transform={`translate(1400 140) scale(${stop})`}>
						<Verdict x={-120} y={0} ok r={42} />
						<Txt x={-60} y={2} size={64} fill={colors.good} anchor="start">It stops.</Txt>
					</g>
				</>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* CardCount: 9 cards or 8, then 25 or still 8                          */
/* ------------------------------------------------------------------ */

const PLAIN: Cmd[] = ['F', 'F', 'F', 'F', 'R', 'F', 'F', 'F', 'P'];
const LOOPED = (n: number): Cmd[] => [`REP${n}`, 'F', 'END', 'R', 'REP3', 'F', 'END', 'P'];

export const CardCount: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = cueClock(beats[beat].dur, [224, 80, 198][beat]);
	const cues = [45, 54, 63, 72, 86, 111, 123, 135, 155].map(T);
	const poses = simulate(PLAIN);
	const pose = beat === 0 ? poseAt(poses, cues, f, 9) : poses[poses.length - 1];
	const cell = 76;
	const gx = 700;
	const gy = 246;
	const grow = beat === 2 ? ez(f, T(8), T(70)) : 0;
	const extra = Math.round(grow * 16);
	const rowA: Cmd[] = [...Array.from({length: 4 + extra}, () => 'F'), ...PLAIN.slice(4)];
	const lit = beat === 0 ? cues.filter((c) => f >= c).length : 9;
	const numA = beat === 0 ? lit : beat === 1 ? 9 : 9 + extra;
	const loopNum = beat === 2 && f > T(38) ? 20 : 4;
	const changed = beat === 2 ? pop(f, fps, T(38)) : 1;
	const hot = beat === 2 && f > T(155);
	const picked = beat === 0 ? ez(f, cues[8], cues[8] + 12) : 1;
	return (
		<Stage>
			<Txt x={0} y={26} size={34} anchor="start">Without a loop</Txt>
			<Txt x={100} y={122} size={beat === 2 && f > T(97) ? 150 : 130} fill={BLUE}>{numA}</Txt>
			{rowA.map((c, i) => {
				const x = 238 + i * 158;
				if (x > 1900) return null;
				const state: CardState = beat === 0 ? (i < lit - 1 ? 'done' : i === lit - 1 ? (f > T(166) ? 'done' : 'on') : 'idle') : i >= 4 && i < 4 + extra ? 'on' : 'done';
				return <CmdCard key={i} cmd={c} x={x} y={52} w={146} h={140} label={0} state={state} s={beat === 0 ? pop(f, fps, 2 + i * 3) : 1} />;
			})}
			{beat === 0 ? (
				<g>
					<Board x={gx} y={gy} cell={cell} cols={4} rows={5} goal={[3, 4]} />
					<HandPump x={gx + 4 * cell + 12} y={gy + cell - 8} s={0.26} />
					<RobotTop x={gx + (pose.x + 0.5) * cell} y={gy + (4 - pose.y + 0.5) * cell} rot={pose.dir} s={0.52} />
					<Emo x={gx + 4 * cell - 14 - picked * 24} y={gy + cell - 24 - picked * 14} size={34}>🪣</Emo>
					<Txt x={560} y={440} size={52} fill={BLUE} o={appear(f, T(48))}>4 ↑</Txt>
					<Txt x={1140} y={280} size={52} fill={BLUE} o={appear(f, T(114))}>→ 3</Txt>
					<g transform={`translate(1430 440) scale(${pop(f, fps, T(172))})`}>
						<Txt x={0} y={0} size={84} fill={BLUE}>9 cards</Txt>
					</g>
				</g>
			) : (
				<g>
					<Txt x={0} y={326} size={34} anchor="start">With a loop</Txt>
					<Txt x={100} y={432} size={hot ? 160 : 130} fill={hot ? colors.good : BLUE} o={beat === 1 ? appear(f, T(22)) : 1}>8</Txt>
					{LOOPED(loopNum).map((c, i) => (
						<CmdCard key={i} cmd={c} x={238 + i * 181} y={350} w={172} h={196} label={30} state={beat === 2 && i === 0 && f > T(38) ? 'on' : hot ? 'good' : 'done'} s={beat === 1 ? pop(f, fps, 1 + i * 3) : i === 0 ? 0.8 + 0.2 * changed : 1} />
					))}
					{[0, 4].map((i) => (
						<path key={i} d={`M${244 + i * 181} 570 v18 h${3 * 181 - 22} v-18`} stroke="#8B97A5" strokeWidth={7} fill="none" strokeLinecap="round" opacity={beat === 1 ? appear(f, 30) : 1} />
					))}
					{beat === 2 ? (
						<g opacity={ez(f, T(97), T(107))}>
							<Txt x={960} y={252} size={56} fill={colors.bad}>25 cards: off the screen!  →</Txt>
						</g>
					) : null}
				</g>
			)}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* RepeatUntil: pump until full, hoe until the end, then True stops it   */
/* ------------------------------------------------------------------ */

const PumpScene: React.FC<{f: number; from: number; to: number; x?: number; y?: number; s?: number; full?: boolean}> = ({f, from, to, x = 0, y = 0, s = 1, full}) => {
	const lvl = full ? 1 : ez(f, from, to) * 0.5 + 0.5 * Math.min(1, Math.max(0, (f - from) / Math.max(1, to - from)));
	const going = !full && f > from && f < to;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<path d="M-200 0 H420" stroke="#CDB98C" strokeWidth={14} strokeLinecap="round" />
			<HandPump x={0} y={-4} s={1.7} pump={going ? Math.sin((f - from) / 4.2) : -0.4} flow={going ? 0.5 + 0.5 * Math.max(0, Math.sin((f - from) / 4.2)) : 0} drop={154 - 70 * lvl} />
			<BucketFig x={184} y={-6} s={1.3} level={lvl} line={lvl >= 0.99 ? colors.good : colors.bad} f={going ? f : 0} />
		</g>
	);
};

export const RepeatUntil: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = cueClock(beats[beat].dur, [217, 173, 96][beat]);
	if (beat === 0) {
		const from = T(112);
		const to = T(192);
		const full = f >= to;
		return (
			<Stage>
				<PumpScene f={f} from={from} to={to} x={330} y={600} s={1.08} />
				<Emo x={70} y={470} size={250}>🧍🏾‍♀️</Emo>
				<g opacity={ez(f, 6, 18) * (1 - ez(f, T(68), T(76)))}>
					<Txt x={1290} y={260} size={84}>How many</Txt>
					<Txt x={1290} y={360} size={84}>pumps<tspan fill={colors.bad}> ???</tspan></Txt>
				</g>
				<LoopBlock x={1010} y={70} w={640} head={['REPEAT UNTIL', 'the bucket is full']} items={[{e: '💪🏾', t: 'Pump'}]} active={f > from && !full ? 0 : -1} hotHead={f > T(100) && f < T(125)} hotEnd={full} s={pop(f, fps, T(76))} />
				<g opacity={ez(f, from, from + 8)}>
					<Txt x={1330} y={560} size={60}>
						Full? <tspan fill={full ? colors.good : colors.bad}>{full ? 'Yes ✓ Stop.' : 'Not yet'}</tspan>
					</Txt>
				</g>
			</Stage>
		);
	}
	if (beat === 1) {
		const digs = [T(30), T(67), T(104), T(118), T(132)];
		const steps = [T(46), T(88), T(111), T(125), T(142)];
		let pos = 0;
		steps.forEach((s, i) => (pos += ez(f, s, s + (i < 2 ? 12 : 7))));
		const end = f > T(149);
		const x = 90 + pos * 170;
		const digging = digs.some((d) => f >= d && f < d + 14);
		const swing = digging ? Math.sin(((f - Math.max(...digs.filter((d) => f >= d))) / 14) * Math.PI) : 0;
		return (
			<Stage>
				<rect x={20} y={470} width={960} height={90} rx={24} fill="#C9A56E" />
				{digs.map((d, i) => (
					<g key={i} transform={`translate(${190 + i * 170} 474)`}>
						<path d={`M-62 0 Q0 ${-64 * ez(f, d + 6, d + 14)} 62 0 Z`} fill="#6B4A2E" />
					</g>
				))}
				<path d="M960 474 V250" stroke="#7A5230" strokeWidth={12} strokeLinecap="round" />
				<path d="M960 252 h-104 l22 36 l-22 36 h104 Z" fill={end ? colors.good : '#C8553D'} />
				<Txt x={920} y={208} size={40} fill={end ? colors.good : colors.ink}>End of row</Txt>
				<g transform={`translate(${x} ${470 - Math.abs(Math.sin(pos * Math.PI)) * 14})`}>
					<Emo x={0} y={-112} size={226} flip>🧍🏾‍♀️</Emo>
					<g transform={`translate(16 -120) rotate(${-46 + swing * 62})`}>
						<path d="M0 0 L128 0" stroke="#A9793F" strokeWidth={12} strokeLinecap="round" />
						<path d="M122 -8 L142 -4 L134 50 L112 46 Z" fill="#7C8894" />
					</g>
				</g>
				<LoopBlock x={1050} y={26} w={620} head={['REPEAT UNTIL', 'the end of the row']} items={[{e: '⛏️', t: 'Dig'}, {e: '👣', t: 'Step'}]} active={end ? -1 : digging ? 0 : f > T(30) ? 1 : -1} hotEnd={end} />
				<Txt x={1360} y={590} size={60} o={ez(f, T(30), T(40))}>
					End? <tspan fill={end ? colors.good : colors.bad}>{end ? 'Yes ✓ Stop.' : 'Not yet'}</tspan>
				</Txt>
			</Stage>
		);
	}
	const items: [string, number][] = [
		['Bucket full?', 40],
		['End of the row?', 56],
	];
	return (
		<Stage>
			{items.map(([q, at], i) => {
				const yes = ez(f, T(at), T(at + 8));
				const x = 430 + i * 840;
				return (
					<g key={q} transform={`translate(${x} 0) scale(${pop(f, fps, 2 + i * 5)})`}>
						<rect x={-380} y={20} width={760} height={600} rx={36} fill={yes > 0.5 ? GREEN_SOFT : 'white'} stroke={yes > 0.5 ? colors.good : '#C9CFDD'} strokeWidth={8} />
						{i === 0 ? (
							<PumpScene f={f} from={-60} to={T(at)} x={-60} y={360} s={0.62} />
						) : (
							<g>
								<rect x={-280} y={330} width={560} height={40} rx={16} fill="#C9A56E" />
								<path d="M240 332 V170" stroke="#7A5230" strokeWidth={10} />
								<path d="M240 172 h-80 l18 28 l-18 28 h80 Z" fill={yes > 0.5 ? colors.good : '#C8553D'} />
								<Emo x={-120 + 260 * ez(f, 0, T(at))} y={250} size={160} flip>🧍🏾‍♀️</Emo>
							</g>
						)}
						<Txt x={0} y={440} size={56}>{q}</Txt>
						<Txt x={0} y={535} size={88} fill={yes > 0.5 ? colors.good : colors.bad}>{yes > 0.5 ? 'True → stop' : 'False'}</Txt>
					</g>
				);
			})}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* GoatLoop: a goat on a rope goes round a post                         */
/* ------------------------------------------------------------------ */

export const GoatLoop: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = cueClock(beats[beat].dur, [165, 122][beat]);
	const total = beat === 0 ? f : f + beats[0].dur;
	const a = total / 17;
	const cx = 500;
	const cy = 350;
	const rx = 340;
	const ry = 180;
	const gx = cx + Math.cos(a) * rx;
	const gy = cy + Math.sin(a) * ry;
	const front = Math.sin(a) > -0.1;
	const laps = Math.floor(a / (Math.PI * 2)) + 1;
	const s = 0.86 + 0.18 * Math.sin(a);
	const ring = Array.from({length: 24}).map((_, i) => a - 0.45 - i * 0.12);
	const goat = (
		<g>
			<path d={`M${cx} ${cy - 90} Q${(cx + gx) / 2} ${(cy - 60 + gy) / 2 + 30} ${gx} ${gy - 46}`} stroke="#A9793F" strokeWidth={8} fill="none" />
			<Emo x={gx} y={gy - 50 - Math.abs(Math.sin(total / 4)) * 8} size={170 * s} flip={Math.sin(a) < 0}>🐐</Emo>
		</g>
	);
	const post = (
		<g>
			<rect x={cx - 16} y={cy - 150} width={32} height={160} rx={8} fill="#8A623A" />
			<ellipse cx={cx} cy={cy - 90} rx={24} ry={9} fill="none" stroke="#C9965A" strokeWidth={8} />
		</g>
	);
	return (
		<Stage>
			<ellipse cx={cx} cy={cy + 10} rx={rx + 120} ry={ry + 76} fill="#C6D69A" />
			<ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#A9BC78" strokeWidth={20} strokeDasharray="30 18" />
			{ring.map((r, i) => (
				<circle key={i} cx={cx + Math.cos(r) * rx} cy={cy + Math.sin(r) * ry} r={13 - i * 0.45} fill={topic.accent} opacity={0.85 - i * 0.034} />
			))}
			{front ? <>{post}{goat}</> : <>{goat}{post}</>}
			{beat === 0 ? (
				<g>
					<LoopBlock x={1110} y={60} w={520} head={['REPEAT']} items={[{e: '🐐', t: 'Walk round'}]} active={0} hotEnd={Math.cos(a) > 0.9} s={pop(f, fps, T(4))} />
					<Txt x={1370} y={470} size={56} o={appear(f, T(44))}>Round <tspan fill={BLUE}>{laps}</tspan></Txt>
					<Txt x={1370} y={560} size={56} fill={topic.accent} o={appear(f, T(101))}>Then again...</Txt>
				</g>
			) : (
				<g>
					<Emo x={1370} y={170} size={260 * pop(f, fps, 2)}>👩🏾‍💻</Emo>
					<g transform={`translate(1370 400) scale(${pop(f, fps, T(14))})`}>
						<Txt x={0} y={0} size={62}>Write it once.</Txt>
					</g>
					<g transform={`translate(1370 490) scale(${pop(f, fps, T(48))})`}>
						<Txt x={0} y={0} size={62} fill={topic.accent}>Repeat it many times.</Txt>
					</g>
					<Emo x={1590} y={110} size={110 * pop(f, fps, T(74))}>😎</Emo>
				</g>
			)}
		</Stage>
	);
};

/* ---------------- Try, answer, quiz and hook ---------------- */

export const FiveForward: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	return (
		<Stage w={1000} h={300}>
			{Array.from({length: 5}).map((_, i) => (
				<CmdCard key={i} cmd="F" n={i + 1} x={6 + i * 198} y={40} w={186} h={200} label={32} s={pop(f, fps, 28 + i * 10)} />
			))}
		</Stage>
	);
};

export const FoldFive: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = cueClock(beats[beat].dur, 102);
	const fold = ez(f, T(6), T(38));
	const out: [Cmd, number][] = [
		['REP5', 8],
		['F', 40],
		['END', 64],
	];
	return (
		<Stage>
			{Array.from({length: 5}).map((_, i) => (
				<CmdCard key={i} cmd="F" n={i + 1} x={95 + i * 310 + (715 - i * 310) * fold} y={20 + 250 * fold} w={270} h={220} label={42} s={1 - 0.2 * fold} o={1 - ez(fold, 0.8, 1)} />
			))}
			{out.map(([c, at], i) => (
				<CmdCard key={i} cmd={c} x={235 + i * 420} y={250} w={390} h={280} label={44} state={i === 1 ? 'done' : 'on'} s={pop(f, fps, T(at))} />
			))}
			<path d="M240 556 v24 h1220 v-24" stroke="#8B97A5" strokeWidth={9} fill="none" strokeLinecap="round" opacity={appear(f, T(74))} />
			<g transform={`translate(850 120) scale(${pop(f, fps, T(80))})`}>
				<Txt x={0} y={0} size={76}>
					<tspan fill={BLUE}>5</tspan> cards → <tspan fill={BLUE}>3</tspan> cards
				</Txt>
			</g>
		</Stage>
	);
};

export const QuizBucket: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(beats[0].dur, QUIZ_SHARE);
	const shown = f >= r;
	return (
		<Stage w={1700} h={240}>
			<g transform="translate(760 232) scale(0.78)">
				<HandPump x={0} y={0} pump={shown ? (f < r + 30 ? Math.sin(f / 4.2) : -0.4) : Math.sin(f / 7)} flow={shown ? (f < r + 30 ? 1 : 0) : 0.5 + 0.4 * Math.sin(f / 7)} drop={shown ? 60 : 104} />
				<BucketFig x={110} y={0} s={0.86} level={0.35 + 0.65 * (shown ? ez(f, r, r + 30) : 0)} line={shown && f > r + 28 ? colors.good : colors.bad} f={f} />
			</g>
			{shown ? (
				<g transform={`translate(1130 130) scale(${pop(f, fps, r + 28)})`}>
					<Verdict x={-60} y={0} ok r={44} />
					<Txt x={10} y={2} size={76} fill={colors.good} anchor="start">Full!</Txt>
				</g>
			) : (
				<Txt x={1260} y={130} size={76} o={appear(f, 24)}>How many pumps<tspan fill={colors.bad}>?</tspan></Txt>
			)}
		</Stage>
	);
};
const QUIZ_SHARE = 0.304;

export const PumpHook: Visual = ({beatFrame: f, beats}) => {
	const k = beats[0].dur / 323;
	const T = (c: number) => (20 + c) * k;
	// handle: push = down (1), pull = up (-1), then steady
	const pts: [number, number][] = [[42, -1], [58, 1], [76, -1], [92, 1], [112, -1]];
	let pump = -1;
	pts.forEach(([c, v], i) => {
		if (i) pump += (v - pts[i - 1][1]) * ez(f, T(c - 13), T(c));
	});
	const end = T(190);
	if (f > T(112) && f < end) pump = -Math.cos((f - T(112)) / 4.5);
	const going = f > T(42) && f < end;
	const lvl = 0.02 + 0.98 * Math.min(1, Math.max(0, (f - T(46)) / (end - T(46))));
	return (
		<Stage w={760} h={460}>
			<defs>
				<clipPath id="ph">
					<rect width={760} height={460} rx={34} />
				</clipPath>
			</defs>
			<g clipPath="url(#ph)">
				<rect width={760} height={460} fill="#CFE7F5" />
				<circle cx={680} cy={74} r={36} fill="#F7CF5A" />
				<path d="M0 300 Q300 250 760 300 V460 H0 Z" fill="#C6D69A" />
				<rect x={190} y={396} width={420} height={36} rx={12} fill="#B9B2A4" />
				<Emo x={104} y={300} size={260}>🧍🏾‍♀️</Emo>
				<HandPump x={330} y={400} s={1.25} pump={pump} flow={going ? 0.6 + 0.4 * Math.max(0, pump) : 0} drop={150 - 62 * lvl} />
				<BucketFig x={466} y={398} s={1.05} level={lvl} f={going ? f : 0} />
				<g opacity={appear(f, T(38)) * (1 - ez(f, T(112), T(120)))}>
					<Txt x={510} y={84} size={74} fill={colors.ink}>{f < T(60) || (f > T(76) && f < T(94)) ? 'Push ↓' : 'Pull ↑'}</Txt>
				</g>
				<Verdict x={610} y={290} ok s={f > end ? ez(f, end, end + 10) : 0} r={44} />
			</g>
		</Stage>
	);
};

export const visuals = {RepeatCounter, CardCount, RepeatUntil, GoatLoop, FiveForward, FoldFive, QuizBucket, PumpHook};
