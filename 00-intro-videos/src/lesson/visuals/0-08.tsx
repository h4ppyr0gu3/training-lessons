import React from 'react';
import {interpolate, random, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const BLUE = '#1F5FA8';
const GRAIN = '#D9A33A';
const fmt = (n: number, dp = 0) => n.toLocaleString('en-US', {minimumFractionDigits: dp, maximumFractionDigits: dp});

/** Small superscript helper: base with a raised power. */
export const Pow: React.FC<{base: React.ReactNode; exp: React.ReactNode; color?: string}> = ({base, exp, color}) => (
	<span style={{color}}>
		{base}
		<span style={{fontSize: '0.58em', verticalAlign: '0.75em', marginLeft: 2}}>{exp}</span>
	</span>
);

/* ------------------------------------------------------------------ */
/* DoublingGrains: a board of squares, one per day; each square holds  */
/* double the one before. Beat modes (props.modes[beat]):              */
/*   first   : days 1..props.firstDays drop in, numbers in squares     */
/*   explode : days run on to the last square; a grain pile spills     */
/*             out of the square and grows until it fills the screen   */
/* props.cols, props.rows (default 6 × 5)                              */
/* ------------------------------------------------------------------ */

export const DoublingGrains: Visual = ({beat, beatFrame, beats, modes = ['first', 'explode'], cols = 6, rows = 5, firstDays = 6}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const C = cols as number;
	const R = rows as number;
	const total = C * R;
	const F = firstDays as number;
	const mode = (modes as string[])[beat] ?? 'first';
	const dur = beats[beat].dur;
	const cell = 112;
	const gap = 8;
	const boardX = 30;
	const boardY = 30;
	const cx = (d: number) => boardX + ((d - 1) % C) * (cell + gap) + cell / 2;
	const cy = (d: number) => boardY + Math.floor((d - 1) / C) * (cell + gap) + cell / 2;

	// "day" as a continuous number: how far the board has filled.
	const t = beatFrame / dur;
	const day =
		mode === 'first'
			? interpolate(t, [0, 0.3, 0.3 + (F - 1) * 0.085], [0, 1, F], clamp)
			: interpolate(t, [0, 0.1, 0.3, 0.55, 0.65, 0.88], [F, 10, 10, 20, 20, total], clamp);
	const shown = Math.floor(day + 1e-6);
	const dayStart = (d: number) =>
		mode === 'first' ? (0.3 + (d - 1) * 0.085) * dur : d <= F ? -100 : interpolate(d, [F, 10, 10.001, 20, 20.001, total], [0, 0.1, 0.3, 0.55, 0.65, 0.88], clamp) * dur;

	// pile radius: spills at 10, buries the board at 20, fills the screen at 30
	const pileR = mode === 'explode' && day > 9 ? 50 * Math.pow(1.27, day - 10) : 0;
	const pileDay = Math.max(1, Math.min(total, Math.ceil(day)));

	const value = shown >= 1 ? Math.pow(2, shown - 1) : 0;
	const milestones = mode === 'explode' ? [10, 20, total].filter((d) => d <= day + 1e-6) : [];

	return (
		<div style={{position: 'relative', height: '100%', overflow: 'hidden', borderRadius: 24}}>
			<svg width={1700} height={700} style={{position: 'absolute', left: 0, top: 0}}>
				<defs>
					<pattern id="grainDots" width="22" height="16" patternUnits="userSpaceOnUse">
						<ellipse cx="6" cy="5" rx="4" ry="2.6" fill="#F3CD72" />
						<ellipse cx="17" cy="12" rx="4" ry="2.6" fill="#B9801E" />
					</pattern>
				</defs>
				{/* the board */}
				<rect x={boardX - 16} y={boardY - 16} width={C * (cell + gap) - gap + 32} height={R * (cell + gap) - gap + 32} rx={22} fill="#8B5E34" />
				{Array.from({length: total}).map((_, i) => {
					const d = i + 1;
					const filled = d <= shown;
					const big = d > 10;
					return (
						<g key={d}>
							<rect
								x={cx(d) - cell / 2}
								y={cy(d) - cell / 2}
								width={cell}
								height={cell}
								rx={10}
								fill={filled && big ? GRAIN : (d + Math.floor((d - 1) / C)) % 2 ? '#F4E6C8' : '#EAD7AE'}
							/>
							{filled && big ? <rect x={cx(d) - cell / 2} y={cy(d) - cell / 2} width={cell} height={cell} rx={10} fill="url(#grainDots)" /> : null}
						</g>
					);
				})}
				{/* grains inside the first squares */}
				{Array.from({length: Math.min(shown, 10)}).map((_, i) => {
					const d = i + 1;
					const n = Math.min(Math.pow(2, d - 1), 70);
					const a = appear(beatFrame, dayStart(d), 10);
					return Array.from({length: n}).map((__, k) => {
						const gx = cx(d) + (random(`gx${d}-${k}`) - 0.5) * (cell - 22);
						const gy = cy(d) + 8 + (random(`gy${d}-${k}`) - 0.5) * (cell - 44);
						const drop = (1 - a) * -60;
						return <ellipse key={`${d}-${k}`} cx={gx} cy={gy + drop} rx={6} ry={4} fill={GRAIN} stroke="#A8741A" strokeWidth={1} opacity={a} />;
					});
				})}
				{/* the pile that will not fit */}
				{pileR > 0 ? (
					<g>
						<circle cx={cx(pileDay)} cy={cy(pileDay)} r={pileR} fill={GRAIN} />
						<circle cx={cx(pileDay)} cy={cy(pileDay)} r={pileR} fill="url(#grainDots)" />
					</g>
				) : null}
			</svg>
			{/* numbers in the squares (days 1..10 only: later ones are too long) */}
			{Array.from({length: Math.min(shown, 10)}).map((_, i) => {
				const d = i + 1;
				const s = mode === 'first' ? pop(beatFrame, fps, dayStart(d)) : d > F ? pop(beatFrame, fps, dayStart(d)) : 1;
				return (
					<div
						key={d}
						style={{
							position: 'absolute',
							left: cx(d) - cell / 2,
							top: cy(d) - cell / 2 - 4,
							width: cell,
							textAlign: 'center',
							fontSize: 40,
							fontWeight: 800,
							color: BLUE,
							transform: `scale(${s})`,
							textShadow: '0 0 6px white, 0 0 6px white',
							opacity: pileR > 0 && Math.hypot(cx(d) - cx(pileDay), cy(d) - cy(pileDay)) < pileR - 30 ? 0 : 1,
						}}
					>
						{fmt(Math.pow(2, d - 1))}
					</div>
				);
			})}
			{/* read-out */}
			<div
				style={{
					position: 'absolute',
					left: 780,
					top: 20,
					width: 880,
					background: 'white',
					borderRadius: 30,
					padding: '26px 40px',
					boxShadow: `0 14px 0 ${topic.soft}`,
					border: `5px solid ${topic.accent}`,
					opacity: appear(beatFrame, 0, 12) * (shown >= 1 ? 1 : 0.4),
				}}
			>
				<div style={{fontSize: 46, fontWeight: 800, color: topic.accent}}>Day {Math.max(1, shown)}</div>
				<div style={{fontSize: 100, fontWeight: 800, color: BLUE, lineHeight: 1.1}}>{shown >= 1 ? fmt(value) : ''}</div>
				{mode === 'first' && shown >= 2 ? (
					<div style={{fontSize: 44, fontWeight: 700, color: colors.muted, marginTop: 6}}>
						= {fmt(value / 2)} <span style={{color: topic.accent}}>× 2</span>
					</div>
				) : null}
			</div>
			{mode === 'explode' ? (
				<div style={{position: 'absolute', left: 780, top: 280, width: 880}}>
					{milestones.map((d) => (
						<div
							key={d}
							style={{
								display: 'flex',
								justifyContent: 'space-between',
								background: 'rgba(255,255,255,0.94)',
								borderRadius: 20,
								padding: '10px 30px',
								marginBottom: 14,
								fontSize: 52,
								fontWeight: 800,
								transform: `scale(${pop(beatFrame, fps, dayStart(d))})`,
							}}
						>
							<span>Day {d}</span>
							<span style={{color: BLUE}}>{fmt(Math.pow(2, d - 1))}</span>
						</div>
					))}
				</div>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* PayRace: two pay offers over props.days days. A = props.flat a day, */
/* B = 1, 2, 4, 8 … Two columns of coins grow; B crosses A and runs    */
/* off the top. Totals in blue; the winner turns green.                */
/* ------------------------------------------------------------------ */

export const PayRace: Visual = ({beat, beatFrame, beats, days = 30, flat = 10000}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const D = days as number;
	const A = flat as number;
	const dur = beats[beat].dur;
	const t = beatFrame / dur;
	const day = interpolate(t, [0.04, 0.5, 0.8], [0, 14, D], clamp);
	const d = Math.floor(day);
	const totA = A * d;
	const totB = Math.pow(2, d) - 1;
	const base = 590;
	const maxH = 540;
	const scale = 400 / (A * D); // A's final column is 400 px
	const hA = totA * scale;
	const hB = totB * scale;
	const done = day >= D;
	const crossDay = (() => {
		for (let k = 1; k <= D; k++) if (Math.pow(2, k) - 1 > A * k) return k;
		return D;
	})();
	const crossed = d >= crossDay;
	const column = (x: number, h: number, label: string, total: number, win: boolean) => {
		const off = h > maxH;
		const hh = Math.min(h, maxH + 40);
		return (
			<>
				<div
					style={{
						position: 'absolute',
						left: x,
						top: base - hh,
						width: 220,
						height: hh,
						borderRadius: off ? '0 0 16px 16px' : 16,
						background: `repeating-linear-gradient(180deg, #E8B84A 0 14px, #C98F1E 14px 18px)`,
						boxShadow: 'inset -14px 0 0 rgba(0,0,0,0.08)',
					}}
				/>
				{off ? (
					<div style={{position: 'absolute', left: x + 70, top: -40, fontSize: 90, color: topic.accent, fontWeight: 900}}>↑</div>
				) : null}
				<div
					style={{
						position: 'absolute',
						left: x - 80,
						width: 380,
						top: off ? 90 : base - hh - 70,
						textAlign: 'center',
						fontSize: 48,
						fontWeight: 800,
						color: done && win ? colors.good : BLUE,
					}}
				>
					<span style={off ? {background: 'white', borderRadius: 16, padding: '4px 18px', border: `4px solid ${done && win ? colors.good : BLUE}`} : undefined}>{fmt(total)}</span>
				</div>
				<div style={{position: 'absolute', left: x, width: 220, top: base + 14, textAlign: 'center', fontSize: 56, fontWeight: 800}}>
					{label}
				</div>
			</>
		);
	};
	return (
		<div style={{position: 'relative', height: '100%', overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 120, right: 760, top: base, height: 8, background: colors.ink, borderRadius: 4}} />
			{column(220, hA, '✉️ A', totA, totA > totB)}
			{column(600, hB, '✉️ B', totB, totB > totA)}
			{/* right panel */}
			<div style={{position: 'absolute', left: 1020, top: 30, width: 660}}>
				<div style={{fontSize: 46, fontWeight: 800, color: topic.accent}}>Day {Math.max(1, d)} of {D}</div>
				<div style={{height: 22, background: colors.line, borderRadius: 11, marginTop: 14, overflow: 'hidden'}}>
					<div style={{width: `${(day / D) * 100}%`, height: '100%', background: topic.accent}} />
				</div>
				<div style={{marginTop: 34, fontSize: 44, lineHeight: 1.5, fontWeight: 700}}>
					<div>A: {fmt(A)} every day</div>
					<div>B: 1, 2, 4, 8 … doubling</div>
				</div>
				{d >= 8 && d <= 16 ? (
					<div style={{marginTop: 30, fontSize: 48, fontWeight: 800, color: colors.bad, opacity: appear(beatFrame, 0.33 * dur)}}>B looks terrible…</div>
				) : null}
				{crossed && !done ? (
					<div style={{marginTop: 30, fontSize: 52, fontWeight: 800, color: topic.accent, transform: `scale(${pop(beatFrame, fps, 0.6 * dur)})`}}>
						Day {crossDay}: B passes A!
					</div>
				) : null}
				{done ? (
					<div style={{marginTop: 30, fontSize: 52, fontWeight: 800, color: colors.good, transform: `scale(${pop(beatFrame, fps, 0.8 * dur)})`}}>
						B wins ✓
					</div>
				) : null}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* PowerWrite: "2 × 2 × 2" blocks slide together into 2³ = 8.          */
/* props.base, props.exp                                               */
/* ------------------------------------------------------------------ */

export const PowerWrite: Visual = ({beat, beatFrame, beats, base = 2, exp = 3}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const B = base as number;
	const E = exp as number;
	const dur = beats[beat].dur;
	const result = Math.pow(B, E);
	const W = 1700;
	const bw = 150;
	const step = 250;
	const topY = 60;
	const x0 = W / 2 - ((E - 1) * step) / 2 - 120;
	const merge = interpolate(beatFrame, [0.3 * dur, 0.42 * dur], [0, 1], clamp);
	const lowX = W / 2 - 160;
	const lowY = 370;
	const block = (x: number, y: number, o: number, key: string, s = 1) => (
		<div
			key={key}
			style={{
				position: 'absolute',
				left: x,
				top: y,
				width: bw,
				height: bw,
				borderRadius: 26,
				background: 'white',
				border: `6px solid ${topic.accent}`,
				boxShadow: `0 10px 0 ${topic.soft}`,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontSize: 110,
				fontWeight: 800,
				color: BLUE,
				opacity: o,
				transform: `scale(${s})`,
			}}
		>
			{B}
		</div>
	);
	const eqTop = appear(beatFrame, 0.22 * dur);
	const expA = appear(beatFrame, 0.36 * dur);
	const expY = interpolate(expA, [0, 1], [topY + bw + 40, lowY - 30]);
	const expX = interpolate(expA, [0, 1], [x0 + (E - 1) * step + bw / 2 - 20, lowX + bw + 8]);
	const eqLow = appear(beatFrame, 0.5 * dur);
	const note = appear(beatFrame, 0.72 * dur);
	return (
		<div style={{position: 'relative', height: '100%'}}>
			{/* top row: B × B × B = result */}
			{Array.from({length: E}).map((_, i) => (
				<React.Fragment key={i}>
					{block(x0 + i * step, topY, 1, `t${i}`, pop(beatFrame, fps, 6 + i * 12))}
					{i < E - 1 ? (
						<div
							style={{
								position: 'absolute',
								left: x0 + i * step + bw,
								width: step - bw,
								top: topY + 30,
								textAlign: 'center',
								fontSize: 80,
								fontWeight: 800,
								opacity: appear(beatFrame, 12 + i * 12),
							}}
						>
							×
						</div>
					) : null}
					<div
						style={{
							position: 'absolute',
							left: x0 + i * step,
							width: bw,
							top: topY + bw + 20,
							textAlign: 'center',
							fontSize: 44,
							fontWeight: 800,
							color: topic.accent,
							opacity: appear(beatFrame, 0.22 * dur + i * 8) * (i === E - 1 ? 1 - expA : 1),
						}}
					>
						{i + 1}
					</div>
				</React.Fragment>
			))}
			<div style={{position: 'absolute', left: x0 + (E - 1) * step + bw + 30, top: topY + 20, fontSize: 96, fontWeight: 800, opacity: eqTop}}>
				= <span style={{color: BLUE}}>{result}</span>
			</div>
			{/* blocks sliding down and merging */}
			{merge > 0 && merge < 1
				? Array.from({length: E}).map((_, i) =>
						block(interpolate(merge, [0, 1], [x0 + i * step, lowX]), interpolate(merge, [0, 1], [topY, lowY]), i === 0 ? 1 : 1 - merge * 0.6, `m${i}`),
					)
				: null}
			{merge >= 1 ? block(lowX, lowY, 1, 'low') : null}
			{/* the power flies up */}
			{expA > 0 ? (
				<div style={{position: 'absolute', left: expX, top: expY, fontSize: interpolate(expA, [0, 1], [44, 76]), fontWeight: 800, color: topic.accent}}>
					{E}
				</div>
			) : null}
			<div style={{position: 'absolute', left: lowX + bw + 70, top: lowY + 14, fontSize: 110, fontWeight: 800, opacity: eqLow}}>
				= <span style={{color: BLUE}}>{result}</span>
			</div>
			{/* note pointing at the power */}
			<div
				style={{
					position: 'absolute',
					left: lowX - 560,
					top: lowY - 30,
					width: 520,
					textAlign: 'right',
					fontSize: 44,
					fontWeight: 700,
					color: topic.accent,
					opacity: note,
				}}
			>
				the power = how many {B}s we multiply →
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* TensZeros: 10¹ … 10⁶; the zeros light up one by one, and a picture  */
/* of the amount (sacks, then a field) shows how big it is.            */
/* props.powers (default [1, 2, 3, 6]), props.at[i] = fraction of the  */
/* beat when row i appears.                                            */
/* ------------------------------------------------------------------ */

export const TensZeros: Visual = ({beat, beatFrame, beats, powers = [1, 2, 3, 6], at = [0.04, 0.16, 0.36, 0.6]}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const P = powers as number[];
	const AT = at as number[];
	const dur = beats[beat].dur;
	const starts = AT.map((a) => a * dur);
	let cur = -1;
	starts.forEach((s, i) => {
		if (beatFrame >= s) cur = i;
	});
	const picP = cur >= 0 ? P[cur] : 1;
	const picA = cur >= 0 ? appear(beatFrame, starts[cur], 14) : 0;
	return (
		<div style={{position: 'relative', height: '100%'}}>
			<div style={{position: 'absolute', left: 30, top: 10}}>
				{P.map((p, i) => {
					if (beatFrame < starts[i]) return null;
					const num = fmt(Math.pow(10, p));
					let zi = 0;
					const now = i === cur;
					return (
						<div
							key={p}
							style={{
								display: 'flex',
								alignItems: 'center',
								height: 130,
								fontSize: 80,
								fontWeight: 800,
								opacity: now ? 1 : 0.55,
								transform: `scale(${pop(beatFrame, fps, starts[i])})`,
								transformOrigin: 'left center',
							}}
						>
							<div style={{width: 200}}>
								<Pow base="10" exp={p} color={colors.ink} />
							</div>
							<div style={{width: 80}}>=</div>
							<div style={{fontFamily: mono, color: BLUE, letterSpacing: 2}}>
								{num.split('').map((ch, k) => {
									if (ch !== '0') return <span key={k}>{ch}</span>;
									const lit = appear(beatFrame, starts[i] + 10 + zi * 7, 5);
									zi++;
									return (
										<span
											key={k}
											style={{
												display: 'inline-block',
												borderRadius: 14,
												background: lit > 0.5 ? topic.soft : 'transparent',
												color: lit > 0.5 ? topic.accent : BLUE,
												transform: `scale(${1 + 0.15 * lit * (1 - appear(beatFrame, starts[i] + 16 + zi * 7, 6))})`,
											}}
										>
											0
										</span>
									);
								})}
							</div>
							<div
								style={{
									marginLeft: 30,
									fontSize: 40,
									fontWeight: 800,
									color: topic.accent,
									opacity: appear(beatFrame, starts[i] + 12 + p * 7),
								}}
							>
								{p} zero{p > 1 ? 's' : ''}
							</div>
						</div>
					);
				})}
			</div>
			{/* picture of the amount */}
			<div style={{position: 'absolute', left: 1060, top: 0, width: 640, height: 500, opacity: picA}}>
				{cur >= 0 ? <TensPicture p={picP} frame={beatFrame - starts[cur]} /> : null}
			</div>
		</div>
	);
};

const TensPicture: React.FC<{p: number; frame: number}> = ({p, frame}) => {
	const topic = useTopic();
	const caption = (txt: string) => (
		<div style={{position: 'absolute', left: 0, right: 0, bottom: 10, textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted}}>{txt}</div>
	);
	if (p === 1)
		return (
			<>
				<div style={{display: 'flex', flexWrap: 'wrap', width: 520, margin: '90px auto 0', gap: 10, justifyContent: 'center'}}>
					{Array.from({length: 10}).map((_, i) => (
						<span key={i} style={{fontSize: 84, opacity: appear(frame, i * 3, 6)}}>
							🌾
						</span>
					))}
				</div>
				{caption('10 sacks')}
			</>
		);
	if (p === 2)
		return (
			<>
				<div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 46px)', gap: 4, width: 496, margin: '20px auto 0'}}>
					{Array.from({length: 100}).map((_, i) => (
						<span key={i} style={{fontSize: 38, lineHeight: '46px', textAlign: 'center', opacity: appear(frame, i * 0.4, 4)}}>
							🌾
						</span>
					))}
				</div>
				{caption('100 sacks')}
			</>
		);
	// 1,000: ten blocks of 100.  1,000,000: a field of 1,000 blocks of 1,000.
	if (p === 3) {
		return (
			<>
				<svg width={640} height={440}>
					{Array.from({length: 10}).map((_, b) => {
						const bx = 20 + (b % 5) * 122;
						const by = 60 + Math.floor(b / 5) * 150;
						const o = appear(frame, b * 3, 6);
						return (
							<g key={b} opacity={o}>
								<rect x={bx} y={by} width={110} height={110} rx={8} fill={topic.soft} stroke={topic.accent} strokeWidth={3} />
								{Array.from({length: 100}).map((_, k) => (
									<circle key={k} cx={bx + 10 + (k % 10) * 10} cy={by + 10 + Math.floor(k / 10) * 10} r={3.4} fill={GRAIN} />
								))}
							</g>
						);
					})}
				</svg>
				{caption('10 blocks of 100 sacks')}
			</>
		);
	}
	const n = Math.min(1000, Math.pow(10, p - 3));
	const per = 40;
	const s = 14;
	return (
		<>
			<svg width={640} height={440}>
				<rect x={0} y={20} width={640} height={420} rx={20} fill="#CFE3B9" />
				{Array.from({length: n}).map((_, k) => {
					const o = interpolate(frame, [k * 0.04, k * 0.04 + 4], [0, 1], clamp);
					return <rect key={k} x={22 + (k % per) * 15} y={40 + Math.floor(k / per) * 15.6} width={s - 2} height={s - 2} rx={2} fill={GRAIN} opacity={o} />;
				})}
			</svg>
			{caption('a field: 1,000 piles of 1,000 sacks')}
		</>
	);
};

/* ------------------------------------------------------------------ */
/* SquarePlots: 5×5, then 10×10, then 20×20 made of four 10×10 blocks. */
/* props.sides (default [5, 10, 20]), props.at[i] = beat fraction.     */
/* ------------------------------------------------------------------ */

export const SquarePlots: Visual = ({beat, beatFrame, beats, sides = [5, 10, 20], at = [0.02, 0.36, 0.56, 0.8]}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const S = sides as number[];
	const AT = (at as number[]).map((a) => a * beats[beat].dur);
	const c = 25;
	const base = 560;
	let x = 60;
	const plots = S.map((s, i) => {
		const size = s * c + (s > 10 ? 6 : 0);
		const px = x;
		x += size + 150;
		return {s, px, size, start: AT[i]};
	});
	const last = plots[plots.length - 1];
	const prev = plots[plots.length - 2];
	return (
		<div style={{position: 'relative', height: '100%'}}>
			<svg width={1700} height={600} style={{position: 'absolute', left: 0, top: 0}}>
				{plots.map(({s, px, size, start}) => {
					if (beatFrame < start - 2) return null;
					const fillLen = s > 10 ? 40 : 30;
					const n = Math.floor(interpolate(beatFrame, [start, start + fillLen], [0, s * s], clamp));
					return (
						<g key={s}>
							<rect x={px - 6} y={base - size - 6} width={size + 12} height={size + 12} rx={8} fill="#8B5E34" />
							{Array.from({length: s * s}).map((_, k) => {
								const r = Math.floor(k / s);
								const col = k % s;
								const off = (v: number) => (s > 10 && v >= 10 ? 6 : 0);
								return (
									<rect
										key={k}
										x={px + col * c + off(col) + 1}
										y={base - size + r * c + off(r) + 1}
										width={c - 2}
										height={c - 2}
										rx={4}
										fill={k < n ? '#5FA35A' : '#C9A77C'}
									/>
								);
							})}
							{s > 10
								? [0, 1, 2, 3].map((q) => (
										<rect
											key={q}
											x={px + (q % 2) * (10 * c + 6)}
											y={base - size + Math.floor(q / 2) * (10 * c + 6)}
											width={10 * c}
											height={10 * c}
											rx={6}
											fill="none"
											stroke={topic.accent}
											strokeWidth={5}
											opacity={appear(beatFrame, AT[S.length] ?? start + 50)}
										/>
									))
								: null}
						</g>
					);
				})}
			</svg>
			{plots.map(({s, px, size, start}) =>
				beatFrame >= start ? (
					<div
						key={s}
						style={{position: 'absolute', left: px + size / 2 - 200, width: 400, top: base + 14, textAlign: 'center', fontSize: 48, fontWeight: 800, opacity: appear(beatFrame, start + 10)}}
					>
						{s} × {s} = <span style={{color: BLUE}}>{s * s}</span>
					</div>
				) : null,
			)}
			{prev && last && beatFrame >= (AT[S.length] ?? 1e9) ? (
				<div
					style={{
						position: 'absolute',
						left: prev.px + prev.size + 10,
						width: 130,
						top: base - prev.size / 2 - 60,
						textAlign: 'center',
						fontSize: 56,
						fontWeight: 900,
						color: topic.accent,
						transform: `scale(${pop(beatFrame, fps, AT[S.length])})`,
					}}
				>
					× 4
					<div style={{fontSize: 70, lineHeight: 0.8}}>→</div>
				</div>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* LoanBars: a debt grows by props.rate each month for props.months.   */
/* One bar per month; the newest value is read out large.              */
/* ------------------------------------------------------------------ */

export const LoanBars: Visual = ({beat, beatFrame, beats, start = 1000, rate = 0.1, months = 12, labelled = [0, 1, 2, 3]}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const S = start as number;
	const M = months as number;
	const L = labelled as number[];
	const dur = beats[beat].dur;
	const vals = Array.from({length: M + 1}).map((_, m) => Math.round(S * Math.pow(1 + (rate as number), m) * 100) / 100);
	const maxV = vals[M];
	const base = 580;
	const maxH = 420;
	const bw = 92;
	const step = 118;
	const x0 = 160;
	const tStart = (m: number) => (0.08 + (m / M) * 0.62) * dur;
	let cur = 0;
	vals.forEach((_, m) => {
		if (beatFrame >= tStart(m)) cur = m;
	});
	const h = (v: number) => (v / maxV) * maxH;
	return (
		<div style={{position: 'relative', height: '100%'}}>
			{/* borrowed line */}
			<div style={{position: 'absolute', left: x0 - 20, width: step * (M + 1) + 20, top: base - h(S), borderTop: `4px dashed ${colors.muted}`, opacity: 0.6}} />
			<div style={{position: 'absolute', left: 0, width: x0 - 30, top: base - h(S) - 26, textAlign: 'right', fontSize: 34, fontWeight: 700, color: colors.muted}}>
				borrowed
			</div>
			{vals.map((v, m) => {
				const g = interpolate(beatFrame, [tStart(m), tStart(m) + 10], [0, 1], clamp);
				if (g <= 0) return null;
				const isLast = m === M;
				return (
					<React.Fragment key={m}>
						<div
							style={{
								position: 'absolute',
								left: x0 + m * step,
								top: base - h(v) * g,
								width: bw,
								height: h(v) * g,
								borderRadius: '12px 12px 0 0',
								background: m === 0 ? '#9AA79F' : colors.bad,
								opacity: m === cur ? 1 : 0.75,
							}}
						/>
						{L.includes(m) || isLast ? (
							<div
								style={{
									position: 'absolute',
									left: x0 + m * step + bw / 2 - 110,
									width: 220,
									top: base - h(v) - 52,
									textAlign: 'center',
									fontSize: isLast ? 44 : 34,
									fontWeight: 800,
									color: BLUE,
									opacity: g,
								}}
							>
								{fmt(v, v % 1 ? 2 : 0)}
							</div>
						) : null}
						<div style={{position: 'absolute', left: x0 + m * step, width: bw, top: base + 8, textAlign: 'center', fontSize: 34, fontWeight: 700, color: colors.muted}}>
							{m}
						</div>
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: x0 - 10, top: base + 8, fontSize: 34, fontWeight: 700, color: colors.muted, transform: 'translateX(-100%)'}}>month</div>
			<div
				style={{
					position: 'absolute',
					left: x0,
					top: 10,
					background: 'white',
					border: `5px solid ${topic.accent}`,
					borderRadius: 24,
					padding: '12px 30px',
					fontSize: 52,
					fontWeight: 800,
					transform: `scale(${pop(beatFrame, fps, 4)})`,
					transformOrigin: 'left top',
				}}
			>
				Month {cur}: <span style={{color: BLUE}}>{fmt(vals[cur], vals[cur] % 1 ? 2 : 0)}</span>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* DoubleChain: start → ×2 → ×2 … in boxes, then "2⁵ = 32 ✓".         */
/* props.start (1), props.times (5)                                    */
/* ------------------------------------------------------------------ */

export const DoubleChain: Visual = ({beat, beatFrame, beats, start = 1, times = 5, item = '🫘'}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = times as number;
	const dur = beats[beat].dur;
	const vals = Array.from({length: T + 1}).map((_, i) => (start as number) * Math.pow(2, i));
	const step = Math.min(270, 1600 / (T + 1));
	const per = (0.6 * dur) / T;
	const doneAt = 0.05 * dur + T * per + 10;
	return (
		<div style={{position: 'relative', height: '100%'}}>
			{vals.map((v, i) => {
				const t0 = 0.05 * dur + i * per;
				const s = pop(beatFrame, fps, t0);
				const cols = v <= 4 ? v : v <= 16 ? 4 : 8;
				return (
					<React.Fragment key={i}>
						<div style={{position: 'absolute', left: 40 + i * step, top: 40, width: 180, textAlign: 'center', transform: `scale(${s})`}}>
							<div
								style={{
									height: 150,
									borderRadius: 26,
									background: 'white',
									border: `5px solid ${i === T ? colors.good : topic.accent}`,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontSize: 90,
									fontWeight: 800,
									color: BLUE,
								}}
							>
								{v}
							</div>
							<div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, ${v > 16 ? 21 : 34}px)`, justifyContent: 'center', marginTop: 16}}>
								{Array.from({length: v}).map((_, k) => (
									<span key={k} style={{fontSize: v > 16 ? 19 : 30, lineHeight: 1.1}}>
										{item as string}
									</span>
								))}
							</div>
						</div>
						{i > 0 ? (
							<div
								style={{position: 'absolute', left: 40 + i * step - (step - 180) - 4, width: step - 180 + 8, top: 72, textAlign: 'center', fontSize: 34, fontWeight: 800, color: topic.accent, opacity: appear(beatFrame, t0 - 6)}}
							>
								×2
								<div style={{fontSize: 40, lineHeight: 0.6}}>→</div>
							</div>
						) : null}
					</React.Fragment>
				);
			})}
			<div
				style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontSize: 90, fontWeight: 800, color: colors.good, transform: `scale(${pop(beatFrame, fps, doneAt)})`}}
			>
				<Pow base="2" exp={T} /> = {vals[T]} ✓
			</div>
		</div>
	);
};

export const visuals = {DoublingGrains, PayRace, PowerWrite, TensZeros, SquarePlots, LoanBars, DoubleChain};
