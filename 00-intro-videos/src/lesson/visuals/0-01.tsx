import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const BLUE = '#1F5FA8';
const isNum = (t: string) => /[0-9]/.test(t);

/* ------------------------------------------------------------------ */
/* BrickSum: a sum written as bricks. Each step joins some bricks into */
/* one answer brick on a new row below, like working on paper.         */
/* props.sums[beat] = {                                                */
/*   tokens: ["200","+","3","×","450"],                                */
/*   steps: [{from, to, value}]  (indices in the row above),           */
/*   at: [fractions of the beat when each step happens],               */
/*   verdict?: "good" | "bad", verdictAt?, ghost?: "20",               */
/*   barrow?: [from, to]  (first-row bricks carried in a wheelbarrow), */
/*   side?: string[], sideAt?, pile?: "203 bags?", pileAt?             */
/* }                                                                   */
/* ------------------------------------------------------------------ */

type Step = {from: number; to: number; value: string};
type Sum = {
	tokens: string[];
	steps: Step[];
	at: number[];
	verdict?: 'good' | 'bad';
	verdictAt?: number;
	ghost?: string;
	barrow?: [number, number];
	side?: string[];
	sideAt?: number;
	pile?: string;
	pileAt?: number;
	note?: string[];
};

type Placed = {t: string; x: number; w: number};

const FS = 74;
const brickW = (t: string) => Math.max(96, t.length * 41 + 48);
const GAP = 18;

const layoutRow = (tokens: string[], cx: number): Placed[] => {
	const ws = tokens.map(brickW);
	const total = ws.reduce((a, b) => a + b, 0) + GAP * (tokens.length - 1);
	let x = cx - total / 2;
	return tokens.map((t, i) => {
		const p = {t, x, w: ws[i]};
		x += ws[i] + GAP;
		return p;
	});
};

const nextRow = (row: Placed[], s: Step): Placed[] => {
	// a tight row, shifted so the new brick sits under the part it came from
	const centre = (row[s.from].x + row[s.to].x + row[s.to].w) / 2;
	const tokens = [...row.slice(0, s.from).map((p) => p.t), s.value, ...row.slice(s.to + 1).map((p) => p.t)];
	const out = layoutRow(tokens, 0);
	const m = out[s.from];
	const dx = centre - (m.x + m.w / 2);
	return out.map((p) => ({...p, x: p.x + dx}));
};

const Brick: React.FC<{t: string; w: number; tone?: 'good' | 'bad' | 'new' | 'hot'; style?: React.CSSProperties}> = ({t, w, tone, style}) => {
	const topic = useTopic();
	const op = !isNum(t);
	const border = tone === 'good' ? colors.good : tone === 'bad' ? colors.bad : tone === 'hot' ? topic.accent : '#C9B79C';
	const bg = tone === 'good' ? '#E3F3EA' : tone === 'bad' ? '#FBE0DC' : tone === 'new' ? '#FFF6DC' : op ? topic.soft : 'white';
	return (
		<div
			style={{
				position: 'absolute',
				width: w,
				height: 108,
				borderRadius: 14,
				border: `5px solid ${border}`,
				background: bg,
				boxSizing: 'border-box',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: mono,
				fontWeight: 800,
				fontSize: FS,
				color: tone === 'bad' ? colors.bad : tone === 'good' ? colors.good : op ? colors.ink : BLUE,
				boxShadow: tone === 'hot' ? `0 0 0 8px ${topic.soft}, 0 8px 0 rgba(0,0,0,0.08)` : '0 8px 0 rgba(0,0,0,0.08)',
				...style,
			}}
		>
			{t}
		</div>
	);
};

const Barrow: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => {
	// tray around the bricks from x0..x1, bricks' top at y
	const top = y + 52;
	const bot = y + 150;
	return (
		<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
			{/* handles */}
			<line x1={x0 - 10} y1={top + 20} x2={x0 - 150} y2={top - 30} stroke="#6B4A2B" strokeWidth={14} strokeLinecap="round" />
			<line x1={x0 + 20} y1={bot - 10} x2={x0 - 10} y2={bot + 50} stroke="#6B4A2B" strokeWidth={12} strokeLinecap="round" />
			<path
				d={`M ${x0 - 30} ${top} L ${x1 + 30} ${top} L ${x1 - 20} ${bot} L ${x0 + 20} ${bot} Z`}
				fill="#3E8E6B"
				stroke="#2B6B4F"
				strokeWidth={6}
				strokeLinejoin="round"
			/>
			<line x1={x1 - 60} y1={bot} x2={x1 - 20} y2={bot + 40} stroke="#6B4A2B" strokeWidth={10} />
			<circle cx={x1 - 20} cy={bot + 44} r={34} fill="#333" />
			<circle cx={x1 - 20} cy={bot + 44} r={12} fill="#AAA" />
		</svg>
	);
};

export const BrickSum: Visual = ({beat, beatFrame, beats, sums = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const S = (sums as Sum[])[beat];
	if (!S) return null;
	const D = beats[beat].dur;
	const f = (frac: number) => frac * D;
	const hasSide = !!(S.side || S.pile);
	const CX = hasSide ? 600 : 850;
	const rowH = S.barrow ? 215 : 178;
	const top = S.barrow ? 10 : 30;

	const rows: Placed[][] = [layoutRow(S.tokens, CX)];
	S.steps.forEach((s) => rows.push(nextRow(rows[rows.length - 1], s)));
	const last = rows.length - 1;
	const vT = S.verdictAt !== undefined ? f(S.verdictAt) : Infinity;

	const barrowIn = S.barrow ? spring({frame: beatFrame - 4, fps, config: {damping: 18, stiffness: 70}}) : 1;
	const barrowShift = (1 - barrowIn) * -1100;
	const tip = S.barrow ? interpolate(beatFrame, [f(S.at[0]) - 12, f(S.at[0])], [0, 1], clamp) : 0;

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{rows.map((row, r) => {
				const showAt = r === 0 ? 0 : f(S.at[r - 1]) + 10;
				if (beatFrame < showAt) return null;
				const a = r === 0 ? 1 : spring({frame: beatFrame - showAt, fps, config: {damping: 14, stiffness: 120}});
				const y = top + r * rowH;
				const step = S.steps[r]; // the step that consumes this row
				const hotFrom = step ? f(S.at[r]) - 14 : Infinity;
				const hot = beatFrame >= hotFrom;
				const done = step && beatFrame >= f(S.at[r]) + 10;
				const isLast = r === last;
				const inBarrow = (i: number) => r === 0 && S.barrow && i >= S.barrow[0] && i <= S.barrow[1];
				return (
					<React.Fragment key={r}>
						{r === 0 && S.barrow ? (
							<div
								style={{
									position: 'absolute',
									left: 0,
									top: 0,
									transform: `translateX(${barrowShift}px) rotate(${tip * -6}deg)`,
									transformOrigin: `${row[S.barrow[1]].x + row[S.barrow[1]].w}px ${y + 190}px`,
									opacity: interpolate(beatFrame, [f(S.at[0]) + 6, f(S.at[0]) + 30], [1, 0], clamp),
								}}
							>
								<Barrow x0={row[S.barrow[0]].x} x1={row[S.barrow[1]].x + row[S.barrow[1]].w} y={y} />
							</div>
						) : null}
						{step && hot ? (
							// glow box round the part done next
							<div
								style={{
									position: 'absolute',
									left: row[step.from].x - 14,
									top: y - 14,
									width: row[step.to].x + row[step.to].w - row[step.from].x + 28,
									height: 136,
									borderRadius: 22,
									border: `6px solid ${topic.accent}`,
									background: topic.soft,
									opacity: interpolate(beatFrame, [hotFrom, hotFrom + 8], [0, done ? 0.55 : 1], clamp) * (done ? 0.6 : 1),
								}}
							/>
						) : null}
						{step && hot ? (
							<div
								style={{
									position: 'absolute',
									left: (row[step.from].x + row[step.to].x + row[step.to].w) / 2 - 18,
									top: y + 112,
									fontSize: 58,
									fontWeight: 900,
									color: topic.accent,
									opacity: appear(beatFrame, hotFrom + 6, 8),
								}}
							>
								↓
							</div>
						) : null}
						{row.map((p, i) => {
							const isNew = r > 0 && i === S.steps[r - 1].from;
							let tone: 'good' | 'bad' | 'new' | 'hot' | undefined = isNew ? 'new' : undefined;
							if (isLast && beatFrame >= vT && S.verdict) tone = S.verdict;
							const lift = inBarrow(i) ? barrowShift : 0;
							return (
								<Brick
									key={i}
									t={p.t}
									w={p.w}
									tone={tone}
									style={{
										left: p.x + lift,
										top: y - (1 - a) * 40,
										opacity: (r === 0 ? 1 : a) * (done ? 0.75 : 1),
										transform: `scale(${isNew ? 0.6 + 0.4 * a : 1})`,
									}}
								/>
							);
						})}
						{isLast && S.verdict && beatFrame >= vT ? (
							<div
								style={{
									position: 'absolute',
									left: row[row.length - 1].x + row[row.length - 1].w + 30,
									top: y - 10,
									fontSize: 110,
									fontWeight: 900,
									color: S.verdict === 'good' ? colors.good : colors.bad,
									transform: `scale(${pop(beatFrame, fps, vT)})`,
								}}
							>
								{S.verdict === 'good' ? '✓' : '✗'}
							</div>
						) : null}
						{isLast && S.ghost && beatFrame >= vT ? (
							<div
								style={{
									position: 'absolute',
									left: row[row.length - 1].x + row[row.length - 1].w + 160,
									top: y + 4,
									fontFamily: mono,
									fontSize: FS,
									fontWeight: 800,
									color: colors.bad,
									opacity: interpolate(beatFrame, [vT + 10, vT + 25, vT + 70, vT + 100], [0, 1, 1, 0.25], clamp),
									textDecoration: 'line-through',
									textDecorationThickness: 8,
								}}
							>
								{S.ghost} ✗
							</div>
						) : null}
					</React.Fragment>
				);
			})}
			{S.note
				? S.note.map((n, i) => (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: 0,
								top: top + i * 56,
								fontSize: 40,
								fontWeight: 800,
								color: topic.accent,
								opacity: appear(beatFrame, f(S.at[i] ?? 0) - 14),
							}}
						>
							{n}
						</div>
					))
				: null}
			{S.side ? (
				<div style={{position: 'absolute', left: 1220, top: 40, width: 480, textAlign: 'center'}}>
					{S.side.map((l, i) => (
						<div
							key={i}
							style={{
								fontSize: 62,
								lineHeight: 1.35,
								transform: `scale(${pop(beatFrame, fps, f(S.sideAt ?? 0) + i * 8)})`,
							}}
						>
							{l}
						</div>
					))}
				</div>
			) : null}
			{S.pile ? <Pile beatFrame={beatFrame} at={f(S.pileAt ?? 0.7)} label={S.pile} /> : null}
		</div>
	);
};

/** A pyramid of sacks that appears, wobbles and topples. */
const Pile: React.FC<{beatFrame: number; at: number; label: string}> = ({beatFrame, at, label}) => {
	const {fps} = useVideoConfig();
	const rowsN = [6, 5, 4, 3, 2, 1];
	const sacks: {x: number; y: number; k: number}[] = [];
	let k = 0;
	rowsN.forEach((n, r) => {
		for (let i = 0; i < n; i++) sacks.push({x: 1450 + (i - (n - 1) / 2) * 62, y: 470 - r * 56, k: k++});
	});
	if (beatFrame < at) return null;
	const fall = beatFrame - at - 30;
	const wob = fall < 0 && beatFrame > at + 12 ? Math.sin((beatFrame - at) * 0.9) * interpolate(beatFrame, [at + 12, at + 30], [1, 5], clamp) : 0;
	return (
		<>
			{sacks.map((s) => {
				const p = pop(beatFrame, fps, s.k * 1.2);
				const t = Math.max(0, fall - (rowsN.length - Math.floor(s.k / 4)) * 1.5);
				const dir = s.x > 1450 ? 1 : -1;
				const height = 470 - s.y;
				const dx = t > 0 ? dir * t * (3 + height / 40) : 0;
				const dy = t > 0 ? Math.min(height + 40, 0.5 * 1.6 * t * t) : 0;
				const rot = t > 0 ? dir * Math.min(120, t * 7) : wob;
				return (
					<div
						key={s.k}
						style={{
							position: 'absolute',
							left: s.x - 30 + dx,
							top: s.y - 30 + dy,
							fontSize: 56,
							transform: `scale(${p}) rotate(${rot}deg)`,
							transformOrigin: '50% 100%',
						}}
					>
						🌾
					</div>
				);
			})}
			<div
				style={{
					position: 'absolute',
					left: 1250,
					width: 400,
					top: 30,
					textAlign: 'center',
					fontSize: 60,
					fontWeight: 800,
					color: colors.bad,
					opacity: appear(beatFrame, at + 10),
				}}
			>
				{label}
			</div>
		</>
	);
};

/* ------------------------------------------------------------------ */
/* BuildOrder: the order of operations as a house built from the       */
/* ground up. A roof put on first wobbles and falls.                    */
/* props.at: [roof-first, layer1..layer4, tag1, tag2] (beat fractions)  */
/* ------------------------------------------------------------------ */

const LAYERS = [
	{big: '( )', small: 'brackets'},
	{big: '2³', small: 'powers'},
	{big: '×  ÷', small: 'times, divide'},
	{big: '+  −', small: 'add, take away'},
];

export const BuildOrder: Visual = ({beat, beatFrame, beats, at = [0.1, 0.45, 0.53, 0.6, 0.7, 0.8, 0.9], tags = ['BODMAS', 'PEMDAS']}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const A = (at as number[]).map((x) => x * beats[beat].dur);
	const T = tags as string[];
	const ground = 590;
	const LH = 112;
	const W0 = 640;
	const cx = 520;

	// wrong stack (right): one brick, roof dropped on top, wobbles and falls
	const wx = 1330;
	const roofDrop = spring({frame: beatFrame - A[0], fps, config: {damping: 12, stiffness: 140}});
	const wobT = beatFrame - A[0] - 18;
	const wobble = wobT > 0 && wobT < 40 ? Math.sin(wobT * 0.7) * wobT * 0.45 : 0;
	const fallT = beatFrame - A[0] - 58;
	const fallRot = fallT > 0 ? Math.min(95, fallT * fallT * 0.25) : 0;
	const wrongFade = interpolate(beatFrame, [A[1] - 20, A[1]], [1, 0.3], clamp);
	const roofGone = interpolate(beatFrame, [A[0] + 70, A[0] + 90], [1, 0], clamp);

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* ground */}
			<div style={{position: 'absolute', left: 60, right: 60, top: ground, height: 12, borderRadius: 6, background: '#C9B79C'}} />
			{/* the right order */}
			{LAYERS.map((l, i) => {
				const t = A[1 + i];
				if (beatFrame < t) return null;
				const s = spring({frame: beatFrame - t, fps, config: {damping: 13, stiffness: 120}});
				const isRoof = i === 3;
				const w = W0 - i * 40;
				const yTop = ground - (i + 1) * LH - (isRoof ? 90 : 0);
				const h = isRoof ? LH + 90 : LH - 6;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: cx - w / 2 - (isRoof ? 60 : 0),
							width: w + (isRoof ? 120 : 0),
							top: yTop - (1 - s) * 260,
							height: h,
							opacity: Math.min(1, s * 2),
						}}
					>
						<div
							style={{
								position: 'absolute',
								inset: 0,
								background: isRoof ? topic.accent : i % 2 ? '#F3D9C5' : '#FFFFFF',
								border: isRoof ? 'none' : `5px solid #B98B67`,
								borderRadius: isRoof ? 0 : 12,
								clipPath: isRoof ? 'polygon(50% 0, 100% 100%, 0 100%)' : undefined,
								boxSizing: 'border-box',
							}}
						/>
						<div
							style={{
								position: 'absolute',
								inset: 0,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								gap: 26,
								paddingTop: isRoof ? 110 : 0,
								color: isRoof ? 'white' : colors.ink,
							}}
						>
							<span style={{fontFamily: mono, fontSize: 62, fontWeight: 800, color: isRoof ? 'white' : BLUE}}>{l.big}</span>
							<span style={{fontSize: 40, fontWeight: 700}}>{l.small}</span>
						</div>
						{/* step number */}
						<div
							style={{
								position: 'absolute',
								left: isRoof ? -30 : -90,
								top: isRoof ? h - 84 : 18,
								width: 66,
								height: 66,
								borderRadius: 33,
								background: topic.accent,
								color: 'white',
								border: isRoof ? '4px solid white' : 'none',
								fontSize: 40,
								fontWeight: 800,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
							}}
						>
							{i + 1}
						</div>
					</div>
				);
			})}
			{/* the wrong order */}
			<div style={{position: 'absolute', left: wx - 200, top: 40, width: 400, textAlign: 'center', opacity: wrongFade}}>
				<div style={{fontSize: 44, fontWeight: 800, color: colors.bad, opacity: appear(beatFrame, A[0] + 50)}}>Roof first? ✗</div>
			</div>
			<div style={{opacity: wrongFade}}>
				<div
					style={{
						position: 'absolute',
						left: wx - 130,
						width: 260,
						top: ground - LH + 6,
						height: LH - 6,
						background: 'white',
						border: '5px solid #B98B67',
						borderRadius: 12,
						boxSizing: 'border-box',
						opacity: appear(beatFrame, A[0] - 10, 10),
					}}
				/>
				{beatFrame >= A[0] ? (
					<div
						style={{
							position: 'absolute',
							left: wx - 200,
							width: 400,
							top: ground - LH - 150 - (1 - roofDrop) * 300 + (fallT > 0 ? Math.min(220, fallT * fallT * 0.4) : 0),
							height: 150,
							transform: `rotate(${wobble + fallRot}deg)`,
							opacity: roofGone,
							transformOrigin: '85% 100%',
						}}
					>
						<div style={{position: 'absolute', inset: 0, background: topic.accent, clipPath: 'polygon(50% 0, 100% 100%, 0 100%)'}} />
						<div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', color: 'white', fontSize: 50, fontWeight: 800, fontFamily: mono}}>
							+ −
						</div>
					</div>
				) : null}
			</div>
			{/* other names */}
			{T.map((t, i) => (
				<div
					key={t}
					style={{
						position: 'absolute',
						left: 1000 + i * 370,
						top: 140,
						fontSize: 58,
						fontWeight: 800,
						letterSpacing: 3,
						color: topic.accent,
						background: 'white',
						border: `5px solid ${topic.accent}`,
						borderRadius: 20,
						padding: '10px 26px',
						transform: `scale(${pop(beatFrame, fps, A[5 + i])})`,
					}}
				>
					{t}
				</div>
			))}
			<div
				style={{
					position: 'absolute',
					left: 1000,
					width: 700,
					top: 270,
					textAlign: 'center',
					fontSize: 50,
					fontWeight: 800,
					color: colors.good,
					opacity: appear(beatFrame, A[6] + 18),
				}}
			>
				= the same rule ✓
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* SheetGrid: a LibreOffice Calc window. A formula is typed into a cell */
/* (keys light up as they are pressed), Enter, the cell shows the       */
/* answer.                                                              */
/* props: formula "=2+3*4", result "14", cell "A1",                    */
/*   keys?: [{k:"*", label:"×"}], keysAt, typeAt, typeEnd, enterAt      */
/*   (beat fractions)                                                   */
/* ------------------------------------------------------------------ */

type Key = {k: string; label?: string};

const Keycap: React.FC<{k: string; down: boolean; wide?: boolean; scale?: number}> = ({k, down, wide, scale = 1}) => (
	<div
		style={{
			minWidth: wide ? 190 : 110,
			height: 110,
			padding: '0 18px',
			boxSizing: 'border-box',
			borderRadius: 18,
			background: down ? '#FCE9A8' : '#FAFAF7',
			border: '4px solid #9A9488',
			boxShadow: down ? '0 2px 0 #9A9488' : '0 10px 0 #9A9488',
			transform: `translateY(${down ? 8 : 0}px) scale(${scale})`,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			fontFamily: mono,
			fontSize: wide ? 46 : 70,
			fontWeight: 800,
			color: colors.ink,
		}}
	>
		{k}
	</div>
);

export const SheetGrid: Visual = ({
	beat,
	beatFrame,
	beats,
	formula = '=2+3*4',
	result = '14',
	keys = [],
	keysAt = 0.2,
	typeAt = 0.5,
	typeEnd = 0.8,
	enterAt = 0.86,
}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const D = beats[beat].dur;
	const F = formula as string;
	const K = keys as Key[];
	const tA = (typeAt as number) * D;
	const tE = (typeEnd as number) * D;
	const eA = (enterAt as number) * D;
	const typed = Math.floor(interpolate(beatFrame, [tA, tE], [0, F.length], clamp));
	const lastChar = typed > 0 && beatFrame < tE + 4 ? F[typed - 1] : '';
	const entered = beatFrame >= eA;
	const caret = !entered && Math.floor(beatFrame / 8) % 2 === 0;
	const cols = ['A', 'B', 'C', 'D', 'E'];
	const colW = 170;
	const rowH = 66;
	const resA = appear(beatFrame, eA, 10);
	const winW = 1080;
	const panelX = winW + 70;

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* window */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 0,
					width: winW,
					background: 'white',
					borderRadius: 16,
					overflow: 'hidden',
					border: '3px solid #C7C2B6',
					boxShadow: '0 16px 0 rgba(0,0,0,0.07)',
				}}
			>
				<div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#EDEBE6', padding: '10px 18px'}}>
					<div style={{width: 34, height: 34, borderRadius: 6, background: '#18A303', color: 'white', fontSize: 24, fontWeight: 800, textAlign: 'center', lineHeight: '34px'}}>
						▦
					</div>
					<div style={{fontSize: 26, color: '#444'}}>Untitled 1 – LibreOffice Calc</div>
				</div>
				{/* toolbar */}
				<div style={{display: 'flex', gap: 10, padding: '8px 18px', borderBottom: '2px solid #E2DED5'}}>
					{Array.from({length: 14}).map((_, i) => (
						<div key={i} style={{width: 34, height: 30, borderRadius: 6, background: i % 5 === 4 ? 'transparent' : '#E4E0D8'}} />
					))}
				</div>
				{/* formula bar */}
				<div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '10px 18px', borderBottom: '2px solid #E2DED5'}}>
					<div style={{width: 110, height: 52, border: '2px solid #BDB8AD', borderRadius: 6, fontSize: 32, fontFamily: mono, display: 'flex', alignItems: 'center', paddingLeft: 12, boxSizing: 'border-box'}}>
						{entered ? 'A2' : 'A1'}
					</div>
					<div style={{fontSize: 30, color: '#666', fontStyle: 'italic', width: 60}}>fx</div>
					<div
						style={{
							flex: 1,
							height: 52,
							border: '2px solid #BDB8AD',
							borderRadius: 6,
							fontSize: 38,
							fontFamily: mono,
							display: 'flex',
							alignItems: 'center',
							paddingLeft: 14,
							boxSizing: 'border-box',
							color: colors.ink,
						}}
					>
						{entered ? '' : F.slice(0, typed)}
					</div>
				</div>
				{/* grid */}
				<div style={{position: 'relative', height: 46 + rowH * 4}}>
					<div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 46, background: '#F1EFEA', borderBottom: '2px solid #D5D0C5'}} />
					<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 70, background: '#F1EFEA', borderRight: '2px solid #D5D0C5'}} />
					{cols.map((c, i) => (
						<div key={c} style={{position: 'absolute', left: 70 + i * colW, top: 0, width: colW, height: 46, textAlign: 'center', lineHeight: '46px', fontSize: 28, color: '#555', borderRight: '1px solid #D5D0C5', background: i === 0 ? '#E3E0D8' : undefined}}>
							{c}
						</div>
					))}
					{[1, 2, 3, 4].map((r) => (
						<React.Fragment key={r}>
							<div style={{position: 'absolute', left: 0, width: 70, top: 46 + (r - 1) * rowH, height: rowH, textAlign: 'center', lineHeight: `${rowH}px`, fontSize: 28, color: '#555', background: r === (entered ? 2 : 1) ? '#E3E0D8' : undefined}}>
								{r}
							</div>
							<div style={{position: 'absolute', left: 70, right: 0, top: 46 + r * rowH - 1, height: 1, background: '#E2DED5'}} />
						</React.Fragment>
					))}
					{cols.map((c, i) => (
						<div key={c} style={{position: 'absolute', left: 70 + (i + 1) * colW - 1, top: 46, bottom: 0, width: 1, background: '#E2DED5'}} />
					))}
					{/* A1 content */}
					<div
						style={{
							position: 'absolute',
							left: 70,
							top: 46,
							width: entered ? colW : Math.max(colW, F.length * 24 + 40),
							height: rowH,
							display: 'flex',
							alignItems: 'center',
							justifyContent: entered ? 'flex-end' : 'flex-start',
							padding: '0 14px',
							boxSizing: 'border-box',
							fontFamily: mono,
							fontSize: 42,
							fontWeight: entered ? 800 : 400,
							color: entered ? BLUE : colors.ink,
							background: entered ? `rgba(252,233,168,${resA})` : 'white',
							zIndex: 1,
						}}
					>
						{entered ? (result as string) : F.slice(0, typed)}
						{caret && typed > 0 ? <span style={{display: 'inline-block', width: 3, height: 44, background: colors.ink, marginLeft: 2}} /> : null}
					</div>
					{/* selection */}
					<div
						style={{
							position: 'absolute',
							left: 70 - 2,
							top: 46 + (entered ? rowH : 0) - 2,
							width: colW + 4,
							height: rowH + 4,
							border: `4px solid ${colors.ink}`,
							boxSizing: 'border-box',
							zIndex: 2,
						}}
					/>
				</div>
			</div>
			{/* key panel */}
			<div style={{position: 'absolute', left: panelX, top: 10, width: 1700 - panelX}}>
				{K.map((k, i) => {
					const s = pop(beatFrame, fps, (keysAt as number) * D + i * 10);
					return (
						<div key={k.k} style={{display: 'flex', alignItems: 'center', gap: 34, marginBottom: 34, transform: `scale(${s})`, transformOrigin: 'left center'}}>
							<Keycap k={k.k} down={lastChar === k.k} />
							{k.label ? (
								<div style={{fontSize: k.label.length > 3 ? 50 : 60, fontWeight: 800, color: colors.ink, whiteSpace: 'nowrap'}}>
									means <span style={{color: topic.accent}}>{k.label}</span>
								</div>
							) : null}
						</div>
					);
				})}
				<div style={{display: 'flex', alignItems: 'center', gap: 34, opacity: appear(beatFrame, tA - 10)}}>
					<Keycap k="Enter ↵" wide down={beatFrame >= eA && beatFrame < eA + 8} />
				</div>
				<div
					style={{
						marginTop: 40,
						fontFamily: mono,
						fontSize: 58,
						fontWeight: 800,
						opacity: resA,
						transform: `scale(${pop(beatFrame, fps, eA)})`,
						transformOrigin: 'left center',
						whiteSpace: 'nowrap',
					}}
				>
					{F} → <span style={{color: BLUE}}>{result as string}</span>
				</div>
			</div>
		</div>
	);
};

export const visuals = {BrickSum, BuildOrder, SheetGrid};
