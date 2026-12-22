import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual, VisualProps} from '../registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const BLUE = '#1F5FA8';

/** Frame (inside the beat) at which fraction `f` of the narration is being spoken. */
const cue = (beats: VisualProps['beats'], beat: number, f: number) => 6 + f * Math.max(1, beats[beat].dur - 18);

/* ------------------------------------------------------------------ */
/* RunawayBars: 6 shared by smaller and smaller amounts.               */
/* Left: the story (beat 0 baskets of mangoes, beat 1 sugar packets,   */
/* beat 2 empty packets that never use up the sugar).                  */
/* Right: one bar per division; 600 runs off the top; ÷0 is a "?".     */
/* props.cues[beat][k]: fraction of the narration when step k starts.  */
/* ------------------------------------------------------------------ */

const ROWS = [
	{by: '3', v: 2},
	{by: '2', v: 3},
	{by: '1', v: 6},
	{by: '0.5', v: 12},
	{by: '0.1', v: 60},
	{by: '0.01', v: 600},
	{by: '0', v: NaN},
];
const BEAT_ROWS = [
	[0, 1, 2],
	[3, 4, 5],
	[6],
];

const Packet: React.FC<{x: number; y: number; w: number; empty?: boolean; o?: number}> = ({x, y, w, empty, o = 1}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: w,
			height: w * 1.25,
			borderRadius: Math.max(2, w * 0.18),
			background: empty ? 'transparent' : 'white',
			border: `${Math.max(1, w * 0.08)}px ${empty ? 'dashed' : 'solid'} ${empty ? colors.muted : '#9AA7A0'}`,
			opacity: o,
			boxShadow: empty ? undefined : `inset 0 ${-w * 0.55}px 0 #F4F1EA`,
		}}
	/>
);

const SugarSack: React.FC<{x: number; y: number; label?: string}> = ({x, y, label = '6 kg'}) => (
	<div style={{position: 'absolute', left: x, top: y, width: 200, height: 220}}>
		<div style={{position: 'absolute', left: 70, top: 0, width: 60, height: 34, background: '#C9C2B4', borderRadius: '16px 16px 6px 6px'}} />
		<div
			style={{
				position: 'absolute',
				left: 0,
				top: 26,
				width: 200,
				height: 194,
				background: 'white',
				border: `6px solid #C9C2B4`,
				borderRadius: '60px 60px 40px 40px',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			<div style={{fontSize: 34, fontWeight: 800, color: colors.muted, letterSpacing: 2}}>SUGAR</div>
			<div style={{fontSize: 56, fontWeight: 800, color: BLUE}}>{label}</div>
		</div>
	</div>
);

export const RunawayBars: Visual = ({beat, beatFrame, beats, cues = [[0, 0.4, 0.67], [0.22, 0.41, 0.55, 0.71], [0.17, 0.55, 0.91]]}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const C = cues as number[][];
	const at = (k: number) => cue(beats, beat, C[beat]?.[k] ?? 0);
	// which step of this beat are we in?
	let step = 0;
	(C[beat] ?? []).forEach((_, k) => {
		if (beatFrame >= at(k)) step = k;
	});

	/* ---------------- chart (right) ---------------- */
	const chartX = 860;
	const chartW = 840;
	const base = 540;
	const slot = chartW / ROWS.length;
	const unit = 6.4; // px per unit: 60 → 384 px
	const rowShownAt = (r: number): number | null => {
		for (let b = 0; b < BEAT_ROWS.length; b++) {
			const k = BEAT_ROWS[b].indexOf(r);
			if (k >= 0) {
				if (b < beat) return -1000;
				if (b > beat) return null;
				const answerDelay = b === 0 ? 0.22 : b === 1 ? 0.1 : 0.88;
				const f = b === 2 ? answerDelay : (C[b]?.[k] ?? 0) + (b === 0 ? 0.2 : 0.07);
				return cue(beats, beat, f);
			}
		}
		return null;
	};

	const chart = (
		<div style={{position: 'absolute', left: chartX, top: 0, width: chartW, height: base + 80}}>
			{/* clip area for bars */}
			<div style={{position: 'absolute', left: 0, top: 0, width: chartW, height: base, overflow: 'hidden'}}>
				{ROWS.map((r, i) => {
					const t0 = rowShownAt(i);
					if (t0 === null || Number.isNaN(r.v)) return null;
					const g = spring({frame: beatFrame - t0, fps, config: {damping: 18, stiffness: r.v > 100 ? 40 : 110}});
					const h = r.v * unit * g;
					const runaway = r.v * unit > base - 60;
					return (
						<React.Fragment key={i}>
							<div
								style={{
									position: 'absolute',
									left: i * slot + slot / 2 - 40,
									top: base - h,
									width: 80,
									height: h,
									background: runaway ? topic.accent : BLUE,
									borderRadius: '12px 12px 0 0',
								}}
							/>
							{!runaway ? (
								<div
									style={{
										position: 'absolute',
										left: i * slot,
										width: slot,
										top: base - h - 54,
										textAlign: 'center',
										fontSize: 44,
										fontWeight: 800,
										color: BLUE,
										opacity: g,
									}}
								>
									{r.v}
								</div>
							) : null}
						</React.Fragment>
					);
				})}
			</div>
			{/* the runaway label */}
			{(() => {
				const t0 = rowShownAt(5);
				if (t0 === null) return null;
				const a = appear(beatFrame, t0 + 18, 12);
				return (
					<div
						style={{
							position: 'absolute',
							left: 5 * slot + slot / 2 - 90,
							width: 180,
							top: 10,
							textAlign: 'center',
							fontSize: 44,
							fontWeight: 800,
							color: 'white',
							opacity: a,
						}}
					>
						<div style={{background: topic.accent, borderRadius: 14, padding: '2px 0'}}>600 ↑</div>
					</div>
				);
			})()}
			{/* the ? for ÷0 */}
			{(() => {
				const t0 = rowShownAt(6);
				if (t0 === null) return null;
				const s = pop(beatFrame, fps, t0);
				return (
					<div
						style={{
							position: 'absolute',
							left: 6 * slot + slot / 2 - 50,
							top: base - 260,
							width: 100,
							height: 240,
							border: `5px dashed ${colors.bad}`,
							borderRadius: 16,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: 120,
							fontWeight: 800,
							color: colors.bad,
							transform: `scale(${s})`,
						}}
					>
						?
					</div>
				);
			})()}
			{/* axis + labels */}
			<div style={{position: 'absolute', left: 0, top: base, width: chartW, height: 6, background: colors.ink, borderRadius: 3}} />
			{ROWS.map((r, i) => {
				const t0 = rowShownAt(i);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: i * slot,
							width: slot,
							top: base + 14,
							textAlign: 'center',
							fontSize: 36,
							fontWeight: 800,
							color: r.by === '0' ? colors.bad : colors.ink,
							opacity: t0 === null ? 0.25 : 1,
						}}
					>
						÷{r.by}
					</div>
				);
			})}
		</div>
	);

	/* ---------------- story (left) ---------------- */
	let story: React.ReactNode = null;
	const LW = 780;
	const eq = (txt: React.ReactNode, color = BLUE, a = 1) => (
		<div
			style={{
				position: 'absolute',
				left: 0,
				width: LW,
				top: 520,
				textAlign: 'center',
				fontSize: 72,
				fontWeight: 800,
				color,
				opacity: a,
			}}
		>
			{txt}
		</div>
	);
	if (beat === 0) {
		const Ks = [3, 2, 1];
		const K = Ks[step];
		const prevK = Ks[Math.max(0, step - 1)];
		const tr = step === 0 ? 1 : spring({frame: beatFrame - at(step), fps, config: {damping: 16}});
		const bx = (k: number, kk: number) => (LW / (kk + 1)) * (k + 1);
		const mangoPos = (i: number, kk: number) => {
			const k = i % kk;
			const s = Math.floor(i / kk);
			const per = 6 / kk;
			const cols = Math.min(3, per);
			const col = s % cols;
			const row = Math.floor(s / cols);
			return {x: bx(k, kk) + (col - (cols - 1) / 2) * 58, y: 300 - row * 50};
		};
		const faces = ['🧒🏾', '👧🏿', '👦🏾'];
		story = (
			<>
				{Array.from({length: K}).map((_, k) => (
					<div
						key={`${step}-${k}`}
						style={{position: 'absolute', left: bx(k, K) - 100, top: 40, width: 200, textAlign: 'center', opacity: step === 0 ? appear(beatFrame, 4) : tr}}
					>
						<div style={{fontSize: 90}}>{faces[k]}</div>
						<div style={{fontSize: 140, marginTop: 120}}>🧺</div>
					</div>
				))}
				{Array.from({length: 6}).map((_, i) => {
					const a = mangoPos(i, prevK);
					const b = mangoPos(i, K);
					const x = interpolate(tr, [0, 1], [a.x, b.x]);
					const y = interpolate(tr, [0, 1], [a.y, b.y]) - Math.sin(tr * Math.PI) * 90;
					return (
						<div key={i} style={{position: 'absolute', left: x - 30, top: y - 30, fontSize: 60}}>
							🥭
						</div>
					);
				})}
				{eq(
					<>
						6 ÷ {K} = {6 / K}
					</>,
					BLUE,
					appear(beatFrame, cue(beats, beat, (C[0]?.[step] ?? 0) + 0.2), 10),
				)}
			</>
		);
	} else if (beat === 1) {
		const sizes = [
			{by: '0.5', n: 12, cols: 6, w: 56, gap: 22},
			{by: '0.1', n: 60, cols: 15, w: 30, gap: 12},
			{by: '0.01', n: 600, cols: 40, w: 9, gap: 3},
		];
		const s = sizes[Math.min(2, step)];
		const t0 = at(Math.min(2, step)) + 4;
		const gridW = s.cols * (s.w + s.gap) - s.gap;
		const gx = (LW - gridW) / 2;
		story = (
			<>
				<SugarSack x={LW / 2 - 100} y={0} />
				<div style={{position: 'absolute', left: 0, width: LW, top: 232, textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted}}>
					{s.by} kg in each packet
				</div>
				{Array.from({length: s.n}).map((_, i) => {
					const col = i % s.cols;
					const row = Math.floor(i / s.cols);
					const o = appear(beatFrame, t0 + (i / s.n) * 24, 6);
					return <Packet key={`${step}-${i}`} x={gx + col * (s.w + s.gap)} y={290 + row * (s.w * 1.25 + s.gap)} w={s.w} o={o} />;
				})}
				{eq(
					<>
						6 ÷ {s.by} = {6 / Number(s.by) === 600 ? '600' : Math.round(6 / Number(s.by))}
					</>,
					step >= 2 && beatFrame > at(3) ? topic.accent : BLUE,
					appear(beatFrame, t0 + 10, 10),
				)}
			</>
		);
	} else {
		// beat 2: empty packets pile up for ever; the sugar never shrinks
		const start = at(0);
		const made = Math.max(0, Math.floor((beatFrame - start) * 1.6));
		const cols = 26;
		const w = 20;
		const gap = 6;
		const maxVisible = cols * 6;
		const visible = Math.min(made, maxVisible);
		const gridW = cols * (w + gap) - gap;
		const gx = (LW - gridW) / 2;
		const night = interpolate(beatFrame, [at(1), at(1) + 40], [0, 1], clamp);
		story = (
			<>
				<div style={{position: 'absolute', left: LW - 140, top: 0, fontSize: 70, opacity: 1 - night}}>☀️</div>
				<div style={{position: 'absolute', left: LW - 140, top: 0, fontSize: 70, opacity: night}}>🌙</div>
				<SugarSack x={LW / 2 - 100} y={0} label="6 kg" />
				<div style={{position: 'absolute', left: 0, width: LW, top: 232, textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted}}>
					0 kg in each packet
				</div>
				{Array.from({length: visible}).map((_, i) => {
					const col = i % cols;
					const row = Math.floor(i / cols);
					return <Packet key={i} x={gx + col * (w + gap)} y={290 + row * (w * 1.25 + gap)} w={w} empty />;
				})}
				<div style={{position: 'absolute', left: 0, width: LW, top: 520, textAlign: 'center', fontSize: 46, fontWeight: 800, color: colors.muted, opacity: 1 - appear(beatFrame, at(2) - 6, 10)}}>
					packets: <span style={{color: BLUE}}>{made.toLocaleString('en-US')}</span> · sugar: <span style={{color: BLUE}}>6 kg</span>
				</div>
				{eq(
					<>
						6 ÷ 0 = <span style={{color: colors.bad}}>?</span>
					</>,
					colors.ink,
					appear(beatFrame, at(2), 10),
				)}
			</>
		);
	}

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: LW, height: 620}}>{story}</div>
			{chart}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* ZeroCheck: beat 0 checks 6 ÷ 2 = 3 by multiplying back.            */
/* beat 1: ? × 0 = 6. Numbers (props.tries) try the slot; each gives  */
/* 0 and gets a red ✗.                                                */
/* ------------------------------------------------------------------ */

export const ZeroCheck: Visual = ({beat, beatFrame, beats, tries = ['5', '1,000', '1,000,000']}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = (f: number) => cue(beats, beat, f);
	const T = tries as string[];
	if (beat === 0) {
		const a1 = appear(beatFrame, c(0.3), 12);
		const a2 = appear(beatFrame, c(0.62), 12);
		const loop = interpolate(beatFrame, [c(0.62), c(0.62) + 25], [0, 1], clamp);
		return (
			<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: 30,
						textAlign: 'center',
						fontSize: 60,
						fontWeight: 800,
						color: topic.accent,
						opacity: appear(beatFrame, 4),
					}}
				>
					Every division has a check
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 160, textAlign: 'center', fontSize: 120, fontWeight: 800, color: BLUE, opacity: a1}}>
					6 ÷ 2 = <span style={{color: colors.ink}}>3</span>
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontSize: 44, fontWeight: 700, color: colors.muted, opacity: a2}}>
					because
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 390, textAlign: 'center', fontSize: 120, fontWeight: 800, color: colors.good, opacity: a2}}>
					3 × 2 = 6{' '}
					<span style={{display: 'inline-block', transform: `scale(${pop(beatFrame, fps, c(0.62) + 20)})`}}>✓</span>
				</div>
				{/* little loop arrow from the answer back down */}
				<svg width={300} height={300} style={{position: 'absolute', left: 1180, top: 190, opacity: loop}}>
					<path d="M 20 60 C 180 60, 180 260, 20 260" stroke={colors.good} strokeWidth={8} fill="none" strokeDasharray={600} strokeDashoffset={600 * (1 - loop)} />
					<path d="M 40 240 L 18 260 L 42 282" stroke={colors.good} strokeWidth={8} fill="none" opacity={loop > 0.95 ? 1 : 0} />
				</svg>
			</div>
		);
	}
	// beat 1
	const tryAt = (k: number) => c(0.28 + k * 0.16);
	let cur = -1;
	T.forEach((_, k) => {
		if (beatFrame >= tryAt(k)) cur = k;
	});
	const slotText = cur >= 0 ? T[cur] : '?';
	const stamp = pop(beatFrame, fps, c(0.86));
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0, fontSize: 46, fontWeight: 800, color: colors.muted, opacity: appear(beatFrame, 2)}}>
				6 ÷ 0 = ? needs:
			</div>
			<div style={{position: 'absolute', left: 0, top: 90, display: 'flex', alignItems: 'center', gap: 24, fontSize: 100, fontWeight: 800, opacity: appear(beatFrame, 6)}}>
				<div
					style={{
						minWidth: 220,
						height: 150,
						padding: '0 24px',
						border: `6px solid ${topic.accent}`,
						borderRadius: 26,
						background: 'white',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						color: BLUE,
						fontSize: slotText.length > 5 ? 72 : 100,
						transform: `scale(${cur >= 0 ? pop(beatFrame, fps, tryAt(cur)) : 1})`,
					}}
				>
					{slotText}
				</div>
				<div>
					× <span style={{color: colors.bad}}>0</span> = 6
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, top: 290, fontSize: 56, fontWeight: 800, color: colors.bad, opacity: appear(beatFrame, c(0.58), 12)}}>
				Anything × 0 = 0
			</div>
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 400,
					fontSize: 78,
					fontWeight: 800,
					color: 'white',
					background: colors.bad,
					borderRadius: 24,
					padding: '8px 40px',
					transform: `scale(${stamp}) rotate(-3deg)`,
					opacity: stamp > 0.01 ? 1 : 0,
				}}
			>
				No number works
			</div>
			{/* the tries */}
			<div style={{position: 'absolute', left: 1000, top: 20, width: 700}}>
				{T.map((t, k) => {
					const a = appear(beatFrame, tryAt(k) + 14, 10);
					return (
						<div key={k} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 60, fontWeight: 800, marginBottom: 40, opacity: a}}>
							<span style={{color: BLUE}}>
								{t} × 0 = <span style={{color: colors.bad}}>0</span>
							</span>
							<span style={{color: colors.bad, fontSize: 70, transform: `scale(${pop(beatFrame, fps, tryAt(k) + 20)})`}}>✗</span>
						</div>
					);
				})}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* ZeroTop: six children with empty baskets: 0 ÷ 6 = 0 ✓.              */
/* Then 6 ÷ 0 with the 0 underlined in red.                            */
/* ------------------------------------------------------------------ */

export const ZeroTop: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const c = (f: number) => cue(beats, beat, f);
	const faces = ['🧒🏾', '👧🏿', '👦🏾', '👧🏾', '🧒🏿', '👦🏿'];
	const zeroA = appear(beatFrame, c(0.53), 10);
	const under = interpolate(beatFrame, [c(0.72), c(0.72) + 18], [0, 1], clamp);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{faces.map((f, i) => {
				const x = 1700 / 7 * (i + 1);
				return (
					<div key={i} style={{position: 'absolute', left: x - 90, top: 10, width: 180, textAlign: 'center', transform: `scale(${pop(beatFrame, fps, c(0.2) + i * 4)})`}}>
						<div style={{fontSize: 90}}>{f}</div>
						<div style={{fontSize: 90, marginTop: -6}}>🧺</div>
						<div style={{fontSize: 56, fontWeight: 800, color: BLUE, opacity: zeroA}}>0</div>
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 0, width: 820, top: 360, textAlign: 'center', opacity: appear(beatFrame, c(0.0), 12)}}>
				<div style={{fontSize: 40, fontWeight: 800, color: colors.good}}>0 on top: fine</div>
				<div style={{fontSize: 110, fontWeight: 800, color: BLUE}}>
					0 ÷ 6 = 0 <span style={{color: colors.good, display: 'inline-block', transform: `scale(${pop(beatFrame, fps, c(0.53))})`}}>✓</span>
				</div>
			</div>
			<div style={{position: 'absolute', left: 880, width: 820, top: 360, textAlign: 'center', opacity: appear(beatFrame, c(0.68), 12)}}>
				<div style={{fontSize: 40, fontWeight: 800, color: colors.bad}}>0 on the bottom: the problem</div>
				<div style={{fontSize: 110, fontWeight: 800, color: BLUE}}>
					6 ÷{' '}
					<span style={{position: 'relative', color: colors.bad}}>
						0
						<span
							style={{
								position: 'absolute',
								left: -6,
								bottom: 6,
								height: 12,
								width: `calc(${under * 100}% + 12px)`,
								background: colors.bad,
								borderRadius: 6,
							}}
						/>
					</span>{' '}
					<span style={{color: colors.bad, display: 'inline-block', transform: `scale(${pop(beatFrame, fps, c(0.72) + 16)})`}}>✗</span>
				</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* SheetGrid: a LibreOffice Calc window. Reusable.                     */
/* props.cols (["A","B","C"]), props.rows (number), props.colWidth,    */
/* props.steps: [{cell: "A1", input?: "=6/0", value: "#DIV/0!",        */
/*   tone?: "bad"|"good", mark?: "empty" (dashed red note),            */
/*   beat?: 0, at: fraction of that beat's narration}]                  */
/* A step with `input` is typed into the formula bar, then Enter shows */
/* its value. A step without `input` just appears.                     */
/* ------------------------------------------------------------------ */

type SheetStep = {cell: string; input?: string; value: string; tone?: 'bad' | 'good'; mark?: string; beat?: number; at?: number};

export const SheetGrid: Visual = ({beat, beatFrame, beats, cols = ['A', 'B', 'C'], rows = 3, colWidth = 320, steps = [], scale = 1}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const S = steps as SheetStep[];
	const COLS = cols as string[];
	const R = rows as number;
	const CW = colWidth as number;
	const RH = 92;
	const HW = 80;
	const TYPE = 3; // frames per character
	// absolute start frame of each step relative to the current beat
	const startOf = (s: SheetStep) => {
		const b = s.beat ?? 0;
		if (b < beat) return -100000;
		if (b > beat) return Infinity;
		return cue(beats, beat, s.at ?? 0);
	};
	const state = S.map((s) => {
		const t = startOf(s);
		const typed = s.input ? Math.floor(Math.max(0, Math.min(s.input.length, (beatFrame - t) / TYPE + 1))) : 0;
		const doneAt = t + (s.input ? s.input.length * TYPE + 12 : 0);
		return {s, t, started: beatFrame >= t, typed, done: beatFrame >= doneAt, doneAt};
	});
	const active = [...state].reverse().find((x) => x.started && x.s.input);
	const selected = active?.s.cell ?? 'A1';
	const cellXY = (ref: string) => {
		const c = COLS.indexOf(ref[0]);
		const r = Number(ref.slice(1)) - 1;
		return {x: HW + c * CW, y: r * RH, c, r};
	};
	const W = HW + COLS.length * CW;
	const sel = cellXY(selected);
	const fx = active ? (active.done ? active.s.input! : active.s.input!.slice(0, active.typed)) : '';
	const caret = active && !active.done && Math.floor(beatFrame / 8) % 2 === 0;
	return (
		<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>
			<div
				style={{
					width: W + 8,
					background: 'white',
					borderRadius: 18,
					border: `4px solid #C9C2B4`,
					overflow: 'visible',
					boxShadow: '0 16px 0 rgba(0,0,0,0.06)',
					transform: `scale(${scale as number})`,
					fontFamily: '"Ubuntu Sans", "Ubuntu", sans-serif',
				}}
			>
				{/* title bar */}
				<div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '10px 20px', background: '#EDEBE7', borderRadius: '14px 14px 0 0'}}>
					<div style={{width: 26, height: 30, background: '#43A047', borderRadius: 5}} />
					<div style={{fontSize: 28, color: colors.muted, fontWeight: 600}}>Untitled 1 – LibreOffice Calc</div>
				</div>
				{/* menu */}
				<div style={{display: 'flex', gap: 26, padding: '6px 20px', fontSize: 26, color: colors.muted, borderBottom: '2px solid #E4E1DA'}}>
					{['File', 'Edit', 'View', 'Insert', 'Format', 'Sheet', 'Data'].map((m) => (
						<span key={m}>{m}</span>
					))}
				</div>
				{/* formula bar */}
				<div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '10px 16px', borderBottom: '2px solid #E4E1DA'}}>
					<div style={{width: 110, border: '2px solid #CFCBC2', borderRadius: 6, fontSize: 36, padding: '2px 10px', fontFamily: mono}}>{selected}</div>
					<div style={{fontSize: 34, fontStyle: 'italic', color: colors.muted, fontFamily: 'serif'}}>fx</div>
					<div
						style={{
							flex: 1,
							border: `3px solid ${active && !active.done ? topic.accent : '#CFCBC2'}`,
							borderRadius: 6,
							fontSize: 46,
							padding: '2px 14px',
							minHeight: 62,
							fontFamily: mono,
							color: colors.ink,
						}}
					>
						{fx}
						{caret ? <span style={{borderLeft: `3px solid ${colors.ink}`, marginLeft: 2}} /> : null}
					</div>
				</div>
				{/* grid */}
				<div style={{position: 'relative', width: W, height: 50 + R * RH, margin: '0 4px 4px'}}>
					{/* column headers */}
					<div style={{position: 'absolute', left: 0, top: 0, width: W, height: 50, background: '#F3F1ED', borderBottom: '2px solid #D8D4CC'}} />
					{COLS.map((c, i) => (
						<div
							key={c}
							style={{
								position: 'absolute',
								left: HW + i * CW,
								top: 0,
								width: CW,
								height: 50,
								borderLeft: '2px solid #D8D4CC',
								textAlign: 'center',
								fontSize: 30,
								lineHeight: '50px',
								color: colors.muted,
								fontWeight: i === sel.c ? 800 : 400,
								background: i === sel.c ? '#E2DED6' : undefined,
							}}
						>
							{c}
						</div>
					))}
					{Array.from({length: R}).map((_, r) => (
						<React.Fragment key={r}>
							<div
								style={{
									position: 'absolute',
									left: 0,
									top: 50 + r * RH,
									width: HW,
									height: RH,
									background: r === sel.r ? '#E2DED6' : '#F3F1ED',
									borderBottom: '2px solid #D8D4CC',
									textAlign: 'center',
									lineHeight: `${RH}px`,
									fontSize: 30,
									color: colors.muted,
									fontWeight: r === sel.r ? 800 : 400,
								}}
							>
								{r + 1}
							</div>
							{COLS.map((_, c) => (
								<div
									key={c}
									style={{
										position: 'absolute',
										left: HW + c * CW,
										top: 50 + r * RH,
										width: CW,
										height: RH,
										borderLeft: '2px solid #E4E1DA',
										borderBottom: '2px solid #E4E1DA',
									}}
								/>
							))}
						</React.Fragment>
					))}
					{/* cell contents */}
					{state.map(({s, started, typed, done, doneAt}, i) => {
						if (!started) return null;
						const p = cellXY(s.cell);
						const showing = s.input ? (done ? s.value : s.input.slice(0, typed)) : s.value;
						const numeric = done && /^-?[\d.,]+$/.test(showing);
						const isErr = done && s.tone === 'bad';
						const fresh = s.input ? pop(beatFrame, fps, doneAt) : 1;
						return (
							<div
								key={i}
								style={{
									position: 'absolute',
									left: p.x + 14,
									top: 50 + p.y,
									width: CW - 28,
									height: RH,
									lineHeight: `${RH}px`,
									fontSize: 50,
									fontFamily: s.input && !done ? mono : undefined,
									textAlign: numeric ? 'right' : 'left',
									color: isErr ? colors.bad : s.tone === 'good' && done ? colors.good : numeric ? BLUE : colors.ink,
									fontWeight: done ? 800 : 500,
									whiteSpace: 'nowrap',
									transform: `scale(${done && s.input ? 0.9 + 0.1 * fresh : 1})`,
									transformOrigin: numeric ? '100% 50%' : '0% 50%',
								}}
							>
								{showing}
							</div>
						);
					})}
					{/* marked (e.g. empty) cells */}
					{state.map(({s, started, t}, i) => {
						if (!started || !s.mark) return null;
						const p = cellXY(s.cell);
						const a = appear(beatFrame, t, 10);
						return (
							<React.Fragment key={`m${i}`}>
								<div
									style={{
										position: 'absolute',
										left: p.x + 4,
										top: 50 + p.y + 4,
										width: CW - 8,
										height: RH - 8,
										border: `5px dashed ${colors.bad}`,
										borderRadius: 10,
										opacity: a,
									}}
								/>
								<div
									style={{
										position: 'absolute',
										left: p.x + CW / 2 - 90,
										top: 50 + p.y + RH + 10,
										width: 180,
										textAlign: 'center',
										fontSize: 38,
										fontWeight: 800,
										color: 'white',
										background: colors.bad,
										borderRadius: 14,
										opacity: a,
									}}
								>
									{s.mark}
								</div>
							</React.Fragment>
						);
					})}
					{/* selection box */}
					<div
						style={{
							position: 'absolute',
							left: sel.x,
							top: 50 + sel.y,
							width: CW,
							height: RH,
							border: `4px solid ${colors.ink}`,
							boxSizing: 'border-box',
						}}
					/>
				</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* PhoneScreens: three phone calculators, each showing a different     */
/* message for 6 ÷ 0 (props.messages). Then "All of them are right".  */
/* ------------------------------------------------------------------ */

export const PhoneScreens: Visual = ({beat, beatFrame, beats, messages = ['Error', "Can't divide by zero", 'Not a number']}) => {
	const {fps} = useVideoConfig();
	const c = (f: number) => cue(beats, beat, f);
	const M = messages as string[];
	const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{M.map((m, i) => {
				const x = (1700 / (M.length + 1)) * (i + 1);
				const t = c(0.04 + i * 0.16);
				const s = pop(beatFrame, fps, t - 10);
				const msgA = appear(beatFrame, t, 8);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x - 150,
							top: 0,
							width: 300,
							height: 500,
							background: '#26302B',
							borderRadius: 40,
							padding: 16,
							transform: `scale(${s})`,
							boxSizing: 'border-box',
						}}
					>
						<div
							style={{
								height: 190,
								background: '#F4F7F5',
								borderRadius: 26,
								padding: '14px 18px',
								display: 'flex',
								flexDirection: 'column',
								justifyContent: 'space-between',
								alignItems: 'flex-end',
								boxSizing: 'border-box',
							}}
						>
							<div style={{fontSize: 40, color: colors.muted, fontFamily: mono}}>6÷0</div>
							<div style={{fontSize: m.length > 12 ? 36 : 50, fontWeight: 800, color: colors.bad, textAlign: 'right', lineHeight: 1.1, opacity: msgA}}>{m}</div>
						</div>
						<div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 16}}>
							{keys.map((k) => (
								<div
									key={k}
									style={{
										height: 54,
										borderRadius: 27,
										background: k === '=' ? '#C2410C' : '#3B4741',
										color: 'white',
										fontSize: 30,
										fontWeight: 700,
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
									}}
								>
									{k}
								</div>
							))}
						</div>
					</div>
				);
			})}
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 530,
					textAlign: 'center',
					fontSize: 72,
					fontWeight: 800,
					color: colors.good,
					opacity: appear(beatFrame, c(0.53), 12),
					transform: `scale(${0.9 + 0.1 * pop(beatFrame, fps, c(0.53))})`,
				}}
			>
				All of them are right ✓
			</div>
		</div>
	);
};

export const visuals = {RunawayBars, ZeroCheck, ZeroTop, SheetGrid, PhoneScreens};

