import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const BLUE = '#1F5FA8';

/* ------------------------------------------------------------------ */
/* MangoShare: share N things between K children, beat by beat.        */
/* props.total, props.kids, props.item (emoji), props.modes[beat]:     */
/*   deal | cut | whole | mod | check                                 */
/* ------------------------------------------------------------------ */

type Mode = 'deal' | 'cut' | 'whole' | 'mod' | 'check';

const KID_FACES = ['🧒🏾', '👧🏾', '🧒🏿', '👦🏾', '👧🏿'];

export const MangoShare: Visual = ({beat, beatFrame, total = 7, kids = 2, item = '🥭', modes = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const N = total as number;
	const K = kids as number;
	const mode = ((modes as Mode[])[beat] ?? 'deal') as Mode;
	const each = Math.floor(N / K);
	const left = N % K;
	const W = 1700;
	const matY = 120;
	const basketY = 360;
	const basketX = (k: number) => (W / (K + 1)) * (k + 1);
	const STEP = N > 10 ? 7 : 11;
	const size = K > 3 ? 50 : 72;
	const gap = K > 3 ? 40 : 62;

	// Where mango i sits on the mat (start) and in its basket (end).
	const spacing = Math.min(92, 1500 / N);
	const matPos = (i: number) => ({x: W / 2 + (i - (N - 1) / 2) * spacing, y: matY});
	const basketPos = (i: number) => {
		const k = i % K;
		const slot = Math.floor(i / K);
		const col = slot % 4;
		const row = Math.floor(slot / 4);
		return {x: basketX(k) + (col - 1.5) * gap, y: basketY + 40 - row * (gap - 10)};
	};
	const dealt = N - left; // mangoes that go into baskets

	const dealProgress = (i: number) => {
		if (mode !== 'deal') return 1;
		return spring({frame: beatFrame - 16 - i * STEP, fps, config: {damping: 15, stiffness: 120}});
	};
	const backTogether = mode === 'check' ? spring({frame: beatFrame - 40, fps, config: {damping: 16}}) : 0;
	const centreSlot = (i: number) => ({x: W / 2 + (i - (N - 1) / 2) * spacing, y: basketY - 20});
	const leftPos = (i: number) => ({x: W / 2 + (i - dealt - (left - 1) / 2) * (size + 20), y: matY});

	const counted = (k: number) => {
		if (mode !== 'deal') return each;
		let c = 0;
		for (let i = k; i < dealt; i += K) if (dealProgress(i) > 0.6) c++;
		return c;
	};

	const label = (() => {
		const a = appear(beatFrame, 20);
		const box = (txt: string, color: string) => (
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					bottom: -10,
					textAlign: 'center',
					fontSize: 64,
					fontWeight: 800,
					color,
					opacity: a,
				}}
			>
				{txt}
			</div>
		);
		if (mode === 'cut') return box(`${N} ÷ ${K} = ${N / K}`, BLUE);
		if (mode === 'whole') return box(`${N} // ${K} = ${each}`, BLUE);
		if (mode === 'mod') return box(`${N} mod ${K} = ${left}`, BLUE);
		if (mode === 'check') return box(`${each} × ${K} + ${left} = ${N}  ✓`, colors.good);
		return null;
	})();

	const cut = mode === 'cut' ? spring({frame: beatFrame - 30, fps, config: {damping: 14}}) : 0;

	return (
		<div style={{position: 'relative', width: W, height: '100%', margin: '0 auto'}}>
			{/* mat */}
			<div
				style={{
					position: 'absolute',
					left: W / 2 - Math.max(260, N * 52),
					width: Math.max(520, N * 104),
					top: matY - 50,
					height: 100,
					borderRadius: 50,
					background: '#E9D8B4',
					opacity: 0.8,
				}}
			/>
			{/* children + baskets */}
			{Array.from({length: K}).map((_, k) => (
				<div key={k} style={{position: 'absolute', left: basketX(k) - 150, top: basketY - 150, width: 300, textAlign: 'center'}}>
					<div style={{fontSize: 90, transform: `scale(${pop(beatFrame + 30, fps, 0)})`}}>{KID_FACES[k % KID_FACES.length]}</div>
					<div style={{fontSize: 150, marginTop: 40}}>🧺</div>
					<div
						style={{
							fontSize: 52,
							fontWeight: 800,
							color: BLUE,
							marginTop: -10,
						}}
					>
						{mode === 'cut' ? `${N / K}` : counted(k)}
					</div>
				</div>
			))}
			{/* the mangoes */}
			{Array.from({length: N}).map((_, i) => {
				const isLeft = i >= dealt;
				const a = matPos(i);
				const p = isLeft ? leftPos(i) : basketPos(i);
				const t = isLeft
					? mode === 'deal'
						? spring({frame: beatFrame - 20 - dealt * STEP, fps, config: {damping: 16}}) * 0.999
						: 1
					: dealProgress(i);
				let x = interpolate(t, [0, 1], [a.x, p.x]);
				let y = interpolate(t, [0, 1], [a.y, p.y]) - Math.sin(t * Math.PI) * 140;
				if (backTogether > 0) {
					const c = centreSlot(i);
					x = interpolate(backTogether, [0, 1], [p.x, c.x]);
					y = interpolate(backTogether, [0, 1], [p.y, c.y]);
				}
				const glow = isLeft && (mode === 'mod' || mode === 'whole' || (mode === 'deal' && beatFrame > 16 + dealt * STEP));
				const pulse = glow ? 1 + Math.sin(beatFrame / 5) * 0.08 : 1;
				if (isLeft && mode === 'cut') {
					// two halves fly to the baskets
					return (
						<React.Fragment key={i}>
							{Array.from({length: K}).map((__, k) => {
								const hx = interpolate(cut, [0, 1], [W / 2, basketX(k) + 110]);
								const hy = interpolate(cut, [0, 1], [matY, basketY + 40]) - Math.sin(cut * Math.PI) * 120;
								return (
									<div
										key={k}
										style={{
											position: 'absolute',
											left: hx - 36,
											top: hy - 36,
											fontSize: 72,
											width: 36,
											overflow: 'hidden',
											direction: k === 0 ? 'ltr' : 'rtl',
										}}
									>
										{item as string}
									</div>
								);
							})}
							<div
								style={{
									position: 'absolute',
									left: W / 2 - 50,
									top: matY - 110,
									fontSize: 80,
									opacity: interpolate(beatFrame, [8, 18, 34, 44], [0, 1, 1, 0], clamp),
									transform: `rotate(${interpolate(beatFrame, [14, 30], [-30, 20], clamp)}deg)`,
								}}
							>
								🔪
							</div>
						</React.Fragment>
					);
				}
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x - size / 2,
							top: y - size / 2,
							fontSize: size,
							transform: `scale(${pulse})`,
							filter: glow ? `drop-shadow(0 0 18px ${topic.accent})` : undefined,
						}}
					>
						{item as string}
					</div>
				);
			})}
			{label}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* LorryTrips: total sacks, lorry carries cap per trip; last partial  */
/* trip shows we must round UP.                                       */
/* ------------------------------------------------------------------ */

export const LorryTrips: Visual = ({beat, beatFrame, beats, total = 50, cap = 12}) => {
	const T = total as number;
	const C = cap as number;
	const full = Math.floor(T / C);
	const rest = T % C;
	const trips = full + (rest ? 1 : 0);
	const dur = beats[beat].dur;
	const tripLen = (dur - 60) / trips;
	const tripIdx = Math.min(trips - 1, Math.max(0, Math.floor((beatFrame - 20) / tripLen)));
	const inTrip = ((beatFrame - 20) % tripLen) / tripLen;
	const started = beatFrame >= 20;
	const done = beatFrame >= 20 + trips * tripLen;
	const doneTrips = done ? trips : started ? tripIdx + (inTrip > 0.8 ? 1 : 0) : 0;
	const lorryX = started && !done ? interpolate(inTrip, [0, 0.15, 0.85, 1], [200, 520, 1500, 1700], clamp) : 200;
	const carrying = started && !done ? (tripIdx < full ? C : rest) : 0;
	const loaded = done ? trips : started ? tripIdx + (inTrip > 0.15 ? 1 : 0) : 0;
	const waiting = T - Math.min(T, loaded * C);
	return (
		<div style={{position: 'relative', height: '100%'}}>
			{/* road */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 360, height: 14, background: colors.line, borderRadius: 7}} />
			{/* sacks waiting */}
			<div style={{position: 'absolute', left: 30, top: 120, width: 520, display: 'flex', flexWrap: 'wrap', gap: 2}}>
				{Array.from({length: Math.max(0, waiting)}).map((_, i) => (
					<span key={i} style={{fontSize: 46}}>🌾</span>
				))}
			</div>
			<div style={{position: 'absolute', left: 30, top: 60, fontSize: 40, fontWeight: 800, color: BLUE}}>
				{Math.max(0, waiting)} sacks waiting
			</div>
			{/* lorry */}
			<div style={{position: 'absolute', left: lorryX, top: 230, fontSize: 150, transform: 'scaleX(-1)'}}>🚚</div>
			{carrying ? (
				<div style={{position: 'absolute', left: lorryX + 20, top: 190, fontSize: 40, fontWeight: 800, color: BLUE}}>
					{carrying}
				</div>
			) : null}
			{/* trip counter */}
			<div style={{position: 'absolute', right: 40, top: 60, display: 'flex', gap: 16}}>
				{Array.from({length: trips}).map((_, i) => (
					<div
						key={i}
						style={{
							width: 90,
							height: 90,
							borderRadius: 20,
							border: `5px solid ${i < doneTrips ? (i < full ? colors.good : '#D98E04') : colors.line}`,
							background: i < doneTrips ? 'white' : 'transparent',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: 44,
							fontWeight: 800,
							color: i < doneTrips ? colors.ink : '#B5AE9F',
						}}
					>
						{i + 1}
					</div>
				))}
			</div>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 470,
					textAlign: 'center',
					fontSize: 60,
					fontWeight: 800,
					color: BLUE,
					opacity: appear(beatFrame, 20 + full * tripLen),
				}}
			>
				{T} ÷ {C} = {full} full trips, {rest} left → <span style={{color: colors.good}}>{trips} trips</span>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* TerminalDemo: a dark terminal; lines type out across the beat.      */
/* props.lines: [{cmd, out}] , props.prompt (default ">>>")           */
/* props.notes[i]: optional coloured note beside each line            */
/* ------------------------------------------------------------------ */

export const TerminalDemo: Visual = ({beat, beatFrame, beats, lines = [], prompt = '>>>', notes = [], title = 'Python'}) => {
	const L = lines as {cmd: string; out?: string; err?: boolean}[];
	const N = notes as string[];
	const dur = beats[beat].dur;
	const per = Math.max(40, (dur - 30) / Math.max(1, L.length));
	return (
		<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>
			<div
				style={{
					width: 1400,
					background: '#1E2420',
					borderRadius: 24,
					overflow: 'hidden',
					boxShadow: '0 20px 0 rgba(0,0,0,0.08)',
				}}
			>
				<div style={{display: 'flex', gap: 12, padding: '18px 24px', background: '#2C3430', alignItems: 'center'}}>
					{['#E5534B', '#E2B93B', '#57AB5A'].map((c) => (
						<div key={c} style={{width: 20, height: 20, borderRadius: 10, background: c}} />
					))}
					<div style={{color: '#AEB8B1', fontSize: 26, marginLeft: 16, fontFamily: mono}}>{title as string}</div>
				</div>
				<div style={{padding: '30px 40px', fontFamily: mono, fontSize: 54, lineHeight: 1.45, minHeight: 300}}>
					{L.map((l, i) => {
						const start = 10 + i * per;
						const typed = Math.floor(interpolate(beatFrame, [start, start + l.cmd.length * 2.2 + 1], [0, l.cmd.length], clamp));
						if (beatFrame < start) return null;
						const showOut = beatFrame > start + l.cmd.length * 2.2 + 10;
						const caret = !showOut && Math.floor(beatFrame / 8) % 2 === 0;
						return (
							<div key={i} style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between'}}>
								<div>
									<div style={{color: '#E8EDE9'}}>
										<span style={{color: '#7FD18B'}}>{prompt as string} </span>
										{l.cmd.slice(0, typed)}
										{caret ? <span style={{background: '#E8EDE9', color: '#1E2420'}}> </span> : null}
									</div>
									{showOut && l.out !== undefined ? (
										<div style={{color: l.err ? '#FF8A80' : '#8EC5FF', opacity: appear(beatFrame, start + l.cmd.length * 2.2 + 10, 8)}}>
											{l.out}
										</div>
									) : null}
								</div>
								{showOut && N[i] ? (
									<div
										style={{
											fontFamily: 'inherit',
											fontSize: 38,
											color: '#1E2420',
											background: '#FCE9A8',
											borderRadius: 14,
											padding: '6px 18px',
											marginTop: 34,
											opacity: appear(beatFrame, start + l.cmd.length * 2.2 + 14, 10),
										}}
									>
										{N[i]}
									</div>
								) : null}
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export const visuals = {MangoShare, LorryTrips, TerminalDemo};
