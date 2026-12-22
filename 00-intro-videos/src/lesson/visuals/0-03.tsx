import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const BLUE = '#1F5FA8';
const LIT = '#FCE38A';

/* ------------------------------------------------------------------ */
/* PercentBar: 100 maize cobs in a 10 × 10 grid; some light up.         */
/* props.grids[beat] = {fill?: [from,to] (cobs appear row by row),     */
/*   light: n, lightAt, notes: [{text, at, color?}] }                  */
/* ------------------------------------------------------------------ */

type Note = {text: string; at: number; color?: 'blue' | 'good' | 'accent' | 'ink'; size?: number};
type Grid = {fill?: [number, number]; light: number; lightAt: number; lightLen?: number; notes?: Note[]};

const noteColor = (c: Note['color'], accent: string) => (c === 'good' ? colors.good : c === 'accent' ? accent : c === 'ink' ? colors.ink : BLUE);

export const PercentBar: Visual = ({beat, beatFrame, beats, grids = [], item = '🌽'}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const G = (grids as Grid[])[beat];
	if (!G) return null;
	const D = beats[beat].dur;
	const cell = 56;
	const gap = 4;
	const lA = G.lightAt * D;
	const lLen = G.lightLen ?? (G.light <= 10 ? G.light * 9 : 40);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 60, top: 0, width: 10 * (cell + gap) + 16, height: 10 * (cell + gap) + 16, background: 'white', borderRadius: 18, border: `4px solid ${colors.line}`}} />
			{Array.from({length: 100}).map((_, i) => {
				const r = Math.floor(i / 10);
				const c = i % 10;
				const fillT = G.fill ? (G.fill[0] + (r / 10) * (G.fill[1] - G.fill[0])) * D : -100;
				const s = G.fill ? spring({frame: beatFrame - fillT - c * 0.8, fps, config: {damping: 14, stiffness: 140}}) : 1;
				const litAt = lA + (G.light > 1 ? (i / (G.light - 1)) * lLen : 0);
				const lit = i < G.light && beatFrame >= litAt;
				const la = lit ? appear(beatFrame, litAt, 6) : 0;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: 70 + c * (cell + gap),
							top: 10 + r * (cell + gap),
							width: cell,
							height: cell,
							borderRadius: 10,
							background: `rgba(252,227,138,${la})`,
							boxShadow: la > 0 ? `inset 0 0 0 3px rgba(217,142,4,${la})` : undefined,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: 40,
							transform: `scale(${s * (1 + 0.15 * Math.sin(Math.min(1, la) * Math.PI))})`,
							opacity: s,
							filter: la > 0 ? undefined : 'grayscale(0.85) opacity(0.45)',
						}}
					>
						{item as string}
					</div>
				);
			})}
			{/* count under/next */}
			<div style={{position: 'absolute', left: 780, top: 10, width: 900}}>
				{(G.notes ?? []).map((n, i) => {
					const a = appear(beatFrame, n.at * D, 12);
					return (
						<div
							key={i}
							style={{
								fontSize: n.size ?? 76,
								fontWeight: 800,
								lineHeight: 1.25,
								marginBottom: 18,
								color: noteColor(n.color, topic.accent),
								opacity: a,
								transform: `translateX(${(1 - a) * 40}px)`,
							}}
						>
							{n.text}
						</div>
					);
				})}
			</div>
			{/* live count */}
			<div
				style={{
					position: 'absolute',
					left: 60,
					top: 10 * (cell + gap) + 30,
					width: 10 * (cell + gap) + 16,
					textAlign: 'center',
					fontSize: 40,
					fontWeight: 800,
					color: '#B07A00',
					opacity: appear(beatFrame, lA, 8),
				}}
			>
				{Math.min(G.light, Math.max(0, Math.floor(G.light > 1 ? ((beatFrame - lA) / lLen) * (G.light - 1) + 1 : 1)))} of 100
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* OfWhat: the same % of a big amount and of a small amount.            */
/* props: pct, big, small, bigRes, smallRes, at: [title, big, small, res] */
/* ------------------------------------------------------------------ */

export const OfWhat: Visual = ({beat, beatFrame, beats, pct = '3%', big = '2,000', small = '20', bigRes = '60', smallRes = '0.6', at = [0.04, 0.42, 0.62, 0.84]}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const D = beats[beat].dur;
	const A = (at as number[]).map((x) => x * D);
	const side = (x: number, amount: string, res: string, t: number, notes: number) => {
		const flash = beatFrame > t + 8 && beatFrame < t + 60 ? 0.5 + 0.5 * Math.sin((beatFrame - t) / 3) : beatFrame >= t + 60 ? 1 : 0;
		return (
			<div style={{position: 'absolute', left: x, top: 140, width: 760, textAlign: 'center', opacity: appear(beatFrame, t, 10)}}>
				<div style={{fontSize: 74, fontWeight: 800}}>
					<span style={{color: BLUE}}>{pct as string}</span> of{' '}
					<span
						style={{
							color: BLUE,
							border: `6px solid ${topic.accent}`,
							borderRadius: 16,
							padding: '0 16px',
							background: `rgba(251,227,211,${flash})`,
						}}
					>
						{amount}
					</span>
				</div>
				<div style={{height: 210, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', flexWrap: 'wrap-reverse', gap: 0, width: 520, margin: '20px auto 0', alignContent: 'flex-start'}}>
					{Array.from({length: notes}).map((_, i) => (
						<span key={i} style={{fontSize: 62, transform: `scale(${pop(beatFrame, fps, t + 6 + i * 1.5)})`, display: 'inline-block', margin: '-8px -4px'}}>
							💵
						</span>
					))}
				</div>
				<div style={{fontSize: 70, fontWeight: 900, color: BLUE, marginTop: 16, transform: `scale(${pop(beatFrame, fps, A[3])})`}}>= {res}</div>
			</div>
		);
	};
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 0,
					textAlign: 'center',
					fontSize: 90,
					fontWeight: 900,
					color: topic.accent,
					transform: `scale(${pop(beatFrame, fps, A[0])})`,
				}}
			>
				% of <u>WHAT</u>?
			</div>
			{side(40, big as string, bigRes as string, A[1], 20)}
			<div style={{position: 'absolute', left: 840, top: 160, bottom: 30, width: 5, background: colors.line}} />
			{side(900, small as string, smallRes as string, A[2], 1)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Method: amount × % ÷ 100, built term by term, with each hundred of  */
/* the amount giving its share of cobs.                                 */
/* props: amount ("2,000"), hundreds (20), pct (3), result ("60"),     */
/*   at: [rule, amount, ×, ÷, =, cards, cobs-start, cobs-end]           */
/* ------------------------------------------------------------------ */

export const Method: Visual = ({beat, beatFrame, beats, amount = '2,000', hundreds = 20, pct = 3, result = '60', at = [0.05, 0.5, 0.62, 0.7, 0.9, 0.5, 0.62, 0.88]}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const D = beats[beat].dur;
	const A = (at as number[]).map((x) => x * D);
	const H = hundreds as number;
	const P = pct as number;
	const colsW = [330, 110, 150, 110, 190, 110, 220];
	const rule = ['amount', '×', '%', '÷', '100'];
	const nums = [amount as string, '×', String(P), '÷', '100', '=', result as string];
	const numAt = [A[1], A[2], A[2], A[3], A[3], A[4], A[4]];
	const cell = (t: string, w: number, o: number, color: string, key: number, size = 70) => (
		<div key={key} style={{width: w, textAlign: 'center', fontSize: size, fontWeight: 800, color, opacity: o, fontFamily: mono}}>
			{t}
		</div>
	);
	const perRow = 10;
	const cobsDone = interpolate(beatFrame, [A[6], A[7]], [0, H], clamp);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div style={{display: 'flex', justifyContent: 'center', marginTop: 0}}>
				{rule.map((t, i) => cell(t, colsW[i], appear(beatFrame, A[0] + i * 10), i % 2 ? colors.ink : topic.accent, i, 62))}
				<div style={{width: colsW[5] + colsW[6]}} />
			</div>
			<div style={{display: 'flex', justifyContent: 'center', marginTop: 6}}>
				{nums.map((t, i) => cell(t, colsW[i], appear(beatFrame, numAt[i]), t === '×' || t === '÷' || t === '=' ? colors.ink : i === 6 ? colors.good : BLUE, i, 76))}
			</div>
			{/* the hundreds */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 220, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14, padding: '0 20px'}}>
				{Array.from({length: H}).map((_, i) => {
					const s = pop(beatFrame, fps, A[5] + i * 1.5);
					const cobs = Math.max(0, Math.min(P, Math.floor((cobsDone - i) * P + 0.0001)));
					const on = cobsDone > i;
					return (
						<div
							key={i}
							style={{
								width: 148,
								height: 140,
								borderRadius: 16,
								background: on ? '#FFF7D6' : 'white',
								border: `4px solid ${on ? '#D98E04' : colors.line}`,
								boxSizing: 'border-box',
								transform: `scale(${s})`,
								textAlign: 'center',
								flex: `0 0 148px`,
								marginBottom: i < perRow ? 0 : 0,
							}}
						>
							<div style={{fontSize: 36, fontWeight: 800, color: BLUE, marginTop: 6}}>100</div>
							<div style={{fontSize: 40, marginTop: 4, letterSpacing: -6}}>{'🌽'.repeat(on ? Math.max(cobs, 0) : 0) || ' '}</div>
						</div>
					);
				})}
			</div>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 548,
					textAlign: 'center',
					fontSize: 44,
					fontWeight: 800,
					color: '#B07A00',
					opacity: appear(beatFrame, A[6]),
				}}
			>
				{H} hundreds × {P} = {Math.round(Math.min(H, cobsDone) * P)} cobs
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* PriceChange: a price tag; a discount slides off, or interest slides */
/* on, and the price changes.                                           */
/* props.items: [{emoji, title, from, delta, to, result, at:[show, delta, done]}] */
/* ------------------------------------------------------------------ */

type Item = {emoji: string; title: string; from: string; delta: string; to: string; result: string; work?: string; at: [number, number, number]};

export const PriceChange: Visual = ({beat, beatFrame, beats, items = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const D = beats[beat].dur;
	const I = items as Item[];
	const w = I.length > 1 ? 800 : 1000;
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto', display: 'flex', justifyContent: 'space-around'}}>
			{I.map((it, k) => {
				const [s0, s1, s2] = it.at.map((x) => x * D);
				if (beatFrame < s0 - 2) return <div key={k} style={{width: w}} />;
				const minus = it.delta.startsWith('−') || it.delta.startsWith('-');
				const slide = spring({frame: beatFrame - s1, fps, config: {damping: 15, stiffness: 90}});
				const done = beatFrame >= s2;
				// minus: chip starts on the tag and slides away; plus: chip slides in onto the tag
				const chipX = minus ? slide * 240 : (1 - slide) * 120;
				const chipY = minus ? slide * 150 : 0;
				const chipO = minus ? interpolate(beatFrame, [s1, s1 + 8, s2, s2 + 15], [0, 1, 1, 0], clamp) : interpolate(beatFrame, [s1, s1 + 8, s2, s2 + 15], [0, 1, 1, 0], clamp);
				return (
					<div key={k} style={{position: 'relative', width: w, height: '100%', transform: `scale(${pop(beatFrame, fps, s0)})`}}>
						<div style={{textAlign: 'center', fontSize: 54, fontWeight: 800}}>
							{it.emoji} {it.title}
						</div>
						{/* tag */}
						<div
							style={{
								position: 'absolute',
								left: w / 2 - 270,
								top: 130,
								width: 540,
								height: 180,
								background: 'white',
								border: `6px solid ${topic.accent}`,
								borderRadius: '24px 90px 90px 24px',
								boxSizing: 'border-box',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontFamily: mono,
								fontWeight: 800,
								fontSize: 96,
								color: done ? colors.good : BLUE,
							}}
						>
							<div style={{position: 'absolute', right: 34, top: 70, width: 28, height: 28, borderRadius: 14, border: `5px solid ${topic.accent}`, background: colors.bg}} />
							<span style={{marginRight: 40, transform: `scale(${done ? pop(beatFrame, fps, s2) : 1})`, display: 'inline-block'}}>{done ? it.to : it.from}</span>
						</div>
						{/* delta chip */}
						<div
							style={{
								position: 'absolute',
								left: w / 2 + 160 + chipX,
								top: 90 + chipY,
								fontFamily: mono,
								fontSize: 70,
								fontWeight: 800,
								color: 'white',
								background: minus ? colors.bad : colors.good,
								borderRadius: 18,
								padding: '4px 22px',
								opacity: chipO,
								transform: `rotate(${minus ? slide * 12 : -6}deg)`,
							}}
						>
							{it.delta}
						</div>
						<div
							style={{
								position: 'absolute',
								left: 0,
								right: 0,
								top: 380,
								textAlign: 'center',
								fontSize: 64,
								fontWeight: 800,
								color: colors.good,
								opacity: appear(beatFrame, s2 + 6),
							}}
						>
							{it.result}
						</div>
						{it.work ? (
							<div
								style={{
									position: 'absolute',
									left: 0,
									right: 0,
									top: 470,
									textAlign: 'center',
									fontFamily: mono,
									fontSize: 46,
									fontWeight: 800,
									color: BLUE,
									opacity: appear(beatFrame, s1 - 4),
								}}
							>
								{it.work}
							</div>
						) : null}
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* ProfitBlocks: what you paid as blocks of 100, what you sold for as   */
/* the same blocks plus the profit. Profit ÷ paid as a percentage.      */
/* props: buy (4), sell (5) in blocks, unit 100, item, at: [buy, sell,  */
/*   profit glow, formula, pct labels]                                  */
/* ------------------------------------------------------------------ */

export const ProfitBlocks: Visual = ({beat, beatFrame, beats, buy = 4, sell = 5, unit = 100, item = '🍅', at = [0.03, 0.18, 0.36, 0.55, 0.82]}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const D = beats[beat].dur;
	const A = (at as number[]).map((x) => x * D);
	const B = buy as number;
	const S = sell as number;
	const U = unit as number;
	const bw = 210;
	const x0 = 420;
	const glow = beatFrame >= A[2] ? 0.5 + 0.5 * Math.sin((beatFrame - A[2]) / 4) : 0;
	const block = (i: number, y: number, t: number, profit: boolean, label: string) => (
		<div
			key={`${y}-${i}`}
			style={{
				position: 'absolute',
				left: x0 + i * (bw + 8),
				top: y,
				width: bw,
				height: 110,
				borderRadius: 14,
				background: profit ? '#E3F3EA' : topic.soft,
				border: `5px solid ${profit ? colors.good : '#D9A98A'}`,
				boxSizing: 'border-box',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontSize: 52,
				fontWeight: 800,
				color: profit ? colors.good : BLUE,
				transform: `scale(${pop(beatFrame, fps, t + i * 4)})`,
				boxShadow: profit ? `0 0 ${30 * glow}px ${colors.good}` : undefined,
			}}
		>
			{label}
		</div>
	);
	const pctA = appear(beatFrame, A[4]);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 30, width: 400, fontSize: 52, fontWeight: 800, opacity: appear(beatFrame, A[0])}}>
				{item as string} buy <span style={{color: BLUE}}>{B * U}</span>
			</div>
			{Array.from({length: B}).map((_, i) => block(i, 10, A[0], false, beatFrame >= A[4] ? '' : String(U)))}
			{Array.from({length: B}).map((_, i) => (
				<div
					key={`p${i}`}
					style={{position: 'absolute', left: x0 + i * (bw + 8), top: 10, width: bw, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, fontWeight: 800, color: topic.accent, opacity: pctA}}
				>
					{Math.round(100 / B)}%
				</div>
			))}
			<div style={{position: 'absolute', left: 0, top: 190, width: 400, fontSize: 52, fontWeight: 800, opacity: appear(beatFrame, A[1])}}>
				{item as string} sell <span style={{color: BLUE}}>{S * U}</span>
			</div>
			{Array.from({length: S}).map((_, i) => block(i, 170, A[1], i >= B, String(U)))}
			<div
				style={{
					position: 'absolute',
					left: x0 + B * (bw + 8) - 20,
					width: bw + 40,
					top: 290,
					textAlign: 'center',
					fontSize: 44,
					fontWeight: 800,
					color: colors.good,
					opacity: appear(beatFrame, A[2]),
				}}
			>
				profit ↑
			</div>
			{/* formula */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 400,
					textAlign: 'center',
					fontFamily: mono,
					fontSize: 76,
					fontWeight: 800,
					color: BLUE,
				}}
			>
				<span style={{opacity: appear(beatFrame, A[3])}}>
					<span style={{color: colors.good}}>{(S - B) * U}</span> ÷ {B * U} × 100
				</span>
				<span style={{opacity: pctA}}>
					{' '}
					= <span style={{color: colors.good}}>{Math.round(((S - B) / B) * 100)}%</span>
				</span>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 510, textAlign: 'center', fontSize: 44, fontWeight: 700, color: colors.muted, opacity: appear(beatFrame, A[4] + 15)}}>
				of what you paid
			</div>
		</div>
	);
};

export const visuals = {PercentBar, OfWhat, Method, PriceChange, ProfitBlocks};
