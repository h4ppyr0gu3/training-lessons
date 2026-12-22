import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const BLUE = '#1F5FA8';
const fmt = (n: number) => n.toLocaleString('en-US');

const Sub: React.FC<{children: React.ReactNode}> = ({children}) => (
	<span style={{fontSize: '0.55em', verticalAlign: '-0.25em'}}>{children}</span>
);
const Sup: React.FC<{children: React.ReactNode}> = ({children}) => (
	<span style={{fontSize: '0.58em', verticalAlign: '0.75em'}}>{children}</span>
);

/* ------------------------------------------------------------------ */
/* A pile of receipt cards. Height grows with the count; for small     */
/* piles each card shows as its own stripe.                            */
/* ------------------------------------------------------------------ */

const pileH = (c: number, per = 12) => 0.36 * c + per * Math.min(c, 8);

const Pile: React.FC<{x: number; base: number; count: number; opacity?: number; w?: number; per?: number; glow?: boolean}> = ({
	x,
	base,
	count,
	opacity = 1,
	w = 300,
	per = 12,
	glow,
}) => {
	const topic = useTopic();
	const h = Math.max(per * 0.8, pileH(count, per));
	const stripe = count <= 16 ? h / count : 6;
	return (
		<div
			style={{
				position: 'absolute',
				left: x - w / 2,
				top: base - h,
				width: w,
				height: h,
				opacity,
				borderRadius: 8,
				background: `repeating-linear-gradient(180deg, #FFFFFF 0 ${stripe - 2}px, #CFC4AE ${stripe - 2}px ${stripe}px)`,
				border: `3px solid ${glow ? topic.accent : '#B9AE97'}`,
				boxShadow: glow ? `0 0 30px ${topic.accent}` : '6px 6px 0 rgba(0,0,0,0.06)',
			}}
		/>
	);
};

/* ------------------------------------------------------------------ */
/* HalvingCards: a pile halves (or doubles) step by step, with a step  */
/* counter. props.seqs[beat] = the counts for that beat, e.g.          */
/* [1000, 500, 250, 125]; going down halves, going up doubles.         */
/* props.counterStart[beat], props.window[beat] = [from, to] fraction  */
/* of the beat over which the steps happen, props.flipLast[beat].      */
/* ------------------------------------------------------------------ */

export const HalvingCards: Visual = ({beat, beatFrame, beats, seqs = [], counterStart = [], window = [], flipLast = [], unit = 'Halvings'}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const seq = (seqs as number[][])[beat] ?? [1];
	const c0 = (counterStart as number[])[beat] ?? 0;
	const [wa, wb] = (window as number[][])[beat] ?? [0.1, 0.9];
	const dur = beats[beat].dur;
	const steps = seq.length - 1;
	const per = steps > 0 ? ((wb - wa) * dur) / steps : 1;
	const raw = (beatFrame - wa * dur) / per;
	const k = Math.max(0, Math.min(steps, Math.floor(raw))); // completed steps
	const u = raw >= steps ? 1 : raw < 0 ? 0 : raw - k; // progress inside the current step
	const inStep = raw >= 0 && raw < steps;
	const from = seq[Math.min(k, steps)];
	const to = seq[Math.min(k + 1, steps)];
	const doubling = seq.length > 1 && seq[1] > seq[0];
	const cx = 430;
	const base = 600;
	const lbl = doubling ? (doubleWord(unit as string)) : (unit as string);
	// counter ticks when the split/merge happens
	const tickAt = doubling ? 0.7 : 0.3;
	const done = k + (inStep && u >= tickAt ? 1 : 0);
	const shownCount = inStep && u >= tickAt ? to : from;
	const counter = c0 + done;
	const finished = raw >= steps;
	const flip = (flipLast as boolean[])[beat] && finished ? interpolate(beatFrame, [wb * dur + 20, wb * dur + 34], [0, 1], clamp) : 0;

	let piles: React.ReactNode;
	if (!inStep) {
		piles = flip > 0 && seq[steps] === 1 ? null : <Pile x={cx} base={base} count={seq[Math.min(k, steps)]} glow={finished && done === steps && (flipLast as boolean[])[beat]} />;
	} else if (!doubling) {
		const s = interpolate(u, [0, 0.3], [0, 1], clamp);
		const away = interpolate(u, [0.3, 0.7], [0, 1], clamp);
		const back = interpolate(u, [0.7, 1], [0, 1], clamp);
		piles =
			s === 0 ? (
				<Pile x={cx} base={base} count={from} />
			) : (
				<>
					<Pile x={cx - 170 * s * (1 - back)} base={base} count={to} />
					<Pile x={cx + 170 * s + away * 900} base={base} count={from - to} opacity={1 - away} />
				</>
			);
	} else {
		const inn = interpolate(u, [0, 0.3], [0, 1], clamp);
		const lift = interpolate(u, [0.3, 0.7], [0, 1], clamp);
		const h = pileH(from);
		piles =
			lift < 1 ? (
				<>
					<Pile x={cx} base={base} count={from} />
					<Pile x={cx + 340 * (1 - lift)} base={base - h * lift - Math.sin(lift * Math.PI) * 80} count={from} opacity={inn} />
				</>
			) : (
				<Pile x={cx} base={base} count={to} />
			);
	}

	return (
		<div style={{position: 'relative', height: '100%', overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 60, right: 900, top: base, height: 10, background: '#8B5E34', borderRadius: 5}} />
			{piles}
			{flip > 0 ? (
				<div
					style={{
						position: 'absolute',
						left: cx - 130,
						top: base - 300,
						width: 260,
						height: 300,
						borderRadius: 20,
						background: 'white',
						border: `6px solid ${colors.good}`,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',
						fontSize: 120,
						transform: `scaleX(${Math.abs(Math.cos((1 - flip) * Math.PI))}) `,
						boxShadow: `0 0 40px ${colors.good}`,
					}}
				>
					{flip > 0.5 ? '🧾' : ''}
					{flip > 0.5 ? <div style={{fontSize: 44, fontWeight: 800, color: colors.good}}>found ✓</div> : null}
				</div>
			) : null}
			{/* count above the pile */}
			<div
				style={{
					position: 'absolute',
					left: cx - 300,
					width: 600,
					top: Math.max(0, base - pileH(shownCount) - 130),
					textAlign: 'center',
					fontSize: 90,
					fontWeight: 800,
					color: BLUE,
					opacity: flip > 0 ? 0 : 1,
				}}
			>
				{fmt(shownCount)}
			</div>
			{/* step counter */}
			<div style={{position: 'absolute', left: 1000, top: 10, width: 680}}>
				<div
					style={{
						display: 'inline-flex',
						alignItems: 'center',
						gap: 26,
						background: 'white',
						border: `5px solid ${topic.accent}`,
						borderRadius: 28,
						padding: '16px 34px',
						boxShadow: finished && (flipLast as boolean[])[beat] ? `0 0 34px ${topic.accent}` : `0 12px 0 ${topic.soft}`,
					}}
				>
					<div style={{fontSize: 48, fontWeight: 800, color: topic.accent}}>{lbl}</div>
					<div
						key={counter}
						style={{fontSize: 110, fontWeight: 800, color: BLUE, lineHeight: 1, minWidth: 130, textAlign: 'center', transform: `scale(${counter ? 1 + 0.25 * (1 - pop(beatFrame, fps, wa * dur + (done - 1 + tickAt) * per)) : 1})`}}
					>
						{counter}
					</div>
				</div>
				{/* the chain so far */}
				<div style={{marginTop: 34, fontSize: 46, fontWeight: 700, lineHeight: 1.45, color: colors.muted}}>
					{seq.slice(0, (inStep && u >= tickAt ? k + 2 : k + 1)).map((v, i) => (
						<span key={i}>
							{i > 0 ? <span style={{color: topic.accent}}> {doubling ? '×2 →' : '→'} </span> : null}
							<span style={{color: BLUE, fontWeight: 800}}>{fmt(v)}</span>
						</span>
					))}
				</div>
			</div>
		</div>
	);
};

const doubleWord = (unit: string) => (unit === 'Halvings' ? 'Doublings' : unit);

/* ------------------------------------------------------------------ */
/* LogPair: a small pile (props.n) halves to 1 while the counter runs; */
/* then "log₂ n = k" ⇄ "2ᵏ = n" appear as a pair, plus an extra line.  */
/* ------------------------------------------------------------------ */

export const LogPair: Visual = ({beat, beatFrame, beats, n = 8, extraN = 1000, window = [0.3, 0.5], at = [0.55, 0.64, 0.76]}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const N = n as number;
	const dur = beats[beat].dur;
	const seq: number[] = [N];
	while (seq[seq.length - 1] > 1) seq.push(Math.round(seq[seq.length - 1] / 2));
	const K = seq.length - 1;
	const [wa, wb] = window as number[];
	const AT = (at as number[]).map((a) => a * dur);
	const per = ((wb - wa) * dur) / K;
	const raw = (beatFrame - wa * dur) / per;
	const k = Math.max(0, Math.min(K, Math.floor(raw + 0.0001)));
	const cur = seq[k];
	const base = 560;
	const cx = 260;
	const card = 44;
	return (
		<div style={{position: 'relative', height: '100%'}}>
			<div style={{position: 'absolute', left: 60, width: 400, top: base, height: 10, background: '#8B5E34', borderRadius: 5}} />
			{Array.from({length: N}).map((_, i) => {
				const kept = i < cur;
				// cards that leave slide right and fade at the step they were removed
				const leftAt = seq.findIndex((v) => v <= i);
				const g = kept ? 0 : interpolate(raw, [leftAt - 1, leftAt - 0.4], [0, 1], clamp);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: cx - 130 + g * 260,
							top: base - (i + 1) * card + (kept ? 0 : 0),
							width: 260,
							height: card - 6,
							borderRadius: 8,
							background: 'white',
							border: '3px solid #B9AE97',
							opacity: 1 - g,
						}}
					/>
				);
			})}
			<div style={{position: 'absolute', left: cx - 250, width: 500, top: base - N * card - 100, textAlign: 'center', fontSize: 66, whiteSpace: 'nowrap', fontWeight: 800, color: BLUE}}>
				{seq.slice(0, k + 1).join(' → ')}
			</div>
			<div style={{position: 'absolute', left: 560, top: 20, fontSize: 48, fontWeight: 800, color: topic.accent, opacity: appear(beatFrame, 6)}}>
				Halvings: <span style={{fontSize: 80, color: BLUE}}>{k}</span>
			</div>
			{/* the pair */}
			<div style={{position: 'absolute', left: 560, top: 170, display: 'flex', alignItems: 'center', gap: 40}}>
				<div
					style={{
						fontSize: 96,
						fontWeight: 800,
						background: 'white',
						border: `6px solid ${topic.accent}`,
						borderRadius: 30,
						padding: '14px 40px',
						transform: `scale(${pop(beatFrame, fps, AT[0])})`,
					}}
				>
					log<Sub>2</Sub> <span style={{color: BLUE}}>{N}</span> = <span style={{color: BLUE}}>{K}</span>
				</div>
				<div style={{textAlign: 'center', opacity: appear(beatFrame, AT[1])}}>
					<div style={{fontSize: 90, fontWeight: 900, color: topic.accent, lineHeight: 0.9}}>⇄</div>
					<div style={{fontSize: 38, fontWeight: 800, color: topic.accent}}>a pair</div>
				</div>
				<div
					style={{
						fontSize: 96,
						fontWeight: 800,
						background: 'white',
						border: `6px solid ${colors.line}`,
						borderRadius: 30,
						padding: '14px 40px',
						transform: `scale(${pop(beatFrame, fps, AT[1])})`,
					}}
				>
					<span style={{color: BLUE}}>2</span>
					<Sup>
						<span style={{color: BLUE}}>{K}</span>
					</Sup>{' '}
					= <span style={{color: BLUE}}>{N}</span>
				</div>
			</div>
			<div style={{position: 'absolute', left: 560, top: 380, fontSize: 72, fontWeight: 800, opacity: appear(beatFrame, AT[2])}}>
				log<Sub>2</Sub> <span style={{color: BLUE}}>{fmt(extraN as number)}</span> ≈ <span style={{color: BLUE}}>{Math.round(Math.log2(extraN as number))}</span>
			</div>
			<div style={{position: 'absolute', left: 560, top: 490, fontSize: 48, fontWeight: 700, color: colors.muted, opacity: appear(beatFrame, AT[2] + 0.12 * dur)}}>
				A logarithm counts halvings.
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* GuessLine: guess-my-number on a number line. Each guess is the      */
/* middle; the thrown-away half greys out; chips list the guesses.     */
/* props.lo, props.hi, props.target, props.at = fractions of the beat  */
/* for each guess (or props.window to spread them), props.revealAt.    */
/* ------------------------------------------------------------------ */

export const guessPath = (target: number, lo: number, hi: number) => {
	const out: {g: number; lo: number; hi: number; dir: 'up' | 'down' | 'hit'}[] = [];
	while (lo <= hi) {
		const m = Math.floor((lo + hi) / 2);
		const dir = m === target ? 'hit' : target > m ? 'up' : 'down';
		out.push({g: m, lo, hi, dir});
		if (dir === 'hit') break;
		if (dir === 'up') lo = m + 1;
		else hi = m - 1;
	}
	return out;
};

export const GuessLine: Visual = ({beat, beatFrame, beats, lo = 1, hi = 1000, target = 637, at, window = [0.42, 0.92], revealAt = 0.3, ticks}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const L = lo as number;
	const H = hi as number;
	const dur = beats[beat].dur;
	const path = guessPath(target as number, L, H);
	const [wa, wb] = window as number[];
	const times = ((at as number[] | undefined) ?? path.map((_, i) => wa + ((wb - wa) * i) / Math.max(1, path.length - 1))).map((a) => a * dur);
	let n = 0;
	times.forEach((t, i) => {
		if (beatFrame >= t && i < path.length) n = i + 1;
	});
	const x0 = 110;
	const x1 = 1590;
	const X = (v: number) => x0 + ((v - L) / (H - L)) * (x1 - x0);
	const lineY = 250;
	// the range still alive after the guesses so far (answers are given 12 frames after the guess)
	let aLo = L;
	let aHi = H;
	path.slice(0, n).forEach((p, i) => {
		if (beatFrame < times[i] + 12) return;
		if (p.dir === 'up') aLo = p.g + 1;
		if (p.dir === 'down') aHi = p.g - 1;
		if (p.dir === 'hit') {
			aLo = p.g;
			aHi = p.g;
		}
	});
	const tk = (ticks as number[] | undefined) ?? [L, Math.round((H - L) / 4 + L), Math.round((H - L) / 2 + L), Math.round(((H - L) * 3) / 4 + L), H];
	const cur = n > 0 ? path[n - 1] : null;
	const chipW = Math.min(150, 1580 / path.length - 12);
	return (
		<div style={{position: 'relative', height: '100%'}}>
			{/* guess counter and secret */}
			<div style={{position: 'absolute', left: x0, top: 0, fontSize: 52, fontWeight: 800, color: topic.accent}}>
				Guess <span style={{color: BLUE, fontSize: 72}}>{n}</span>
			</div>
			<div
				style={{
					position: 'absolute',
					right: 110,
					top: 0,
					fontSize: 48,
					fontWeight: 800,
					background: '#FCE9A8',
					borderRadius: 18,
					padding: '8px 26px',
					transform: `scale(${pop(beatFrame, fps, (revealAt as number) * dur)}) rotate(-2deg)`,
				}}
			>
				🤫 My number: <span style={{color: BLUE}}>{target as number}</span>
			</div>
			{/* the line */}
			<div style={{position: 'absolute', left: x0, width: x1 - x0, top: lineY - 12, height: 24, borderRadius: 12, background: '#D9D2C3'}} />
			<div
				style={{
					position: 'absolute',
					left: X(aLo) - 6,
					width: Math.max(12, X(aHi) - X(aLo) + 12),
					top: lineY - 16,
					height: 32,
					borderRadius: 16,
					background: aLo === aHi ? colors.good : topic.accent,
				}}
			/>
			{tk.map((v) => (
				<div key={v} style={{position: 'absolute', left: X(v) - 100, width: 200, top: lineY + 30, textAlign: 'center', fontSize: 36, fontWeight: 700, color: colors.muted}}>
					{fmt(v)}
				</div>
			))}
			{/* pins for every guess so far */}
			{path.slice(0, n).map((p, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: X(p.g) - 4,
						top: lineY - 60,
						width: 8,
						height: 120,
						borderRadius: 4,
						background: i === n - 1 ? colors.ink : '#8F887A',
						opacity: i === n - 1 ? 1 : 0.5,
					}}
				/>
			))}
			{cur ? (
				<div
					style={{
						position: 'absolute',
						left: Math.min(x1 - 160, Math.max(x0 - 60, X(cur.g) - 150)),
						width: 300,
						top: lineY - 150,
						textAlign: 'center',
						fontSize: 64,
						fontWeight: 800,
						color: cur.dir === 'hit' && beatFrame >= times[n - 1] + 12 ? colors.good : BLUE,
					}}
				>
					{cur.g}?
				</div>
			) : null}
			{/* chips */}
			<div style={{position: 'absolute', left: x0 - 20, right: 90, top: 400, display: 'flex', gap: 12, justifyContent: 'center'}}>
				{path.slice(0, n).map((p, i) => {
					const said = beatFrame >= times[i] + 12;
					const word = p.dir === 'hit' ? '✓' : p.dir === 'up' ? '↑' : '↓';
					return (
						<div
							key={i}
							style={{
								width: chipW,
								textAlign: 'center',
								background: 'white',
								border: `4px solid ${p.dir === 'hit' && said ? colors.good : colors.line}`,
								borderRadius: 18,
								padding: '8px 0',
								fontSize: 40,
								fontWeight: 800,
								color: BLUE,
								transform: `scale(${pop(beatFrame, fps, times[i])})`,
							}}
						>
							{p.g}
							<div style={{fontSize: 36, color: p.dir === 'hit' ? colors.good : topic.accent, opacity: said ? 1 : 0}}>
								{word} {p.dir === 'up' ? 'higher' : p.dir === 'down' ? 'lower' : ''}
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* BigGames: one bar per game size, drawn to scale, with the most      */
/* guesses needed. props.sizes, props.at (fractions), props.unitPx     */
/* (pixels for 1,000).                                                 */
/* ------------------------------------------------------------------ */

export const BigGames: Visual = ({beat, beatFrame, beats, sizes = [100, 1000, 1000000], at = [0.04, 0.28, 0.52, 0.78], unitPx = 480}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const S = sizes as number[];
	const AT = (at as number[]).map((a) => a * beats[beat].dur);
	const barX = 560;
	const maxW = 1700 - barX;
	return (
		<div style={{position: 'relative', height: '100%', overflow: 'hidden'}}>
			{S.map((s, i) => {
				const g = Math.ceil(Math.log2(s + 1));
				const fullW = (s / 1000) * (unitPx as number);
				const grow = interpolate(beatFrame, [AT[i] + 6, AT[i] + 30], [0, 1], clamp);
				const w = Math.min(maxW + 40, fullW * grow);
				const off = fullW > maxW;
				const y = 30 + i * 170;
				const last = i === S.length - 1;
				const hl = last && beatFrame >= (AT[S.length] ?? 1e9);
				return (
					<div key={s} style={{opacity: appear(beatFrame, AT[i], 10)}}>
						<div style={{position: 'absolute', left: 20, top: y + 22, width: 390, fontSize: 52, fontWeight: 800}}>
							1 to <span style={{color: BLUE}}>{fmt(s)}</span>
						</div>
						<div
							style={{
								position: 'absolute',
								left: 420,
								top: y + 8,
								width: 110,
								height: 110,
								borderRadius: 55,
								background: hl ? colors.good : topic.accent,
								color: 'white',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontSize: 58,
								fontWeight: 800,
								transform: `scale(${pop(beatFrame, fps, AT[i] + 20) * (hl ? 1.12 : 1)})`,
							}}
						>
							{g}
						</div>
						<div style={{position: 'absolute', left: barX, top: y + 38, width: Math.max(6, w), height: 50, borderRadius: off ? '12px 0 0 12px' : 12, background: '#7FA7D9'}} />
						{off && grow > 0.6 ? (
							<div style={{position: 'absolute', right: 20, top: y + 100, fontSize: 38, fontWeight: 800, color: topic.accent}}>off the screen →</div>
						) : null}
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 20, top: 20 + S.length * 170 + 10, fontSize: 40, fontWeight: 700, color: colors.muted, opacity: appear(beatFrame, AT[0] + 30)}}>
				<span style={{display: 'inline-block', width: 40, height: 40, borderRadius: 20, background: topic.accent, verticalAlign: 'middle', marginRight: 14}} />
				= most guesses needed
			</div>
		</div>
	);
};

export const visuals = {HalvingCards, LogPair, GuessLine, BigGames};
