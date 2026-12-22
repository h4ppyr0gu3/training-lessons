import React from 'react';
import {Easing, interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = {...clamp, easing: Easing.inOut(Easing.cubic)};
const BLUE = '#1F5FA8';
const CAP = '#E8A400';
const CAP_DARK = '#B37E00';

/* ------------------------------------------------------------------ */
/* BottleTop: p = 0 face down (0, off), p = 1 face up (1, on).         */
/* In between it flips over.                                          */
/* ------------------------------------------------------------------ */

export const BottleTop: React.FC<{p: number; size?: number; ring?: number; showDigit?: boolean}> = ({
	p,
	size = 180,
	ring = 0,
	showDigit = true,
}) => {
	const up = p >= 0.5;
	const squash = Math.max(0.06, Math.abs(Math.cos(p * Math.PI)));
	return (
		<div style={{width: size, height: size, position: 'relative'}}>
			{ring > 0 ? (
				<div
					style={{
						position: 'absolute',
						inset: -16,
						borderRadius: '50%',
						border: `7px solid ${BLUE}`,
						opacity: ring,
					}}
				/>
			) : null}
			<div
				style={{
					width: size,
					height: size,
					borderRadius: '50%',
					transform: `scaleY(${squash})`,
					background: up
						? `radial-gradient(circle at 38% 34%, #FFD95A 0%, ${CAP} 55%, ${CAP_DARK} 100%)`
						: 'radial-gradient(circle at 50% 50%, #D9DDD8 0%, #D9DDD8 52%, #8E9690 54%, #6D756F 100%)',
					border: `${Math.round(size / 18)}px dashed ${up ? CAP_DARK : '#5A615C'}`,
					boxSizing: 'border-box',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					boxShadow: up ? `0 0 ${size / 4}px rgba(255,190,0,0.75)` : '0 6px 0 rgba(0,0,0,0.12)',
				}}
			>
				{showDigit ? (
					<div style={{fontSize: size * 0.5, fontWeight: 800, color: up ? 'white' : '#4A514C', fontFamily: mono, textShadow: up ? '0 2px 0 rgba(0,0,0,0.25)' : undefined}}>
						{up ? '1' : '0'}
					</div>
				) : null}
			</div>
		</div>
	);
};

/** Flip progress for bit `bit` given a timeline of values [{t, v}] (t in frames). */
const flipOf = (timeline: {t: number; v: number}[], bit: number, frame: number, len = 9) => {
	const on = (v: number) => ((v >> bit) & 1) as number;
	let state = on(timeline[0].v);
	let p = state;
	for (let k = 1; k < timeline.length; k++) {
		const {t, v} = timeline[k];
		if (frame < t) break;
		const next = on(v);
		if (next !== state) {
			p = interpolate(frame, [t, t + len], [state, next], ease);
			state = next;
		} else p = state;
	}
	return p;
};
const valueAt = (timeline: {t: number; v: number}[], frame: number) => {
	let v = timeline[0].v;
	for (const k of timeline) if (frame >= k.t) v = k.v;
	return v;
};
const bitsOf = (v: number, n: number) => Array.from({length: n}, (_, j) => (v >> (n - 1 - j)) & 1).join('');
const sumText = (v: number, n: number) => {
	const parts = Array.from({length: n}, (_, j) => 1 << (n - 1 - j)).filter((w) => v & w);
	return parts.length ? parts.join(' + ') : '0';
};

/* ------------------------------------------------------------------ */
/* BinaryLights: bottle tops labelled 8 4 2 1.                         */
/* props.modes[beat]: labels | count | read | patterns | solve         */
/* props.values[beat]: the number for read / patterns / solve          */
/* ------------------------------------------------------------------ */

export const BinaryLights: Visual = ({beat, beatFrame, beats, modes = [], values = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const mode = (modes as string[])[beat] ?? 'count';
	const target = (values as number[])[beat] ?? 0;
	const dur = beats[beat].dur;
	const W = 1700;
	const size = 190;
	const gap = 280;
	const rowY = 80;
	const labelY = rowY + size + 26;

	// 5th light slides in during "patterns"
	const fifth = mode === 'patterns' ? spring({frame: beatFrame - dur * 0.68, fps, config: {damping: 15}}) : 0;
	const n = mode === 'patterns' && beatFrame >= dur * 0.68 ? 5 : 4;
	const count = 4 + fifth;

	// timelines (value over time)
	let tl: {t: number; v: number}[] = [{t: 0, v: 0}];
	if (mode === 'labels') tl = [{t: 0, v: 0}, {t: dur * 0.1, v: 8}, {t: dur * 0.3, v: 0}];
	if (mode === 'count') {
		tl = [{t: 0, v: 0}, {t: dur * 0.16, v: 1}, {t: dur * 0.34, v: 2}, {t: dur * 0.52, v: 3}];
		const s0 = dur * 0.7;
		const step = (dur + 30 - s0) / 12;
		for (let v = 4; v <= 15; v++) tl.push({t: s0 + (v - 4) * step, v});
	}
	if (mode === 'read') tl = [{t: 0, v: 0}, {t: dur * 0.16, v: 8}, {t: dur * 0.28, v: 12}, {t: dur * 0.52, v: 13}];
	if (mode === 'patterns') tl = [{t: 0, v: 13}, {t: 10, v: 15}];
	if (mode === 'solve') tl = [{t: 0, v: 0}, {t: dur * 0.1, v: 8}, {t: dur * 0.42, v: 10}];
	const v = valueAt(tl, beatFrame);

	// which top is being "looked at"
	let focus = -1;
	if (mode === 'read') {
		const marks = [0.14, 0.26, 0.38, 0.5];
		marks.forEach((m, j) => {
			if (beatFrame >= dur * m) focus = j;
		});
		if (beatFrame > dur * 0.64) focus = -1;
	}
	if (mode === 'solve') {
		const marks = [0.04, 0.26, 0.4, 0.55];
		marks.forEach((m, j) => {
			if (beatFrame >= dur * m) focus = j;
		});
		if (beatFrame > dur * 0.7) focus = -1;
	}

	const labelA = (j: number) => {
		if (mode !== 'labels') return 1;
		return appear(beatFrame, dur * 0.48 + (3 - j) * dur * 0.07, 10);
	};

	// bottom lines
	let line1: React.ReactNode = null;
	let line2: React.ReactNode = null;
	if (mode === 'labels') {
		const a = appear(beatFrame, dur * 0.1, 10) * (1 - appear(beatFrame, dur * 0.3, 8));
		const b = appear(beatFrame, dur * 0.3, 10) * (1 - appear(beatFrame, dur * 0.48, 8));
		const c = appear(beatFrame, dur * 0.8, 12);
		line1 = (
			<div style={{position: 'relative', height: 90}}>
				<div style={{position: 'absolute', inset: 0, opacity: a}}>
					face up = <b style={{color: CAP_DARK}}>1</b> = on
				</div>
				<div style={{position: 'absolute', inset: 0, opacity: b}}>
					face down = <b style={{color: '#5A615C'}}>0</b> = off
				</div>
				<div style={{position: 'absolute', inset: 0, opacity: c, color: topic.accent}}>each one is double the one on its right</div>
			</div>
		);
	}
	if (mode === 'count' || mode === 'patterns' || mode === 'read' || mode === 'solve') {
		const nb = mode === 'patterns' && fifth > 0.5 ? 5 : 4;
		const showSum = mode === 'read' ? appear(beatFrame, dur * 0.66, 12) : 1;
		line1 = (
			<div style={{fontSize: 76, fontWeight: 800}}>
				<span style={{fontFamily: mono, letterSpacing: 6, color: colors.ink}}>{bitsOf(v, nb)}</span>
				<span style={{color: BLUE, opacity: showSum, marginLeft: 40}}>
					= {(mode === 'count' && v > 3) || !sumText(v, nb).includes('+') ? v : `${sumText(v, nb)} = ${v}`}
				</span>
			</div>
		);
	}
	if (mode === 'patterns') {
		const a = appear(beatFrame, dur * 0.3, 12);
		const b = appear(beatFrame, dur * 0.74, 12);
		line2 = (
			<div style={{position: 'relative', height: 80}}>
				<div style={{position: 'absolute', inset: 0, opacity: a * (1 - b)}}>
					4 lights: 0 to 15 → <b style={{color: BLUE}}>16 patterns = 2⁴</b>
				</div>
				<div style={{position: 'absolute', inset: 0, opacity: b}}>
					5 lights: 0 to 31 → <b style={{color: colors.good}}>32 patterns = 2⁵</b>
				</div>
			</div>
		);
	}
	if (mode === 'solve') {
		const steps = [
			{t: 0.04, txt: 'Does 8 fit in 10? Yes → on. 2 left.'},
			{t: 0.26, txt: 'Does 4 fit in 2? No → off.'},
			{t: 0.4, txt: 'Does 2 fit in 2? Yes → on. 0 left.'},
			{t: 0.55, txt: 'Nothing left → 1 is off.'},
		];
		let cur = steps[0];
		for (const s of steps) if (beatFrame >= dur * s.t) cur = s;
		const done = appear(beatFrame, dur * 0.72, 12);
		line2 = (
			<div style={{position: 'relative', height: 80}}>
				<div style={{position: 'absolute', inset: 0, opacity: (1 - done) * appear(beatFrame, dur * cur.t, 8)}}>{cur.txt}</div>
				<div style={{position: 'absolute', inset: 0, opacity: done, color: colors.good, fontWeight: 800}}>8 + 2 = 10 ✓</div>
			</div>
		);
	}

	// flying labels for "read": copies of 8, 4, 1 drop into the sum
	const fly = mode === 'read' ? interpolate(beatFrame, [dur * 0.62, dur * 0.62 + 24], [0, 1], ease) : 1;

	// k: index from the left among the visible tops; bit: index from the right
	const tops = Array.from({length: n}, (_, k) => ({k, bit: n - 1 - k}));

	return (
		<div style={{position: 'relative', width: W, height: '100%', margin: '0 auto'}}>
			{tops.map(({k, bit}) => {
				const isNew = n === 5 && k === 0;
				// old tops slide right by one slot as the 5th arrives on the left
				const slot = isNew ? 0 : (n === 5 ? k - 1 : k) + fifth;
				const x = W / 2 + (slot - (count - 1) / 2) * gap;
				const p = isNew ? 0 : flipOf(tl, bit, beatFrame, mode === 'count' ? 5 : 9);
				const lab = 1 << bit;
				const isFocus = isNew || (focus >= 0 && focus === 3 - bit);
				const ringA = isFocus ? 1 : 0;
				const lit = p > 0.5;
				return (
					<React.Fragment key={k}>
						<div
							style={{
								position: 'absolute',
								left: x - size / 2,
								top: rowY,
								opacity: isNew ? fifth : 1,
								transform: isNew ? `translateX(${(1 - fifth) * -200}px)` : undefined,
							}}
						>
							<BottleTop p={p} size={size} ring={ringA} />
						</div>
						<div
							style={{
								position: 'absolute',
								left: x - 100,
								width: 200,
								top: labelY,
								textAlign: 'center',
								fontSize: 72,
								fontWeight: 800,
								color: isNew ? colors.good : BLUE,
								opacity: (isNew ? fifth : labelA(bit)) * (mode === 'read' && !lit && fly > 0.5 ? 0.35 : 1),
							}}
						>
							{lab}
						</div>
						{/* × 2 arrow between this label and the one on its left */}
						{mode === 'labels' && bit < 3 ? (
							<div
								style={{
									position: 'absolute',
									left: x - gap / 2 - 60,
									width: 120,
									top: labelY + 14,
									textAlign: 'center',
									fontSize: 40,
									fontWeight: 800,
									color: topic.accent,
									opacity: appear(beatFrame, dur * 0.48 + (3 - bit - 1) * dur * 0.07 + 6, 10),
								}}
							>
								← ×2
							</div>
						) : null}
					</React.Fragment>
				);
			})}
			{/* bottom lines */}
			<div style={{position: 'absolute', left: 0, right: 0, top: labelY + 120, textAlign: 'center', fontSize: 60, fontWeight: 700}}>
				{line1}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: labelY + 230, textAlign: 'center', fontSize: 56, fontWeight: 700}}>
				{line2}
			</div>
			{/* flying copies of the lit labels */}
			{mode === 'read' && fly > 0 && fly < 1
				? [3, 2, 0].map((bit, i) => {
						const x0 = W / 2 + (3 - bit - 1.5) * gap;
						const x1 = W / 2 + 60 + i * 110;
						return (
							<div
								key={bit}
								style={{
									position: 'absolute',
									left: interpolate(fly, [0, 1], [x0, x1]) - 50,
									width: 100,
									top: interpolate(fly, [0, 1], [labelY, labelY + 130]),
									textAlign: 'center',
									fontSize: 72,
									fontWeight: 800,
									color: BLUE,
								}}
							>
								{1 << bit}
							</div>
						);
					})
				: null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* ByteBox: beat 0 one bit flipping; beat 1 eight bits = a byte = "A". */
/* ------------------------------------------------------------------ */

export const ByteBox: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const dur = beats[beat].dur;
	if (beat === 0) {
		const period = 26;
		const ph = Math.floor(Math.max(0, beatFrame - 14) / period);
		const local = Math.max(0, beatFrame - 14) - ph * period;
		const from = ph % 2;
		const p = beatFrame < 14 ? 0 : interpolate(local, [0, 9], [from, 1 - from], ease);
		return (
			<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 120}}>
				<div style={{transform: `scale(${pop(beatFrame, fps, 0)})`}}>
					<BottleTop p={p} size={260} />
				</div>
				<div style={{opacity: appear(beatFrame, 16, 12)}}>
					<div style={{fontSize: 120, fontWeight: 800, color: topic.accent}}>1 bit</div>
					<div style={{fontSize: 56, fontWeight: 700, marginTop: 10}}>
						one <span style={{color: BLUE, fontFamily: mono}}>0</span> or one <span style={{color: BLUE, fontFamily: mono}}>1</span>
					</div>
				</div>
			</div>
		);
	}
	const A = 65;
	const tl = [{t: 0, v: 0}, {t: dur * 0.28, v: A}];
	const boxA = appear(beatFrame, 4, 14);
	const letter = spring({frame: beatFrame - dur * 0.62, fps, config: {damping: 13}});
	const sz = 120;
	const gap = 142;
	const left = 60;
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto', top: 60}}>
			<div
				style={{
					position: 'absolute',
					left,
					top: 90,
					width: gap * 8 + 30,
					height: sz + 120,
					border: `6px solid ${topic.accent}`,
					borderRadius: 30,
					background: 'white',
					opacity: boxA,
				}}
			/>
			<div style={{position: 'absolute', left: left + 30, top: 10, fontSize: 60, fontWeight: 800, color: topic.accent, opacity: boxA}}>
				1 byte = 8 bits
			</div>
			{Array.from({length: 8}, (_, k) => {
				const bit = 7 - k;
				return (
					<div
						key={k}
						style={{
							position: 'absolute',
							left: left + 30 + k * gap + (gap - sz) / 2,
							top: 150,
							transform: `scale(${pop(beatFrame, fps, 4 + k * 3)})`,
						}}
					>
						<BottleTop p={flipOf(tl, bit, beatFrame)} size={sz} />
					</div>
				);
			})}
			<div
				style={{
					position: 'absolute',
					left: left + gap * 8 + 60,
					top: 150,
					fontSize: 90,
					fontWeight: 800,
					color: colors.muted,
					opacity: letter,
				}}
			>
				→
			</div>
			<div
				style={{
					position: 'absolute',
					left: left + gap * 8 + 170,
					top: 40,
					width: 300,
					height: 330,
					borderRadius: 30,
					background: topic.soft,
					border: `6px solid ${topic.accent}`,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					fontSize: 240,
					fontWeight: 800,
					color: colors.ink,
					transform: `scale(${letter})`,
				}}
			>
				A
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', fontSize: 56, fontWeight: 700, opacity: appear(beatFrame, dur * 0.7, 12)}}>
				one byte holds one letter
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* SizeNest: B → KB → MB → GB, each ≈ 1,000 of the one before.         */
/* modes: kb | mb | gb | bB                                            */
/* ------------------------------------------------------------------ */

const UNITS = ['B', 'KB', 'MB', 'GB'];
const UNIT_WORDS = ['byte', 'kilobyte', 'megabyte', 'gigabyte'];

export const SizeNest: Visual = ({beat, beatFrame, beats, modes = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const mode = (modes as string[])[beat] ?? 'kb';
	const dur = beats[beat].dur;
	const W = 1700;

	if (mode === 'bB') {
		const a = pop(beatFrame, fps, 4);
		const b = pop(beatFrame, fps, dur * 0.4);
		const card = (big: string, word: string, note: string, s: number, color: string) => (
			<div
				style={{
					width: 520,
					height: 440,
					background: 'white',
					borderRadius: 34,
					border: `6px solid ${color}`,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					transform: `scale(${s})`,
				}}
			>
				<div style={{fontSize: big === 'B' ? 230 : 150, fontWeight: 800, color, lineHeight: 1}}>{big}</div>
				<div style={{fontSize: 64, fontWeight: 800, marginTop: 20}}>{word}</div>
				<div style={{fontSize: 40, color: colors.muted, marginTop: 6}}>{note}</div>
			</div>
		);
		return (
			<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 120}}>
				{card('B', 'Big B = byte', '8 bits', a, topic.accent)}
				{card('b', 'small b = bit', 'one 0 or 1', b, BLUE)}
			</div>
		);
	}

	const lvl = mode === 'kb' ? 1 : mode === 'mb' ? 2 : 3;
	const fillT = interpolate(beatFrame, [10, dur * 0.55], [0, 1000], clamp);
	const groupA = appear(beatFrame, dur * 0.55, 12);
	const cols = 40;
	const cell = 13;
	const cgap = 3;
	const gx = 70;
	const gy = 175;
	const gw = cols * (cell + cgap);
	const gh = 25 * (cell + cgap);

	// chain of units at the top
	const chipW = 170;
	const arrowW = 190;
	const chainW = 4 * chipW + 3 * arrowW;
	const chainX = (W - chainW) / 2;

	return (
		<div style={{position: 'relative', width: W, height: '100%', margin: '0 auto'}}>
			{UNITS.map((u, i) => {
				const x = chainX + i * (chipW + arrowW);
				const isNow = i === lvl;
				const isPrev = i === lvl - 1;
				return (
					<React.Fragment key={u}>
						<div
							style={{
								position: 'absolute',
								left: x,
								top: 0,
								width: chipW,
								height: 90,
								borderRadius: 20,
								border: `5px solid ${isNow || isPrev ? topic.accent : colors.line}`,
								background: isNow ? topic.accent : 'white',
								color: isNow ? 'white' : i < lvl ? topic.accent : '#B5AE9F',
								fontSize: 50,
								fontWeight: 800,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								transform: `scale(${isNow ? 0.9 + 0.1 * pop(beatFrame, fps, dur * 0.55) : 1})`,
							}}
						>
							{u}
						</div>
						{i < 3 ? (
							<div
								style={{
									position: 'absolute',
									left: x + chipW,
									width: arrowW,
									top: 18,
									textAlign: 'center',
									fontSize: 38,
									fontWeight: 800,
									color: i === lvl - 1 ? topic.accent : '#B5AE9F',
								}}
							>
								× 1,000 →
							</div>
						) : null}
					</React.Fragment>
				);
			})}
			{/* legend */}
			<div style={{position: 'absolute', left: gx, top: gy - 64, fontSize: 38, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 14}}>
				<div style={{width: 30, height: 30, background: BLUE, borderRadius: 4}} /> = 1 {UNIT_WORDS[lvl - 1]}
				<span style={{color: BLUE, marginLeft: 20, fontWeight: 800}}>{Math.floor(fillT).toLocaleString('en-US')}</span>
			</div>
			{/* 1,000 little squares */}
			<div style={{position: 'absolute', left: gx, top: gy, width: gw, height: gh}}>
				{Array.from({length: 1000}, (_, i) => {
					const r = Math.floor(i / cols);
					const c = i % cols;
					const on = i < fillT;
					return (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: c * (cell + cgap),
								top: r * (cell + cgap),
								width: cell,
								height: cell,
								borderRadius: 2,
								background: on ? BLUE : '#E6E0D3',
							}}
						/>
					);
				})}
			</div>
			{/* the outline that groups them */}
			<div
				style={{
					position: 'absolute',
					left: gx - 16,
					top: gy - 16,
					width: gw + 26,
					height: gh + 26,
					border: `7px solid ${topic.accent}`,
					borderRadius: 18,
					opacity: groupA,
				}}
			/>
			{/* right side: the sentence */}
			<div style={{position: 'absolute', left: gx + gw + 90, top: gy - 10, width: W - (gx + gw + 90)}}>
				<div style={{fontSize: 60, fontWeight: 800, opacity: appear(beatFrame, 8, 12)}}>
					<span style={{color: BLUE}}>1,000</span> {UNITS[lvl - 1]}
				</div>
				<div style={{fontSize: 90, fontWeight: 800, color: topic.accent, marginTop: 10, opacity: groupA, transform: `scale(${0.8 + 0.2 * groupA})`, transformOrigin: 'left center'}}>
					≈ 1 {UNITS[lvl]}
				</div>
				<div style={{fontSize: 44, fontWeight: 700, color: colors.muted, opacity: groupA}}>one {UNIT_WORDS[lvl]}</div>
				{mode === 'mb' ? (
					<div
						style={{
							marginTop: 40,
							fontSize: 46,
							fontWeight: 800,
							background: 'white',
							border: `5px solid ${topic.accent}`,
							borderRadius: 20,
							padding: '12px 24px',
							display: 'inline-block',
							opacity: appear(beatFrame, dur * 0.6, 12),
						}}
					>
						📷 1 photo ≈ <span style={{color: BLUE}}>2 to 5 MB</span>
					</div>
				) : null}
				{mode === 'gb' ? (
					<div style={{marginTop: 40, fontSize: 36, color: colors.muted, lineHeight: 1.3, opacity: appear(beatFrame, dur * 0.65, 12)}}>
						Sometimes 1,024 = 2¹⁰.
						<br />
						1,000 is close enough.
					</div>
				) : null}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* BundleTank: a 1,000 MB bundle as a water tank.                      */
/* modes: photos (drains into ~5,000 small photos) | video (buckets)   */
/* ------------------------------------------------------------------ */

export const BundleTank: Visual = ({beat, beatFrame, beats, modes = []}) => {
	const topic = useTopic();
	const mode = (modes as string[])[beat] ?? 'photos';
	const dur = beats[beat].dur;
	const W = 1700;
	const tank = {x: 230, y: 50, w: 380, h: 480};
	let level = 1000;
	let photos = 0;
	let videos = 0;
	let dip = 0;
	if (mode === 'photos') {
		const t = interpolate(beatFrame, [dur * 0.15, dur + 20], [0, 1], clamp);
		level = 1000 * (1 - t);
		photos = Math.round((t * 5000) / 50) * 50;
	} else {
		const refill = interpolate(beatFrame, [0, 18], [0, 1], ease);
		const s0 = dur * 0.2;
		const per = (dur + 25 - s0) / 10;
		const k = Math.max(0, Math.min(10, Math.floor((beatFrame - s0) / per) + 1));
		const local = beatFrame - s0 - (k - 1) * per;
		const partial = beatFrame < s0 ? 0 : interpolate(local, [per * 0.3, per * 0.7], [0, 1], ease);
		videos = beatFrame < s0 ? 0 : k - 1 + (partial > 0.5 ? 1 : 0);
		const used = beatFrame < s0 ? 0 : (k - 1) * 100 + partial * 100;
		level = Math.max(0, refill * 1000 - used);
		dip = beatFrame < s0 || k > 10 ? 0 : Math.sin(Math.min(1, Math.max(0, local / per)) * Math.PI);
	}
	const lvlY = tank.y + tank.h * (1 - level / 1000);
	const fmt = (n: number) => n.toLocaleString('en-US');
	return (
		<div style={{position: 'relative', width: W, height: '100%', margin: '0 auto'}}>
			{/* scale */}
			{[0, 500, 1000].map((m) => (
				<div key={m} style={{position: 'absolute', left: tank.x - 220, width: 200, top: tank.y + tank.h * (1 - m / 1000) - 24, textAlign: 'right', fontSize: 36, fontWeight: 700, color: colors.muted}}>
					{fmt(m)} MB
				</div>
			))}
			{/* tank */}
			<div
				style={{
					position: 'absolute',
					left: tank.x,
					top: tank.y,
					width: tank.w,
					height: tank.h,
					border: `8px solid ${colors.ink}`,
					borderTop: 'none',
					borderRadius: '0 0 30px 30px',
					overflow: 'hidden',
					background: 'white',
				}}
			>
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: lvlY - tank.y,
						bottom: 0,
						background: 'linear-gradient(#5EA6E8, #2F78C4)',
					}}
				/>
			</div>
			<div style={{position: 'absolute', left: tank.x, width: tank.w, top: tank.y + tank.h + 14, textAlign: 'center', fontSize: 44, fontWeight: 800}}>
				1 GB bundle
			</div>
			<div style={{position: 'absolute', left: tank.x, width: tank.w, top: Math.min(lvlY, tank.y + tank.h - 60) + 10, textAlign: 'center', fontSize: 46, fontWeight: 800, color: level > 60 ? 'white' : BLUE}}>
				{fmt(Math.round(level))} MB
			</div>
			{/* right side */}
			<div style={{position: 'absolute', left: 800, top: 40, width: 880}}>
				{mode === 'photos' ? (
					<>
						<div style={{fontSize: 52, fontWeight: 700, opacity: appear(beatFrame, 6, 12)}}>
							📷 small chat photo ≈ <span style={{color: BLUE, fontWeight: 800}}>0.2 MB</span>
						</div>
						<div style={{fontSize: 130, fontWeight: 800, color: BLUE, marginTop: 40, opacity: appear(beatFrame, dur * 0.15, 10)}}>
							📷 {fmt(photos)}
						</div>
						<div style={{fontSize: 48, fontWeight: 700, color: colors.muted, opacity: appear(beatFrame, dur * 0.15, 10)}}>photos sent</div>
					</>
				) : (
					<>
						<div style={{fontSize: 52, fontWeight: 700, opacity: appear(beatFrame, 6, 12)}}>
							🎬 10-minute video ≈ <span style={{color: BLUE, fontWeight: 800}}>50 to 100 MB</span>
						</div>
						<div style={{fontSize: 130, fontWeight: 800, color: colors.bad, marginTop: 40, opacity: appear(beatFrame, dur * 0.2, 10)}}>
							🎬 {videos}
						</div>
						<div style={{fontSize: 48, fontWeight: 700, color: colors.muted, opacity: appear(beatFrame, dur * 0.2, 10)}}>videos of 100 MB</div>
						<div style={{fontSize: 44, fontWeight: 700, marginTop: 40, opacity: appear(beatFrame, dur * 0.35, 12)}}>
							💧 a text message ≈ <span style={{color: BLUE, fontWeight: 800}}>almost 0</span>
						</div>
					</>
				)}
			</div>
			{/* bucket scooping */}
			{mode === 'video' && beatFrame >= dur * 0.2 ? (
				<div style={{position: 'absolute', left: tank.x + tank.w / 2 - 60, top: tank.y - 110 + dip * Math.max(40, lvlY - tank.y + 10), fontSize: 120}}>🪣</div>
			) : null}
			{/* little photos flying out */}
			{mode === 'photos'
				? Array.from({length: 6}, (_, i) => {
						const t = ((beatFrame - dur * 0.15 + i * 9) % 54) / 54;
						if (beatFrame < dur * 0.15 || level < 10) return null;
						return (
							<div
								key={i}
								style={{
									position: 'absolute',
									left: interpolate(t, [0, 1], [tank.x + tank.w, 780]),
									top: tank.y + tank.h - 60 - Math.sin(t * Math.PI) * 90,
									fontSize: 46,
									opacity: interpolate(t, [0, 0.15, 0.85, 1], [0, 1, 1, 0]),
								}}
							>
								📷
							</div>
						);
					})
				: null}
			{mode === 'photos' ? (
				<div style={{position: 'absolute', left: tank.x + tank.w - 8, top: tank.y + tank.h - 50, width: 50, height: 26, background: colors.ink, borderRadius: '0 8px 8px 0'}} />
			) : null}
		</div>
	);
};

export const visuals = {BinaryLights, ByteBox, SizeNest, BundleTank};
