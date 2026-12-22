import React from 'react';
import {Easing, interpolate, useVideoConfig} from 'remotion';
import {appear, colors, font, pop, useTopic} from '../../theme';
import type {Visual, VisualProps} from '../registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const BLUE = '#1F5FA8';

/** Frame (inside the beat) at which fraction `f` of the narration is being spoken. */
const cue = (beats: VisualProps['beats'], beat: number, f: number) => 6 + f * Math.max(1, beats[beat].dur - 18);

/* ------------------------------------------------------------------ */
/* GoatPairs                                                           */
/* beat 0: two small herds (props.small, e.g. [6, 7]) pair up; the     */
/*         odd one out glows.                                          */
/* beat 1: props.total goats march in as pairs; the last one glows.    */
/* ------------------------------------------------------------------ */

const Goat: React.FC<{x: number; y: number; size: number; glow?: boolean; frame: number; opacity?: number}> = ({
	x,
	y,
	size,
	glow,
	frame,
	opacity = 1,
}) => {
	const topic = useTopic();
	const pulse = glow ? 1 + Math.sin(frame / 5) * 0.07 : 1;
	return (
		<div
			style={{
				position: 'absolute',
				left: x - size / 2,
				top: y - size / 2,
				fontSize: size,
				lineHeight: 1,
				opacity,
				transform: `scaleX(-1) scale(${pulse})`,
				filter: glow ? `drop-shadow(0 0 16px ${topic.accent})` : undefined,
			}}
		>
			🐐
		</div>
	);
};

const Herd: React.FC<{n: number; cx: number; beatFrame: number; t0: number; t1: number; glowAt: number; labelAt: number}> = ({
	n,
	cx,
	beatFrame,
	t0,
	t1,
	glowAt,
	labelAt,
}) => {
	const topic = useTopic();
	const pairs = Math.floor(n / 2);
	const odd = n % 2;
	const size = 84;
	const colW = 120;
	const cols = pairs + odd;
	const left = cx - ((cols - 1) * colW) / 2;
	const p = interpolate(beatFrame, [t0, t1], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const la = appear(beatFrame, labelAt, 15);
	return (
		<>
			{/* paddock */}
			<div
				style={{
					position: 'absolute',
					left: cx - 370,
					width: 740,
					top: 60,
					height: 330,
					borderRadius: 40,
					background: '#EDE3CB',
					opacity: 0.7,
				}}
			/>
			{Array.from({length: n}).map((_, i) => {
				// start: a loose line; end: pairs stacked in columns
				const sx = cx - ((n - 1) * 92) / 2 + i * 92;
				const sy = 225 + (i % 2 ? 22 : -22);
				const col = Math.floor(i / 2);
				const ex = left + col * colW;
				const ey = i === n - 1 && odd ? 225 : 155 + (i % 2) * 140;
				const x = interpolate(p, [0, 1], [sx, ex]);
				const y = interpolate(p, [0, 1], [sy, ey]);
				const lonely = odd === 1 && i === n - 1 && beatFrame >= glowAt;
				return <Goat key={i} x={x} y={y} size={size} frame={beatFrame} glow={lonely} />;
			})}
			{/* pair brackets */}
			{Array.from({length: pairs}).map((_, c) => (
				<div
					key={c}
					style={{
						position: 'absolute',
						left: left + c * colW - 50,
						top: 100,
						width: 100,
						height: 250,
						borderRadius: 30,
						border: `4px solid ${colors.good}`,
						opacity: interpolate(p, [0.8, 1], [0, 0.8], clamp),
					}}
				/>
			))}
			{odd ? (
				<div
					style={{
						position: 'absolute',
						left: left + pairs * colW - 50,
						top: 100,
						width: 100,
						height: 250,
						borderRadius: 30,
						border: `4px dashed ${topic.accent}`,
						opacity: appear(beatFrame, glowAt, 10),
						display: 'flex',
						alignItems: 'flex-end',
						justifyContent: 'center',
						fontSize: 56,
						fontWeight: 800,
						color: topic.accent,
						paddingBottom: 6,
					}}
				>
					?
				</div>
			) : null}
			<div
				style={{
					position: 'absolute',
					left: cx - 370,
					width: 740,
					top: 420,
					textAlign: 'center',
					fontSize: 60,
					fontWeight: 800,
					color: BLUE,
					opacity: la,
					transform: `translateY(${(1 - la) * 16}px)`,
				}}
			>
				{n} mod 2 = {odd} →{' '}
				<span style={{color: odd ? topic.accent : colors.good}}>{odd ? 'odd' : 'even'}</span>
			</div>
		</>
	);
};

export const GoatPairs: Visual = ({beat, beatFrame, beats, small = [6, 7], total = 37}) => {
	const topic = useTopic();
	const c = (f: number) => cue(beats, beat, f);
	if (beat === 0) {
		const [a, b] = small as number[];
		const m = appear(beatFrame, c(0.86), 15);
		return (
			<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
				<Herd n={a} cx={430} beatFrame={beatFrame} t0={c(0.02)} t1={c(0.22)} glowAt={c(0.26)} labelAt={c(0.64)} />
				<Herd n={b} cx={1270} beatFrame={beatFrame} t0={c(0.02)} t1={c(0.22)} glowAt={c(0.26)} labelAt={c(0.3)} />
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: 545,
						textAlign: 'center',
						opacity: m,
						transform: `scale(${0.9 + m * 0.1})`,
					}}
				>
					<span
						style={{
							fontSize: 56,
							fontWeight: 800,
							background: topic.accent,
							color: 'white',
							borderRadius: 20,
							padding: '6px 30px',
						}}
					>
						Even or odd? Use mod 2
					</span>
				</div>
			</div>
		);
	}
	// beat 1: the big herd
	const N = total as number;
	const pairs = Math.floor(N / 2);
	const odd = N % 2;
	const cols = pairs + odd;
	const colW = 1640 / cols;
	const size = 64;
	const marchFrom = c(0.0);
	const marchEnd = c(0.38);
	const per = (marchEnd - marchFrom) / cols;
	const glowAt = c(0.42);
	const la = appear(beatFrame, c(0.45), 15);
	const arrived = Math.min(pairs, Math.max(0, Math.floor((beatFrame - marchFrom) / per)));
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 70, height: 250, borderRadius: 40, background: '#EDE3CB', opacity: 0.7}} />
			{Array.from({length: N}).map((_, i) => {
				const col = Math.floor(i / 2);
				const ex = 30 + colW / 2 + col * colW;
				const ey = i === N - 1 && odd ? 195 : 135 + (i % 2) * 120;
				const t = interpolate(beatFrame, [marchFrom + col * per, marchFrom + col * per + 14], [0, 1], {
					...clamp,
					easing: Easing.out(Easing.cubic),
				});
				const x = interpolate(t, [0, 1], [-80, ex]);
				return <Goat key={i} x={x} y={ey - Math.abs(Math.sin(t * Math.PI * 3)) * 10} size={size} frame={beatFrame} glow={odd === 1 && i === N - 1 && beatFrame >= glowAt} opacity={t > 0 ? 1 : 0} />;
			})}
			<div style={{position: 'absolute', left: 30, top: 340, fontSize: 46, fontWeight: 800, color: colors.good}}>
				{arrived} pairs
			</div>
			<div
				style={{
					position: 'absolute',
					right: 30,
					top: 340,
					fontSize: 46,
					fontWeight: 800,
					color: topic.accent,
					opacity: appear(beatFrame, glowAt, 10),
				}}
			>
				1 goat left alone
			</div>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 440,
					textAlign: 'center',
					fontSize: 84,
					fontWeight: 800,
					color: BLUE,
					opacity: la,
					transform: `scale(${0.85 + 0.15 * la})`,
				}}
			>
				{N} mod 2 = {odd} → <span style={{color: topic.accent}}>{odd ? 'odd' : 'even'}</span>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* SackCheck: numbered sacks; every `every`-th one is checked.         */
/* beat 0: sacks appear, a hand counts 1, 2, 3 and checks sack 3.      */
/* beat 1: each sack's "mod 3" shows; the zeros get a magnifier.       */
/* ------------------------------------------------------------------ */

const Sack: React.FC<{x: number; y: number; n: number; s: number; lit: boolean}> = ({x, y, n, s, lit}) => (
	<div
		style={{
			position: 'absolute',
			left: x - 52,
			top: y,
			width: 104,
			height: 140,
			transform: `scale(${s})`,
			transformOrigin: '50% 100%',
		}}
	>
		<div
			style={{
				position: 'absolute',
				left: 30,
				top: 0,
				width: 44,
				height: 26,
				background: '#B58F5A',
				borderRadius: '12px 12px 4px 4px',
			}}
		/>
		<div
			style={{
				position: 'absolute',
				left: 0,
				top: 20,
				width: 104,
				height: 120,
				background: lit ? '#F1D9A8' : '#D9BC8C',
				border: `4px solid ${lit ? colors.good : '#B58F5A'}`,
				borderRadius: '34px 34px 26px 26px',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontSize: 52,
				fontWeight: 800,
				color: BLUE,
			}}
		>
			{n}
		</div>
	</div>
);

export const SackCheck: Visual = ({beat, beatFrame, beats, count = 12, every = 3}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const N = count as number;
	const E = every as number;
	const c = (f: number) => cue(beats, beat, f);
	const x0 = 220;
	const step = (1700 - x0 - 40) / N;
	const sx = (i: number) => x0 + step / 2 + i * step;
	const sackY = 130;
	// beat 0: counting hand over sacks 1..E
	const countStart = c(0.15);
	const hop = 16;
	const handIdx = Math.min(E - 1, Math.max(0, Math.floor((beatFrame - countStart) / hop)));
	const handOn = beat === 0 && beatFrame >= countStart;
	const firstChecked = beat === 0 && beatFrame >= countStart + E * hop;
	// beat 1: remainders appear left to right, then the zeros are called out
	const remFrom = c(0.02);
	const remEnd = c(0.45);
	const remPer = (remEnd - remFrom) / N;
	const zeros = Array.from({length: N}, (_, i) => i + 1).filter((n) => n % E === 0);
	const callAt = (z: number) => c(0.68 + (0.94 - 0.68) * (zeros.indexOf(z) / Math.max(1, zeros.length - 1)));
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{beat === 1 ? (
				<div style={{position: 'absolute', left: 10, top: 380, fontSize: 46, fontWeight: 800, color: colors.muted, opacity: appear(beatFrame, remFrom)}}>
					mod {E}:
				</div>
			) : null}
			{Array.from({length: N}).map((_, i) => {
				const n = i + 1;
				const s = beat === 0 ? pop(beatFrame, fps, 2 + i * 3) : 1;
				const isZero = n % E === 0;
				const remA = beat === 1 ? appear(beatFrame, remFrom + i * remPer, 8) : 0;
				const called = beat === 1 && isZero && beatFrame >= callAt(n);
				const checked = called || (beat === 0 && n === E && firstChecked);
				const ca = beat === 1 ? pop(beatFrame, fps, callAt(n)) : pop(beatFrame, fps, countStart + E * hop);
				return (
					<React.Fragment key={i}>
						<Sack x={sx(i)} y={sackY} n={n} s={s} lit={checked} />
						{checked ? (
							<div
								style={{
									position: 'absolute',
									left: sx(i) - 34,
									top: sackY - 70,
									fontSize: 64,
									transform: `scale(${ca})`,
								}}
							>
								🔍
							</div>
						) : null}
						{beat === 1 ? (
							<div
								style={{
									position: 'absolute',
									left: sx(i) - 40,
									top: 366,
									width: 80,
									height: 80,
									borderRadius: 40,
									border: `5px solid ${isZero && remA > 0.5 ? colors.good : 'transparent'}`,
									background: called ? '#E3F3EA' : 'transparent',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontSize: 52,
									fontWeight: 800,
									color: isZero ? colors.good : BLUE,
									opacity: remA,
								}}
							>
								{n % E}
							</div>
						) : null}
					</React.Fragment>
				);
			})}
			{handOn ? (
				<>
					<div
						style={{
							position: 'absolute',
							left: sx(handIdx) - 36,
							top: sackY + 170,
							fontSize: 70,
							transform: `translateY(${-Math.abs(Math.sin(((beatFrame - countStart) / hop) * Math.PI)) * 14}px)`,
						}}
					>
						👆🏾
					</div>
					{Array.from({length: handIdx + 1}).map((_, k) => (
						<div
							key={k}
							style={{
								position: 'absolute',
								left: sx(k) - 50,
								top: sackY + 260,
								width: 100,
								textAlign: 'center',
								fontSize: 54,
								fontWeight: 800,
								color: k === E - 1 ? colors.good : BLUE,
							}}
						>
							{k + 1}
						</div>
					))}
				</>
			) : null}
			{beat === 0 ? (
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: 520,
						textAlign: 'center',
						fontSize: 64,
						fontWeight: 800,
						opacity: appear(beatFrame, c(0.75)),
					}}
				>
					🐛 Which sacks? <span style={{color: topic.accent}}>3 … and then?</span>
				</div>
			) : (
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: 500,
						textAlign: 'center',
						fontSize: 64,
						fontWeight: 800,
						color: colors.good,
						opacity: appear(beatFrame, c(0.55)),
					}}
				>
					mod {E} = 0 → check:{' '}
					{zeros.map((z, k) => (
						<span key={z} style={{opacity: appear(beatFrame, callAt(z), 8)}}>
							{z}
							{k < zeros.length - 1 ? ', ' : ''}
						</span>
					))}
				</div>
			)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* ClockWrap: a dial of n positions (12 = clock, 7 = days). A hand     */
/* walks `steps` places from `start`; a counter shows the total and    */
/* what the dial shows (the remainder). Lines appear on the right.     */
/* props.n, props.labels (optional, one per position 0..n-1),          */
/* props.marker (emoji in the hub), props.steps[beat] = {start, steps, */
/*   walk: [from, to] (fractions of narration), intro?: [from, to]    */
/*   (cards pop in), lines: [{at, text, good?}]}                       */
/* ------------------------------------------------------------------ */

type WrapStep = {
	start: number;
	steps: number;
	walk?: [number, number];
	intro?: [number, number];
	lines?: {at: number; text: string; good?: boolean}[];
};

export const ClockWrap: Visual = ({beat, beatFrame, beats, n = 12, labels, marker, steps = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const N = n as number;
	const cfg = ((steps as WrapStep[])[beat] ?? (steps as WrapStep[])[0]) as WrapStep;
	const c = (f: number) => cue(beats, beat, f);
	const isClock = N === 12 && !labels;
	const lab = (k: number) => (labels ? (labels as string[])[k] : k === 0 ? '12' : String(k));

	// walking
	const [w0, w1] = cfg.walk ?? [0, 0];
	const wf0 = c(w0);
	const wf1 = c(w1);
	const per = cfg.steps > 0 ? (wf1 - wf0) / cfg.steps : 1;
	const tt = Math.max(0, Math.min(cfg.steps, (beatFrame - wf0) / per));
	const whole = Math.floor(tt);
	const frac = tt - whole;
	const eased = whole >= cfg.steps ? 0 : Easing.inOut(Easing.cubic)(Math.min(1, frac * 1.6));
	const value = cfg.start + whole + eased; // continuous position (counted)
	const counted = cfg.start + Math.min(cfg.steps, whole + (frac > 0.6 ? 1 : 0));
	const pos = ((Math.round(value) % N) + N) % N;
	const angle = (value / N) * 360;

	// dial geometry
	const cx = 380;
	const cy = 330;
	const R = isClock ? 290 : 300;
	const introA = (k: number) => {
		if (!cfg.intro) return 1;
		const [i0, i1] = cfg.intro;
		return pop(beatFrame, fps, c(i0) + (k / N) * (c(i1) - c(i0)));
	};
	const wraps = Math.floor(value / N) - Math.floor(cfg.start / N);
	const showCounter = cfg.steps > 0;
	const unit = isClock ? 'Hours counted' : 'Days counted';
	const shows = isClock ? 'Clock shows' : 'Day number';

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* face */}
			<div
				style={{
					position: 'absolute',
					left: cx - R,
					top: cy - R,
					width: R * 2,
					height: R * 2,
					borderRadius: R,
					background: isClock ? 'white' : 'rgba(255,255,255,0.55)',
					border: `8px solid ${isClock ? colors.ink : colors.line}`,
				}}
			/>
			{Array.from({length: N}).map((_, k) => {
				const a = (k / N) * 2 * Math.PI;
				const r = isClock ? R - 62 : R - 30;
				const x = cx + Math.sin(a) * r;
				const y = cy - Math.cos(a) * r;
				const here = pos === k && (showCounter ? beatFrame >= wf0 : k === cfg.start);
				const s = introA(k);
				if (isClock) {
					return (
						<div
							key={k}
							style={{
								position: 'absolute',
								left: x - 44,
								top: y - 44,
								width: 88,
								height: 88,
								borderRadius: 44,
								background: here ? topic.accent : 'transparent',
								color: here ? 'white' : colors.ink,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontSize: 54,
								fontWeight: 800,
							}}
						>
							{lab(k)}
						</div>
					);
				}
				return (
					<div
						key={k}
						style={{
							position: 'absolute',
							left: x - 72,
							top: y - 56,
							width: 144,
							height: 112,
							borderRadius: 22,
							background: here ? topic.soft : 'white',
							border: `5px solid ${here ? topic.accent : colors.line}`,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							transform: `scale(${s})`,
							lineHeight: 1.05,
						}}
					>
						<div style={{fontSize: 40, fontWeight: 800, color: here ? topic.accent : colors.ink}}>{lab(k)}</div>
						<div style={{fontSize: 40, fontWeight: 800, color: BLUE}}>{k}</div>
					</div>
				);
			})}
			{/* hand */}
			<div
				style={{
					position: 'absolute',
					left: cx - 9,
					top: cy - (isClock ? 175 : 150),
					width: 18,
					height: isClock ? 175 : 150,
					borderRadius: 9,
					background: topic.accent,
					transformOrigin: '50% 100%',
					transform: `rotate(${angle}deg)`,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: cx - (marker ? 50 : 20),
					top: cy - (marker ? 50 : 20),
					width: marker ? 100 : 40,
					height: marker ? 100 : 40,
					borderRadius: 50,
					background: marker ? 'white' : colors.ink,
					border: marker ? `5px solid ${topic.accent}` : undefined,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					fontSize: 56,
				}}
			>
				{(marker as string) ?? ''}
			</div>
			{/* counter */}
			{showCounter ? (
				<div style={{position: 'absolute', left: 820, top: 10, display: 'flex', gap: 30, opacity: appear(beatFrame, wf0 - 12, 10)}}>
					<div style={{background: 'white', border: `4px solid ${colors.line}`, borderRadius: 26, padding: '12px 30px', minWidth: 330}}>
						<div style={{fontSize: 34, fontWeight: 700, color: colors.muted}}>{unit}</div>
						<div style={{fontSize: 96, fontWeight: 800, color: BLUE, lineHeight: 1.05}}>{counted}</div>
					</div>
					<div
						style={{
							background: topic.soft,
							border: `4px solid ${topic.accent}`,
							borderRadius: 26,
							padding: '12px 30px',
							minWidth: 330,
						}}
					>
						<div style={{fontSize: 34, fontWeight: 700, color: topic.accent}}>{shows}</div>
						<div style={{fontSize: 96, fontWeight: 800, color: topic.accent, lineHeight: 1.05}}>
							{isClock ? lab(pos) : `${pos} ${lab(pos)}`}
						</div>
					</div>
				</div>
			) : null}
			{showCounter && wraps > 0 ? (
				<div style={{position: 'absolute', left: 830, top: 196, fontSize: 36, fontWeight: 700, color: colors.muted}}>
					↻ went round {wraps === 1 ? 'once' : `${wraps} times`}
				</div>
			) : null}
			{/* lines */}
			<div style={{position: 'absolute', left: 830, top: showCounter ? 260 : 120, fontFamily: font}}>
				{(cfg.lines ?? []).map((l, i) => {
					const a = appear(beatFrame, c(l.at), 12);
					return (
						<div
							key={i}
							style={{
								fontSize: l.good ? 76 : 64,
								fontWeight: 800,
								color: l.good ? colors.good : BLUE,
								opacity: a,
								transform: `translateX(${(1 - a) * 30}px)`,
								lineHeight: 1.35,
							}}
						>
							{l.text}
						</div>
					);
				})}
			</div>
		</div>
	);
};

export const visuals = {GoatPairs, SackCheck, ClockWrap};
