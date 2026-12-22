import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import lesson from '../../lessons/3-14.json';
import {appear, colors, font, mono, pop} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Cursor, KeyCombo, Mark, Ripple, UI, glide, kf} from './1-13';
import {BROWN, CalcWindow, PRICES, calcGeom, flash, makeCue, makeHookCue, typed} from './3-13';
import type {Cells} from './3-13';

/*
 * Lesson 3.14 "When formulas break".
 * ErrorCard (exported): a card with a big error code that flips over to show
 * the formula and the cause; a green "Fix" bar slides in below. Children are
 * the picture on the right (1000 x 510 px).
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const ErrorCard: React.FC<{
	f: number;
	code: string;
	meaning: string;
	/** formulas on the back; bad parts can be coloured by the caller */
	formulas: {t: React.ReactNode; at: number; fs?: number}[];
	flipAt: number;
	fix: string;
	fixAt: number;
	children?: React.ReactNode;
}> = ({f, code, meaning, formulas, flipAt, fix, fixAt, children}) => {
	const {fps} = useVideoConfig();
	const p = kf(f, [[flipAt, 0], [flipAt + 22, 1]]);
	const back = p > 0.5;
	const sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * p)));
	const fx = appear(f, fixAt, 14);
	return (
		<div style={{position: 'relative', width: 1700, height: 650}}>
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 6,
					width: 650,
					height: 490,
					borderRadius: 32,
					background: back ? 'white' : colors.bad,
					border: `7px solid ${colors.bad}`,
					boxSizing: 'border-box',
					boxShadow: '0 14px 0 rgba(192,57,43,0.18)',
					transform: `scale(${pop(f, fps, 2)}) scaleX(${sx})`,
					overflow: 'hidden',
				}}
			>
				{back ? (
					<>
						<div style={{background: colors.bad, color: 'white', fontFamily: mono, fontWeight: 700, fontSize: 66, textAlign: 'center', padding: '8px 0 12px'}}>{code}</div>
						<div style={{fontSize: 52, fontWeight: 800, textAlign: 'center', marginTop: 34, color: colors.ink}}>{meaning}</div>
						<div style={{marginTop: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
							{formulas.map((x, i) => (
								<div key={i} style={{fontFamily: mono, fontSize: x.fs ?? 48, fontWeight: 700, background: '#F4F1EA', borderRadius: 14, padding: '16px 18px', color: colors.ink, whiteSpace: 'pre', opacity: appear(f, x.at), transform: `translateY(${(1 - appear(f, x.at)) * 20}px)`}}>
									{x.t}
								</div>
							))}
						</div>
					</>
				) : (
					<div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white'}}>
						<div style={{fontSize: 110, transform: `scale(${1 + 0.07 * Math.sin(f / 5)})`}}>⚠️</div>
						<div style={{fontFamily: mono, fontSize: 136, fontWeight: 700, marginTop: 10}}>{code}</div>
					</div>
				)}
			</div>
			<div style={{position: 'absolute', left: 700, top: 0, width: 1000, height: 510}}>{children}</div>
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 536,
					width: 1700,
					height: 96,
					borderRadius: 24,
					background: colors.good,
					color: 'white',
					fontSize: 48,
					fontWeight: 800,
					display: 'flex',
					alignItems: 'center',
					gap: 24,
					padding: '0 34px',
					boxSizing: 'border-box',
					opacity: fx,
					transform: `translateY(${(1 - fx) * 50}px)`,
				}}
			>
				<span>🔧</span>
				<span>Fix: {fix}</span>
			</div>
		</div>
	);
};

const Red: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: colors.bad}}>{children}</span>;

/** A free-standing sheet cell with its address above. */
const BigCell: React.FC<{x: number; y: number; w?: number; h?: number; ref_?: string; v?: React.ReactNode; al?: 'left' | 'right' | 'center'; color?: string; border?: string; o?: number; s?: number; fs?: number; bg?: string}> = ({
	x, y, w = 240, h = 100, ref_, v, al = 'right', color = BLUE, border = '#A9A49B', o = 1, s = 1, fs = 56, bg = 'white',
}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `scale(${s})`}}>
		{ref_ ? <div style={{fontSize: 32, fontWeight: 800, color: colors.muted, height: 42}}>{ref_}</div> : null}
		<div style={{height: h, lineHeight: `${h - 12}px`, boxSizing: 'border-box', border: `6px solid ${border}`, borderRadius: 8, background: bg, padding: '0 18px', fontSize: fs, fontWeight: 800, textAlign: al, color, whiteSpace: 'nowrap'}}>{v}</div>
	</div>
);
const Sign: React.FC<{x: number; y: number; t: string; fs?: number; o?: number; color?: string}> = ({x, y, t, fs = 80, o = 1, color = colors.ink}) => (
	<div style={{position: 'absolute', left: x - 60, top: y - fs * 0.62, width: 120, textAlign: 'center', fontSize: fs, lineHeight: 1.2, fontWeight: 800, color, opacity: o}}>{t}</div>
);

/* ------------------------------------------------------------------ */
/* Hook                                                                */
/* ------------------------------------------------------------------ */

const WarningLights: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = makeHookCue(lesson)(beats);
	const lamps: [string, string, number][] = [
		['⛽', 'fuel', c('warning lights')],
		['🌡️', 'too hot', c('Each one')],
		['🔋', 'battery', c('what is wrong')],
	];
	const tErr = c('A spreadsheet error');
	const tMsg = c('It is a short');
	const needle = -110 + 90 * appear(f, 6, 40) + Math.sin(f / 9) * 3;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 6, top: 6, width: 740, height: 440, borderRadius: '150px 150px 60px 60px', background: '#262C2A', border: '10px solid #11151A', boxSizing: 'border-box', transform: `scale(${pop(f, fps, 2)})`}}>
				<svg width={300} height={230} viewBox="0 0 300 230" style={{position: 'absolute', left: 40, top: 24}}>
					<path d="M 40 190 A 120 120 0 1 1 260 190" fill="none" stroke="#DDE5E1" strokeWidth={12} strokeLinecap="round" />
					{Array.from({length: 7}).map((_, i) => {
						const a = ((-205 + i * 38.3) * Math.PI) / 180;
						return <line key={i} x1={150 + Math.cos(a) * 92} y1={140 + Math.sin(a) * 92} x2={150 + Math.cos(a) * 108} y2={140 + Math.sin(a) * 108} stroke="#DDE5E1" strokeWidth={6} />;
					})}
					<line x1={150} y1={140} x2={150} y2={56} stroke="#FF6B57" strokeWidth={9} strokeLinecap="round" transform={`rotate(${needle} 150 140)`} />
					<circle cx={150} cy={140} r={14} fill="#FF6B57" />
				</svg>
				{/* the message screen */}
				<div style={{position: 'absolute', left: 376, top: 60, width: 290, height: 160, borderRadius: 18, background: f > tErr ? 'white' : '#3B4440', border: `6px solid ${f > tErr ? colors.bad : '#55605B'}`, boxSizing: 'border-box', textAlign: 'center'}}>
					{f > tErr ? (
						<div style={{transform: `scale(${pop(f, fps, tErr)})`}}>
							<div style={{fontFamily: mono, fontSize: 82, fontWeight: 700, color: colors.bad, marginTop: 8}}>#N/A</div>
							<div style={{fontSize: 34, fontWeight: 800, color: colors.ink, marginTop: -6, opacity: appear(f, tMsg)}}>not available</div>
						</div>
					) : null}
				</div>
				{lamps.map(([e, t, at], i) => {
					const on = f > at ? 0.72 + 0.28 * Math.sin((f - at) / 6) : 0;
					return (
						<div key={t} style={{position: 'absolute', left: 60 + i * 210, top: 258, width: 180, textAlign: 'center'}}>
							<div style={{width: 104, height: 104, margin: '0 auto', borderRadius: 52, background: on ? '#FFC93C' : '#3B4440', boxShadow: on ? `0 0 ${44 * on}px ${10 * on}px rgba(255,190,40,0.8)` : 'none', fontSize: 60, lineHeight: '104px', opacity: 1, filter: on ? undefined : 'grayscale(1) brightness(0.6)'}}>{e}</div>
							<div style={{marginTop: 8, fontSize: 34, fontWeight: 800, color: '#FFE08A', opacity: appear(f, at)}}>{t}</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* ErrorsOne: #DIV/0!  #N/A  #VALUE!                                   */
/* ------------------------------------------------------------------ */

const oneCue = makeCue(lesson, '3-14/ErrorsOne');

const ErrorsOne: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = oneCue(beats, beat);
	if (beat === 0) {
		const tDiv = c('You divided');
		const tEmpty = c('or by an empty');
		const tShare = c('You cannot share');
		const tFix = c('Fix:');
		const first = 1 - appear(f, tFix - 6, 8);
		const second = appear(f, tFix);
		const tFill = c('the cell you');
		const filled = f > tFill + 14;
		return (
			<ErrorCard f={f} code="#DIV/0!" meaning="Divided by nothing" flipAt={tDiv - 6} fixAt={tFix} fix="check the cell you divide by"
				formulas={[
					{t: <>=E2/<Red>0</Red></>, at: tDiv + 8},
					{t: <>=E2/<Red>C2</Red>  C2 is empty</>, at: tEmpty, fs: 44},
				]}
			>
				<div style={{opacity: first}}>
					<div style={{position: 'absolute', left: 0, right: 0, top: 20, height: 110, borderRadius: 55, background: '#E9D8B4', opacity: 0.8, marginLeft: 130, marginRight: 130}} />
					{Array.from({length: 6}).map((_, i) => {
						const go = kf(f, [[tShare + i * 3, 0], [tShare + 16 + i * 3, 1], [tShare + 36 + i * 3, 0]]);
						return <div key={i} style={{position: 'absolute', left: 170 + i * 115, top: 28 + go * 110, fontSize: 84, transform: `scale(${pop(f, fps, 6 + i * 4)})`}}>🥭</div>;
					})}
					{[0, 1, 2].map((i) => (
						<div key={i} style={{position: 'absolute', left: 150 + i * 250, top: 250, width: 200, height: 150, borderRadius: 24, border: `6px dashed ${colors.muted}`, boxSizing: 'border-box', textAlign: 'center', fontSize: 38, fontWeight: 800, color: colors.muted, lineHeight: '138px', opacity: appear(f, tDiv + i * 6)}}>nobody</div>
					))}
					<div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', fontSize: 72, fontWeight: 800, color: BLUE, opacity: appear(f, tShare)}}>
						6 ÷ 0 = <span style={{color: colors.bad}}>?</span>
					</div>
				</div>
				<div style={{opacity: second}}>
					<BigCell x={40} y={120} ref_="E2 · Total" v="2000" />
					<Sign x={345} y={216} t="÷" />
					<BigCell x={410} y={120} ref_="C2 · Kg" v={filled ? '50' : ''} border={filled ? colors.good : colors.bad} bg={filled ? 'white' : '#FBE0DC'} />
					<Sign x={715} y={216} t="=" />
					<BigCell x={770} y={120} w={220} ref_="answer" v={filled ? '40' : '#DIV/0!'} color={filled ? colors.good : colors.bad} fs={filled ? 56 : 42} border={filled ? colors.good : colors.bad} />
					<div style={{position: 'absolute', left: 480, top: 280, fontSize: 90, transform: `translateY(${Math.sin(f / 6) * 6}px)`}}>🔍</div>
					<Mark x={880} y={340} ok s={pop(f, fps, tFill + 18)} size={90} />
				</div>
			</ErrorCard>
		);
	}
	if (beat === 1) {
		const tNot = c('Not available');
		const tScan = c('The thing you');
		const tRice = c('like Rice');
		const tFix = c('Fix:');
		const tAdd = c('or add it');
		const row = kf(f, [[tScan, 0], [tRice + 26, 4.4]]);
		const idx = Math.min(4, Math.round(row));
		const added = appear(f, tAdd);
		const RH = 72;
		return (
			<ErrorCard f={f} code="#N/A" meaning="Not available" flipAt={tNot - 6} fixAt={tFix} fix="check the spelling, or add it to the list"
				formulas={[
					{t: <>=MATCH(<Red>"Rice"</Red>,Prices!A2:A6,0)</>, at: tNot + 10, fs: 36},
				]}
			>
				<div style={{position: 'absolute', left: 400, top: 0, width: 560, borderRadius: 20, overflow: 'hidden', border: `6px solid ${BROWN}`, background: 'white', transform: `scale(${pop(f, fps, 6)})`}}>
					<div style={{background: BROWN, color: 'white', fontSize: 36, fontWeight: 800, padding: '6px 24px'}}>Price board</div>
					{PRICES.map(([n, p], i) => (
						<div key={n} style={{height: RH - 6, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', fontSize: 40, fontWeight: 800, borderTop: '2px solid #E4DCCB', background: f > tScan && f < tFix && i === idx ? '#FCE9A8' : 'white'}}>
							<span style={{color: BROWN}}>{n}</span>
							<span style={{color: BLUE}}>{p}</span>
						</div>
					))}
					<div style={{height: (RH - 6) * added, overflow: 'hidden', background: '#E3F3EA', color: colors.good, fontSize: 40, fontWeight: 800, padding: '0 24px', lineHeight: `${RH - 6}px`}}>+ Rice</div>
				</div>
				<div style={{position: 'absolute', left: 20, top: 62 + row * (RH - 6), width: 250, height: 74, borderRadius: 16, background: colors.ink, color: 'white', fontSize: 46, fontWeight: 800, textAlign: 'center', lineHeight: '74px', opacity: appear(f, tScan - 10) * (1 - appear(f, tAdd - 8))}}>Rice? 🔍</div>
				<svg width={120} height={60} style={{position: 'absolute', left: 274, top: 70 + row * (RH - 6), opacity: appear(f, tScan - 10) * (1 - appear(f, tAdd - 8))}}>
					<path d="M4 30 L100 30 M80 12 L100 30 L80 48" stroke={colors.ink} strokeWidth={8} fill="none" strokeLinecap="round" />
				</svg>
				<Mark x={150} y={230} ok={false} s={pop(f, fps, tRice + 30) * (1 - appear(f, tAdd - 8))} size={110} />
				<Mark x={300} y={430} ok s={pop(f, fps, tAdd + 12)} size={90} />
			</ErrorCard>
		);
	}
	const tMaths = c('Maths with');
	const tPlus = c('A number plus');
	const tCannot = c('cannot be done');
	const tFix = c('Fix:');
	const tRight = c('Numbers sit');
	const hit = kf(f, [[tPlus + 6, 0], [tCannot, 1]]);
	const shake = f > tCannot && f < tCannot + 16 ? Math.sin(f * 2.4) * 9 : 0;
	const a = 1 - appear(f, tFix - 6, 8);
	const b = appear(f, tFix);
	return (
		<ErrorCard f={f} code="#VALUE!" meaning="Maths with words" flipAt={tMaths - 6} fixAt={tFix} fix="make sure the cells hold numbers"
			formulas={[
				{t: <>=C2+<Red>B2</Red></>, at: tMaths + 10},
				{t: <>50 + <Red>Maize</Red></>, at: tPlus},
			]}
		>
			<div style={{opacity: a, transform: `translateX(${shake}px)`}}>
				<BigCell x={60 + hit * 90} y={90} w={280} h={120} ref_="C2 · Kg" v="50" fs={68} o={appear(f, 8)} />
				<Sign x={500} y={192} t="+" fs={110} o={appear(f, 14)} color={f > tCannot ? colors.bad : colors.ink} />
				<BigCell x={660 - hit * 90} y={90} w={280} h={120} ref_="B2 · Crop" v="Maize" al="left" fs={68} color={BROWN} o={appear(f, 18)} border={f > tCannot ? colors.bad : '#A9A49B'} />
				<div style={{position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center', fontSize: 72, fontWeight: 800, fontFamily: mono, color: colors.bad, opacity: appear(f, tCannot)}}>= #VALUE!</div>
			</div>
			<div style={{opacity: b}}>
				<BigCell x={90} y={40} w={360} h={90} ref_="words sit left" v="Maize" al="left" color={BROWN} />
				<BigCell x={90} y={178} w={360} h={90} v="Beans" al="left" color={BROWN} />
				<BigCell x={560} y={40} w={360} h={90} ref_="numbers sit right" v="50" border={flash(f, tRight, 60) > 0 ? '#F2B705' : colors.good} />
				<BigCell x={560} y={178} w={360} h={90} v="20" border={flash(f, tRight, 60) > 0 ? '#F2B705' : colors.good} />
				<div style={{position: 'absolute', left: 90, width: 830, top: 370, textAlign: 'center', fontSize: 62, fontWeight: 700, fontFamily: mono, opacity: appear(f, tFix + 14)}}>
					=C2+C3 → <span style={{color: colors.good}}>70 ✓</span>
				</div>
			</div>
		</ErrorCard>
	);
};

/* ------------------------------------------------------------------ */
/* ErrorsTwo: #NAME?  #REF!                                            */
/* ------------------------------------------------------------------ */

const twoCue = makeCue(lesson, '3-14/ErrorsTwo');

const Line: React.FC<{y: number; o: number; ok: number; res: string; bad: string; children: React.ReactNode}> = ({y, o, ok, res, bad, children}) => (
	<div style={{position: 'absolute', left: 0, top: y, width: 1000, height: 220, borderRadius: 24, background: 'white', border: `5px solid ${ok > 0.5 ? colors.good : colors.line}`, boxSizing: 'border-box', opacity: o, transform: `translateY(${(1 - o) * 24}px)`}}>
		<div style={{fontFamily: mono, fontSize: 53, fontWeight: 700, padding: '26px 30px 0', whiteSpace: 'pre', color: colors.ink}}>{children}</div>
		<div style={{fontFamily: mono, fontSize: 53, fontWeight: 700, padding: '16px 30px 0', color: ok > 0.5 ? colors.good : colors.bad}}>→ {ok > 0.5 ? res : bad}</div>
	</div>
);

const ErrorsTwo: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = twoCue(beats, beat);
	if (beat === 0) {
		const tUnk = c('An unknown');
		const tFn = c('A function');
		const tMs = c('like SUMM');
		const tQuo = c('or a word');
		const tFix = c('Fix the spelling');
		const tPut = c('put words in quotes');
		const strike = appear(f, tFix, 12);
		const gone = appear(f, tFix + 16, 10);
		const q = appear(f, tPut, 14);
		const quote = <span style={{color: colors.good, display: 'inline-block', width: 26.5 * q, overflow: 'visible', opacity: q, transform: `translateY(${(1 - q) * -70}px)`}}>"</span>;
		return (
			<ErrorCard f={f} code="#NAME?" meaning="An unknown name" flipAt={tUnk - 6} fixAt={tFix} fix='check the spelling, use "quotes"'
				formulas={[
					{t: <>SUM<Red>M</Red> ?</>, at: tMs},
					{t: <><Red>Maize</Red> ?</>, at: tQuo + 6},
				]}
			>
				<Line y={20} o={appear(f, tFn - 4)} ok={gone} res="21500 ✓" bad="#NAME?">
					=SUM
					<span style={{position: 'relative', display: 'inline-block', width: 26.5 * (1 - gone), color: colors.bad, opacity: 1 - gone, background: flash(f, tMs, 50) > 0 ? '#FCE9A8' : undefined}}>
						M
						<span style={{position: 'absolute', left: -4, top: 30, height: 8, width: 36 * strike, background: colors.bad, borderRadius: 4}} />
					</span>
					(E2:E13)
				</Line>
				<Line y={272} o={appear(f, tQuo - 4)} ok={q} res="a ✓" bad="#NAME?">
					=IF(B2={quote}
					<span style={{color: q > 0.5 ? colors.ink : colors.bad}}>Maize</span>
					{quote},"a","b")
				</Line>
			</ErrorCard>
		);
	}
	const tPoint = c('The cell the');
	const tCol = c('A column');
	const tTab = c('or a whole');
	const tFix = c('Fix:');
	const tZ = c('Control Z');
	const tAgain = c('or write');
	const del = kf(f, [[tCol, 0], [tCol + 18, 1], [tZ + 10, 1], [tZ + 26, 0]]);
	const tabGone = kf(f, [[tTab + 6, 0], [tTab + 24, 1], [tZ + 24, 1], [tZ + 38, 0]]);
	const gone = del > 0.98;
	const cells: Cells = gone
		? {F1: {v: 10}, G1: {v: '#REF!', color: colors.bad, bold: true, al: 'center'}, F2: '', G2: tabGone > 0.9 ? {v: '#REF!', color: colors.bad, bold: true, al: 'center'} : 45}
		: {F1: {v: 10}, G1: {v: 20}, H1: {v: del > 0.05 && f < tFix ? 30 : 30}, H2: tabGone > 0.9 ? {v: '#REF!', color: colors.bad, bold: true, al: 'center'} : 45};
	const W = 270;
	const opts = {
		w: 1000,
		h: 410,
		cols: (gone ? [['F', W], ['G', W], ['H', W]] : [['F', W], ['G', W * (1 - del)], ['H', W]]) as [string, number][],
		rows: [1, 2, 3],
		rowH: 82,
		tabFs: 32,
		tabs: [{name: 'Practice', color: '#9A9A9A'}, {name: 'Prices_2', color: '#E8912D', grow: 1 - tabGone}].filter((t) => (t.grow ?? 1) > 0.02),
	};
	const g = calcGeom(opts);
	const home = gone ? 'G' : 'H';
	const res = g.rect(`${home}1`);
	const arrow = appear(f, tPoint);
	const src = g.rect('F1');
	const src2 = g.rect('G1');
	const snap = del > 0.3;
	return (
		<ErrorCard f={f} code="#REF!" meaning="The cell is gone" flipAt={tPoint - 14} fixAt={tFix} fix="press Ctrl + Z at once, or write it again"
			formulas={[
				{t: <>=F1+G1</>, at: tPoint + 4},
				{t: <>=F1+<Red>#REF!</Red></>, at: tCol + 20},
			]}
		>
			<CalcWindow {...opts} fs={46} cells={cells} active={0} sel={`${home}1`} name={`${home}1`} formula={gone ? '=F1+#REF!' : '=F1+G1'}>
				<svg width={1000} height={410} style={{position: 'absolute', left: 0, top: 0, zIndex: 10, opacity: arrow}}>
					<path d={`M ${src.cx} ${src.b - 8} C ${src.cx} ${src.b + 62}, ${res.cx - 40} ${src.b + 62}, ${res.cx - 40} ${src.b - 6}`} fill="none" stroke={BLUE} strokeWidth={7} strokeDasharray={900} strokeDashoffset={900 * (1 - arrow)} />
					{!snap ? (
						<path d={`M ${src2.cx} ${src2.b - 8} C ${src2.cx} ${src2.b + 34}, ${res.cx + 10} ${src2.b + 34}, ${res.cx + 10} ${src2.b - 6}`} fill="none" stroke="#C2410C" strokeWidth={7} strokeDasharray={900} strokeDashoffset={900 * (1 - arrow)} />
					) : null}
				</svg>
			</CalcWindow>
			<div style={{position: 'absolute', left: src2.cx - 40, top: 60, fontSize: 80, opacity: interpolate(f, [tCol - 10, tCol, tCol + 14, tCol + 22], [0, 1, 1, 0], clamp), zIndex: 20}}>✂️</div>
			<KeyCombo keys={['Ctrl', 'Z']} f={f} at={tZ} hold={44} x={330} y={410} size={44} />
			<div style={{position: 'absolute', left: 0, right: 0, top: 432, textAlign: 'center', fontSize: 50, fontWeight: 800, fontFamily: font, color: tabGone > 0.5 || del > 0.5 ? colors.bad : colors.good, opacity: f > tCol && (f < tZ || f > tZ + 60) ? appear(f, f > tZ ? tZ + 60 : tCol + 10) : 0}}>
				{f > tZ ? '10 + 20 = 30 again ✓' : tabGone > 0.5 ? 'A deleted tab does it too' : 'Column G deleted'}
			</div>
			<Mark x={940} y={460} ok s={pop(f, fps, tAgain)} size={80} />
		</ErrorCard>
	);
};

/* ------------------------------------------------------------------ */
/* TooNarrow                                                           */
/* ------------------------------------------------------------------ */

const narrowCue = makeCue(lesson, '3-14/TooNarrow');

const TooNarrow: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = narrowCue(beats, beat);
	const tNot = c('is not an error');
	const tNar = c('The column is');
	const tDbl = c('Double-click');
	const tWide = c('to widen');
	const open = spring({frame: f - tWide + 6, fps, config: {damping: 15}});
	const cw = 92 + 170 * open;
	const wide = open > 0.7;
	const num = (v: number) => (wide ? v : {v: <span style={{fontSize: 40, marginLeft: -4}}>###</span>, al: 'left' as const, color: colors.ink, bold: true});
	const opts = {w: 1080, h: 560, cols: [['D', 200], ['E', cw], ['F', 420]] as [string, number][], rows: [1, 2, 3, 4, 5], rowH: 90, bar: false};
	const g = calcGeom(opts);
	const cells: Cells = {D1: 'Price', E1: wide ? 'Total' : 'To', F1: 'Buyer', D2: 40, D3: 120, D4: 40, D5: 60, E2: num(2000), E3: num(2400), E4: num(1200), E5: num(900), F2: 'Hillside School', F3: "Rose's Shop", F4: 'Town Trader', F5: "Rose's Shop"};
	const edge = g.colX.E + cw;
	const cur = glide(f, [[tNar, 900, 480], [tDbl - 6, g.colX.E + 92, 20], [tWide - 4, g.colX.E + 92, 20], [tWide + 14, edge, 20]]);
	const near = f > tDbl - 14;
	const sq = flash(f, tNar, Math.max(50, tDbl - tNar));
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 0, top: 30}}>
				<CalcWindow {...opts} fs={48} cells={cells} />
				<svg width={1080} height={560} style={{position: 'absolute', left: 0, top: 0, opacity: sq}}>
					<path d={`M ${g.colX.E - 110} 210 L ${g.colX.E - 8} 210 M ${g.colX.E - 34} 186 L ${g.colX.E - 8} 210 L ${g.colX.E - 34} 234`} stroke={colors.bad} strokeWidth={12} fill="none" strokeLinecap="round" />
					<path d={`M ${edge + 110} 210 L ${edge + 8} 210 M ${edge + 34} 186 L ${edge + 8} 210 L ${edge + 34} 234`} stroke={colors.bad} strokeWidth={12} fill="none" strokeLinecap="round" />
				</svg>
				<Cursor x={cur.x} y={cur.y} kind={near ? 'resize-h' : 'arrow'} size={70} />
				<Ripple x={cur.x} y={cur.y} f={f} at={[tDbl + 8, tDbl + 18]} />
			</div>
			<div style={{position: 'absolute', left: 1130, top: 40, width: 560, textAlign: 'center'}}>
				<div style={{fontFamily: mono, fontSize: 150, fontWeight: 700, color: colors.ink, transform: `scale(${pop(f, fps, 2)})`}}>###</div>
				<div style={{display: 'inline-block', background: '#D98E04', color: 'white', borderRadius: 20, fontSize: 50, fontWeight: 800, padding: '10px 30px', transform: `scale(${pop(f, fps, tNot)})`}}>not an error</div>
				<div style={{marginTop: 34, fontSize: 48, fontWeight: 800, opacity: appear(f, tNar)}}>{wide ? 'Now it fits:' : 'No room for the number'}</div>
				<div style={{fontSize: 110, fontWeight: 800, color: BLUE, opacity: wide ? 1 : 0, transform: `scale(${pop(f, fps, tWide + 6)})`}}>
					2000 <span style={{color: colors.good}}>✓</span>
				</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* ClothOverHole                                                       */
/* ------------------------------------------------------------------ */

const clothCue = makeCue(lesson, '3-14/ClothOverHole');

const ClothOverHole: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = clothCue(beats, beat);
	const tMsg = c('a friendly message');
	const tCloth = c('But it is');
	const tHole = c('over a hole');
	const tWhy = c('First ask');
	const has = f > tMsg + 4;
	const drop = spring({frame: f - tCloth - 10, fps, config: {damping: 14}});
	const lift = kf(f, [[tWhy + 10, 0], [tWhy + 34, 1]]);
	const full = '=IFERROR(E2/0,"No kg")';
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{/* left: the formula */}
			<div style={{position: 'absolute', left: 0, top: 40, width: 760}}>
				<div style={{fontFamily: mono, fontSize: 58, fontWeight: 700, background: 'white', border: `5px solid ${colors.line}`, borderRadius: 20, padding: '0 24px', height: 120, lineHeight: '108px', whiteSpace: 'pre'}}>{f > 14 ? typed(full, f, 14, tMsg) : '=E2/0'}</div>
				<div style={{fontSize: 80, textAlign: 'center', fontWeight: 800, lineHeight: 1.2, color: colors.muted}}>↓</div>
				<div style={{margin: '0 auto', width: 420, height: 130, lineHeight: '118px', border: `6px solid ${has ? colors.good : colors.bad}`, borderRadius: 10, boxSizing: 'border-box', background: 'white', textAlign: 'center', fontSize: 70, fontWeight: 800, fontFamily: has ? UI : mono, color: has ? colors.good : colors.bad, transform: `scale(${has ? pop(f, fps, tMsg + 4) : 1})`}}>{has ? 'No kg' : '#DIV/0!'}</div>
				<div style={{textAlign: 'center', marginTop: 18, fontSize: 42, fontWeight: 800, color: colors.muted, opacity: appear(f, tMsg + 14)}}>friendlier to read</div>
			</div>
			{/* right: floor with a hole */}
			<div style={{position: 'absolute', left: 820, top: 0, width: 880, height: 640}}>
				<div style={{position: 'absolute', left: 0, top: 330, width: 880, height: 290, borderRadius: 20, background: 'repeating-linear-gradient(90deg, #C99A63 0 106px, #B98850 106px 110px)'}} />
				<div style={{position: 'absolute', left: 240, top: 400, width: 420, height: 150, borderRadius: '50%', background: '#1B1410', boxShadow: 'inset 0 18px 26px #000', textAlign: 'center', fontFamily: mono, fontSize: 58, fontWeight: 700, color: '#FF7C6B', lineHeight: '156px'}}>#DIV/0!</div>
				{/* cloth */}
				<svg width={880} height={640} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: Math.min(1, drop * 2)}}>
					<g transform={`translate(${lift * 190} ${-330 * (1 - drop) - lift * 60}) rotate(${lift * 24} 700 470)`}>
						<path d="M200 390 Q 320 372 450 388 T 700 386 L 722 556 Q 600 580 450 562 T 180 566 Z" fill="#D64B7F" stroke="#A82F5F" strokeWidth={6} strokeLinejoin="round" />
						{[0, 1, 2, 3, 4, 5].map((i) => (
							<circle key={i} cx={260 + i * 82} cy={440 + (i % 2) * 64} r={17} fill="#F7D44C" />
						))}
						<text x={450} y={500} textAnchor="middle" fontSize={60} fontWeight={800} fill="white" fontFamily={UI}>No kg</text>
					</g>
				</svg>
				<div style={{position: 'absolute', left: 30, top: 190, fontSize: 170, opacity: appear(f, tHole), transform: `translateX(${appear(f, tHole, 40) * 30}px) scaleX(-1)`}}>🚶🏾</div>
				<div style={{position: 'absolute', left: 20, top: 50, width: 420, textAlign: 'center', transform: `scale(${pop(f, fps, tWhy)})`}}>
					<div style={{display: 'inline-block', background: colors.bad, color: 'white', fontSize: 62, fontWeight: 800, borderRadius: 24, padding: '14px 34px'}}>Why? 🤔</div>
				</div>
			</div>
		</div>
	);
};

export const visuals = {WarningLights, ErrorsOne, ErrorsTwo, TooNarrow, ClothOverHole};
