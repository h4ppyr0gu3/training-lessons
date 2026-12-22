import React from 'react';
import {Easing, interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual, VisualProps} from '../registry';
import {SheetGrid} from './0-06';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const BLUE = '#1F5FA8';

/** Frame (inside the beat) at which fraction `f` of the narration is being spoken. */
const cue = (beats: VisualProps['beats'], beat: number, f: number) => 6 + f * Math.max(1, beats[beat].dur - 18);

/* ------------------------------------------------------------------ */
/* NumberLine: lo..hi with ticks every `step`. A pin drops onto v,     */
/* arrows show the steps to each end, then the pin snaps to the nearer */
/* end (ties go up). All times are beat frames.                        */
/* ------------------------------------------------------------------ */

type LineCfg = {
	lo: number;
	hi: number;
	v: number;
	step?: number;
	dec?: number;
	endDec?: number;
	drop?: number;
	arrows?: [number, number] | null;
	rule?: number;
	snap?: number;
};

const NumberLine: React.FC<{
	cfg: LineCfg;
	beatFrame: number;
	at: (f: number) => number;
	x0?: number;
	x1?: number;
	y?: number;
	big?: boolean;
}> = ({cfg, beatFrame, at, x0 = 150, x1 = 1550, y = 260, big = true}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const step = cfg.step ?? 1;
	const dec = cfg.dec ?? 0;
	const n = Math.round((cfg.hi - cfg.lo) / step);
	const X = (val: number) => x0 + ((val - cfg.lo) / (cfg.hi - cfg.lo)) * (x1 - x0);
	const dLo = Math.round((cfg.v - cfg.lo) / step);
	const dHi = n - dLo;
	const target = dHi <= dLo ? cfg.hi : cfg.lo;
	const fmt = (val: number) => val.toFixed(dec);
	const fmtEnd = (val: number) => val.toFixed(cfg.endDec ?? dec);
	const drop = spring({frame: beatFrame - at(cfg.drop ?? 0), fps, config: {damping: 14}});
	const snapT = cfg.snap !== undefined ? spring({frame: beatFrame - at(cfg.snap), fps, config: {damping: 15, stiffness: 120}}) : 0;
	const px = interpolate(snapT, [0, 1], [X(cfg.v), X(target)]);
	const py = interpolate(drop, [0, 1], [y - 300, y]);
	const snapped = snapT > 0.5;
	const endFont = big ? 72 : 52;
	const arrow = (from: number, to: number, label: string, near: boolean, t: number, row: number) => {
		const a = interpolate(beatFrame, [t, t + 14], [0, 1], clamp);
		if (a <= 0) return null;
		const left = Math.min(X(from), X(to));
		const w = Math.abs(X(to) - X(from)) * a;
		const goingRight = to > from;
		const col = near ? colors.good : colors.muted;
		const ay = y + 130 + row * 0;
		return (
			<>
				<div
					style={{
						position: 'absolute',
						left: goingRight ? left : X(from) - w,
						top: ay,
						width: w,
						height: 8,
						background: col,
						borderRadius: 4,
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: goingRight ? X(from) + w - 18 : X(from) - w - 2,
						top: ay - 11,
						width: 0,
						height: 0,
						borderTop: '15px solid transparent',
						borderBottom: '15px solid transparent',
						[goingRight ? 'borderLeft' : 'borderRight']: `22px solid ${col}`,
						opacity: a > 0.95 ? 1 : 0,
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: (X(from) + X(to)) / 2 - 150,
						width: 300,
						top: ay + 18,
						textAlign: 'center',
						fontSize: 48,
						fontWeight: 800,
						color: col,
						opacity: a,
					}}
				>
					{label}
				</div>
			</>
		);
	};
	const [aHi, aLo] = cfg.arrows ?? [-1, -1];
	const tie = dHi === dLo;
	return (
		<>
			{/* line */}
			<div style={{position: 'absolute', left: x0 - 20, top: y - 4, width: x1 - x0 + 40, height: 8, background: colors.ink, borderRadius: 4}} />
			{Array.from({length: n + 1}).map((_, k) => {
				const val = cfg.lo + k * step;
				const end = k === 0 || k === n;
				const mid = k * 2 === n;
				return (
					<React.Fragment key={k}>
						<div
							style={{
								position: 'absolute',
								left: X(val) - (end ? 4 : 2),
								top: y - (end ? 30 : mid ? 22 : 14),
								width: end ? 8 : 4,
								height: end ? 60 : mid ? 44 : 28,
								background: colors.ink,
							}}
						/>
						{end || (big && dec === 0) ? (
							<div
								style={{
									position: 'absolute',
									left: X(val) - 120,
									width: 240,
									top: end ? y + 36 : y - 70,
									textAlign: 'center',
									fontSize: end ? endFont : 34,
									fontWeight: end ? 800 : 600,
									color: end ? (snapped && val === target ? colors.good : BLUE) : colors.muted,
								}}
							>
								{fmtEnd(val)}
							</div>
						) : null}
					</React.Fragment>
				);
			})}
			{cfg.arrows ? arrow(cfg.v, cfg.hi, `${dHi} step${dHi === 1 ? '' : 's'}`, tie ? false : dHi < dLo, at(aHi), 0) : null}
			{cfg.arrows ? arrow(cfg.v, cfg.lo, `${dLo} step${dLo === 1 ? '' : 's'}`, tie ? false : dLo < dHi, at(aLo), 0) : null}
			{/* the pin */}
			<div style={{position: 'absolute', left: px - 100, top: py, width: 200, textAlign: 'center', opacity: drop > 0.02 ? 1 : 0, transform: 'translateY(-100%)'}}>
				<div
					style={{
						display: 'inline-block',
						fontSize: big ? 56 : 44,
						fontWeight: 800,
						color: 'white',
						background: snapped ? colors.good : topic.accent,
						borderRadius: 18,
						padding: '2px 18px',
					}}
				>
					{fmt(cfg.v)}
				</div>
				<div
					style={{
						margin: '0 auto',
						width: 0,
						height: 0,
						borderLeft: '18px solid transparent',
						borderRight: '18px solid transparent',
						borderTop: `26px solid ${snapped ? colors.good : topic.accent}`,
					}}
				/>
				<div style={{margin: '0 auto', width: 6, height: big ? 96 : 56, background: snapped ? colors.good : topic.accent}} />
				<div style={{margin: '0 auto -20px', width: 30, height: 30, borderRadius: 15, background: snapped ? colors.good : topic.accent, border: '5px solid white'}} />
			</div>
			{cfg.snap !== undefined && big ? (
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: y + 250,
						textAlign: 'center',
						fontSize: big ? 84 : 60,
						fontWeight: 800,
						color: BLUE,
						opacity: appear(beatFrame, at(cfg.snap) + 8, 12),
						transform: `scale(${0.9 + 0.1 * pop(beatFrame, fps, at(cfg.snap) + 8)})`,
					}}
				>
					{fmt(cfg.v)} → <span style={{color: colors.good}}>{fmtEnd(target)}</span>
				</div>
			) : null}
		</>
	);
};

/** RoundingLine: one NumberLine per beat (props.lines[beat]); cue times are fractions of the narration. */
export const RoundingLine: Visual = ({beat, beatFrame, beats, lines = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const L = lines as LineCfg[];
	const cfg = L[beat] ?? L[0];
	const at = (f: number) => cue(beats, beat, f);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<NumberLine cfg={cfg} beatFrame={beatFrame} at={at} y={220} />
			{cfg.rule !== undefined ? (
				<div
					style={{
						position: 'absolute',
						left: '50%',
						top: 575,
						marginLeft: -330,
						width: 660,
						textAlign: 'center',
						fontSize: 50,
						fontWeight: 800,
						color: 'white',
						background: topic.accent,
						borderRadius: 20,
						padding: '8px 30px',
						transform: `scale(${pop(beatFrame, fps, at(cfg.rule))})`,
					}}
				>
					Rule: 5 and above → up
				</div>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* JobDecides: "up" = lorry trips for 50 sacks (12 per trip),          */
/*             "down" = cement bags you can afford (1,000 / 300).      */
/* ------------------------------------------------------------------ */

const CementBag: React.FC<{x: number; y: number; ghost?: boolean; s?: number}> = ({x, y, ghost, s = 1}) => (
	<div
		style={{
			position: 'absolute',
			left: x - 90,
			top: y,
			width: 180,
			height: 220,
			borderRadius: 24,
			background: ghost ? 'transparent' : '#B9BCB8',
			border: `6px ${ghost ? 'dashed' : 'solid'} ${ghost ? colors.bad : '#8E928D'}`,
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'center',
			justifyContent: 'center',
			transform: `scale(${s})`,
			opacity: ghost ? 0.85 : 1,
		}}
	>
		<div style={{fontSize: 30, fontWeight: 800, letterSpacing: 2, color: ghost ? colors.bad : '#4B504C'}}>CEMENT</div>
		<div style={{fontSize: 52, fontWeight: 800, color: ghost ? colors.bad : BLUE}}>300</div>
	</div>
);

export const JobDecides: Visual = ({beat, beatFrame, beats, modes = ['up', 'down']}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = (f: number) => cue(beats, beat, f);
	const mode = (modes as string[])[beat] ?? 'up';
	const bigLine = (from: string, dir: 'up' | 'down', to: string, t: number) => {
		const a = appear(beatFrame, t, 12);
		const arrowY = interpolate(beatFrame, [t + 6, t + 26], [dir === 'up' ? 20 : -20, 0], clamp);
		return (
			<div style={{position: 'absolute', left: 0, right: 0, top: 500, textAlign: 'center', fontSize: 90, fontWeight: 800, opacity: a}}>
				<span style={{color: BLUE}}>{from}</span>
				<span style={{display: 'inline-block', margin: '0 30px', color: dir === 'up' ? colors.good : topic.accent, transform: `translateY(${arrowY}px)`}}>
					{dir === 'up' ? '⬆' : '⬇'}
				</span>
				<span style={{color: colors.good}}>{to}</span>
			</div>
		);
	};
	if (mode === 'up') {
		const trips = [12, 12, 12, 12, 2];
		const tx = (i: number) => 190 + i * 330;
		return (
			<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
				<div style={{position: 'absolute', left: 0, top: 0, fontSize: 64, fontWeight: 800, opacity: appear(beatFrame, c(0.15))}}>
					<span style={{color: BLUE}}>50</span> sacks ÷ <span style={{color: BLUE}}>12</span> per lorry
				</div>
				<div style={{position: 'absolute', right: 0, top: 0, fontSize: 64, fontWeight: 800, color: BLUE, opacity: appear(beatFrame, c(0.35))}}>
					= 4.17 trips
				</div>
				{trips.map((load, i) => {
					const last = i === trips.length - 1;
					const t = last ? c(0.58) : c(0.22) + i * 8;
					const s = pop(beatFrame, fps, t);
					return (
						<div key={i} style={{position: 'absolute', left: tx(i) - 150, top: 140, width: 300, textAlign: 'center', transform: `scale(${s})`}}>
							<div style={{fontSize: 130, transform: 'scaleX(-1)', lineHeight: 1}}>🚚</div>
							<div
								style={{
									display: 'inline-block',
									marginTop: 8,
									fontSize: 44,
									fontWeight: 800,
									color: 'white',
									background: last ? topic.accent : colors.good,
									borderRadius: 14,
									padding: '2px 18px',
								}}
							>
								trip {i + 1}: {load}
							</div>
						</div>
					);
				})}
				{/* the two sacks waiting before trip 5 arrives */}
				<div
					style={{
						position: 'absolute',
						left: tx(4) - 150,
						top: 180,
						width: 300,
						textAlign: 'center',
						opacity: appear(beatFrame, c(0.3)) * (1 - appear(beatFrame, c(0.58) - 6, 8)),
					}}
				>
					<div style={{fontSize: 80}}>🌾🌾</div>
					<div style={{fontSize: 40, fontWeight: 800, color: colors.bad}}>left behind?</div>
				</div>
				{bigLine('4.17', 'up', '5 trips', c(0.62))}
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: 400,
						textAlign: 'center',
						opacity: appear(beatFrame, c(0.81)),
					}}
				>
					<span style={{fontSize: 48, fontWeight: 800, color: 'white', background: colors.good, borderRadius: 18, padding: '4px 26px'}}>
						Round up when you would be short
					</span>
				</div>
			</div>
		);
	}
	// down: cement
	const bx = (i: number) => 560 + i * 280;
	const totals = ['300', '600', '900', '1,200'];
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 20, width: 320, textAlign: 'center', opacity: appear(beatFrame, 2)}}>
				<div style={{fontSize: 120}}>💰</div>
				<div style={{fontSize: 70, fontWeight: 800, color: BLUE}}>1,000</div>
			</div>
			<div style={{position: 'absolute', right: 0, top: 0, fontSize: 60, fontWeight: 800, color: BLUE, opacity: appear(beatFrame, c(0.37))}}>
				1,000 ÷ 300 = 3.33
			</div>
			{[0, 1, 2, 3].map((i) => {
				const ghost = i === 3;
				const t = ghost ? c(0.66) : c(0.15) + i * 10;
				const s = pop(beatFrame, fps, t);
				return (
					<React.Fragment key={i}>
						<CementBag x={bx(i)} y={80} ghost={ghost} s={s} />
						<div
							style={{
								position: 'absolute',
								left: bx(i) - 100,
								width: 200,
								top: 312,
								textAlign: 'center',
								fontSize: 44,
								fontWeight: 800,
								color: ghost ? colors.bad : colors.muted,
								opacity: appear(beatFrame, t + 6, 8),
							}}
						>
							{ghost ? '1,200 ✗' : totals[i]}
						</div>
					</React.Fragment>
				);
			})}
			<div
				style={{
					position: 'absolute',
					left: bx(3) - 50,
					top: 120,
					fontSize: 120,
					fontWeight: 800,
					color: colors.bad,
					transform: `scale(${pop(beatFrame, fps, c(0.81))})`,
				}}
			>
				✗
			</div>
			{bigLine('3.33', 'down', '3 bags', c(0.66))}
			<div style={{position: 'absolute', left: 0, right: 0, top: 395, textAlign: 'center', opacity: appear(beatFrame, c(0.81))}}>
				<span style={{fontSize: 48, fontWeight: 800, color: 'white', background: topic.accent, borderRadius: 18, padding: '4px 26px'}}>
					You cannot buy part of a bag
				</span>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* MoneyRound: big digits of a money amount (props.value "70.368").   */
/* beat 0: the places are labelled, the 3rd place is circled.          */
/* beat 1: the 2nd place goes up, the 3rd drops away; a short number   */
/* line snaps to the result and a Calc cell shows =ROUND(value,2).     */
/* ------------------------------------------------------------------ */

export const MoneyRound: Visual = ({beat, beatFrame, beats, value = '70.368', result = '70.37'}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = (f: number) => cue(beats, beat, f);
	const V = value as string;
	const Rz = result as string;
	const chars = V.split('');
	const point = V.indexOf('.');
	const place = (i: number) => (i > point ? i - point : 0);
	const DW = 112;
	const startX = 850 - (chars.length * DW) / 2;
	// beat-0 timings
	const placesAt = beat === 0 ? c(0.05) : -100;
	const notMoneyAt = beat === 0 ? c(0.31) : -100;
	const circleAt = beat === 0 ? c(0.7) : -100;
	// beat-1 timings
	const upAt = beat === 1 ? c(0.12) : Infinity;
	const flip = beat === 1 ? spring({frame: beatFrame - c(0.3), fps, config: {damping: 14}}) : 0;
	const dropT = beat === 1 ? interpolate(beatFrame, [c(0.35), c(0.35) + 20], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)}) : 0;
	const resultA = beat === 1 ? appear(beatFrame, c(0.6), 12) : 0;
	const ringA = appear(beatFrame, circleAt, 10);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{chars.map((ch, i) => {
				const p = place(i);
				const isSecond = p === 2;
				const isThird = p === 3;
				let shown = ch;
				let col: string = BLUE;
				let ty = 0;
				let op = 1;
				if (isSecond && flip > 0.5) {
					shown = Rz[i];
					col = colors.good;
				}
				if (isThird) {
					ty = dropT * 160;
					op = 1 - dropT;
					col = topic.accent;
				}
				const sc = isSecond && beat === 1 ? 1 + 0.25 * Math.sin(Math.min(1, flip) * Math.PI) : 1;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: startX + i * DW,
							top: 20 + ty,
							width: DW,
							textAlign: 'center',
							fontFamily: mono,
							fontSize: 170,
							fontWeight: 700,
							color: ch === '.' ? colors.ink : col,
							opacity: op,
							transform: `scale(${sc})`,
							lineHeight: 1,
						}}
					>
						{shown}
					</div>
				);
			})}
			{/* place labels */}
			{chars.map((_, i) => {
				const p = place(i);
				if (!p) return null;
				const a = appear(beatFrame, placesAt + (p - 1) * 6, 10) * (p === 3 ? 1 - dropT : 1);
				return (
					<div
						key={`p${i}`}
						style={{
							position: 'absolute',
							left: startX + i * DW,
							width: DW,
							top: 205,
							textAlign: 'center',
							fontSize: 36,
							fontWeight: 800,
							color: p === 3 ? topic.accent : colors.good,
							opacity: a,
						}}
					>
						{['', '1st', '2nd', '3rd'][p]}
					</div>
				);
			})}
			{/* bracket over the 2 money places */}
			<div
				style={{
					position: 'absolute',
					left: startX + (point + 1) * DW + 6,
					width: DW * 2 - 12,
					top: 252,
					height: 14,
					borderBottom: `6px solid ${colors.good}`,
					borderLeft: `6px solid ${colors.good}`,
					borderRight: `6px solid ${colors.good}`,
					borderRadius: '0 0 10px 10px',
					opacity: appear(beatFrame, placesAt + 10, 10),
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: startX + (point + 1) * DW - 60,
					width: DW * 2 + 120,
					top: 274,
					textAlign: 'center',
					fontSize: 40,
					fontWeight: 800,
					color: colors.good,
					opacity: appear(beatFrame, placesAt + 14, 10),
				}}
			>
				money: 2 places
			</div>
			{/* ring round the 3rd place */}
			{(() => {
				const i = point + 3;
				return (
					<div
						style={{
							position: 'absolute',
							left: startX + i * DW - 2,
							top: 10 + dropT * 160,
							width: DW + 4,
							height: 190,
							borderRadius: 70,
							border: `8px solid ${topic.accent}`,
							opacity: ringA * (1 - dropT),
							transform: `scale(${0.8 + 0.2 * ringA})`,
						}}
					/>
				);
			})()}
			{beat === 0 ? (
				<>
					<div
						style={{
							position: 'absolute',
							left: startX + (point + 3) * DW + DW + 40,
							top: 60,
							fontSize: 48,
							fontWeight: 800,
							color: colors.bad,
							opacity: appear(beatFrame, notMoneyAt) * (1 - appear(beatFrame, circleAt - 4, 8)),
						}}
					>
						✗ not real money
					</div>
					<div
						style={{
							position: 'absolute',
							left: 0,
							right: 0,
							top: 380,
							textAlign: 'center',
							fontSize: 72,
							fontWeight: 800,
							opacity: appear(beatFrame, circleAt, 12),
						}}
					>
						Look at the 3rd place: <span style={{color: topic.accent}}>{V[point + 3]}</span>
					</div>
				</>
			) : (
				<>
					{/* the up arrow over the 2nd place */}
					<div
						style={{
							position: 'absolute',
							left: startX + (point + 2) * DW,
							width: DW,
							top: -40,
							textAlign: 'center',
							fontSize: 60,
							color: colors.good,
							opacity: appear(beatFrame, upAt, 8) * (1 - resultA),
							transform: `translateY(${-Math.abs(Math.sin(beatFrame / 6)) * 10}px)`,
						}}
					>
						⬆
					</div>
					<div
						style={{
							position: 'absolute',
							left: startX + (point + 3) * DW + DW + 30,
							top: 60,
							fontSize: 48,
							fontWeight: 800,
							color: topic.accent,
							opacity: appear(beatFrame, upAt, 10) * (1 - dropT),
						}}
					>
						{V[point + 3]} is 5 or more
					</div>
					{/* short number line */}
					<div style={{position: 'absolute', left: 0, top: 340, width: 860, height: 320}}>
						<NumberLine
							cfg={{lo: Number(V.slice(0, point + 3)), hi: Number(Rz), v: Number(V), step: 0.001, dec: 3, endDec: 2, drop: -1, snap: 0.42}}
							beatFrame={beatFrame}
							at={c}
							x0={110}
							x1={760}
							y={170}
							big={false}
						/>
					</div>
					<div style={{position: 'absolute', left: 880, top: 350, width: 820, height: 300, opacity: appear(beatFrame, c(0.45), 10)}}>
						<SheetGrid
							beat={beat}
							beatFrame={beatFrame}
							beats={beats}
							cols={['A', 'B']}
							rows={1}
							colWidth={440}
							scale={0.8}
							steps={[{cell: 'A1', input: `=ROUND(${V},2)`, value: Rz, tone: 'good', beat: 1, at: 0.45}]}
						/>
					</div>
				</>
			)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* FloatSurprise: Python shows 0.1 + 0.2 → 0.30000000000000004; the     */
/* last 4 is circled and magnified. beat 1: rounded for showing.       */
/* ------------------------------------------------------------------ */

export const FloatSurprise: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = (f: number) => cue(beats, beat, f);
	const cmd = '0.1 + 0.2';
	const out = '0.30000000000000004';
	const typeAt = beat === 0 ? c(0.39) : -1000;
	const typed = Math.floor(interpolate(beatFrame, [typeAt, typeAt + cmd.length * 2.5], [0, cmd.length], clamp));
	const outAt = beat === 0 ? c(0.62) : -1000;
	const ringAt = beat === 0 ? c(0.78) : -1000;
	const showOut = beatFrame >= outAt;
	const ringA = appear(beatFrame, ringAt, 10);
	const caret = beat === 0 && beatFrame < outAt && Math.floor(beatFrame / 8) % 2 === 0;
	const ch = 36.8; // mono char width at 66px (measured)
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{beat === 0 ? (
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: 0,
						textAlign: 'center',
						fontSize: 52,
						fontWeight: 800,
						color: topic.accent,
						opacity: appear(beatFrame, c(0.08)) * (1 - appear(beatFrame, c(0.39) - 6, 8)) ,
					}}
				>
					Computers cannot store some decimals exactly
				</div>
			) : null}
			<div
				style={{
					position: 'absolute',
					left: 150,
					top: 80,
					width: 1400,
					background: '#1E2420',
					borderRadius: 24,
					overflow: 'hidden',
					opacity: beat === 0 ? appear(beatFrame, c(0.3), 10) : 1,
				}}
			>
				<div style={{display: 'flex', gap: 12, padding: '16px 24px', background: '#2C3430', alignItems: 'center'}}>
					{['#E5534B', '#E2B93B', '#57AB5A'].map((cc) => (
						<div key={cc} style={{width: 20, height: 20, borderRadius: 10, background: cc}} />
					))}
					<div style={{color: '#AEB8B1', fontSize: 28, marginLeft: 16, fontFamily: mono}}>Python</div>
				</div>
				<div style={{padding: '24px 40px 34px', fontFamily: mono, fontSize: 66, lineHeight: 1.45, height: 230}}>
					<div style={{color: '#E8EDE9'}}>
						<span style={{color: '#7FD18B'}}>{'>>>'} </span>
						{cmd.slice(0, typed)}
						{caret ? <span style={{background: '#E8EDE9', color: '#1E2420'}}> </span> : null}
					</div>
					{showOut ? (
						<div style={{color: '#8EC5FF', position: 'relative', display: 'inline-block'}}>
							{out.slice(0, -1)}
							<span style={{color: ringA > 0 ? '#FFB38A' : '#8EC5FF'}}>{out.slice(-1)}</span>
							<div
								style={{
									position: 'absolute',
									left: (out.length - 1) * ch - 16,
									top: -4,
									width: ch + 32,
									height: 100,
									borderRadius: 50,
									border: `6px solid #FF8A65`,
									opacity: ringA,
									transform: `scale(${0.7 + 0.3 * ringA})`,
								}}
							/>
						</div>
					) : null}
				</div>
			</div>
			{/* magnifier bubble */}
			{(() => {
				const s = beat === 0 ? pop(beatFrame, fps, ringAt + 8) : 1;
				return (
					<div
						style={{
							position: 'absolute',
							left: 900,
							top: 175,
							width: 380,
							display: 'flex',
							alignItems: 'center',
							gap: 20,
							transform: `scale(${s})`,
							transformOrigin: '0% 50%',
							opacity: s > 0.02 ? 1 : 0,
						}}
					>
						<div
							style={{
								width: 170,
								height: 170,
								borderRadius: 85,
								background: 'white',
								border: `10px solid ${topic.accent}`,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontSize: 120,
								fontWeight: 800,
								fontFamily: mono,
								color: topic.accent,
								flexShrink: 0,
							}}
						>
							4
						</div>
					</div>
				);
			})()}
			<div
				style={{
					position: 'absolute',
					left: 150,
					top: 400,
					fontSize: 56,
					fontWeight: 800,
					color: colors.ink,
					opacity: beat === 0 ? appear(beatFrame, ringAt + 12, 12) : 1,
				}}
			>
				a tiny bit more than <span style={{color: BLUE}}>0.3</span>
			</div>
			{beat === 1 ? (
				<div
					style={{
						position: 'absolute',
						left: 150,
						top: 500,
						fontSize: 60,
						fontWeight: 800,
						opacity: appear(beatFrame, c(0.15), 12),
						transform: `translateY(${(1 - appear(beatFrame, c(0.15), 12)) * 20}px)`,
					}}
				>
					Money: round to 2 places → <span style={{color: colors.good}}>0.30 ✓</span>
				</div>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* LaptopShare: `learners` share laptops, `per` at each. The last few  */
/* learners have no laptop until we round up.                           */
/* ------------------------------------------------------------------ */

export const LaptopShare: Visual = ({beat, beatFrame, beats, learners = 30, per = 4}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = (f: number) => cue(beats, beat, f);
	const N = learners as number;
	const P = per as number;
	const full = Math.floor(N / P);
	const rest = N % P;
	const need = full + (rest ? 1 : 0);
	const colW = 1700 / need;
	const faces = ['🧑🏾', '👩🏿', '👨🏾', '👩🏾', '🧑🏿', '👨🏿'];
	const extraAt = c(0.75);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{Array.from({length: need}).map((_, k) => {
				const isExtra = k === need - 1 && rest > 0;
				const x = colW * k + colW / 2;
				const t = isExtra ? extraAt : c(0.0) + k * 5;
				const s = pop(beatFrame, fps, t);
				const kids = isExtra ? rest : P;
				const waiting = isExtra && beatFrame >= c(0.4) && beatFrame < extraAt;
				return (
					<React.Fragment key={k}>
						<div
							style={{
								position: 'absolute',
								left: x - colW / 2 + 8,
								width: colW - 16,
								top: 20,
								height: 340,
								borderRadius: 26,
								border: `4px solid ${isExtra ? (s > 0.5 ? colors.good : colors.bad) : colors.line}`,
								borderStyle: isExtra && s <= 0.5 ? 'dashed' : 'solid',
								background: isExtra && s > 0.5 ? '#E3F3EA' : 'rgba(255,255,255,0.5)',
								opacity: isExtra ? appear(beatFrame, c(0.4), 10) : appear(beatFrame, c(0.0) + k * 5, 10),
							}}
						/>
						<div style={{position: 'absolute', left: x - 50, top: 40, fontSize: 90, transform: `scale(${s})`}}>💻</div>
						{Array.from({length: kids}).map((__, j) => {
							const a = isExtra ? appear(beatFrame, c(0.4) + j * 4, 8) : appear(beatFrame, c(0.04) + k * 5 + j * 2, 8);
							const col = j % 2;
							const row = Math.floor(j / 2);
							return (
								<div
									key={j}
									style={{
										position: 'absolute',
										left: x - 66 + col * 70,
										top: 170 + row * 80,
										fontSize: 62,
										opacity: a,
										transform: waiting ? `translateY(${Math.sin(beatFrame / 4 + j) * 4}px)` : undefined,
									}}
								>
									{faces[(k * P + j) % faces.length]}
								</div>
							);
						})}
						<div
							style={{
								position: 'absolute',
								left: x - 60,
								width: 120,
								top: 370,
								textAlign: 'center',
								fontSize: 44,
								fontWeight: 800,
								color: isExtra ? (s > 0.5 ? colors.good : colors.bad) : BLUE,
								opacity: isExtra ? appear(beatFrame, c(0.4)) : appear(beatFrame, c(0.0) + k * 5),
							}}
						>
							{isExtra && s <= 0.5 ? '?' : k + 1}
						</div>
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontSize: 80, fontWeight: 800}}>
				<span style={{color: BLUE, opacity: appear(beatFrame, c(0.05))}}>
					{N} ÷ {P} = {N / P}
				</span>
				<span style={{opacity: appear(beatFrame, extraAt)}}>
					{' '}
					→ <span style={{color: topic.accent}}>UP</span> → <span style={{color: colors.good}}>{need} laptops ✓</span>
				</span>
			</div>
		</div>
	);
};

export const visuals = {RoundingLine, JobDecides, MoneyRound, FloatSurprise, LaptopShare};
