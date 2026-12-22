import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop} from '../../theme';
import type {Visual} from '../registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const BLUE = '#1F5FA8';
const fmt = (n: number) => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('en-US');

/* ------------------------------------------------------------------ */
/* MoneyLine: a number line with 0 in the middle and a walking figure.  */
/* Earning walks right (green), owing/spending walks left (red).        */
/* props: min, max, step (tick spacing), and per beat walks[beat] = {   */
/*   start, arrows?: true, moves: [{by, icon, label, at}],              */
/*   result?: {text, tag, tone: "good"|"bad", at}, eq?: {text, at} }    */
/* `at` values are fractions of the beat.                               */
/* ------------------------------------------------------------------ */

type Move = {by: number; icon?: string; label?: string; at: number};
type Walk = {
	start: number;
	arrows?: boolean;
	moves?: Move[];
	result?: {text: string; tag?: string; tone?: 'good' | 'bad'; at: number};
	startTag?: string;
	eq?: {text: string; at: number};
};

const FIG = '🚶🏾';

export const MoneyLine: Visual = ({beat, beatFrame, beats, min = -500, max = 500, step = 100, walks = []}) => {
	const {fps} = useVideoConfig();
	const W = (walks as Walk[])[beat] ?? {start: 0};
	const D = beats[beat].dur;
	const lo = min as number;
	const hi = max as number;
	const st = step as number;
	const X0 = 110;
	const X1 = 1590;
	const LY = 330;
	const px = (v: number) => X0 + ((v - lo) / (hi - lo)) * (X1 - X0);
	const stepFrames = 13; // frames per tick walked

	// where is the figure now?
	let pos = W.start;
	let moving = 0; // direction of the current move
	const segs: {a: number; b: number; good: boolean}[] = [];
	const flashes: number[] = [];
	(W.moves ?? []).forEach((m) => {
		const t0 = m.at * D;
		const len = (Math.abs(m.by) / st) * stepFrames;
		const a = pos;
		const b = pos + m.by;
		const p = interpolate(beatFrame, [t0, t0 + len], [0, 1], clamp);
		if (a * b < 0) flashes.push(t0 + (Math.abs(a) / Math.abs(m.by)) * len);
		if (beatFrame >= t0) {
			const cur = a + m.by * p;
			segs.push({a, b: cur, good: m.by > 0});
			if (p > 0 && p < 1) moving = Math.sign(m.by);
			pos = cur;
		}
		if (beatFrame < t0) return;
	});
	// recompute final pos for moves not started yet: pos already only advanced for started ones

	const ticks: number[] = [];
	for (let v = lo; v <= hi; v += st) ticks.push(v);
	const bob = moving ? -Math.abs(Math.sin(beatFrame / 3.2)) * 14 : 0;

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* below-zero shading */}
			<div style={{position: 'absolute', left: X0 - 20, width: px(0) - X0 + 20, top: LY - 18, height: 36, background: '#FBE0DC', borderRadius: 18}} />
			<div style={{position: 'absolute', left: px(0), width: X1 - px(0) + 20, top: LY - 18, height: 36, background: '#E3F3EA', borderRadius: 18}} />
			{/* line */}
			<div style={{position: 'absolute', left: X0 - 20, width: X1 - X0 + 40, top: LY - 4, height: 8, background: colors.ink, borderRadius: 4}} />
			{ticks.map((v) => (
				<React.Fragment key={v}>
					<div style={{position: 'absolute', left: px(v) - (v === 0 ? 4 : 2), top: LY - (v === 0 ? 34 : 22), width: v === 0 ? 8 : 4, height: v === 0 ? 68 : 44, background: colors.ink}} />
					<div
						style={{
							position: 'absolute',
							left: px(v) - 80,
							width: 160,
							top: LY + 40,
							textAlign: 'center',
							fontSize: v === 0 ? 46 : 36,
							fontWeight: 800,
							color: v === 0 ? colors.ink : BLUE,
						}}
					>
						{fmt(v)}
					</div>
				</React.Fragment>
			))}
			{/* walked path */}
			{segs.map((s, i) => {
				const l = Math.min(px(s.a), px(s.b));
				const w = Math.abs(px(s.b) - px(s.a));
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: l,
							width: w,
							top: LY - 12 + (s.good ? -14 : 14) * (i % 2 === 0 ? 1 : 1),
							height: 16,
							borderRadius: 8,
							background: s.good ? colors.good : colors.bad,
							opacity: 0.85,
						}}
					/>
				);
			})}
			{/* crossing zero flash */}
			{flashes.map((t, i) => {
				const o = interpolate(beatFrame, [t, t + 4, t + 22], [0, 1, 0], clamp);
				const sc = interpolate(beatFrame, [t, t + 22], [0.4, 1.6], clamp);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: px(0) - 70,
							top: LY - 70,
							width: 140,
							height: 140,
							borderRadius: 70,
							border: `10px solid #F2B705`,
							opacity: o,
							transform: `scale(${sc})`,
						}}
					/>
				);
			})}
			{/* arrows */}
			{W.arrows ? (
				<>
					<div style={{position: 'absolute', left: px(0) + 20, top: LY + 110, width: X1 - px(0) - 20, opacity: appear(beatFrame, 0.5 * D), transform: `translateX(${(1 - appear(beatFrame, 0.5 * D)) * -40}px)`}}>
						<Arrow dir={1} color={colors.good} label="earn" />
					</div>
					<div style={{position: 'absolute', left: X0, top: LY + 110, width: px(0) - X0 - 20, opacity: appear(beatFrame, 0.7 * D), transform: `translateX(${(1 - appear(beatFrame, 0.7 * D)) * 40}px)`}}>
						<Arrow dir={-1} color={colors.bad} label="spend · owe" />
					</div>
					<div
						style={{
							position: 'absolute',
							left: px(0) - 450,
							width: 900,
							top: 30,
							textAlign: 'center',
							fontSize: 44,
							fontWeight: 800,
							color: colors.ink,
							opacity: appear(beatFrame, 0.15 * D),
						}}
					>
						0 = have nothing, owe nothing
					</div>
				</>
			) : null}
			{/* move labels */}
			{(W.moves ?? []).map((m, i) => {
				const t0 = m.at * D;
				if (beatFrame < t0 - 6) return null;
				const later = (W.moves ?? [])[i + 1];
				const endAt = later ? later.at * D : W.result ? W.result.at * D : Infinity;
				const fade = interpolate(beatFrame, [endAt - 8, endAt + 2], [1, 0], clamp);
				let from = W.start;
				for (let j = 0; j < i; j++) from += (W.moves ?? [])[j].by;
				const mid = px(from + m.by / 2);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: mid - 200,
							width: 400,
							top: 80,
							textAlign: 'center',
							fontSize: 46,
							fontWeight: 800,
							color: m.by > 0 ? colors.good : colors.bad,
							opacity: fade,
							transform: `scale(${pop(beatFrame, fps, t0 - 6)})`,
							whiteSpace: 'nowrap',
						}}
					>
						{m.icon} {m.label ?? (m.by > 0 ? '+' : '−') + Math.abs(m.by)}
					</div>
				);
			})}
			{/* figure */}
			<div
				style={{
					position: 'absolute',
					left: px(pos) - 55,
					top: LY - 140 + bob,
					fontSize: 110,
					lineHeight: 1,
					transform: `scaleX(${moving < 0 ? -1 : 1})`,
				}}
			>
				{FIG}
			</div>
			{W.startTag ? (
				<div
					style={{
						position: 'absolute',
						left: px(W.start) - 150,
						width: 300,
						top: 60,
						textAlign: 'center',
						fontSize: 44,
						fontWeight: 800,
						color: 'white',
						opacity: interpolate(beatFrame, [4, 14, (W.moves?.[0]?.at ?? 1) * D - 6, (W.moves?.[0]?.at ?? 1) * D + 4], [0, 1, 1, 0], clamp),
					}}
				>
					<span style={{background: colors.bad, borderRadius: 14, padding: '4px 20px'}}>{W.startTag}</span>
				</div>
			) : null}
			{/* result */}
			{W.result && beatFrame >= W.result.at * D ? (
				<div
					style={{
						position: 'absolute',
						left: px(pos) - 200,
						width: 400,
						top: 0,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						transform: `scale(${pop(beatFrame, fps, W.result.at * D)})`,
					}}
				>
					<div style={{fontSize: 76, fontWeight: 900, color: BLUE, lineHeight: 1}}>{W.result.text}</div>
					{W.result.tag ? (
						<div
							style={{
								marginTop: 6,
								fontSize: 36,
								fontWeight: 800,
								color: 'white',
								background: W.result.tone === 'good' ? colors.good : colors.bad,
								borderRadius: 14,
								padding: '2px 18px',
							}}
						>
							{W.result.tag}
						</div>
					) : null}
				</div>
			) : null}
			{W.eq ? (
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: 470,
						textAlign: 'center',
						fontFamily: mono,
						fontSize: 70,
						fontWeight: 800,
						color: BLUE,
						opacity: appear(beatFrame, W.eq.at * D),
					}}
				>
					{W.eq.text}
				</div>
			) : null}
		</div>
	);
};

const Arrow: React.FC<{dir: 1 | -1; color: string; label: string}> = ({dir, color, label}) => (
	<div style={{position: 'relative', height: 70}}>
		<div style={{position: 'absolute', left: dir > 0 ? 0 : 40, right: dir > 0 ? 40 : 0, top: 28, height: 14, background: color, borderRadius: 7}} />
		<div
			style={{
				position: 'absolute',
				[dir > 0 ? 'right' : 'left']: 0,
				top: 5,
				width: 0,
				height: 0,
				borderTop: '30px solid transparent',
				borderBottom: '30px solid transparent',
				[dir > 0 ? 'borderLeft' : 'borderRight']: `50px solid ${color}`,
			}}
		/>
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				top: 52,
				textAlign: 'center',
				fontSize: 46,
				fontWeight: 800,
				color,
			}}
		>
			{dir > 0 ? `${label} →` : `← ${label}`}
		</div>
	</div>
);

/* ------------------------------------------------------------------ */
/* CoinPiles: costs and sales as coin stacks (1 coin = props.unit).     */
/* The part of the costs not covered by the sales drops below a zero    */
/* line as the loss.                                                    */
/* props: costs, sales, unit, at: [costs, sales, compare, drop, eq]     */
/* ------------------------------------------------------------------ */

const Coin: React.FC<{x: number; y: number; hot?: boolean; o?: number}> = ({x, y, hot, o = 1}) => (
	<div
		style={{
			position: 'absolute',
			left: x - 80,
			top: y - 15,
			width: 160,
			height: 30,
			borderRadius: '50%',
			background: hot ? '#F4A69B' : '#E9BE45',
			border: `4px solid ${hot ? colors.bad : '#A87C12'}`,
			boxSizing: 'border-box',
			opacity: o,
		}}
	/>
);

export const CoinPiles: Visual = ({beat, beatFrame, beats, costs = 1500, sales = 1200, unit = 100, at = [0.05, 0.22, 0.45, 0.62, 0.75]}) => {
	const {fps} = useVideoConfig();
	const D = beats[beat].dur;
	const A = (at as number[]).map((x) => x * D);
	const nc = (costs as number) / (unit as number);
	const ns = (sales as number) / (unit as number);
	const diff = nc - ns;
	const zeroY = 400;
	const gapY = 21;
	const cX = 330;
	const sX = 700;
	const lX = 1080;
	const drop = spring({frame: beatFrame - A[3], fps, config: {damping: 16, stiffness: 90}});
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* below zero */}
			<div style={{position: 'absolute', left: 60, right: 60, top: zeroY + 20, height: 150, background: '#FBE0DC', borderRadius: 16, opacity: 0.7}} />
			<div style={{position: 'absolute', left: 40, right: 40, top: zeroY + 14, height: 8, background: colors.ink, borderRadius: 4}} />
			<div style={{position: 'absolute', left: 1460, top: zeroY - 50, fontSize: 40, fontWeight: 800}}>0</div>
			<div style={{position: 'absolute', left: 1410, top: zeroY + 70, fontSize: 36, fontWeight: 800, color: colors.bad}}>below 0</div>
			{/* costs pile */}
			{Array.from({length: nc}).map((_, i) => {
				const s = spring({frame: beatFrame - A[0] - i * 2, fps, config: {damping: 14}});
				const isDiff = i >= ns;
				const hot = isDiff && beatFrame >= A[2];
				let x = cX;
				let y = zeroY - i * gapY - (1 - s) * 120;
				if (isDiff && beatFrame >= A[3]) {
					const k = i - ns; // 0..diff-1
					x = interpolate(drop, [0, 1], [cX, lX]);
					y = interpolate(drop, [0, 1], [zeroY - i * gapY, zeroY + 45 + k * gapY * 1.6]) - Math.sin(drop * Math.PI) * 80;
				}
				return <Coin key={i} x={x} y={y} hot={hot} o={Math.min(1, s * 2)} />;
			})}
			<div style={{position: 'absolute', left: cX - 160, width: 320, top: zeroY - nc * gapY - 110, textAlign: 'center', opacity: appear(beatFrame, A[0])}}>
				<div style={{fontSize: 40, fontWeight: 800}}>🌱 costs</div>
				<div style={{fontSize: 54, fontWeight: 800, color: BLUE}}>{fmt(costs as number)}</div>
			</div>
			{/* sales pile */}
			{Array.from({length: ns}).map((_, i) => {
				const s = spring({frame: beatFrame - A[1] - i * 2, fps, config: {damping: 14}});
				return <Coin key={i} x={sX} y={zeroY - i * gapY - (1 - s) * 120} o={Math.min(1, s * 2)} />;
			})}
			<div style={{position: 'absolute', left: sX - 160, width: 320, top: zeroY - ns * gapY - 110, textAlign: 'center', opacity: appear(beatFrame, A[1])}}>
				<div style={{fontSize: 40, fontWeight: 800}}>🧺 sales</div>
				<div style={{fontSize: 54, fontWeight: 800, color: BLUE}}>{fmt(sales as number)}</div>
			</div>
			{/* compare line: the sales level across to the costs pile */}
			<div
				style={{
					position: 'absolute',
					left: cX - 100,
					width: sX - cX + 200,
					top: zeroY - (ns - 0.5) * gapY - 3,
					height: 0,
					borderTop: `5px dashed ${colors.bad}`,
					opacity: interpolate(beatFrame, [A[2], A[2] + 10, A[3], A[3] + 10], [0, 1, 1, 0], clamp),
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: cX - 360,
					width: 240,
					textAlign: 'right',
					top: zeroY - nc * gapY + 10,
					fontSize: 40,
					fontWeight: 800,
					color: colors.bad,
					opacity: interpolate(beatFrame, [A[2] + 6, A[2] + 16, A[3], A[3] + 10], [0, 1, 1, 0], clamp),
				}}
			>
				not paid back →
			</div>
			{/* loss label */}
			<div
				style={{
					position: 'absolute',
					left: lX + 110,
					top: zeroY + 40,
					opacity: appear(beatFrame, A[3] + 20),
				}}
			>
				<div style={{fontSize: 70, fontWeight: 900, color: BLUE, lineHeight: 1}}>{fmt(-diff * (unit as number))}</div>
				<div style={{fontSize: 42, fontWeight: 800, color: 'white', background: colors.bad, borderRadius: 14, padding: '2px 18px', marginTop: 8, display: 'inline-block'}}>
					loss
				</div>
			</div>
			{/* equation */}
			<div
				style={{
					position: 'absolute',
					left: 940,
					width: 760,
					top: 30,
					textAlign: 'center',
					fontFamily: mono,
					fontSize: 52,
					fontWeight: 800,
					lineHeight: 1.3,
					opacity: appear(beatFrame, A[2] - 10),
				}}
			>
				<div>profit =</div>
				<div style={{color: BLUE}}>
					{fmt(sales as number)} − {fmt(costs as number)}
				</div>
				<div style={{color: BLUE, opacity: appear(beatFrame, A[4])}}>= {fmt(-diff * (unit as number))}</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Thermometer: the number line turns upright. A marker climbs (or     */
/* falls) from props.from to props.to one degree at a time.            */
/* props: from, to, min, max, at: [show start, start moving, show eq], */
/* startIcon, endIcon, eq                                              */
/* ------------------------------------------------------------------ */

export const Thermometer: Visual = ({
	beat,
	beatFrame,
	beats,
	from = -3,
	to = 2,
	min = -5,
	max = 5,
	at = [0.08, 0.55, 0.85],
	startIcon = '🌄 morning',
	endIcon = '☀️ midday',
	eq = '−3 + 5 = 2',
}) => {
	const {fps} = useVideoConfig();
	const D = beats[beat].dur;
	const A = (at as number[]).map((x) => x * D);
	const lo = min as number;
	const hi = max as number;
	const a = from as number;
	const b = to as number;
	const TOP = 30;
	const BOT = 500;
	const cx = 560;
	const py = (v: number) => BOT - ((v - lo) / (hi - lo)) * (BOT - TOP);
	const stepF = 14;
	const n = Math.abs(b - a);
	const moveP = interpolate(beatFrame, [A[1], A[1] + n * stepF], [0, n], clamp);
	const v = a + Math.sign(b - a) * moveP;
	const rot = interpolate(spring({frame: beatFrame, fps, config: {damping: 16, stiffness: 60}}), [0, 1], [-90, 0]);
	const crossT = a * b < 0 ? A[1] + (Math.abs(a) / n) * n * stepF : -1;
	const flash = crossT > 0 ? interpolate(beatFrame, [crossT, crossT + 4, crossT + 24], [0, 1, 0], clamp) : 0;
	const ticks: number[] = [];
	for (let t = lo; t <= hi; t++) ticks.push(t);
	const shown = beatFrame >= A[0];
	const done = beatFrame >= A[1] + n * stepF;
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1120, height: 600, transform: `rotate(${rot}deg)`, transformOrigin: `${cx}px 265px`}}>
				{/* tube */}
				<div style={{position: 'absolute', left: cx - 32, top: TOP - 30, width: 64, height: BOT - TOP + 60, background: 'white', border: '5px solid #9A9488', borderRadius: 32, boxSizing: 'border-box'}} />
				<div style={{position: 'absolute', left: cx - 52, top: BOT + 10, width: 104, height: 104, borderRadius: 52, background: colors.bad, border: '5px solid #9A9488', boxSizing: 'border-box'}} />
				{shown ? (
					<div style={{position: 'absolute', left: cx - 16, top: py(v), width: 32, height: BOT + 30 - py(v), background: colors.bad, borderRadius: 16}} />
				) : null}
				{/* below zero tint */}
				<div style={{position: 'absolute', left: cx + 50, top: py(0), width: 40, height: BOT - py(0), background: '#CFE2F7', borderRadius: 8}} />
				{ticks.map((t) => (
					<React.Fragment key={t}>
						<div style={{position: 'absolute', left: cx + 40, top: py(t) - 2, width: t === 0 ? 70 : 40, height: t === 0 ? 6 : 4, background: colors.ink}} />
						<div style={{position: 'absolute', left: cx + 120, top: py(t) - 26, fontSize: t === 0 ? 46 : 40, fontWeight: 800, color: t === 0 ? colors.ink : BLUE, width: 120}}>
							{fmt(t)}°
						</div>
					</React.Fragment>
				))}
				{/* flash at 0 */}
				<div style={{position: 'absolute', left: cx - 80, top: py(0) - 80, width: 160, height: 160, borderRadius: 80, border: '10px solid #F2B705', opacity: flash, transform: `scale(${0.5 + flash})`}} />
				{/* marker */}
				{shown ? (
					<div style={{position: 'absolute', left: cx - 300, top: py(v) - 40, width: 240, textAlign: 'right', fontSize: 64, fontWeight: 900, color: BLUE, transform: `scale(${pop(beatFrame, fps, A[0])})`}}>
						{fmt(Math.round(v))}°
						<span style={{display: 'inline-block', width: 0, height: 0, marginLeft: 14, verticalAlign: 'middle', borderTop: '22px solid transparent', borderBottom: '22px solid transparent', borderLeft: `36px solid ${BLUE}`}} />
					</div>
				) : null}
				{/* steps */}
				{Array.from({length: n}).map((_, i) => {
					const t = A[1] + i * stepF;
					const y = py(a + Math.sign(b - a) * (i + 0.5));
					return (
						<div key={i} style={{position: 'absolute', left: cx + 260, top: y - 22, fontSize: 36, fontWeight: 800, color: colors.good, opacity: appear(beatFrame, t, 6)}}>
							{b > a ? '+1' : '−1'}
						</div>
					);
				})}
			</div>
			{/* side story */}
			<div style={{position: 'absolute', left: 1120, top: 40, width: 560}}>
				<div style={{fontSize: 54, fontWeight: 800, opacity: appear(beatFrame, A[0])}}>
					{startIcon as string} <span style={{color: BLUE}}>{fmt(a)}°</span>
				</div>
				<div style={{fontSize: 54, fontWeight: 800, marginTop: 30, opacity: appear(beatFrame, A[1] - 30)}}>
					{endIcon as string}{' '}
					<span style={{color: colors.good}}>
						{b > a ? '+' : '−'}
						{n}°
					</span>
				</div>
				<div
					style={{
						fontFamily: mono,
						fontSize: 70,
						fontWeight: 800,
						color: BLUE,
						marginTop: 60,
						opacity: done ? appear(beatFrame, Math.max(A[2], A[1] + n * stepF)) : 0,
					}}
				>
					{eq as string}
				</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* DebtNotes: one red note per person; they slide together into one.   */
/* props: each (-200), people (emoji list), at: [notes, join, eq]      */
/* ------------------------------------------------------------------ */

export const DebtNotes: Visual = ({beat, beatFrame, beats, each = -200, people = ['👨🏾', '👩🏿', '👴🏾'], at = [0.05, 0.5, 0.7]}) => {
	const {fps} = useVideoConfig();
	const D = beats[beat].dur;
	const A = (at as number[]).map((x) => x * D);
	const P = people as string[];
	const e = each as number;
	const join = spring({frame: beatFrame - A[1], fps, config: {damping: 16, stiffness: 90}});
	const merged = beatFrame >= A[1] + 22;
	const xs = P.map((_, i) => 850 + (i - (P.length - 1) / 2) * 460);
	const note = (txt: string, x: number, y: number, s: number, o: number, big?: boolean) => (
		<div
			style={{
				position: 'absolute',
				left: x - (big ? 210 : 150),
				top: y,
				width: big ? 420 : 300,
				height: big ? 170 : 130,
				borderRadius: 18,
				background: '#FBE0DC',
				border: `6px solid ${colors.bad}`,
				boxSizing: 'border-box',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: mono,
				fontSize: big ? 96 : 72,
				fontWeight: 800,
				color: colors.bad,
				transform: `scale(${s}) rotate(${big ? 0 : -3}deg)`,
				opacity: o,
			}}
		>
			{txt}
		</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{P.map((p, i) => (
				<div
					key={i}
					style={{
						position: 'absolute',
						left: xs[i] - 70,
						top: 0,
						fontSize: 120,
						transform: `scale(${pop(beatFrame, fps, A[0] + i * 8)})`,
						opacity: interpolate(join, [0, 1], [1, 0.5]),
					}}
				>
					{p}
				</div>
			))}
			{!merged
				? P.map((_, i) =>
						note(fmt(e), interpolate(join, [0, 1], [xs[i], 850]), 180 + join * 30, pop(beatFrame, fps, A[0] + 10 + i * 8), 1),
					)
				: note(fmt(e * P.length), 850, 190, pop(beatFrame, fps, A[1] + 22), 1, true)}
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 430,
					textAlign: 'center',
					fontFamily: mono,
					fontSize: 76,
					fontWeight: 800,
					color: BLUE,
					opacity: appear(beatFrame, A[2]),
				}}
			>
				{P.length} × {fmt(e)} = {fmt(e * P.length)}
			</div>
		</div>
	);
};

export const visuals = {MoneyLine, CoinPiles, Thermometer, DebtNotes};
