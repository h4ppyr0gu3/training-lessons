import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, clamp, ease} from './1-05';
import {Badge, Box, Curve, Fx, SALES, SALES_COLS, SelBox, Sheet, TabBar, cellBox, cues, geo, saleCell, typed} from './3-05';
import type {CellLook, FxPart, Geo} from './3-05';

const GREEN_BG = '#E3F3EA';
const RED_BG = '#FBE4E0';
const CROP = '#8A5A33';
const EMO: Record<string, string> = {Maize: '🌽', Beans: '🫘', Tomatoes: '🍅'};
const sg = geo({x: 4, y: 4, cols: SALES_COLS, rows: 13, fs: 27});
const RX = 985;
const RW = 710;

/** Numbers that fly from column E of the sheet to a point. */
const Fly: React.FC<{g: Geo; rows: number[]; f: number; at: (i: number) => number; len?: number; x: number; y: number}> = ({g, rows, f, at, len = 16, x, y}) => (
	<>
		{rows.map((r, i) => {
			const a = at(i);
			if (f < a || f > a + len) return null;
			const e = cellBox(g, 4, r);
			const t = ease(f, a, a + len);
			return (
				<div key={r} style={{position: 'absolute', left: e.cx + (x - e.cx) * t - 65, top: e.cy + (y - e.cy) * t - Math.sin(t * Math.PI) * 70 - 30, width: 130, height: 60, borderRadius: 30, background: 'white', border: `5px solid ${BLUE}`, color: BLUE, fontSize: 38, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>
					{SALES[r - 2].total}
				</div>
			);
		})}
	</>
);

/** A formula part with its meaning. */
const PartRow: React.FC<{y: number; h?: number; part: string; color: string; text: React.ReactNode; s: number; on?: boolean; partW?: number}> = ({y, h = 74, part, color, text, s, on, partW = 260}) => (
	<div style={{position: 'absolute', left: RX, top: y, width: RW, height: h, display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${s})`, transformOrigin: 'left center'}}>
		<div style={{width: partW, height: h, boxSizing: 'border-box', borderRadius: 16, border: `5px solid ${color}`, background: on ? color : 'white', color: on ? 'white' : color, fontFamily: mono, fontSize: 42, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', flexShrink: 0}}>{part}</div>
		<div style={{fontSize: 40, fontWeight: 700, whiteSpace: 'nowrap'}}>{text}</div>
	</div>
);

const FormulaCard: React.FC<{parts: FxPart[]; chars?: number; fs?: number; y?: number; o?: number}> = ({parts, chars, fs = 40, y = 4, o = 1}) => {
	const topic = useTopic();
	return <Box x={RX} y={y} w={RW} h={92} border={topic.accent} fs={fs} o={o} style={{justifyContent: 'flex-start'}}><Fx parts={parts} chars={chars} /></Box>;
};

/* ------------------------------------------------------------------ */
/* Hook: 12 slips fly into three baskets                                */
/* ------------------------------------------------------------------ */

const SlipBaskets: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = cues(beats, 0);
	const crops = ['Maize', 'Beans', 'Tomatoes'];
	const bx = [125, 380, 635];
	const a = c(0.19);
	const step = (c(0.37) - a) / 12;
	const n = [0, 0, 0];
	const money = [0, 0, 0];
	const slot = [0, 0, 0];
	const slips = SALES.map((x, i) => {
		const k = crops.indexOf(x.crop);
		const t = ease(f, a + i * step, a + i * step + 16);
		if (t >= 1) {
			n[k]++;
			money[k] += x.total;
		}
		const j = slot[k]++;
		return {x, k, t, j, i};
	});
	const showMoney = f > c(0.49);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			{bx.map((x, k) => (
				<div key={k} style={{position: 'absolute', left: x - 110, top: 188, width: 220, textAlign: 'center', fontSize: 158, lineHeight: 1, transform: `scale(${pop(f, fps, c([0.07, 0.1, 0.13][k]))})`}}>🧺</div>
			))}
			{slips.map(({x, k, t, j, i}) => {
				const sx = 60 + (i % 12) * 58;
				const ex = bx[k] + ((j % 3) - 1) * 48;
				const ey = 212 - Math.floor(j / 3) * 34;
				return (
					<div key={i} style={{position: 'absolute', left: sx + (ex - sx) * t - 30, top: 20 + (ey - 20) * t - Math.sin(t * Math.PI) * 30, width: 60, height: 74, background: 'white', border: '3px solid #C9BFA8', borderRadius: 8, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', transform: `rotate(${((i * 37) % 13) - 6}deg)`, opacity: appear(f, 4 + i)}}>{EMO[x.crop]}</div>
				);
			})}
			{bx.map((x, k) => (
				<div key={k} style={{position: 'absolute', left: x - 120, top: 350, width: 240, textAlign: 'center', fontSize: 34, fontWeight: 800, opacity: appear(f, c([0.09, 0.12, 0.15][k]))}}>
					{crops[k]}
					<div style={{fontSize: 56, lineHeight: 1.1, color: BLUE, opacity: n[k] ? 1 : 0}}>{showMoney ? money[k] : n[k]}</div>
				</div>
			))}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* OneBasket: COUNTIF then SUMIF on maize                               */
/* ------------------------------------------------------------------ */

const MAIZE = [2, 4, 6, 9, 12];

const OneBasket: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const sum = beat === 1;
	const gap = sum ? (c(0.74) - c(0.57)) / 5 : (c(0.95) - c(0.66)) / 5;
	const lit = (r: number) => (sum ? f > c(0.57) : f >= c(0.66) + MAIZE.indexOf(r) * gap) && MAIZE.includes(r);
	const flyAt = (i: number) => c(0.77) + i * 7;
	const landed = MAIZE.filter((_, i) => f >= flyAt(i) + 16);
	const total = landed.reduce((a, r) => a + SALES[r - 2].total, 0);
	const count = MAIZE.filter(lit).length;
	const parts: FxPart[] = sum ? ['=SUMIF(', ['B2:B13', CROP], ',', ['"Maize"', topic.accent], ',', ['E2:E13', BLUE], ')'] : ['=COUNTIF(', ['B2:B13', CROP], ',', ['"Maize"', topic.accent], ')'];
	const colB = sum ? f > c(0.28) && f < c(0.6) : f > c(0.38);
	const act = !sum ? 0 : f < c(0.28) ? 0 : f < c(0.47) ? 1 : f < c(0.61) ? 2 : f < c(0.78) ? 3 : 0;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Sheet
				g={sg}
				addr={sum ? 'E17' : 'E21'}
				formula={<Fx parts={parts} chars={sum ? 99 : typed(f, c(0.05), 24, 2)} />}
				hotCol={act === 3 ? 4 : colB ? 1 : -1}
				cell={(cc, r): CellLook | string | number => {
					if (r > 1 && lit(r)) {
						const hot = cc === 1 || (sum && cc === 4 && f > c(0.61));
						return {v: saleCell(cc, r), bg: hot ? '#F7D774' : '#FDF5D8', bold: hot};
					}
					return saleCell(cc, r);
				}}
			/>
			{colB ? <SelBox g={sg} c={1} r={2} r2={13} color={CROP} /> : null}
			{act === 3 ? <SelBox g={sg} c={4} r={2} r2={13} color={BLUE} /> : null}
			<FormulaCard parts={parts} chars={sum ? 99 : typed(f, c(0.05), 24, 2)} />
			{!sum ? (
				<>
					<PartRow y={124} part="B2:B13" color={CROP} text="the Crop column" s={pop(f, fps, c(0.4))} on={f > c(0.4) && f < c(0.66)} />
					<PartRow y={214} part={'"Maize"'} color={topic.accent} text="rows that say Maize" s={pop(f, fps, c(0.66))} on={f > c(0.66)} />
					<div style={{position: 'absolute', left: RX + 40, top: 330, fontSize: 260, lineHeight: 1}}>🧺</div>
					{MAIZE.map((r, i) => {
						const t = pop(f, fps, c(0.66) + i * gap);
						return <div key={r} style={{position: 'absolute', left: RX + 76 + i * 34, top: 318 - (1 - t) * 60, fontSize: 60, opacity: Math.min(1, t)}}>🌽</div>;
					})}
					<div style={{position: 'absolute', left: RX + 400, top: 330, width: 300, textAlign: 'center', fontSize: 250, lineHeight: 1, fontWeight: 800, color: count === 5 ? colors.good : BLUE, opacity: f > c(0.64) ? 1 : 0}}>{count}</div>
				</>
			) : (
				<>
					<PartRow y={118} part="B2:B13" color={CROP} text="1 · where to look" s={pop(f, fps, c(0.28))} on={act === 1} />
					<PartRow y={206} part={'"Maize"'} color={topic.accent} text="2 · what to look for" s={pop(f, fps, c(0.47))} on={act === 2} />
					<PartRow y={294} part="E2:E13" color={BLUE} text="3 · what to add" s={pop(f, fps, c(0.61))} on={act === 3} />
					<div style={{position: 'absolute', left: RX + 20, top: 400, fontSize: 210, lineHeight: 1}}>🧺</div>
					<div style={{position: 'absolute', left: RX + 60, top: 392, fontSize: 54, letterSpacing: -14}}>🌽🌽🌽</div>
					<Fly g={sg} rows={MAIZE} f={f} at={flyAt} x={RX + 125} y={470} />
					<div style={{position: 'absolute', left: RX + 260, top: 430, width: 440, textAlign: 'center', fontSize: 160, lineHeight: 1, fontWeight: 800, color: landed.length === 5 ? colors.good : BLUE, opacity: landed.length ? 1 : 0}}>{total}</div>
				</>
			)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Sieves: 12 slips fall through two sieves                             */
/* ------------------------------------------------------------------ */

const Sieves: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const X0 = 640;
	const slotW = 87;
	const y0 = 6;
	const y1 = 196;
	const y2 = 386;
	const y3 = 530;
	const sieve = (y: number, label: string, col: string, at: number, pulseAt: number) => {
		const k = pop(f, fps, at);
		const pulse = interpolate(f, [pulseAt, pulseAt + 6, pulseAt + 22], [0, 1, 0], clamp);
		return (
			<div style={{opacity: Math.min(1, k)}}>
				<Box x={300} y={y - 22} w={310} h={80} fs={40} border={col} scale={k + pulse * 0.08} style={{color: col}}>{label}</Box>
				<div style={{position: 'absolute', left: X0 - 14, top: y, width: 12 * slotW + 24, height: 34, borderRadius: 14, border: `6px solid ${col}`, boxSizing: 'border-box', background: `repeating-linear-gradient(90deg, ${col} 0 6px, #FFF6DF 6px 22px)`, boxShadow: pulse ? `0 0 0 ${pulse * 12}px rgba(242,194,48,0.5)` : undefined}} />
			</div>
		);
	};
	const pass = [2, 6, 9];
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 50, top: 330, fontSize: 200, lineHeight: 1, transform: `scale(${pop(f, fps, 2)})`}}>👩🏿‍💼</div>
			<Box x={0} y={60} w={290} h={236} fs={40} border={topic.accent} scale={pop(f, fps, c(0.14))} style={{whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.2, padding: 10}}>How much maize money did we receive?</Box>
			{sieve(y1 + 88, 'crop is Maize', CROP, c(0.45), c(0.77))}
			{sieve(y2 + 88, 'Paid is Yes', topic.accent, c(0.49), c(0.88))}
			{SALES.map((x, i) => {
				const maize = x.crop === 'Maize';
				const ok = maize && x.paid === 'Yes';
				const d = i * 1.1;
				const t1 = ease(f, c(0.52) + d, c(0.52) + d + 12);
				const t2 = maize ? ease(f, c(0.58) + d, c(0.58) + d + 14) : 0;
				const t3 = ok ? ease(f, c(0.69) + d, c(0.69) + d + 14) : 0;
				const y = y0 + (y1 - y0) * t1 + (y2 - y1) * t2 + (y3 - y2) * t3;
				const stuck = (!maize && f > c(0.62)) || (maize && !ok && f > c(0.72));
				return (
					<div key={i} style={{position: 'absolute', left: X0 + i * slotW, top: y, width: 80, height: 88, boxSizing: 'border-box', background: t3 > 0.9 ? GREEN_BG : 'white', border: `4px solid ${t3 > 0.9 ? colors.good : stuck ? '#D9B0A8' : '#C9BFA8'}`, borderRadius: 10, textAlign: 'center', opacity: appear(f, 4 + i * 2) * (stuck ? 0.6 : 1)}}>
						<div style={{fontSize: 38, lineHeight: '44px'}}>{EMO[x.crop]}</div>
						<div style={{fontSize: 28, fontWeight: 800, lineHeight: '32px', color: x.paid === 'Yes' ? colors.good : colors.bad}}>{x.paid}</div>
					</div>
				);
			})}
			{pass.map((r, i) => (
				<div key={r} style={{position: 'absolute', left: X0 + (r - 2) * slotW + 90, top: 552, fontSize: 48, fontWeight: 800, color: BLUE, opacity: appear(f, c(0.84) + i * 5)}}>{SALES[r - 2].total}</div>
			))}
			<Box x={300} y={548} w={310} h={78} fs={42} border={colors.good} bg={GREEN_BG} scale={pop(f, fps, c(0.82))}>3 slips pass</Box>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* ManyConditions: SUMIFS, money first                                  */
/* ------------------------------------------------------------------ */

const ManyConditions: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const pass = [2, 6, 9];
	const m = f > c(0.57);
	const p = f > c(0.68);
	const flyAt = (i: number) => c(0.77) + i * 8;
	const landed = pass.filter((_, i) => f >= flyAt(i) + 16);
	const total = landed.reduce((a, r) => a + SALES[r - 2].total, 0);
	const parts: FxPart[] = ['=SUMIFS(', ['E2:E13', BLUE], ',', ['B2:B13,"Maize"', CROP], ',', ['G2:G13,"Yes"', topic.accent], ')'];
	const act = f < c(0.34) ? 0 : f < c(0.55) ? 1 : f < c(0.66) ? 2 : f < c(0.76) ? 3 : 0;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Sheet
				g={sg}
				addr="E28"
				barFs={32}
				formula={<Fx parts={parts} chars={typed(f, 8, 46, 1.4)} />}
				hotCol={act === 1 ? 4 : act === 2 ? 1 : act === 3 ? 6 : -1}
				cell={(cc, r): CellLook | string | number => {
					const x = r > 1 ? SALES[r - 2] : null;
					if (x && x.crop === 'Maize' && m) {
						const ok = x.paid === 'Yes';
						if (p) return {v: saleCell(cc, r), bg: ok ? GREEN_BG : cc === 6 ? RED_BG : undefined, bold: ok && (cc === 1 || cc === 4 || cc === 6), color: ok && cc === 4 ? colors.good : undefined};
						return {v: saleCell(cc, r), bg: cc === 1 ? '#F7D774' : '#FDF5D8', bold: cc === 1};
					}
					return saleCell(cc, r);
				}}
			/>
			{act === 1 ? <SelBox g={sg} c={4} r={2} r2={13} color={BLUE} /> : null}
			{act === 2 ? <SelBox g={sg} c={1} r={2} r2={13} color={CROP} /> : null}
			{act === 3 ? <SelBox g={sg} c={6} r={2} r2={13} color={topic.accent} /> : null}
			<div style={{position: 'absolute', left: RX, top: 6, fontFamily: mono, fontSize: 58, fontWeight: 700, opacity: appear(f, 6)}}>=SUMI<span style={{color: 'inherit'}}>F</span><span style={{display: 'inline-block', color: colors.bad, transform: `scale(${1 + 0.35 * interpolate(f, [c(0.03), c(0.08), c(0.2), c(0.24)], [0, 1, 1, 0], clamp)})`}}>S</span>(</div>
			<PartRow y={96} part="E2:E13," color={BLUE} text="money column" s={pop(f, fps, c(0.34))} on={act === 1} partW={400} />
			<PartRow y={186} part={'B2:B13,"Maize",'} color={CROP} text="crop is Maize" s={pop(f, fps, c(0.55))} on={act === 2} partW={400} />
			<PartRow y={276} part={'G2:G13,"Yes")'} color={topic.accent} text="Paid is Yes" s={pop(f, fps, c(0.66))} on={act === 3} partW={400} />
			<div style={{position: 'absolute', left: RX, top: 390, width: 270, height: 224, background: '#FCE28A', boxShadow: '0 10px 0 rgba(0,0,0,0.08)', transform: `rotate(-4deg) scale(${pop(f, fps, c(0.42))})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 48, lineHeight: 1.2}}>
				<div style={{fontFamily: mono}}>SUMIFS:</div>
				<div>money</div>
				<div>first</div>
			</div>
			<Fly g={sg} rows={pass} f={f} at={flyAt} x={RX + 520} y={480} />
			<div style={{position: 'absolute', left: RX + 290, top: 404, width: 420, textAlign: 'center', fontSize: 160, lineHeight: 1, fontWeight: 800, color: landed.length === 3 ? colors.good : BLUE, opacity: landed.length ? 1 : 0}}>{total}</div>
			<div style={{position: 'absolute', left: RX + 290, top: 570, width: 420, textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted, opacity: appear(f, c(0.93))}}>2000 + 1800 + 2700</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* OverSign: ">1500"                                                    */
/* ------------------------------------------------------------------ */

const OverSign: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const over = SALES.map((x, i) => ({r: i + 2, t: x.total})).filter((x) => x.t > 1500).map((x) => x.r);
	const at = (i: number) => c(0.62) + (i * (c(0.93) - c(0.62))) / over.length;
	const lit = (r: number) => over.includes(r) && f >= at(over.indexOf(r));
	const count = over.filter(lit).length;
	const parts: FxPart[] = ['=COUNTIF(', ['E2:E13', BLUE], ',', ['">1500"', topic.accent], ')'];
	const n = f < c(0.39) ? 0 : f < c(0.45) ? 9 : f < c(0.55) ? 16 : 99;
	const q = f > c(0.83);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Sheet
				g={sg}
				addr="E25"
				formula={<Fx parts={parts} chars={n} />}
				hotCol={f > c(0.45) ? 4 : -1}
				cell={(cc, r): CellLook | string | number => (r > 1 && lit(r) ? {v: saleCell(cc, r), bg: cc === 4 ? '#F7D774' : '#FDF5D8', bold: cc === 4} : saleCell(cc, r))}
			/>
			{f > c(0.45) ? <SelBox g={sg} c={4} r={2} r2={13} color={BLUE} /> : null}
			<div style={{position: 'absolute', left: RX, top: 0, display: 'flex', gap: 18}}>
				{['>', '<', '>=', '<='].map((s, i) => (
					<div key={s} style={{width: 100, height: 88, borderRadius: 18, border: `5px solid ${s === '>' && f > c(0.16) ? topic.accent : colors.line}`, background: s === '>' && f > c(0.16) ? topic.accent : 'white', color: s === '>' && f > c(0.16) ? 'white' : colors.ink, fontFamily: mono, fontSize: 56, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', transform: `scale(${pop(f, fps, 4 + i * 5)})`}}>{s}</div>
				))}
				<div style={{fontSize: 36, fontWeight: 700, color: colors.muted, alignSelf: 'center', whiteSpace: 'nowrap', opacity: appear(f, c(0.17))}}>&gt; means over</div>
			</div>
			<Box x={RX} y={118} w={RW} h={110} fs={48} border={topic.accent} o={appear(f, c(0.38))} style={{justifyContent: 'flex-start'}}><Fx parts={parts} chars={n} /></Box>
			<div style={{position: 'absolute', left: RX, top: 256, width: RW, display: 'flex', justifyContent: 'center', alignItems: 'baseline', fontFamily: mono, fontSize: 120, fontWeight: 700, lineHeight: 1, opacity: appear(f, c(0.56))}}>
				<span style={{color: colors.bad, display: 'inline-block', transform: `scale(${q ? 1 + 0.25 * Math.abs(Math.sin((f - c(0.83)) / 5)) : 1})`}}>"</span>
				<span style={{color: topic.accent}}>&gt;1500</span>
				<span style={{color: colors.bad, display: 'inline-block', transform: `scale(${q ? 1 + 0.25 * Math.abs(Math.sin((f - c(0.83)) / 5)) : 1})`}}>"</span>
			</div>
			<div style={{position: 'absolute', left: RX, top: 376, width: RW, textAlign: 'center', fontSize: 40, fontWeight: 800, color: colors.bad, opacity: appear(f, c(0.82))}}>the sign goes inside the quotes</div>
			<Box x={RX + 125} y={456} w={500} h={160} fs={64} border={count === 7 ? colors.good : BLUE} bg={count === 7 ? GREEN_BG : 'white'} o={f > c(0.6) ? 1 : 0}>
				<span style={{fontSize: 130, color: count === 7 ? colors.good : BLUE}}>{count}</span> sales
			</Box>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* AcrossTabs: Questions tab asks, Contributions tab answers            */
/* ------------------------------------------------------------------ */

const CONTRIB: (string | number)[][] = [
	['contribution_id', 'member_no', 'paid_on', 'amount', 'method'],
	[1, 'M001', '2026-01-10', 500, 'cash'],
	[2, 'M002', '2026-01-12', 500, 'mobile money'],
	[3, 'M003', '2026-01-15', 300, 'cash'],
	[4, 'M004', '2026-02-05', 500, 'mobile money'],
	[5, 'M001', '2026-02-10', 500, 'cash'],
	[6, 'M005', '2026-02-20', 200, 'cash'],
	[7, 'M002', '2026-03-08', 500, 'mobile money'],
	[8, 'M006', '2026-03-15', 400, 'mobile money'],
	[9, 'M007', '2026-04-02', 300, 'cash'],
	[10, 'M001', '2026-04-11', 500, 'mobile money'],
];
const qg = geo({x: 4, y: 150, cols: [350, 200], rows: 3, rowH: 72, fs: 38, headH: 40, barH: 0, gutter: 52});
const cg = geo({x: 760, y: 112, cols: [196, 150, 164, 116, 210], rows: 11, rowH: 39, fs: 27, headH: 34, barH: 0, gutter: 48});

const AcrossTabs: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const c = cues(beats, beat);
	const rows = [2, 6, 11];
	const TABS = ['Members', 'Contributions', 'Questions'];
	const open = appear(f, c(0.34), 14);
	const hit = (i: number) => c(0.5) + i * ((c(0.7) - c(0.5)) / 3);
	const back = (i: number) => c(0.72) + i * 5;
	const landed = rows.filter((_, i) => f >= back(i) + 18).length;
	const b3 = cellBox(qg, 1, 3);
	const lookB = f > c(0.4) && f < c(0.6);
	const lookD = f >= c(0.6);
	const parts: FxPart[] = ['=SUMIF(', ['Contributions!B2:B16', CROP, lookB ? '#F7E3C8' : undefined], ',', ['"M001"', topic.accent], ',', ['Contributions!D2:D16', BLUE, lookD ? '#D9E6F5' : undefined], ')'];
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Box x={4} y={2} w={1690} h={86} fs={50} border={topic.accent} style={{justifyContent: 'flex-start'}}><Fx parts={parts} chars={typed(f, 8, 60, 1.1)} /></Box>
			<Sheet
				g={qg}
				cell={(cc, r): CellLook | string | number => {
					if (r === 1) return ['Question', 'Answer'][cc];
					if (r === 2) return ['All money paid', 6500][cc];
					if (cc === 0) return {v: 'Paid by M001', bold: true};
					return {v: landed ? landed * 500 : '', align: 'right', bold: true, color: landed === 3 ? colors.good : BLUE, bg: landed === 3 ? GREEN_BG : undefined};
				}}
			/>
			<TabBar x={4} y={406} w={602} names={TABS} active="Questions" h={54} fs={24} />
			<SelBox g={qg} c={1} r={3} />
			{/* the other tab opens */}
			<div style={{opacity: 0.25 + 0.75 * open, transform: `translateX(${(1 - open) * 60}px)`}}>
				<Sheet
					g={cg}
					hotCol={lookB ? 1 : lookD ? 3 : -1}
					cell={(cc, r): CellLook | string | number => {
						const v = CONTRIB[r - 1][cc];
						const i = rows.indexOf(r);
						if (i >= 0 && f >= hit(i)) return {v, bg: cc === 1 || cc === 3 ? '#F7D774' : '#FDF5D8', bold: cc === 1 || cc === 3};
						return v;
					}}
				/>
				<TabBar x={760} y={577} w={884} names={TABS} active="Contributions" h={50} fs={27} />
			</div>
			<div style={{position: 'absolute', left: 1430, top: 582, fontSize: 28, fontWeight: 700, color: colors.muted, opacity: open}}>to row 16 ↓</div>
			<Curve x1={b3.r - 30} y1={466} x2={900} y2={632} bx={-60} by={70} p={appear(f, c(0.32), 18)} color={topic.accent} w={8} o={f < c(0.7) ? 1 : 0.25} />
			{rows.map((r, i) => {
				const a = back(i);
				if (f < a || f > a + 18) return null;
				const d = cellBox(cg, 3, r);
				const t = ease(f, a, a + 18);
				return <div key={r} style={{position: 'absolute', left: d.cx + (b3.cx - d.cx) * t - 60, top: d.cy + (b3.cy - d.cy) * t - Math.sin(t * Math.PI) * 80 - 32, width: 120, height: 64, borderRadius: 32, background: 'white', border: `5px solid ${BLUE}`, color: BLUE, fontSize: 40, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>500</div>;
			})}
			<div style={{position: 'absolute', left: 4, top: 494, width: 582, textAlign: 'center', fontSize: 110, lineHeight: 1, fontWeight: 800, color: colors.good, opacity: appear(f, c(0.86))}}>1500</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Answer to the Try-it: money owed                                     */
/* ------------------------------------------------------------------ */

const OwedAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const rows = [4, 8, 12];
	const at = [0.13, 0.29, 0.55].map(c);
	const parts: FxPart[] = ['=SUMIF(', ['G2:G13', CROP], ',', ['"No"', topic.accent], ',', ['E2:E13', BLUE], ')'];
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Sheet
				g={sg}
				addr="E24"
				formula={<Fx parts={parts} />}
				cell={(cc, r): CellLook | string | number => (r > 1 && SALES[r - 2].paid === 'No' && f > 14 ? {v: saleCell(cc, r), bg: cc === 6 || (cc === 4 && f >= at[rows.indexOf(r)]) ? '#F5B7AE' : RED_BG, bold: cc === 6 || cc === 4} : saleCell(cc, r))}
			/>
			<FormulaCard parts={parts} />
			<Fly g={sg} rows={rows} f={f} at={(i) => at[i]} x={RX + 480} y={210} />
			{rows.map((r, i) => (
				<div key={r} style={{position: 'absolute', left: RX + 60, top: 130 + i * 96, width: 560, display: 'flex', justifyContent: 'space-between', fontSize: 76, fontWeight: 800, color: BLUE, opacity: appear(f, at[i] + 14, 6)}}>
					<span style={{color: colors.muted, fontSize: 44, alignSelf: 'center'}}>{i ? '+ ' : ''}row {r}</span>
					<span>{SALES[r - 2].total}</span>
				</div>
			))}
			<div style={{position: 'absolute', left: RX + 60, top: 436, width: 560 * appear(f, c(0.8)), height: 8, background: colors.ink, borderRadius: 4}} />
			<div style={{position: 'absolute', left: RX + 60, top: 458, width: 560, textAlign: 'right', fontSize: 130, lineHeight: 1.1, fontWeight: 800, color: colors.good, transform: `scale(${pop(f, fps, c(0.82))})`, transformOrigin: 'right center'}}>4200</div>
			<Badge x={RX + 130} y={530} ok size={90} scale={pop(f, fps, c(0.9))} />
		</div>
	);
};

export const visuals = {SlipBaskets, OneBasket, Sieves, ManyConditions, OverSign, AcrossTabs, OwedAnswer};
