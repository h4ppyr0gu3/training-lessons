import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {beatClock, Callout, Cursor, glide, Keycap, kf, Mark, Ripple} from './1-13';
import {BLUE, Calc, calcGeom, Caret, CELL_TEXT, CellSpec, HAND, Paper, PEN, quizReveal, Rect, Ring, salesCell, splitAddr, Tag, YELLOW} from './3-01';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ORANGE = '#C2550A';

/* ------------------------------------------------------------------ */
/* PenCross (hook): sums on paper, crossed out one after another.      */
/* ------------------------------------------------------------------ */

const SUMS = ['50 × 40 = 2000', '50 × 45 = 2250', '55 × 45 = 2475'];

export const PenCross: Visual = ({beatFrame: f, beats}) => {
	const D = beats[0].dur - 65;
	const t = (p: number) => 20 + p * D;
	const w = [0.02, 0.4, 0.58];
	const x = [0.34, 0.52, 0.7];
	let px = 640;
	let py = 380;
	SUMS.forEach((s, i) => {
		const y = 78 + i * 100;
		if (f >= t(w[i])) {
			px = interpolate(f, [t(w[i]), t(w[i] + 0.1)], [70, 70 + s.length * 28], clamp);
			py = y + 40;
		}
		if (f >= t(x[i])) {
			px = interpolate(f, [t(x[i]), t(x[i] + 0.05)], [50, 510], clamp);
			py = y + 60 - ((px - 50) / 460) * 50;
		}
	});
	const last = f > t(0.77);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', inset: 0, transform: 'rotate(-1.5deg)'}}>
				<Paper x={10} y={5} w={680} h={440} line={100} top={128} margin={44}>
					{SUMS.map((s, i) => {
						const p = interpolate(f, [t(w[i]), t(w[i] + 0.1)], [0, 1], clamp);
						const c = interpolate(f, [t(x[i]), t(x[i] + 0.05)], [0, 1], clamp);
						return (
							<React.Fragment key={s}>
								<div style={{position: 'absolute', left: 70, top: 54 + i * 100, fontFamily: HAND, fontSize: 72, color: PEN, whiteSpace: 'nowrap', clipPath: `inset(-10px ${(1 - p) * 100}% -10px 0)`, opacity: 1 - 0.45 * c}}>{s}</div>
								<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
									{c > 0 ? <line x1={50} y1={125 + i * 100} x2={50 + 460 * c} y2={125 + i * 100 - 50 * c} stroke={colors.bad} strokeWidth={9} strokeLinecap="round" /> : null}
								</svg>
							</React.Fragment>
						);
					})}
					<div style={{position: 'absolute', left: 70, top: 344, fontFamily: HAND, fontSize: 78, color: PEN, opacity: last ? 1 : 0}}>. . . ?</div>
				</Paper>
			</div>
			{!last ? <div style={{position: 'absolute', left: px, top: py - 66, fontSize: 90, transform: 'translateY(-10px)'}}>🖊️</div> : <div style={{position: 'absolute', left: 560, top: 300, fontSize: 130, transform: `scale(${0.6 + 0.4 * appear(f, t(0.77), 10)})`}}>😓</div>}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Trace: a curved arrow from one cell's bottom to another's.          */
/* ------------------------------------------------------------------ */

export const Trace: React.FC<{a: Rect; b: Rect; dip: number; color: string; p: number; tx?: number; glow?: number}> = ({a, b, dip, color, p, tx = 0, glow = 0}) => {
	if (p <= 0.01) return null;
	const x1 = a.cx;
	const y1 = a.y + a.h - 8;
	const x2 = b.cx + tx;
	const y2 = b.y + b.h + 8;
	const L = 1200;
	const d = `M ${x1} ${y1} C ${x1} ${y1 + dip}, ${x2} ${y2 + dip}, ${x2} ${y2}`;
	return (
		<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
			<circle cx={x1} cy={y1} r={12} fill={color} />
			{glow > 0 ? <path d={d} stroke={color} strokeWidth={24} opacity={0.25 * glow} fill="none" strokeLinecap="round" /> : null}
			<path d={d} pathLength={L} stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
			{p > 0.95 ? <path d={`M ${x2} ${y2} l -16 24 M ${x2} ${y2} l 16 24`} stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" /> : null}
		</svg>
	);
};

/** =C2*D2 with each address in its own colour. */
export const ColouredFormula: React.FC<{text: string; row?: number}> = ({text, row = 2}) => (
	<>
		{text.split(/(C\d+|D\d+)/).map((p, i) => (
			<span key={i} style={{color: p === `C${row}` ? BLUE : p === `D${row}` ? ORANGE : colors.ink}}>
				{p}
			</span>
		))}
	</>
);

/* ------------------------------------------------------------------ */
/* FormulaTrace: =, the formula, the answer, the update.               */
/* ------------------------------------------------------------------ */

export const FormulaTrace: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const g = calcGeom({
		w: 1200,
		h: 80 + 54 + 4 * 98,
		cols: [['A', 240], ['B', 180], ['C', 108], ['D', 268], ['E', 334]],
		rows: 4,
		rowH: 98,
		hdrH: 54,
		hdrW: 70,
		barH: 80,
	});
	const c2 = g.cell('C2');
	const d2 = g.cell('D2');
	const e2 = g.cell('E2');
	const F = '=C2*D2';
	let sel = 'E2';
	let bar: React.ReactNode = '';
	let barHot = 0;
	let c2v = '50';
	let e2c: CellSpec | undefined;
	let e3c: CellSpec | undefined;
	let arrows = [0, 0];
	let glow = [0, 0];
	let over: React.ReactNode = null;
	let side: React.ReactNode = null;
	let dim = 0;

	if (beat === 0) {
		const go = kf(f, [[t(0.42), 0], [t(0.52), 1]]);
		const s = 1 + (0.3 - 1) * go;
		const inCell = go >= 0.99;
		dim = 1 - go;
		const word = 'C3*D3';
		const n = Math.floor(interpolate(f, [t(0.7), t(0.8)], [0, 5], clamp));
		const ent = f >= t(0.85);
		if (inCell) e2c = {mono: true, v: '=', color: colors.ink, side: 'l'};
		if (n > 0) e3c = {mono: !ent, v: word.slice(0, n), side: 'l', bg: ent ? '#FBE0DC' : undefined};
		sel = f >= t(0.68) ? (ent ? 'E4' : 'E3') : 'E2';
		bar = sel === 'E3' ? word.slice(0, n) : sel === 'E2' && inCell ? '=' : '';
		const x0 = 560;
		const y0 = 290;
		over = (
			<>
				{!inCell ? (
					<div style={{position: 'absolute', left: x0 + (e2.cx - x0) * go, top: y0 + (e2.cy - y0) * go, transform: `translate(-50%, -50%) scale(${s * pop(f, fps, 2)})`}}>
						<Keycap label="=" size={210} />
					</div>
				) : null}
				{ent ? <Tag x={e2.x - 20} y={595} text="no  =  → just words ✗" bg={colors.bad} size={48} s={pop(f, fps, t(0.86))} align="c" /> : null}
			</>
		);
		side = (
			<div style={{position: 'absolute', left: 0, top: 110, width: 460, transform: `scale(${pop(f, fps, t(0.33))})`, transformOrigin: 'left center'}}>
				<div style={{background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 30, padding: '24px 20px', textAlign: 'center', width: 440, boxSizing: 'border-box'}}>
					<div style={{fontFamily: mono, fontSize: 130, fontWeight: 800, lineHeight: 1, color: topic.accent}}>=</div>
					<div style={{fontSize: 60, fontWeight: 800, marginTop: 8}}>“Calculate!”</div>
				</div>
			</div>
		);
	} else if (beat === 1) {
		const click = t(0.08);
		const keys = [0.15, 0.2, 0.24, 0.32, 0.4, 0.45].map(t);
		const n = keys.filter((k) => f >= k).length;
		const ent = f >= t(0.95);
		const txt = F.slice(0, n);
		sel = f < click ? 'E4' : ent ? 'E3' : 'E2';
		bar = ent ? '' : <ColouredFormula text={txt} />;
		e2c = ent ? {v: '2000', bold: true, bg: YELLOW} : {node: <span style={{fontFamily: mono, fontSize: 54}}><ColouredFormula text={txt} />{f > click ? <Caret f={f} h={52} /> : null}</span>, side: 'l'};
		arrows = [kf(f, [[keys[2], 0], [keys[2] + 14, 1]]), kf(f, [[keys[5], 0], [keys[5] + 14, 1]])];
		glow = [appear(f, t(0.61), 8) * (1 - appear(f, t(0.72), 8)), appear(f, t(0.73), 8) * (1 - appear(f, t(0.9), 8))];
		const p = glide(f, [[0, 1000, 600], [click - 3, e2.cx + 60, e2.cy + 10], [click + 14, e2.cx + 60, e2.cy + 10], [t(0.2), 1130, 600]]);
		over = (
			<>
				{n >= 3 && !ent ? <Ring r={c2} color={BLUE} pulse={glow[0]} w={6} pad={-2} /> : null}
				{n >= 6 && !ent ? <Ring r={d2} color={ORANGE} pulse={glow[1]} w={6} pad={-2} /> : null}
				<Ripple x={e2.cx + 60} y={e2.cy} f={f} at={click} />
				{f < t(0.2) ? <Cursor x={p.x} y={p.y} size={64} /> : null}
			</>
		);
		const down = interpolate(f, [t(0.95) - 5, t(0.95), t(0.95) + 8, t(0.95) + 12], [0, 1, 1, 0], clamp);
		const line = (at: number, top: number, node: React.ReactNode) => <div style={{position: 'absolute', left: 0, top, display: 'flex', alignItems: 'center', gap: 22, fontSize: 52, fontWeight: 800, whiteSpace: 'nowrap', transform: `scale(${pop(f, fps, t(at))})`, transformOrigin: 'left center'}}>{node}</div>;
		side = (
			<>
				{line(0.52, 20, <><Keycap label="*" size={70} /> means <span style={{color: topic.accent, fontSize: 70}}>×</span></>)}
				{line(0.62, 180, <><span style={{fontFamily: mono, color: BLUE, fontSize: 66}}>C2</span> = 50 kg</>)}
				{line(0.74, 290, <><span style={{fontFamily: mono, color: ORANGE, fontSize: 66}}>D2</span> = price 40</>)}
				{line(0.89, 420, <Keycap label="Enter ↵" size={58} down={down} />)}
			</>
		);
	} else if (beat === 2) {
		const click = t(0.33);
		sel = f >= click ? 'E2' : 'E3';
		bar = f >= click ? <ColouredFormula text={F} /> : '';
		barHot = f >= t(0.4) && f < t(0.64) ? appear(f, t(0.4), 8) : f >= t(0.84) ? 1 : 0;
		const cellHot = (f < t(0.3) ? 1 : 0) || (f >= t(0.66) && f < t(0.84) ? 1 : 0);
		e2c = {v: '2000', bold: true, bg: YELLOW};
		const p = glide(f, [[t(0.12), 1100, 600], [click - 3, e2.cx, e2.cy + 10], [t(0.4), e2.cx, e2.cy + 10], [t(0.5), 900, 610]]);
		over = (
			<>
				{cellHot ? <Ring r={e2} w={9} pulse={(Math.sin(f / 5) + 1) / 2} /> : null}
				<Ripple x={e2.cx} y={e2.cy} f={f} at={click} />
				{f > t(0.12) ? <Cursor x={p.x} y={p.y} size={64} opacity={appear(f, t(0.12), 6) * (1 - appear(f, t(0.52), 8))} /> : null}
			</>
		);
		const card = (at: number, top: number, h: string, node: React.ReactNode, tx: number, ty: number) => (
			<div style={{opacity: appear(f, t(at), 8)}}>
				<Callout x={1450 - 1240 - 30} y={top + 30} tx={tx - 1240} ty={ty} text={h} size={44} />
				<div style={{position: 'absolute', left: 0, width: 460, top: top + 74, fontSize: 60, fontWeight: 800}}>{node}</div>
			</div>
		);
		side = (
			<>
				{card(0.42, 20, 'bar: the formula', <span style={{fontFamily: mono, fontSize: 72, marginLeft: 50}}><ColouredFormula text={F} /></span>, g.bar.x + g.bar.w + 6, g.bar.cy)}
				{card(0.67, 330, 'cell: the answer', <span style={{color: BLUE, fontSize: 76, marginLeft: 80}}>2000</span>, e2.x + e2.w + 6, e2.cy + 6)}
			</>
		);
	} else {
		const ent = t(0.32);
		const n = Math.floor(interpolate(f, [t(0.2), t(0.27)], [0, 2], clamp));
		const typing = f >= t(0.12);
		const upd = f >= ent;
		c2v = upd ? '55' : typing ? '55'.slice(0, n) : '50';
		sel = f < t(0.08) ? 'E2' : upd ? 'C3' : 'C2';
		bar = f < t(0.08) ? <ColouredFormula text={F} /> : upd ? '20' : c2v;
		const v = Math.round(interpolate(f, [t(0.4), t(0.55)], [2000, 2200], clamp));
		e2c = {v: String(v), bold: true, bg: v === 2200 ? '#CFEBDB' : YELLOW};
		const wave = (a: number) => interpolate(f, [t(a), t(a + 0.05), t(a + 0.13), t(a + 0.18)], [0, 1, 1, 0], clamp);
		glow = [Math.max(wave(0.33), wave(0.68)), wave(0.72)];
		arrows = [appear(f, 6, 10), appear(f, 10, 10)];
		const p = glide(f, [[0, 900, 610], [t(0.08) - 2, c2.cx, c2.cy + 10], [t(0.16), c2.cx, c2.cy + 10], [t(0.3), 700, 610]]);
		over = (
			<>
				<Ripple x={c2.cx} y={c2.cy} f={f} at={t(0.08)} />
				{upd ? <Ring r={c2} color={BLUE} w={7} pulse={glow[0]} pad={-2} /> : null}
				{v === 2200 ? <Ring r={e2} color={colors.good} w={9} pulse={(Math.sin(f / 5) + 1) / 2} /> : null}
				{f < t(0.3) ? <Cursor x={p.x} y={p.y} size={64} opacity={1 - appear(f, t(0.24), 6)} /> : null}
			</>
		);
		side = (
			<>
				<div style={{position: 'absolute', left: 0, top: 30, fontSize: 60, fontWeight: 800, whiteSpace: 'nowrap', opacity: appear(f, t(0.2), 8)}}>
					<span style={{fontFamily: mono, color: BLUE}}>C2</span> 50 → <span style={{color: BLUE}}>55</span>
				</div>
				<div style={{position: 'absolute', left: 0, top: 130, fontSize: 60, fontWeight: 800, whiteSpace: 'nowrap', opacity: appear(f, t(0.4), 8)}}>
					<span style={{fontFamily: mono}}>E2</span> 2000 → <span style={{color: colors.good}}>2200</span>
				</div>
				<div style={{position: 'absolute', left: 0, top: 260, width: 440, background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 28, padding: '20px 28px', boxSizing: 'border-box', fontSize: 52, fontWeight: 800, lineHeight: 1.25, transform: `scale(${pop(f, fps, t(0.68))})`, transformOrigin: 'left center'}}>
					👀 The formula looks at the <span style={{color: topic.accent}}>cells</span>
				</div>
			</>
		);
	}

	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', inset: 0, opacity: 1 - 0.6 * dim}}>
				<Calc
					g={g}
					fs={42}
					sel={sel}
					bar={bar}
					barHot={barHot}
					cell={(a) => {
						const {c, r} = splitAddr(a);
						if (a === 'E2') return e2c;
						if (a === 'E3') return e3c;
						if (c === 'E' && r > 1) return undefined;
						if (a === 'C2') return {v: c2v, bold: true, bg: beat === 3 && f > t(0.32) ? '#DCE9F8' : undefined, side: 'r'};
						const v = salesCell(a, true, 4);
						return r === 1 ? v : v === undefined ? undefined : {v, o: r > 2 ? 0.45 : 1};
					}}
				>
					<Trace a={c2} b={e2} dip={130} color={BLUE} p={arrows[0]} tx={-50} glow={glow[0]} />
					<Trace a={d2} b={e2} dip={70} color={ORANGE} p={arrows[1]} tx={40} glow={glow[1]} />
				</Calc>
			</div>
			{over}
			<div style={{position: 'absolute', left: 1240, top: 0, width: 460, height: 640}}>{side}</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* FourSigns: + - * / as keycaps, then × and ÷ crossed out.            */
/* ------------------------------------------------------------------ */

const SIGNS = [
	{k: '+', w: 'plus', ex: '=50+30', r: '80', at: 0.14},
	{k: '-', w: 'minus', ex: '=50-30', r: '20', at: 0.21},
	{k: '*', w: 'times', ex: '=50*30', r: '1500', at: 0.29},
	{k: '/', w: 'divide', ex: '=60/30', r: '2', at: 0.44},
];

export const FourSigns: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{SIGNS.map((s, i) => {
				const down = interpolate(f, [t(s.at) + 6, t(s.at) + 11, t(s.at) + 18, t(s.at) + 24], [0, 1, 1, 0], clamp);
				return (
					<div key={s.k} style={{position: 'absolute', left: 20 + i * 425, top: 0, width: 385, height: 410, boxSizing: 'border-box', background: 'white', borderRadius: 30, border: `5px solid ${f >= t(s.at) ? topic.accent : colors.line}`, transform: `scale(${pop(f, fps, i * 4) * (0.95 + 0.05 * pop(f, fps, t(s.at)))})`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 22}}>
						<Keycap label={s.k} size={96} down={down} />
						<div style={{fontSize: 58, fontWeight: 800, color: topic.accent, marginTop: 20, opacity: appear(f, t(s.at), 8)}}>{s.w}</div>
						<div style={{fontFamily: mono, fontSize: 44, fontWeight: 800, marginTop: 14, whiteSpace: 'nowrap', opacity: appear(f, t(s.at) + 14, 10)}}>
							{s.ex} → <span style={{color: BLUE}}>{s.r}</span>
						</div>
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 280, top: 445, height: 180, display: 'flex', alignItems: 'center', gap: 60}}>
				<div style={{fontSize: 56, fontWeight: 800, opacity: appear(f, t(0.61), 10)}}>💻 does not use</div>
				{[['×', 0.76], ['÷', 0.88]].map(([c, at]) => {
					const p = interpolate(f, [t(at as number) + 10, t(at as number) + 18], [0, 1], clamp);
					return (
						<div key={c as string} style={{position: 'relative', width: 200, height: 170, borderRadius: 26, background: 'white', border: `5px solid ${colors.bad}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 130, fontWeight: 700, lineHeight: 1, color: colors.muted, transform: `scale(${pop(f, fps, t(at as number))})`}}>
							{c}
							<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={190} height={160}>
								<line x1={176} y1={12} x2={176 - 162 * p} y2={12 + 136 * p} stroke={colors.bad} strokeWidth={p > 0 ? 14 : 0} strokeLinecap="round" />
							</svg>
							<div style={{position: 'absolute', left: 150, top: -30}}>
								<Mark x={30} y={30} ok={false} size={70} s={pop(f, fps, t(at as number) + 14)} />
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* OrderGlow: two formulas; the part done first glows in each.         */
/* ------------------------------------------------------------------ */

const ORDER = [
	{text: '=50+30*40', from: 4, to: 9, value: '1200', next: ['=50+', '1200', ''], result: '1250', at: 0.03, glow: 0.14, step: 0.36, res: 0.44, tag: '* first'},
	{text: '=(50+30)*40', from: 1, to: 8, value: '80', next: ['=', '80', '*40'], result: '3200', at: 0.59, glow: 0.72, step: 0.8, res: 0.89, tag: '( ) first'},
];

export const OrderGlow: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const FS = 124;
	const CW = FS * 0.5;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{ORDER.map((o, i) => {
				const y = i * 322;
				const g = appear(f, t(o.glow), 10);
				const s = pop(f, fps, t(o.step));
				const x0 = 50;
				const gx = x0 + o.from * CW;
				const gw = (o.to - o.from) * CW;
				const pulse = f < t(o.res) ? (Math.sin(f / 5) + 1) / 2 : 0;
				return (
					<div key={i} style={{position: 'absolute', left: 0, top: y, width: 1700, height: 300, background: 'white', borderRadius: 30, border: `4px solid ${colors.line}`, boxSizing: 'border-box', opacity: appear(f, t(o.at), 10)}}>
						<div style={{position: 'absolute', left: gx - 2, top: 22, width: gw + 8, height: 136, borderRadius: 24, background: YELLOW, border: `6px solid #E0A100`, boxSizing: 'border-box', opacity: g, boxShadow: `0 0 0 ${10 * pulse}px rgba(224,161,0,0.25)`}} />
						<div style={{position: 'absolute', left: x0, top: 20, height: 140, display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: FS, fontWeight: 800, whiteSpace: 'pre'}}>
							{o.text.split('').map((c, k) => (
								<span key={k} style={{width: CW, textAlign: 'center', color: /\d/.test(c) ? BLUE : colors.ink}}>{c}</span>
							))}
						</div>
						{/* after the first part is done */}
						<div style={{position: 'absolute', left: x0, top: 172, height: 110, display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: 88, fontWeight: 800, whiteSpace: 'pre', opacity: Math.min(1, s), transform: `translateY(${(1 - Math.min(1, s)) * -40}px)`}}>
							<span style={{color: colors.muted}}>{o.next[0]}</span>
							<span style={{background: YELLOW, borderRadius: 14, padding: '0 10px', color: BLUE}}>{o.next[1]}</span>
							<span style={{color: colors.muted}}>{o.next[2]}</span>
						</div>
						<div style={{position: 'absolute', left: x0 + o.text.length * CW + 40, top: 60, fontSize: 54, fontWeight: 800, color: '#A87900', opacity: g, whiteSpace: 'nowrap'}}>← {o.tag}</div>
						<div style={{position: 'absolute', left: 1240, top: 75, width: 400, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, transform: `scale(${pop(f, fps, t(o.res))})`}}>
							<span style={{fontSize: 90, fontWeight: 800, color: topic.accent}}>→</span>
							<span style={{fontSize: 120, fontWeight: 800, color: BLUE}}>{o.result}</span>
						</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* GhostAnswer: Try-it picture. A faint 2400 waits in E3.              */
/* ------------------------------------------------------------------ */

export const GhostAnswer: Visual = ({beatFrame: f}) => {
	const g = calcGeom({y: 6, w: 950, h: 50 + 3 * 76, cols: [['C', 180], ['D', 330], ['E', 370]], rows: 3, rowH: 76, hdrH: 50, hdrW: 70});
	const b = (Math.sin(f / 12) + 1) / 2;
	return (
		<div style={{position: 'relative', width: 950, height: 296}}>
			<Calc
				g={g}
				fs={44}
				sel="E3"
				cell={(a) => {
					if (a === 'E3') return {v: '2400', o: 0.18 + 0.2 * b, bold: true};
					const v = salesCell(a, true);
					return a === 'E2' ? {v, bold: true} : v;
				}}
			/>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* NoEquals: quiz picture. C2*D2 as words; the = turns it into 2000.   */
/* ------------------------------------------------------------------ */

export const NoEquals: Visual = ({beatFrame: f, beats, share = 0.5}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const dur = beats[0].dur;
	const R = quizReveal(dur, share as number);
	const fix = R + (dur - R) * 0.3;
	const done = R + (dur - R) * 0.55;
	const g = calcGeom({x: 100, y: 0, w: 1000, h: 48 + 2 * 92, cols: [['C', 180], ['D', 340], ['E', 410]], rows: 2, rowH: 92, hdrH: 48, hdrW: 70});
	const e = g.cell('E2');
	const eq = spring({frame: f - fix, fps, config: {damping: 13}});
	return (
		<div style={{position: 'relative', width: 1700, height: 240}}>
			<Calc
				g={g}
				fs={50}
				cell={(a) => {
					if (a !== 'E2') return salesCell(a, true);
					if (f >= done) return {v: '2000', bold: true, bg: '#CFEBDB'};
					return {
						node: (
							<span style={{fontFamily: mono, fontSize: 58}}>
								{f >= fix ? <span style={{color: colors.good, display: 'inline-block', transform: `translateY(${(1 - eq) * -80}px)`}}>=</span> : null}C2*D2
							</span>
						),
						side: 'l',
						color: CELL_TEXT,
					};
				}}
			>
				<Ring r={e} o={appear(f, 20)} color={f >= done ? colors.good : topic.accent} pulse={f < R ? (Math.sin(f / 8) + 1) / 2 : 0} />
			</Calc>
			{f < R ? <div style={{position: 'absolute', left: 1180, top: 60, fontSize: 130, opacity: appear(f, 30)}}>🤔</div> : null}
			<div style={{position: 'absolute', left: 1160, top: 50, display: 'flex', alignItems: 'center', gap: 24, fontSize: 52, fontWeight: 800, transform: `scale(${pop(f, fps, fix)})`, transformOrigin: 'left center', whiteSpace: 'nowrap'}}>
				<Keycap label="=" size={78} /> goes first
			</div>
		</div>
	);
};

export const visuals = {PenCross, FormulaTrace, FourSigns, OrderGlow, GhostAnswer, NoEquals};
