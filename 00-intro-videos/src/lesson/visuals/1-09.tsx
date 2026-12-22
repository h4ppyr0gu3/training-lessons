import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

/*
 * 1.9 Text vs numbers.
 * Also exports small helpers (Keycap, Pointer, Ripple, Mark, narr) used by
 * the other Topic 1 lessons 1-10 .. 1-12.
 */

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
export const BROWN = '#8B4A1C';
export const YELLOW = '#F6C343';

/** Frame (within the beat) at which fraction f of the narration is being spoken. */
export const narr = (dur: number) => (f: number) => 6 + f * Math.max(1, dur - 18);

/* ---------------- shared little pieces ---------------- */

export const Keycap: React.FC<{label: string; pressed?: number; size?: number; wide?: number}> = ({
	label,
	pressed = 0,
	size = 54,
	wide,
}) => {
	const topic = useTopic();
	return (
		<div
			style={{
				display: 'inline-flex',
				alignItems: 'center',
				justifyContent: 'center',
				minWidth: wide ?? size * 1.7,
				height: size * 1.7,
				padding: `0 ${size * 0.4}px`,
				background: pressed > 0.5 ? topic.soft : 'white',
				border: `4px solid ${pressed > 0.5 ? topic.accent : '#BDB4A2'}`,
				borderRadius: size * 0.28,
				boxShadow: `0 ${10 * (1 - pressed)}px 0 #BDB4A2`,
				transform: `translateY(${8 * pressed}px)`,
				fontFamily: mono,
				fontWeight: 700,
				fontSize: size,
				color: colors.ink,
				boxSizing: 'border-box',
				whiteSpace: 'nowrap',
			}}
		>
			{label}
		</div>
	);
};

/** 0 → 1 → 0 "press" pulse around frame `at`. */
export const press = (frame: number, at: number) => interpolate(frame, [at - 4, at, at + 10, at + 16], [0, 1, 1, 0], clamp);

/** Mouse pointer (arrow) with its tip at (x, y). */
export const Pointer: React.FC<{x: number; y: number; opacity?: number; hand?: boolean}> = ({x, y, opacity = 1, hand}) => (
	<svg
		width={56}
		height={70}
		viewBox="0 0 28 35"
		style={{position: 'absolute', left: x - (hand ? 9 : 2), top: y - 2, opacity, zIndex: 20, overflow: 'visible'}}
	>
		{hand ? (
			<path
				d="M9 2c1.6 0 2.6 1.2 2.6 2.8V14l1.2-.4c1.4-.4 2.6.3 3 1.4l.3.8 1-.3c1.4-.3 2.5.4 2.9 1.5l.2.6.9-.2c1.5-.2 2.6.7 2.8 2.1l.6 6c.3 3.6-1.6 6.6-5.4 7.6l-3.6.8c-3 .6-5.6-.6-7.1-3.2L2.6 21c-.8-1.3-.3-2.8 1-3.4 1.1-.5 2.3-.1 3 .9l1 1.4V4.8C6.6 3.2 7.5 2 9 2z"
				fill="white"
				stroke="#111"
				strokeWidth={1.6}
			/>
		) : (
			<path d="M2 2 L2 27 L8.5 21 L13 31 L17 29 L12.6 19.6 L21 19.6 Z" fill="white" stroke="#111" strokeWidth={2} strokeLinejoin="round" />
		)}
	</svg>
);

/** Yellow click ripple centred on (x, y), starting at frame `at`. */
export const Ripple: React.FC<{x: number; y: number; frame: number; at: number}> = ({x, y, frame, at}) => {
	const t = interpolate(frame, [at, at + 18], [0, 1], clamp);
	if (frame < at || t >= 1) return null;
	const r = 14 + t * 46;
	return (
		<div
			style={{
				position: 'absolute',
				left: x - r,
				top: y - r,
				width: r * 2,
				height: r * 2,
				borderRadius: '50%',
				border: `6px solid ${YELLOW}`,
				background: 'rgba(246,195,67,0.25)',
				opacity: 1 - t,
				zIndex: 19,
			}}
		/>
	);
};

/** Big round ✓ or ✗ that pops in at `at`. */
export const Mark: React.FC<{good: boolean; frame: number; at: number; size?: number}> = ({good, frame, at, size = 84}) => {
	const {fps} = useVideoConfig();
	const s = pop(frame, fps, at);
	if (frame < at) return null;
	return (
		<div
			style={{
				width: size,
				height: size,
				borderRadius: size / 2,
				background: good ? colors.good : colors.bad,
				color: 'white',
				fontSize: size * 0.62,
				fontWeight: 900,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				transform: `scale(${s})`,
				flexShrink: 0,
			}}
		>
			{good ? '✓' : '✗'}
		</div>
	);
};

/** How many characters of `text` are typed by `frame`, starting at `from`, `cps` frames per char. */
export const typed = (text: string, frame: number, from: number, per = 3) =>
	text.slice(0, Math.max(0, Math.min(text.length, Math.floor((frame - from) / per))));

/* ------------------------------------------------------------------ */
/* StonesAndSigns: beat 0 number = stones, text = painted sign.        */
/* beat 1: 1 + 1 = 2 (stones merge) and "1" & "1" = "11" (signs tie).   */
/* ------------------------------------------------------------------ */

const Stone: React.FC<{x: number; y: number; r?: number; label?: string; opacity?: number}> = ({x, y, r = 46, label, opacity = 1}) => (
	<div
		style={{
			position: 'absolute',
			left: x - r * 1.2,
			top: y - r,
			width: r * 2.4,
			height: r * 2,
			borderRadius: '50% 46% 50% 44%',
			background: 'radial-gradient(circle at 35% 30%, #8FB3DE, #3F6FA8 70%, #2B4F7C)',
			boxShadow: '0 8px 0 rgba(0,0,0,0.12)',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			color: 'white',
			fontWeight: 800,
			fontSize: r,
			opacity,
		}}
	>
		{label}
	</div>
);

const Sign: React.FC<{x: number; y: number; text: string; w?: number; opacity?: number; post?: boolean}> = ({
	x,
	y,
	text,
	w = 200,
	opacity = 1,
	post = true,
}) => (
	<div style={{position: 'absolute', left: x - w / 2, top: y - 80, width: w, opacity}}>
		<div
			style={{
				height: 160,
				background: 'linear-gradient(#E4C08C, #CFA46A)',
				border: '6px solid #9C6B33',
				borderRadius: 14,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: mono,
				fontSize: 120,
				fontWeight: 700,
				color: BROWN,
				boxSizing: 'border-box',
			}}
		>
			{text}
		</div>
		{post ? <div style={{width: 22, height: 120, background: '#9C6B33', margin: '0 auto'}} /> : null}
	</div>
);

export const StonesAndSigns: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const dur = beats[beat].dur;
	const T = narr(dur);
	const W = 1700;
	const LX = 420; // centre of number side
	const RX = 1280; // centre of text side
	const panel = (x: number, title: string, color: string, sub: string, subA: number) => (
		<div style={{position: 'absolute', left: x - 380, top: 0, width: 760, textAlign: 'center'}}>
			<div style={{fontSize: 52, fontWeight: 800, color, letterSpacing: 3}}>{title}</div>
			<div style={{fontSize: 38, color: colors.muted, marginTop: 6, opacity: subA}}>{sub}</div>
		</div>
	);

	if (beat === 0) {
		// number side: one stone, then +1 (add), then -1 (take away)
		const s1 = pop(beatFrame, fps, T(0.02));
		const addAt = T(0.2);
		const takeAt = T(0.32);
		const s2 = spring({frame: beatFrame - addAt, fps, config: {damping: 14}}) - spring({frame: beatFrame - takeAt, fps, config: {damping: 14}});
		const count = beatFrame < addAt + 8 ? 1 : beatFrame < takeAt + 8 ? 2 : 1;
		const signA = pop(beatFrame, fps, T(0.5));
		const shapeA = appear(beatFrame, T(0.8));
		return (
			<div style={{position: 'relative', width: W, height: '100%', margin: '0 auto'}}>
				{panel(LX, 'NUMBER', BLUE, 'count it · add · take away', appear(beatFrame, T(0.15)))}
				{panel(RX, 'TEXT', BROWN, 'letters painted on a sign', appear(beatFrame, T(0.55)))}
				<div style={{position: 'absolute', left: W / 2 - 3, top: 20, width: 6, height: 560, background: colors.line}} />
				{/* stones */}
				<div style={{transform: `scale(${s1})`, transformOrigin: `${LX}px 300px`, position: 'absolute', inset: 0}}>
					<Stone x={LX - 95 * s2} y={300} r={70} />
					{s2 > 0.02 ? <Stone x={LX + 110} y={300 - (1 - s2) * 120} r={70} opacity={s2} /> : null}
				</div>
				<div
					style={{
						position: 'absolute',
						left: LX - 150,
						top: 420,
						width: 300,
						textAlign: 'center',
						fontSize: 110,
						fontWeight: 800,
						color: BLUE,
						opacity: s1,
					}}
				>
					{count}
				</div>
				{beatFrame > addAt && beatFrame < takeAt + 20 ? (
					<div
						style={{
							position: 'absolute',
							left: LX + 160,
							top: 200,
							fontSize: 64,
							fontWeight: 800,
							color: beatFrame < takeAt ? colors.good : colors.bad,
							opacity: interpolate(beatFrame, [addAt, addAt + 8], [0, 1], clamp),
						}}
					>
						{beatFrame < takeAt ? '+1' : '−1'}
					</div>
				) : null}
				{/* sign */}
				<div style={{position: 'absolute', inset: 0, transform: `scale(${signA})`, transformOrigin: `${RX}px 420px`}}>
					<Sign x={RX} y={290} text="1" w={240} />
				</div>
				<div
					style={{
						position: 'absolute',
						left: RX + 160,
						top: 200,
						width: 300,
						fontSize: 40,
						fontWeight: 700,
						color: colors.muted,
						opacity: shapeA,
					}}
				>
					just a shape ✏️
				</div>
			</div>
		);
	}

	// beat 1: adding vs joining
	const numA = appear(beatFrame, T(0.0));
	const merge = spring({frame: beatFrame - T(0.18), fps, config: {damping: 15}});
	const twoA = appear(beatFrame, T(0.3));
	const txtA = appear(beatFrame, T(0.38));
	const join = spring({frame: beatFrame - T(0.55), fps, config: {damping: 15}});
	const knot = pop(beatFrame, fps, T(0.82));
	const elevenA = appear(beatFrame, T(0.62));
	const gap = interpolate(join, [0, 1], [130, 0]);
	return (
		<div style={{position: 'relative', width: W, height: '100%', margin: '0 auto'}}>
			{panel(LX, 'NUMBERS: add', BLUE, '', 0)}
			{panel(RX, 'TEXT: join', BROWN, '', 0)}
			<div style={{position: 'absolute', left: W / 2 - 3, top: 20, width: 6, height: 560, background: colors.line}} />
			{/* stones */}
			<div style={{opacity: numA}}>
				<Stone x={interpolate(merge, [0, 1], [LX - 190, LX - 62])} y={270} r={56} />
				<Stone x={interpolate(merge, [0, 1], [LX + 190, LX + 62])} y={270 - merge * 40} r={56} />
				{merge < 0.5 ? (
					<>
						<div style={{position: 'absolute', left: LX - 220, top: 335, width: 60, textAlign: 'center', fontSize: 64, fontWeight: 800, color: BLUE}}>1</div>
						<div style={{position: 'absolute', left: LX + 160, top: 335, width: 60, textAlign: 'center', fontSize: 64, fontWeight: 800, color: BLUE}}>1</div>
					</>
				) : null}
			</div>
			<div
				style={{
					position: 'absolute',
					left: LX - 380,
					width: 760,
					top: 420,
					textAlign: 'center',
					fontFamily: mono,
					fontSize: 100,
					fontWeight: 700,
					color: BLUE,
					opacity: twoA,
				}}
			>
				1 + 1 = 2
			</div>
			{/* signs */}
			<div style={{opacity: txtA}}>
				<div
					style={{
						position: 'absolute',
						left: RX - 160 - gap,
						top: 200,
						width: 160,
						height: 150,
						background: 'linear-gradient(#E4C08C, #CFA46A)',
						border: '6px solid #9C6B33',
						borderRadius: '14px 0 0 14px',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontFamily: mono,
						fontSize: 120,
						fontWeight: 700,
						color: BROWN,
						boxSizing: 'border-box',
					}}
				>
					1
				</div>
				<div
					style={{
						position: 'absolute',
						left: RX + gap,
						top: 200,
						width: 160,
						height: 150,
						background: 'linear-gradient(#E4C08C, #CFA46A)',
						border: '6px solid #9C6B33',
						borderRadius: '0 14px 14px 0',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontFamily: mono,
						fontSize: 120,
						fontWeight: 700,
						color: BROWN,
						boxSizing: 'border-box',
					}}
				>
					1
				</div>
				{/* rope */}
				<svg width={W} height={600} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
					<path
						d={`M ${RX - 160 - gap + 20} 200 Q ${RX} ${110 + gap * 0.3} ${RX + 140 + gap} 200`}
						stroke="#A77B3C"
						strokeWidth={8}
						fill="none"
						strokeDasharray="14 8"
					/>
				</svg>
				<div
					style={{
						position: 'absolute',
						left: RX - 40,
						top: 92 + gap * 0.15,
						fontSize: 80,
						transform: `scale(${knot})`,
					}}
				>
					🪢
				</div>
			</div>
			<div
				style={{
					position: 'absolute',
					left: RX - 400,
					width: 800,
					top: 420,
					textAlign: 'center',
					fontFamily: mono,
					fontSize: 84,
					fontWeight: 700,
					color: BROWN,
					opacity: elevenA,
					whiteSpace: 'nowrap',
				}}
			>
				"1" & "1" = "11"
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* CalcPhone: a mock LibreOffice Calc window. beat 0: A1 loses its 0.  */
/* beat 1: A2 typed with an apostrophe keeps it; alignment arrows.     */
/* ------------------------------------------------------------------ */

const CELL_FONT = 52;
const CH = CELL_FONT * 0.5; // Ubuntu Mono advance

export const CalcPhone: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const dur = beats[beat].dur;
	const T = narr(dur);
	const phone = '0712345678';
	const colA = 560;
	const rowH = 82;
	const winW = 1180;
	const gridTop = 50 + 44 + 62 + 40; // title + menu + formula bar + column header

	// ---- A1 state ----
	const a1TypeFrom = beat === 0 ? T(0.03) : -999;
	const a1Enter = beat === 0 ? T(0.3) : -999;
	const a1Typed = beat === 0 ? typed(phone, beatFrame, a1TypeFrom, 2.6) : phone;
	const a1Done = beat > 0 || beatFrame >= a1Enter;
		const a1Shift = beat > 0 ? 1 : spring({frame: beatFrame - a1Enter, fps, config: {damping: 16}});
	const zeroFall = beat > 0 ? 1 : interpolate(beatFrame, [T(0.6), T(0.6) + 40], [0, 1], clamp);
	const zeroWarn = beat === 0 && beatFrame >= a1Enter + 6 && zeroFall < 0.05;
	const a1Bad = beat > 0 ? -999 : T(0.82);

	// ---- A2 state ----
	const a2Text = "'" + phone;
	const a2TypeFrom = T(0.02);
	const a2Enter = T(0.3);
	const a2Typed = beat === 1 ? typed(a2Text, beatFrame, a2TypeFrom, 2.6) : '';
	const a2Done = beat === 1 && beatFrame >= a2Enter;
	const aposFade = beat === 1 ? interpolate(beatFrame, [a2Enter, a2Enter + 10], [1, 0], clamp) : 1;
	const arrowsA = beat === 1 ? appear(beatFrame, T(0.66)) : 0;

	const editing = beat === 0 ? (a1Done ? null : 'A1') : a2Done ? null : 'A2';
	const editText = beat === 0 ? a1Typed : a2Typed;
	const active = beat === 0 ? (a1Done ? 'A2' : 'A1') : a2Done ? 'A3' : 'A2';
	const enterAt = beat === 0 ? a1Enter : a2Enter;
	const caret = Math.floor(beatFrame / 9) % 2 === 0;

	const cellBox = (row: number) => ({left: 60, top: gridTop + (row - 1) * rowH, width: colA, height: rowH});

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* window */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 10,
					width: winW,
					height: gridTop + rowH * 4 + 6,
					background: 'white',
					borderRadius: 16,
					overflow: 'hidden',
					boxShadow: '0 14px 0 rgba(0,0,0,0.07)',
					border: `3px solid ${colors.line}`,
					opacity: appear(beatFrame, 0, 10),
				}}
			>
				<div style={{height: 50, background: '#2F3B35', color: '#E6ECE8', fontSize: 26, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 14}}>
					<span style={{color: '#7FD18B', fontSize: 30}}>▦</span> Untitled 1 – LibreOffice Calc
				</div>
				<div style={{height: 44, background: '#F2EFE8', fontSize: 24, display: 'flex', alignItems: 'center', gap: 28, padding: '0 20px', color: colors.muted}}>
					{['File', 'Edit', 'View', 'Insert', 'Format', 'Sheet', 'Data'].map((m) => (
						<span key={m}>{m}</span>
					))}
				</div>
				{/* formula bar */}
				<div style={{height: 62, display: 'flex', alignItems: 'center', gap: 16, padding: '0 14px', borderBottom: `2px solid ${colors.line}`}}>
					<div style={{width: 110, height: 44, border: `2px solid ${colors.line}`, borderRadius: 6, fontSize: 28, display: 'flex', alignItems: 'center', paddingLeft: 12, fontFamily: mono}}>
						{editing ?? active}
					</div>
					<div style={{fontSize: 28, color: colors.muted, fontStyle: 'italic'}}>fx</div>
					<div style={{flex: 1, height: 44, border: `2px solid ${colors.line}`, borderRadius: 6, fontSize: 32, display: 'flex', alignItems: 'center', paddingLeft: 12, fontFamily: mono}}>
						{editing ? editText : ''}
					</div>
				</div>
				{/* column headers */}
				<div style={{display: 'flex', height: 40, background: '#F2EFE8', fontSize: 24, color: colors.muted, borderBottom: `2px solid ${colors.line}`}}>
					<div style={{width: 60}} />
					{[
						['A', colA],
						['B', 270],
						['C', 290],
					].map(([l, w]) => (
						<div key={l as string} style={{width: w as number, textAlign: 'center', lineHeight: '40px', borderLeft: `2px solid ${colors.line}`}}>
							{l}
						</div>
					))}
				</div>
				{/* rows */}
				{[1, 2, 3, 4].map((r) => (
					<div key={r} style={{display: 'flex', height: rowH, borderBottom: `2px solid ${colors.line}`}}>
						<div style={{width: 60, background: '#F2EFE8', fontSize: 24, color: colors.muted, textAlign: 'center', lineHeight: `${rowH}px`}}>{r}</div>
						<div style={{width: colA, borderLeft: `2px solid ${colors.line}`}} />
						<div style={{width: 270, borderLeft: `2px solid ${colors.line}`}} />
						<div style={{width: 290, borderLeft: `2px solid ${colors.line}`}} />
					</div>
				))}
			</div>

			{/* contents are drawn in window coordinates */}
			<div style={{position: 'absolute', left: 0, top: 10 + 3, width: winW}}>
				{/* selection box */}
				{(() => {
					const row = active === 'A1' ? 1 : active === 'A2' ? 2 : 3;
					const b = cellBox(row);
					return (
						<div
							style={{
								position: 'absolute',
								left: b.left,
								top: b.top,
								width: b.width,
								height: b.height,
								border: `5px solid ${topic.accent}`,
								boxSizing: 'border-box',
							}}
						/>
					);
				})()}
				{/* A1 */}
				{(() => {
					const b = cellBox(1);
					const show = beat > 0 || beatFrame >= a1TypeFrom;
					if (!show) return null;
					if (!a1Done) {
						return (
							<div style={{position: 'absolute', left: b.left + 16, top: b.top, height: rowH, display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: CELL_FONT, color: colors.ink}}>
								{a1Typed}
								<span style={{opacity: caret ? 1 : 0, color: topic.accent}}>|</span>
							</div>
						);
					}
					const fallX = zeroFall * 520;
					const fallY = Math.min(1, zeroFall * 1.6) * 330;
					return (
						<>
							<div
								style={{
									position: 'absolute',
									left: b.left + 16 + (colA - 50) * a1Shift,
									transform: `translateX(${-a1Shift * 100}%)`,
									top: b.top,
									height: rowH,
									display: 'flex',
									alignItems: 'center',
									fontFamily: mono,
									fontSize: CELL_FONT,
									color: BLUE,
									fontWeight: 700,
								}}
							>
								<span
									style={{
										display: 'inline-block',
										color: zeroWarn ? colors.bad : BLUE,
										transform: `translate(${fallX * -0.3}px, ${fallY}px) rotate(${-zeroFall * 720}deg)`,
										opacity: interpolate(zeroFall, [0, 0.85, 1], [1, 1, 0]),
										textShadow: zeroWarn ? `0 0 14px ${colors.bad}` : undefined,
									}}
								>
									0
								</span>
								{phone.slice(1)}
							</div>
							<div style={{position: 'absolute', left: b.left + b.width + 22, top: b.top - 2}}>
								<Mark good={false} frame={beat > 0 ? 999 : beatFrame} at={beat > 0 ? 0 : a1Bad} size={76} />
							</div>
						</>
					);
				})()}
				{/* A2 */}
				{beat === 1 && beatFrame >= a2TypeFrom ? (
					(() => {
						const b = cellBox(2);
						return (
							<>
								<div style={{position: 'absolute', left: b.left + 16, top: b.top, height: rowH, display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: CELL_FONT, color: colors.ink, fontWeight: a2Done ? 700 : 400}}>
									{a2Done ? (
										<>
											<span style={{opacity: aposFade, color: topic.accent, width: CH * aposFade, overflow: 'hidden', display: 'inline-block'}}>'</span>
											<span style={{color: BROWN}}>{phone}</span>
										</>
									) : (
										<>
											<span style={{color: topic.accent, fontWeight: 800}}>{a2Typed.slice(0, 1)}</span>
											{a2Typed.slice(1)}
											<span style={{opacity: caret ? 1 : 0, color: topic.accent}}>|</span>
										</>
									)}
								</div>
								<div style={{position: 'absolute', left: b.left + b.width + 22, top: b.top - 2}}>
									<Mark good frame={beatFrame} at={T(0.5)} size={76} />
								</div>
							</>
						);
					})()
				) : null}
				{/* alignment arrows */}
				{arrowsA > 0 ? (
					<>
						<div style={{position: 'absolute', left: 60 + colA - 14, top: cellBox(1).top + 8, width: 8, height: rowH - 16, background: BLUE, borderRadius: 5, opacity: arrowsA}} />
						<div style={{position: 'absolute', left: 60 + 4, top: cellBox(2).top + 8, width: 8, height: rowH - 16, background: BROWN, borderRadius: 5, opacity: arrowsA}} />
						<div style={{position: 'absolute', left: 60 + colA + 110, top: cellBox(1).top + 16, fontSize: 40, color: BLUE, fontWeight: 800, opacity: arrowsA}}>
							→ right
						</div>
						<div style={{position: 'absolute', left: 60 + colA + 110, top: cellBox(2).top + 16, fontSize: 40, color: BROWN, fontWeight: 800, opacity: arrowsA}}>
							← left
						</div>
					</>
				) : null}
			</div>

			{/* right-hand side: Enter key + notes */}
			<div style={{position: 'absolute', left: winW + 50, top: 30, width: 1700 - winW - 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
				<div style={{opacity: appear(beatFrame, enterAt - 20)}}>
					<Keycap label="Enter ↵" pressed={press(beatFrame, enterAt)} size={44} />
				</div>
				{beat === 0 ? (
					<div
						style={{
							background: '#FBE9E7',
							border: `4px solid ${colors.bad}`,
							borderRadius: 24,
							padding: '18px 22px',
							fontSize: 38,
							fontWeight: 700,
							textAlign: 'center',
							opacity: appear(beatFrame, T(0.34)),
						}}
					>
						🤖 “A number never starts with <span style={{color: BLUE}}>0</span>”
					</div>
				) : (
					<div
						style={{
							background: '#E3F3EA',
							border: `4px solid ${colors.good}`,
							borderRadius: 24,
							padding: '18px 22px',
							fontSize: 38,
							fontWeight: 700,
							textAlign: 'center',
							opacity: appear(beatFrame, T(0.1)),
						}}
					>
						<span style={{fontFamily: mono, fontSize: 60, color: topic.accent, verticalAlign: 'middle', lineHeight: 1}}>'</span> = “this is text”
					</div>
				)}
				{beat === 0 ? (
					<div style={{fontSize: 40, fontWeight: 800, color: colors.bad, opacity: appear(beatFrame, a1Bad), textAlign: 'center'}}>
						Wrong phone number!
					</div>
				) : (
					<div style={{fontSize: 38, fontWeight: 700, opacity: arrowsA, textAlign: 'center', lineHeight: 1.4}}>
						<span style={{color: BLUE}}>Numbers → right</span>
						<br />
						<span style={{color: BROWN}}>Text ← left</span>
					</div>
				)}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* SortCards: numbers sort by size, text sorts by first character.     */
/* ------------------------------------------------------------------ */

export const SortCards: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const T = narr(beats[beat].dur);
	const start = [21, 2, 100, 9, 10];
	const numOrder = [2, 9, 10, 21, 100];
	const txtOrder = [10, 100, 2, 21, 9];
	const numSort = spring({frame: beatFrame - T(0.1), fps, config: {damping: 18, stiffness: 80}});
	const txtSort = spring({frame: beatFrame - T(0.5), fps, config: {damping: 18, stiffness: 80}});
	const firstHi = appear(beatFrame, T(0.62));
	const focus = appear(beatFrame, T(0.8));
	const cardW = 136;
	const step = 156;
	const panelW = 800;
	const base = 470; // baseline of number bars
	const h = (v: number) => 90 + 250 * Math.sqrt(v / 100);

	const slotX = (k: number) => (panelW - (5 * step - 20)) / 2 + k * step;

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* numbers panel */}
			<div style={{position: 'absolute', left: 0, top: 0, width: panelW, height: 600}}>
				<div style={{textAlign: 'center', fontSize: 46, fontWeight: 800, color: BLUE}}>NUMBERS · by size</div>
				<div style={{position: 'absolute', left: 20, right: 20, top: base, height: 6, background: colors.line, borderRadius: 3}} />
				{start.map((v, i) => {
					const x = interpolate(numSort, [0, 1], [slotX(i), slotX(numOrder.indexOf(v))]);
					return (
						<div
							key={v}
							style={{
								position: 'absolute',
								left: x,
								top: base - h(v),
								width: cardW,
								height: h(v),
								background: '#E7F0FA',
								border: `5px solid ${BLUE}`,
								borderRadius: 18,
								display: 'flex',
								alignItems: 'flex-start',
								justifyContent: 'center',
								paddingTop: 14,
								fontSize: 54,
								fontWeight: 800,
								color: BLUE,
								boxSizing: 'border-box',
							}}
						>
							{v}
						</div>
					);
				})}
				<div style={{position: 'absolute', left: 0, right: 0, top: base + 30, textAlign: 'center', fontSize: 40, fontWeight: 700, color: BLUE, opacity: appear(beatFrame, T(0.3))}}>
					small → big
				</div>
			</div>
			<div style={{position: 'absolute', left: 847, top: 10, width: 6, height: 560, background: colors.line}} />
			{/* text panel */}
			<div style={{position: 'absolute', left: 900, top: 0, width: panelW, height: 600, opacity: appear(beatFrame, T(0.42))}}>
				<div style={{textAlign: 'center', fontSize: 46, fontWeight: 800, color: BROWN}}>TEXT · by first character</div>
				{start.map((v, i) => {
					const x = interpolate(txtSort, [0, 1], [slotX(i), slotX(txtOrder.indexOf(v))]);
					const s = String(v);
					const focused = v === 10 || v === 9;
					return (
						<div
							key={v}
							style={{
								position: 'absolute',
								left: x,
								top: 250,
								width: cardW,
								height: 150,
								background: 'linear-gradient(#E9CC9C, #D7B07A)',
								border: `5px solid ${focus > 0.5 && focused ? colors.bad : '#9C6B33'}`,
								borderRadius: 14,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontFamily: mono,
								fontSize: 58,
								fontWeight: 700,
								color: BROWN,
								boxSizing: 'border-box',
								transform: `translateY(${focused ? -24 * focus : 0}px)`,
								opacity: focus > 0 && !focused ? 1 - 0.45 * focus : 1,
							}}
						>
							<span
								style={{
									background: firstHi > 0 ? `rgba(246,195,67,${firstHi})` : undefined,
									borderRadius: 6,
								}}
							>
								{s[0]}
							</span>
							{s.slice(1)}
						</div>
					);
				})}
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						top: 440,
						textAlign: 'center',
						fontSize: 42,
						fontWeight: 700,
						opacity: focus,
					}}
				>
					<span style={{fontFamily: mono, background: YELLOW, borderRadius: 6, padding: '0 6px'}}>1</span> comes before{' '}
					<span style={{fontFamily: mono, background: YELLOW, borderRadius: 6, padding: '0 6px'}}>9</span>, so{' '}
					<span style={{color: BROWN, fontFamily: mono}}>"10"</span> is before <span style={{color: BROWN, fontFamily: mono}}>"9"</span>
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center', fontSize: 38, color: colors.muted, opacity: appear(beatFrame, T(0.5))}}>
					📒 like names in a register
				</div>
			</div>
		</div>
	);
};

export const visuals = {StonesAndSigns, CalcPhone, SortCards};
