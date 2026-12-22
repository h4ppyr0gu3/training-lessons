import React from 'react';
import {Easing, interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = {...clamp, easing: Easing.inOut(Easing.cubic)};
const BLUE = '#1F5FA8';
const GOLD = '#E0A100';
const WATER = '#F4A261';
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/* ------------------------------------------------------------------ */
/* Shared chart frame: a value axis on the left, ticks and grid lines. */
/* ------------------------------------------------------------------ */

type Frame = {left: number; right: number; top: number; base: number; min: number; max: number};
const yOf = (f: Frame, v: number) => f.base - ((v - f.min) / (f.max - f.min)) * (f.base - f.top);

const Axis: React.FC<{f: Frame; ticks: number[]; hot?: number; hotAmt?: number; fmt?: (n: number) => string}> = ({
	f,
	ticks,
	hot,
	hotAmt = 0,
	fmt = (n) => `${n}`,
}) => (
	<>
		{ticks.map((t) => {
			const y = yOf(f, t);
			if (y > f.base + 2 || y < f.top - 30) return null;
			const isHot = hot === t && hotAmt > 0;
			return (
				<React.Fragment key={t}>
					<div style={{position: 'absolute', left: f.left, width: f.right - f.left, top: y - 1, height: 2, background: colors.line}} />
					<div
						style={{
							position: 'absolute',
							left: f.left - 190,
							width: 170,
							top: y - 24,
							textAlign: 'right',
							fontSize: 36,
							fontWeight: isHot ? 800 : 600,
							color: isHot ? BLUE : colors.muted,
							transform: `scale(${1 + hotAmt * 0.3 * (isHot ? 1 : 0)})`,
							transformOrigin: 'right center',
						}}
					>
						{fmt(t)}
					</div>
				</React.Fragment>
			);
		})}
		<div style={{position: 'absolute', left: f.left - 3, width: 6, top: f.top - 20, height: f.base - f.top + 23, background: colors.ink, borderRadius: 3}} />
		<div style={{position: 'absolute', left: f.left - 3, width: f.right - f.left + 3, top: f.base - 3, height: 6, background: colors.ink, borderRadius: 3}} />
	</>
);

const DashLine: React.FC<{f: Frame; v: number; color: string; label?: string; opacity?: number; width?: number}> = ({
	f,
	v,
	color,
	label,
	opacity = 1,
	width = 6,
}) => {
	const y = yOf(f, v);
	return (
		<div style={{opacity}}>
			<div
				style={{
					position: 'absolute',
					left: f.left,
					width: f.right - f.left + 20,
					top: y - width / 2,
					height: 0,
					borderTop: `${width}px dashed ${color}`,
				}}
			/>
			{label ? (
				<div
					style={{
						position: 'absolute',
						left: f.right + 30,
						top: y - 28,
						fontSize: 40,
						fontWeight: 800,
						color,
						whiteSpace: 'nowrap',
					}}
				>
					{label}
				</div>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* PriceBars: the week's prices as bars.                               */
/* props.values (7), props.modes[beat]:                               */
/*   grow | mean | median | moderange | fair                          */
/* ------------------------------------------------------------------ */

type PMode = 'grow' | 'mean' | 'median' | 'moderange' | 'fair';

export const PriceBars: Visual = ({beat, beatFrame, beats, values = [40, 45, 50, 45, 60, 45, 80], modes = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const V = values as number[];
	const n = V.length;
	const mode = ((modes as PMode[])[beat] ?? 'grow') as PMode;
	const dur = beats[beat].dur;
	const f: Frame = {left: 230, right: 1400, top: 70, base: 520, min: 0, max: 90};
	const slot = (f.right - f.left) / n;
	const bw = 118;
	const sum = V.reduce((a, b) => a + b, 0);
	const mean = sum / n;
	const order = V.map((v, i) => ({v, i})).sort((a, b) => a.v - b.v || a.i - b.i);
	const rank: number[] = [];
	order.forEach((o, r) => (rank[o.i] = r));
	const midIdx = order[Math.floor(n / 2)].i;
	const median = V[midIdx];
	const counts: Record<number, number> = {};
	V.forEach((v) => (counts[v] = (counts[v] ?? 0) + 1));
	const modeVal = Number(Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]);
	const lo = Math.min(...V);
	const hi = Math.max(...V);

	// --- where each bar sits (0 = day order, 1 = sorted) ---
	let sortT = 0;
	if (mode === 'median') sortT = interpolate(beatFrame, [dur * 0.22, dur * 0.22 + 36], [0, 1], ease);
	if (mode === 'moderange') sortT = 1;
	if (mode === 'fair') sortT = interpolate(beatFrame, [0, 24], [1, 0], ease);
	const xOf = (i: number) => f.left + slot * (interpolate(sortT, [0, 1], [i, rank[i]]) + 0.5);

	// --- heights ---
	let levelT = 0;
	if (mode === 'mean') levelT = interpolate(beatFrame, [dur * 0.45, dur * 0.75], [0, 1], ease);
	if (mode === 'median') levelT = interpolate(beatFrame, [0, 22], [1, 0], ease);
	const lastIdx = n - 1;
	// fair: Sunday dips to the usual price, then climbs back while the mean follows it
	let sunday = V[lastIdx];
	if (mode === 'fair') {
		const dip = interpolate(beatFrame, [dur * 0.3, dur * 0.3 + 12], [0, 1], ease);
		const rise = interpolate(beatFrame, [dur * 0.36, dur * 0.36 + 50], [0, 1], ease);
		sunday = V[lastIdx] - dip * (V[lastIdx] - median) + rise * (V[lastIdx] - median);
	}
	const valueNow = (i: number) => (mode === 'fair' && i === lastIdx ? sunday : V[i]);
	const meanNow = mode === 'fair' ? (sum - V[lastIdx] + sunday) / n : mean;

	const grow = (i: number) => {
		if (mode !== 'grow') return 1;
		const start = dur * 0.3 + i * ((dur * 0.62) / n);
		return spring({frame: beatFrame - start, fps, config: {damping: 15, stiffness: 110}});
	};

	// --- top text line ---
	let topText: React.ReactNode = null;
	let topOpacity = 0;
	if (mode === 'mean') {
		const s = appear(beatFrame, dur * 0.12, 14);
		const d = appear(beatFrame, dur * 0.45, 14);
		topOpacity = 1;
		topText = (
			<>
				<span style={{opacity: s * (1 - d), position: 'absolute', left: 0, whiteSpace: 'nowrap'}}>
					{V.join(' + ')} = <b>{sum}</b>
				</span>
				<span style={{opacity: d, position: 'absolute', left: 0, whiteSpace: 'nowrap'}}>
					{sum} ÷ {n} = {mean.toFixed(2)} <span style={{color: colors.muted}}>≈</span> <b>{Math.round(mean)}</b>
				</span>
			</>
		);
	}
	if (mode === 'moderange') {
		const m = appear(beatFrame, 10, 14);
		const r = appear(beatFrame, dur * 0.48, 14);
		topOpacity = 1;
		topText = (
			<>
				<span style={{opacity: m * (1 - r), position: 'absolute', left: 0, whiteSpace: 'nowrap'}}>
					mode: <b style={{color: GOLD}}>{modeVal}</b> <span style={{color: colors.muted}}>({counts[modeVal]} times)</span>
				</span>
				<span style={{opacity: r, position: 'absolute', left: 0, whiteSpace: 'nowrap'}}>
					range: {hi} − {lo} = <b>{hi - lo}</b>
				</span>
			</>
		);
	}

	const modeFlash = mode === 'moderange' ? appear(beatFrame, 10, 10) * (1 - appear(beatFrame, dur * 0.48, 12)) : 0;
	const rangeA = mode === 'moderange' ? appear(beatFrame, dur * 0.48, 18) : 0;
	const midLift =
		mode === 'median' ? spring({frame: beatFrame - dur * 0.68, fps, config: {damping: 12}}) : mode === 'moderange' ? 0 : 0;
	const sides = mode === 'median' ? appear(beatFrame, dur * 0.82, 14) : 0;
	const meanLineA =
		mode === 'mean' ? appear(beatFrame, dur * 0.72, 14) : mode === 'median' ? 0.35 : mode === 'fair' ? 1 : 0;
	const medianLineA = mode === 'fair' ? appear(beatFrame, dur * 0.12, 14) : 0;
	const sundayRed = mode === 'fair' ? appear(beatFrame, dur * 0.28, 10) : 0;

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<Axis f={f} ticks={[0, 20, 40, 60, 80]} />
			{/* top line of maths */}
			<div style={{position: 'absolute', left: f.left + 30, top: -10, fontSize: 54, fontWeight: 600, color: BLUE, opacity: topOpacity}}>
				{topText}
			</div>
			{/* bars */}
			{V.map((v0, i) => {
				const v = valueNow(i);
				const g = grow(i);
				const h = interpolate(levelT, [0, 1], [v, mean]) * g;
				const solid = mode === 'mean' || mode === 'median' ? Math.min(v, h) : h;
				const x = xOf(i);
				const isMid = i === midIdx;
				const lift = 0;
				const isMode = v0 === modeVal;
				const flash = isMode ? modeFlash * (0.6 + 0.4 * Math.abs(Math.sin(beatFrame / 6))) : 0;
				const red = i === lastIdx ? sundayRed : 0;
				const fill = red > 0 ? colors.bad : isMid && midLift > 0.05 ? colors.good : topic.accent;
				const yTop = yOf(f, h) - lift;
				const ySolid = yOf(f, solid) - lift;
				const labelA =
					mode === 'grow'
						? interpolate(g, [0.5, 0.9], [0, 1], clamp)
						: mode === 'fair' && i !== lastIdx
							? 1 - appear(beatFrame, dur * 0.1, 12)
							: 1 - levelT;
				return (
					<React.Fragment key={i}>
						{/* poured-in / poured-off part */}
						<div
							style={{
								position: 'absolute',
								left: x - bw / 2,
								width: bw,
								top: yTop,
								height: Math.max(0, f.base - lift - yTop),
								background: WATER,
								borderRadius: '14px 14px 0 0',
							}}
						/>
						<div
							style={{
								position: 'absolute',
								left: x - bw / 2,
								width: bw,
								top: ySolid,
								height: Math.max(0, f.base - lift - ySolid),
								background: fill,
								borderRadius: h <= v + 0.01 ? '14px 14px 0 0' : 0,
								boxShadow: flash > 0 ? `0 0 ${30 * flash}px ${GOLD}` : red > 0 ? `0 0 ${24 * red}px ${colors.bad}` : isMid && midLift > 0.05 ? `0 0 ${26 * midLift}px ${colors.good}` : undefined,
								outline: flash > 0 ? `${Math.round(8 * flash)}px solid ${GOLD}` : undefined,
							}}
						/>
						{/* price on top */}
						<div
							style={{
								position: 'absolute',
								left: x - 80,
								width: 160,
								top: yTop - 56,
								textAlign: 'center',
								fontSize: 44,
								fontWeight: 800,
								color: red > 0.5 ? colors.bad : BLUE,
								opacity: labelA,
							}}
						>
							{Math.round(v)}
						</div>
						{/* day label */}
						<div
							style={{
								position: 'absolute',
								left: x - 80,
								width: 160,
								top: f.base + 12,
								textAlign: 'center',
								fontSize: 36,
								fontWeight: 700,
								color: colors.muted,
								opacity: mode === 'grow' ? interpolate(g, [0, 0.4], [0, 1], clamp) : 1,
							}}
						>
							{DAYS[i % 7]}
						</div>
					</React.Fragment>
				);
			})}
			{/* level value during the pour */}
			{mode === 'mean' ? (
				<DashLine f={f} v={mean} color={BLUE} label={`mean ≈ ${Math.round(mean)}`} opacity={meanLineA} />
			) : null}
			{mode === 'median' ? <DashLine f={f} v={mean} color={BLUE} opacity={meanLineA} width={4} /> : null}
			{mode === 'fair' ? (
				<>
					<DashLine f={f} v={meanNow} color={BLUE} label={`mean ${Math.round(meanNow)}`} opacity={meanLineA} />
					<DashLine f={f} v={median} color={colors.good} label={`median ${median}`} opacity={medianLineA} />
					{/* pull arrow above Sunday */}
					<div
						style={{
							position: 'absolute',
							left: xOf(lastIdx) - 40,
							top: yOf(f, sunday) - 130 - Math.sin(beatFrame / 5) * 8,
							fontSize: 70,
							fontWeight: 900,
							color: colors.bad,
							opacity: appear(beatFrame, dur * 0.36, 12),
						}}
					>
						▲
					</div>
				</>
			) : null}
			{/* median card */}
			{mode === 'median' ? (
				<div
					style={{
						position: 'absolute',
						left: xOf(midIdx) - 120,
						width: 240,
						top: yOf(f, median) - 26 - 140,
						textAlign: 'center',
						transform: `scale(${midLift})`,
						background: 'white',
						border: `5px solid ${colors.good}`,
						borderRadius: 20,
						padding: '6px 0',
						fontSize: 40,
						fontWeight: 800,
						color: colors.good,
					}}
				>
					median {median}
				</div>
			) : null}
			{/* three on each side */}
			{mode === 'median'
				? [0, 1].map((side) => {
						const a = side === 0 ? 0 : 4;
						const x0 = f.left + slot * a + 14;
						const w = slot * 3 - 28;
						return (
							<div key={side} style={{position: 'absolute', left: x0, width: w, top: f.base + 62, opacity: sides}}>
								<div style={{height: 16, borderLeft: `5px solid ${colors.muted}`, borderRight: `5px solid ${colors.muted}`, borderBottom: `5px solid ${colors.muted}`}} />
								<div style={{textAlign: 'center', fontSize: 38, fontWeight: 800, color: colors.ink, marginTop: 2}}>3 prices</div>
							</div>
						);
					})
				: null}
			{/* range bracket */}
			{mode === 'moderange' ? (
				<div style={{opacity: rangeA}}>
					<DashLine f={f} v={hi} color={colors.muted} width={4} />
					<DashLine f={f} v={lo} color={colors.muted} width={4} />
					<div
						style={{
							position: 'absolute',
							left: f.right + 50,
							width: 30,
							top: yOf(f, hi),
							height: (yOf(f, lo) - yOf(f, hi)) * rangeA,
							borderTop: `6px solid ${BLUE}`,
							borderBottom: `6px solid ${BLUE}`,
							borderRight: `6px solid ${BLUE}`,
						}}
					/>
					<div style={{position: 'absolute', left: f.right + 100, top: (yOf(f, hi) + yOf(f, lo)) / 2 - 60, fontSize: 44, fontWeight: 800, color: BLUE, lineHeight: 1.1}}>
						range
						<br />
						{hi - lo}
					</div>
				</div>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* ChartReading: modes read | line | scale                            */
/* ------------------------------------------------------------------ */

export const ChartReading: Visual = ({beat, beatFrame, beats, modes = ['read', 'line', 'scale']}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const mode = (modes as string[])[beat] ?? 'read';
	const dur = beats[beat].dur;

	if (mode === 'read') {
		const V = [40, 45, 50, 45, 60, 45, 80];
		const f: Frame = {left: 230, right: 1400, top: 70, base: 520, min: 0, max: 90};
		const slot = (f.right - f.left) / 7;
		const pick = 4;
		const px = f.left + slot * (pick + 0.5);
		const py = yOf(f, V[pick]);
		const toTop = spring({frame: beatFrame - 14, fps, config: {damping: 14}});
		const across = interpolate(beatFrame, [dur * 0.45, dur * 0.8], [0, 1], ease);
		const fingerX = interpolate(across, [0, 1], [px, f.left + 40]);
		const hot = appear(beatFrame, dur * 0.78, 10);
		return (
			<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
				<Axis f={f} ticks={[0, 20, 40, 60, 80]} hot={60} hotAmt={hot} />
				{V.map((v, i) => {
					const x = f.left + slot * (i + 0.5);
					return (
						<React.Fragment key={i}>
							<div
								style={{
									position: 'absolute',
									left: x - 59,
									width: 118,
									top: yOf(f, v),
									height: f.base - yOf(f, v),
									background: topic.accent,
									opacity: i === pick ? 1 : 0.45,
									borderRadius: '14px 14px 0 0',
								}}
							/>
							<div style={{position: 'absolute', left: x - 80, width: 160, top: f.base + 12, textAlign: 'center', fontSize: 36, fontWeight: 700, color: i === pick ? colors.ink : colors.muted}}>
								{DAYS[i]}
							</div>
						</React.Fragment>
					);
				})}
				{/* the trace line */}
				<div
					style={{
						position: 'absolute',
						left: interpolate(across, [0, 1], [px, f.left]),
						width: Math.max(0, px - interpolate(across, [0, 1], [px, f.left])),
						top: py - 3,
						borderTop: `6px dashed ${BLUE}`,
					}}
				/>
				{/* finger */}
				<div
					style={{
						position: 'absolute',
						left: fingerX - 40,
						top: interpolate(toTop, [0, 1], [-60, py - 105]),
						fontSize: 90,
						opacity: appear(beatFrame, 6, 8),
					}}
				>
					👇🏾
				</div>
				<div
					style={{
						position: 'absolute',
						left: f.right - 260,
						top: 10,
						fontSize: 54,
						fontWeight: 800,
						color: BLUE,
						opacity: hot,
						whiteSpace: 'nowrap',
					}}
				>
					Friday: 60
				</div>
			</div>
		);
	}

	if (mode === 'line') {
		const V = [5000, 5200, 5500, 6000, 5800, 6500];
		const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
		const f: Frame = {left: 300, right: 1400, top: 70, base: 520, min: 0, max: 7000};
		const step = (f.right - f.left) / V.length;
		const pts = V.map((v, i) => ({x: f.left + step * (i + 0.5), y: yOf(f, v)}));
		const prog = interpolate(beatFrame, [12, Math.max(40, dur - 30)], [0, V.length - 1], clamp);
		const k = Math.floor(prog);
		const partial = prog - k;
		const drawn = pts.slice(0, k + 1);
		if (k < V.length - 1) {
			const a = pts[k];
			const b = pts[k + 1];
			drawn.push({x: a.x + (b.x - a.x) * partial, y: a.y + (b.y - a.y) * partial});
		}
		const fmt = (v: number) => v.toLocaleString('en-US');
		return (
			<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
				<Axis f={f} ticks={[0, 2000, 4000, 6000]} fmt={fmt} />
				<div style={{position: 'absolute', left: f.left + 30, top: -10, fontSize: 48, fontWeight: 700, color: colors.ink, display: 'flex', alignItems: 'center', gap: 16}}>
					<span style={{fontSize: 64}}>🐐</span> Price of a goat
				</div>
				<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
					<polyline
						points={drawn.map((p) => `${p.x},${p.y}`).join(' ')}
						fill="none"
						stroke={topic.accent}
						strokeWidth={10}
						strokeLinejoin="round"
						strokeLinecap="round"
					/>
					{pts.map((p, i) =>
						i <= prog + 0.01 ? <circle key={i} cx={p.x} cy={p.y} r={14} fill="white" stroke={topic.accent} strokeWidth={7} /> : null,
					)}
				</svg>
				{pts.map((p, i) => {
					const a = interpolate(prog, [i - 0.05, i + 0.15], [0, 1], clamp);
					const up = i > 0 && V[i] > V[i - 1];
					return (
						<React.Fragment key={i}>
							<div style={{position: 'absolute', left: p.x - 90, width: 180, top: p.y - 74, textAlign: 'center', fontSize: 36, fontWeight: 800, color: BLUE, opacity: a}}>
								{fmt(V[i])}
							</div>
							{i > 0 ? (
								<div
									style={{
										position: 'absolute',
										left: (p.x + pts[i - 1].x) / 2 - 22,
										top: (p.y + pts[i - 1].y) / 2 + 26,
										fontSize: 44,
										fontWeight: 900,
										color: up ? colors.good : colors.bad,
										opacity: a,
									}}
								>
									{up ? '▲' : '▼'}
								</div>
							) : null}
							<div style={{position: 'absolute', left: p.x - 80, width: 160, top: f.base + 12, textAlign: 'center', fontSize: 36, fontWeight: 700, color: colors.muted}}>
								{M[i]}
							</div>
						</React.Fragment>
					);
				})}
				<div
					style={{
						position: 'absolute',
						left: f.right + 30,
						top: 160,
						fontSize: 46,
						fontWeight: 800,
						color: colors.good,
						lineHeight: 1.2,
						opacity: appear(beatFrame, dur * 0.55, 14),
					}}
				>
					up =
					<br />
					rising
				</div>
			</div>
		);
	}

	// scale: same two numbers, scale starting at 18, then sliding back to 0
	const fix = interpolate(beatFrame, [dur * 0.5, dur * 0.5 + 40], [0, 1], ease);
	const min = interpolate(fix, [0, 1], [18, 0]);
	const f: Frame = {left: 360, right: 1150, top: 50, base: 520, min, max: 55};
	const V = [20, 50];
	const ticks = fix < 0.5 ? [18, 30, 40, 50] : [0, 10, 20, 30, 40, 50];
	const wrongA = appear(beatFrame, 18, 14) * (1 - fix);
	const goodA = fix;
	const showA = appear(beatFrame, 6, 14);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto', opacity: showA}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1700, height: 640, overflow: 'hidden'}}>
				<Axis f={f} ticks={ticks} />
			</div>
			{V.map((v, i) => {
				const x = f.left + 200 + i * 380;
				const y = yOf(f, v);
				return (
					<React.Fragment key={i}>
						<div style={{position: 'absolute', left: x - 90, width: 180, top: y, height: f.base - y, background: topic.accent, borderRadius: '14px 14px 0 0'}} />
						<div style={{position: 'absolute', left: x - 90, width: 180, top: y - 60, textAlign: 'center', fontSize: 48, fontWeight: 800, color: BLUE}}>
							{v}
						</div>
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: 1250, top: 150, width: 440}}>
				<div style={{fontSize: 52, fontWeight: 800, color: colors.bad, opacity: wrongA, position: 'absolute', lineHeight: 1.2}}>
					starts at 18 ✗
					<div style={{fontSize: 38, fontWeight: 600, color: colors.ink, marginTop: 10}}>20 looks tiny!</div>
				</div>
				<div style={{fontSize: 52, fontWeight: 800, color: colors.good, opacity: goodA, position: 'absolute', lineHeight: 1.2}}>
					starts at 0 ✓
					<div style={{fontSize: 38, fontWeight: 600, color: colors.ink, marginTop: 10}}>now it looks fair</div>
				</div>
			</div>
			{/* highlight the bottom number */}
			<div
				style={{
					position: 'absolute',
					left: f.left - 150,
					top: f.base - 44,
					width: 140,
					height: 84,
					borderRadius: 42,
					border: `6px solid ${fix < 0.5 ? colors.bad : colors.good}`,
					opacity: appear(beatFrame, 18, 10),
				}}
			/>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* SheetCalc: a LibreOffice Calc window. Prices in A1:A7; AVERAGE,     */
/* MEDIAN and MODE are typed into B1, B2, B3 one after another.        */
/* ------------------------------------------------------------------ */

export const SheetCalc: Visual = ({beat, beatFrame, beats, values = [40, 45, 50, 45, 60, 45, 80]}) => {
	const {fps} = useVideoConfig();
	const V = values as number[];
	const dur = beats[beat].dur;
	const sorted = [...V].sort((a, b) => a - b);
	const mean = V.reduce((a, b) => a + b, 0) / V.length;
	const median = sorted[Math.floor(V.length / 2)];
	const counts: Record<number, number> = {};
	V.forEach((v) => (counts[v] = (counts[v] ?? 0) + 1));
	const modeVal = Number(Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]);
	const rng = `A1:A${V.length}`;
	const rows = [
		{f: `=AVERAGE(${rng})`, r: mean.toFixed(6), label: 'average'},
		{f: `=MEDIAN(${rng})`, r: `${median}`, label: 'median'},
		{f: `=MODE(${rng})`, r: `${modeVal}`, label: 'mode'},
	];
	const per = (dur - 10) / 3;
	const active = Math.min(2, Math.max(0, Math.floor((beatFrame - 8) / per)));
	const local = beatFrame - 8 - active * per;
	const typed = Math.floor(interpolate(local, [0, per * 0.55], [0, rows[active].f.length], clamp));
	const done = (i: number) => i < active || (i === active && local > per * 0.6);
	const RH = 58;
	const cols = [{w: 76}, {w: 190, n: 'A'}, {w: 330, n: 'B'}, {w: 260, n: 'C'}];
	const colX = (c: number) => cols.slice(0, c).reduce((a, b) => a + b.w, 0);
	const winW = colX(cols.length);
	const cell = (c: number, r: number, content: React.ReactNode, style: React.CSSProperties = {}) => (
		<div
			key={`${c}-${r}`}
			style={{
				position: 'absolute',
				left: colX(c),
				top: r * RH,
				width: cols[c].w,
				height: RH,
				borderRight: '2px solid #D5D5D5',
				borderBottom: '2px solid #D5D5D5',
				boxSizing: 'border-box',
				display: 'flex',
				alignItems: 'center',
				padding: '0 12px',
				fontSize: 36,
				...style,
			}}
		>
			{content}
		</div>
	);
	return (
		<div style={{display: 'flex', justifyContent: 'center', height: '100%', alignItems: 'flex-start'}}>
			<div style={{width: winW, background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 14px 0 rgba(0,0,0,0.07)', border: '2px solid #CFCFCF'}}>
				<div style={{background: '#E8F2E5', padding: '10px 20px', fontSize: 28, color: '#33533A', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 12}}>
					<div style={{width: 26, height: 30, background: '#1E9E4A', borderRadius: 4}} />
					prices.ods - LibreOffice Calc
				</div>
				{/* formula bar */}
				<div style={{display: 'flex', alignItems: 'center', borderBottom: '2px solid #D5D5D5', height: 64, fontSize: 34}}>
					<div style={{width: 110, textAlign: 'center', borderRight: '2px solid #D5D5D5', color: colors.muted, fontFamily: mono}}>B{active + 1}</div>
					<div style={{width: 60, textAlign: 'center', color: colors.muted, fontStyle: 'italic'}}>fx</div>
					<div style={{fontFamily: mono, fontSize: 40, color: colors.ink}}>
						{rows[active].f.slice(0, typed)}
						{!done(active) && Math.floor(beatFrame / 8) % 2 === 0 ? <span style={{borderLeft: `3px solid ${colors.ink}`}}>&nbsp;</span> : null}
					</div>
				</div>
				<div style={{position: 'relative', height: RH * (V.length + 1)}}>
					{cols.map((c, ci) => cell(ci, 0, c.n ?? '', {background: '#F2F2F2', justifyContent: 'center', color: colors.muted, fontSize: 30}))}
					{V.map((v, r) => (
						<React.Fragment key={r}>
							{cell(0, r + 1, r + 1, {background: '#F2F2F2', justifyContent: 'center', color: colors.muted, fontSize: 30})}
							{cell(1, r + 1, v, {justifyContent: 'flex-end', color: BLUE, fontWeight: 700})}
							{cell(2, r + 1, r < 3 && done(r) ? <span style={{color: BLUE, fontWeight: 800, transform: `scale(${pop(local + (r < active ? 99 : 0), fps, per * 0.6)})`, display: 'inline-block'}}>{rows[r].r}</span> : '', {justifyContent: 'flex-end', background: r === active ? '#FFF6D6' : 'white', outline: r === active ? '4px solid #1E6FD9' : undefined, outlineOffset: -4})}
							{cell(3, r + 1, r < 3 && done(r) ? rows[r].label : '', {color: colors.muted})}
						</React.Fragment>
					))}
				</div>
			</div>
			{/* formulas so far, as notes beside the sheet */}
			<div style={{marginLeft: 40, marginTop: 150, display: 'flex', flexDirection: 'column', gap: 26}}>
				{rows.map((r, i) => (
					<div
						key={i}
						style={{
							fontFamily: mono,
							fontSize: 38,
							background: '#FCE9A8',
							borderRadius: 14,
							padding: '8px 18px',
							opacity: done(i) ? appear(i === active ? local : 99, per * 0.6, 10) : 0,
							whiteSpace: 'nowrap',
						}}
					>
						{r.f} → <b style={{color: BLUE}}>{i === 0 ? '52.14…' : r.r}</b>
					</div>
				))}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* SortNumbers: number cards slide into order; the middle one lifts.   */
/* ------------------------------------------------------------------ */

export const SortNumbers: Visual = ({beat, beatFrame, beats, values = [], item = ''}) => {
	const {fps} = useVideoConfig();
	const V = values as number[];
	const n = V.length;
	const dur = beats[beat].dur;
	const order = V.map((v, i) => ({v, i})).sort((a, b) => a.v - b.v || a.i - b.i);
	const rank: number[] = [];
	order.forEach((o, r) => (rank[o.i] = r));
	const mid = Math.floor(n / 2);
	const sortT = interpolate(beatFrame, [8, 48], [0, 1], ease);
	const lift = spring({frame: beatFrame - dur * 0.62, fps, config: {damping: 12}});
	const W = 1700;
	const step = 200;
	const x0 = W / 2 - (step * (n - 1)) / 2;
	return (
		<div style={{position: 'relative', width: W, height: '100%', margin: '0 auto'}}>
			{V.map((v, i) => {
				const p = interpolate(sortT, [0, 1], [i, rank[i]]);
				const arc = Math.sin(sortT * Math.PI) * (rank[i] - i) * 14;
				const isMid = rank[i] === mid;
				const up = isMid ? lift : 0;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x0 + p * step - 80,
							top: 200 - arc - up * 60,
							width: 160,
							height: 170,
							background: 'white',
							borderRadius: 26,
							border: `6px solid ${isMid && up > 0.1 ? colors.good : colors.line}`,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							boxShadow: isMid && up > 0.1 ? `0 12px 0 rgba(46,139,87,0.25)` : '0 8px 0 rgba(0,0,0,0.05)',
						}}
					>
						<div style={{fontSize: 40}}>{item as string}</div>
						<div style={{fontSize: 76, fontWeight: 800, color: BLUE, lineHeight: 1}}>{v}</div>
					</div>
				);
			})}
			{/* 3 on each side */}
			{[0, 1].map((s) => (
				<div
					key={s}
					style={{
						position: 'absolute',
						left: x0 + (s === 0 ? 0 : mid + 1) * step - 80,
						width: step * mid - 40,
						top: 400,
						opacity: appear(beatFrame, dur * 0.7, 14),
					}}
				>
					<div style={{height: 18, borderLeft: `5px solid ${colors.muted}`, borderRight: `5px solid ${colors.muted}`, borderBottom: `5px solid ${colors.muted}`}} />
					<div style={{textAlign: 'center', fontSize: 40, fontWeight: 800, marginTop: 4}}>{s === 0 ? `${mid} smaller` : `${mid} bigger`}</div>
				</div>
			))}
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 500,
					textAlign: 'center',
					fontSize: 72,
					fontWeight: 800,
					color: colors.good,
					opacity: appear(beatFrame, dur * 0.62, 14),
				}}
			>
				Median = {order[mid].v} ✓
			</div>
		</div>
	);
};

export const visuals = {PriceBars, ChartReading, SheetCalc, SortNumbers};
