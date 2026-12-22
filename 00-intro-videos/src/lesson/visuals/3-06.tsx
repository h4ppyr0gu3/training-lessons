import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, clamp, ease, glide} from './1-05';
import {Badge, Box, Curve, Fx, SALES, SALES_COLS, SelBox, Sheet, cellBox, cues, geo, saleCell, typed} from './3-05';
import type {CellLook, FxPart} from './3-05';

const RED_BG = '#FBE4E0';
const GREEN_BG = '#E3F3EA';
const ROAD = '#E2D2AC';

/* ------------------------------------------------------------------ */
/* Gate: a road that comes down to a gate and splits, yes left / no right */
/* ------------------------------------------------------------------ */

type GateGeo = {x: number; top: number; gate: number; spread: number; end: number};
const gatePath = (g: GateGeo, side: -1 | 1): [number, number][] => [
	[g.x, g.top],
	[g.x, g.gate],
	[g.x, g.gate + 60],
	[g.x + side * g.spread, g.end - 60],
	[g.x + side * g.spread, g.end],
];
/** Position along the road, t 0 → 1. */
const onRoad = (g: GateGeo, side: -1 | 1, t: number) => {
	const p = gatePath({...g, end: g.end - 34}, side);
	const lens = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]));
	let d = Math.max(0, Math.min(1, t)) * lens.reduce((a, b) => a + b, 0);
	for (let i = 0; i < lens.length; i++) {
		if (d <= lens[i] || i === lens.length - 1) {
			const k = lens[i] ? Math.min(1, d / lens[i]) : 1;
			return {x: p[i][0] + (p[i + 1][0] - p[i][0]) * k, y: p[i][1] + (p[i + 1][1] - p[i][1]) * k};
		}
		d -= lens[i];
	}
	return {x: g.x, y: g.end};
};
const Gate: React.FC<{g: GateGeo; label: React.ReactNode; yes: React.ReactNode; no: React.ReactNode; hot?: -1 | 0 | 1; oYes?: number; oNo?: number; oLabel?: number; labelW?: number; signW?: number; fs?: number; yesColor?: string; noColor?: string; roadW?: number; children?: React.ReactNode}> = ({
	g, label, yes, no, hot = 0, oYes = 1, oNo = 1, oLabel = 1, labelW = 330, signW = 270, fs = 44, yesColor = colors.good, noColor = colors.muted, roadW = 64, children,
}) => (
	<>
		<svg width={1} height={1} style={{position: 'absolute', overflow: 'visible'}}>
			{([-1, 1] as const).map((side) => (
				<polyline key={side} points={gatePath(g, side).map((p) => p.join(',')).join(' ')} fill="none" stroke={hot === side ? '#F0C860' : ROAD} strokeWidth={roadW} strokeLinejoin="round" strokeLinecap="round" />
			))}
			<polyline points={`${g.x},${g.top} ${g.x},${g.gate + 40}`} stroke={hot ? '#F0C860' : ROAD} strokeWidth={roadW} strokeLinecap="round" />
			{[-1, 1].map((k) => (
				<rect key={k} x={g.x + k * (labelW / 2 - 10) - 11} y={g.gate - 30} width={22} height={100} rx={6} fill="#8A5A33" opacity={oLabel} />
			))}
		</svg>
		{children}
		<Box x={g.x - labelW / 2} y={g.gate - 50} w={labelW} h={76} fs={fs} border="#8A5A33" bg="#FFF6DF" o={oLabel} scale={0.8 + 0.2 * oLabel}>{label}</Box>
		<Box x={g.x - g.spread - signW / 2} y={g.end} w={signW} h={84} fs={fs} border={yesColor} scale={oYes * (hot === -1 ? 1.08 : 1)} style={{color: yesColor}}>{yes}</Box>
		<Box x={g.x + g.spread - signW / 2} y={g.end} w={signW} h={84} fs={fs} border={noColor} scale={oNo * (hot === 1 ? 1.08 : 1)} style={{color: noColor}}>{no}</Box>
	</>
);

const Chip: React.FC<{x: number; y: number; children: React.ReactNode; fs?: number; w?: number; o?: number; color?: string}> = ({x, y, children, fs = 40, w = 90, o = 1, color = BLUE}) => (
	<div style={{position: 'absolute', left: x - w / 2, top: y - fs * 0.75, width: w, height: fs * 1.5, borderRadius: fs, background: 'white', border: `5px solid ${color}`, boxSizing: 'border-box', color, fontSize: fs, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, boxShadow: '0 5px 0 rgba(0,0,0,0.12)'}}>{children}</div>
);

/* ------------------------------------------------------------------ */
/* Hook: the store keeper tags each box                                */
/* ------------------------------------------------------------------ */

const StoreShelf: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = cues(beats, 0);
	const boxes = [
		{e: '🍅', n: 2, name: 'Tomatoes', low: true, at: 0.45},
		{e: '🫘', n: 9, name: 'Beans', low: false, at: 0.62},
		{e: '🌽', n: 12, name: 'Maize', low: false, at: 0.7},
	];
	const p = glide(f, [[c(0.05), 128, 0], [c(0.12), 380, 0], [c(0.18), 632, 0], [c(0.24), 632, 0], [c(0.32), 128, 0], [c(0.55), 128, 0], [c(0.61), 380, 0], [c(0.66), 380, 0], [c(0.7), 632, 0]]);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 0, top: 262, width: 760, height: 22, background: '#8A5A33', borderRadius: 8}} />
			{boxes.map((b, i) => {
				const x = 12 + i * 252;
				const t = pop(f, fps, c(b.at));
				return (
					<React.Fragment key={i}>
						<div style={{position: 'absolute', left: x, top: 96, width: 232, height: 166, display: 'flex', flexWrap: 'wrap-reverse', alignContent: 'flex-start', justifyContent: 'center', fontSize: 44, lineHeight: '46px', opacity: appear(f, 4 + i * 6)}}>
							{Array.from({length: b.n}).map((_, j) => <span key={j}>{b.e}</span>)}
						</div>
						<div style={{position: 'absolute', left: x, top: 180, width: 232, height: 82, background: 'rgba(201,151,90,0.55)', border: '6px solid #A9713F', borderRadius: 8, boxSizing: 'border-box'}} />
						<div style={{position: 'absolute', left: x, top: 290, width: 232, textAlign: 'center', fontSize: 38, fontWeight: 800}}>{b.name}</div>
						<div style={{position: 'absolute', left: x + 6, top: 36, width: 220, textAlign: 'center', transform: `scale(${t}) rotate(${b.low ? -5 : 3}deg)`}}>
							<span style={{display: 'inline-block', background: b.low ? colors.bad : colors.good, color: 'white', fontSize: 38, fontWeight: 800, borderRadius: 12, padding: '4px 18px'}}>{b.low ? 'Re-order' : 'OK'}</span>
						</div>
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: p.x - 60, top: 342, fontSize: 104, lineHeight: 1}}>👩🏾‍🌾</div>
			<div style={{position: 'absolute', left: p.x + 36, top: 382, fontSize: 56, lineHeight: 1}}>📋</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* IfGate: the three parts, then 8 and 15 walk through the gate         */
/* ------------------------------------------------------------------ */

const store = geo({x: 4, y: 150, cols: [220, 230, 210], rows: 3, rowH: 72, fs: 38, headH: 42, barH: 66, gutter: 56});

const IfGate: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const slot = (txt: string, color: string, at: number, w: number, on: boolean) => (
		<div style={{position: 'relative', width: w, height: 92, borderRadius: 18, border: `5px dashed ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>
			<div style={{position: 'absolute', inset: -5, borderRadius: 18, background: on ? color : 'white', border: `5px solid ${color}`, color: on ? 'white' : color, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(f, fps, at)})`, whiteSpace: 'pre'}}>{txt}</div>
		</div>
	);
	const comma = beat === 0 ? 1 + 0.6 * interpolate(f, [c(0.22), c(0.26), c(0.34), c(0.38)], [0, 1, 1, 0], clamp) : 1;
	const formula = (a: string, b: string, d: string, at: number[], ws: number[], act: number) => (
		<div style={{position: 'absolute', left: 0, right: 0, top: 8, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, fontFamily: mono, fontSize: 58, fontWeight: 700}}>
			<span>=IF(</span>
			{slot(a, '#8A5A33', at[0], ws[0], act === 1)}
			<span style={{display: 'inline-block', transform: `scale(${comma})`, color: comma > 1.05 ? topic.accent : undefined}}>,</span>
			{slot(b, beat === 0 ? colors.good : colors.bad, at[1], ws[1], act === 2)}
			<span style={{display: 'inline-block', transform: `scale(${comma})`, color: comma > 1.05 ? topic.accent : undefined}}>,</span>
			{slot(d, beat === 0 ? colors.muted : colors.good, at[2], ws[2], act === 3)}
			<span>)</span>
		</div>
	);
	if (beat === 0) {
		const g: GateGeo = {x: 850 - 310 * ease(f, c(0.67), c(0.74)), top: 170, gate: 270, spread: 290, end: 520};
		const w1 = ease(f, c(0.42), c(0.58));
		const w2 = ease(f, c(0.59), c(0.74));
		const act = f < c(0.38) ? 0 : f < c(0.45) ? 1 : f < c(0.59) ? 2 : f < c(0.73) ? 3 : 0;
		const p1 = onRoad(g, -1, w1);
		const p2 = onRoad(g, 1, w2);
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				{formula('test', '"if yes"', '"if no"', [c(0.06), c(0.12), c(0.18)], [240, 320, 300], act)}
				<Gate g={g} label="test?" yes="yes" no="no" hot={f > c(0.45) && f < c(0.59) ? -1 : f >= c(0.62) && f < c(0.75) ? 1 : 0} oYes={pop(f, fps, c(0.44))} oNo={pop(f, fps, c(0.58))} oLabel={appear(f, c(0.36))} >
				<div style={{position: 'absolute', left: p1.x - 45, top: p1.y - 70, fontSize: 84, lineHeight: 1, opacity: appear(f, c(0.36))}}>🐐</div>
				{f > c(0.57) ? <div style={{position: 'absolute', left: p2.x - 45, top: p2.y - 70, fontSize: 84, lineHeight: 1, opacity: appear(f, c(0.57), 6)}}>🐔</div> : null}
				</Gate>
				<div style={{position: 'absolute', left: 1080, top: 210, width: 600, background: '#1E2420', borderRadius: 24, padding: '26px 36px', boxSizing: 'border-box', fontFamily: mono, fontSize: 48, fontWeight: 700, lineHeight: 1.4, color: '#E8EDE9', whiteSpace: 'pre', transform: `scale(${pop(f, fps, c(0.73))})`}}>
					<div style={{color: '#AEB8B1', fontSize: 32}}>Python</div>
					<div><span style={{color: '#F2C27A'}}>if test:</span></div>
					<div style={{color: '#7FD18B'}}>{'    print("yes")'}</div>
					<div><span style={{color: '#F2C27A'}}>else:</span></div>
					<div style={{color: '#C9D1CD'}}>{'    print("no")'}</div>
				</div>
			</div>
		);
	}
	const g: GateGeo = {x: 1260, top: 170, gate: 280, spread: 240, end: 510};
	const b2 = cellBox(store, 1, 2);
	const b3 = cellBox(store, 1, 3);
	const walk = (from: {cx: number; cy: number}, side: -1 | 1, a: number, z: number) => {
		const m = a + (z - a) * 0.35;
		if (f < m) {
			const t = ease(f, a, m);
			return {x: from.cx + 60 + (g.x - from.cx - 60) * t, y: from.cy + (g.top - from.cy) * t - Math.sin(t * Math.PI) * 60};
		}
		return onRoad(g, side, ease(f, m, z));
	};
	const p1 = walk(b2, -1, c(0.65), c(0.8));
	const p2 = walk(b3, 1, c(0.85), c(0.98));
	const act = f < c(0.36) ? 0 : f < c(0.5) ? 1 : f < c(0.58) ? 2 : f < c(0.64) ? 3 : 0;
	const cells = [['Crop', 'Kg in store', 'Order?'], ['Tomatoes', 8, 'Re-order'], ['Beans', 15, 'OK']] as (string | number)[][];
	const doneAt = [0, c(0.8), c(0.98)];
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{formula('B2<10', '"Re-order"', '"OK"', [c(0.34), c(0.49), c(0.57)], [240, 370, 190], act)}
			<Sheet
				g={store}
				addr={f < c(0.84) ? 'C2' : 'C3'}
				barFs={36}
				hotCol={f > c(0.11) && f < c(0.3) ? 1 : -1}
				formula={f > c(0.3) ? <Fx parts={[`=IF(B${f < c(0.84) ? 2 : 3}<10,"Re-order","OK")`]} chars={typed(f, c(0.3), 27, 3.6)} /> : ''}
				cell={(cc, r) => {
					const v = cells[r - 1][cc];
					if (cc === 2 && r > 1) {
						const low = r === 2;
						const o = pop(f, fps, doneAt[r - 1]);
						return {v, bold: true, color: 'white', scale: o, o: Math.min(1, o), bg: o > 0.4 ? (low ? colors.bad : colors.good) : undefined};
					}
					return v;
				}}
			/>
			{f > c(0.11) && f < c(0.3) ? <SelBox g={store} c={1} r={2} r2={3} color={BLUE} fill="rgba(31,95,168,0.12)" /> : null}
			<SelBox g={store} c={1} r={f < c(0.84) ? 2 : 3} color={BLUE} o={f > c(0.64) ? 1 : 0} />
			<Box x={4} y={510} w={660} h={84} fs={42} border={colors.line} o={appear(f, c(0.36))}>
				<span style={{color: '#8A5A33', fontFamily: mono}}>&lt;</span> means less than
			</Box>
			<Gate
				g={g}
				label="less than 10?"
				labelW={340}
				yes="Re-order"
				no="OK"
				yesColor={colors.bad}
				noColor={colors.good}
				oLabel={appear(f, c(0.36))}
				oYes={pop(f, fps, c(0.5))}
				oNo={pop(f, fps, c(0.59))}
				hot={f > c(0.7) && f < c(0.84) ? -1 : f > c(0.9) ? 1 : 0}
			>
			{f > c(0.65) ? <Chip x={p1.x} y={p1.y - 4}>8</Chip> : null}
			{f > c(0.85) ? <Chip x={p2.x} y={p2.y - 4}>15</Chip> : null}
			</Gate>
			<div style={{position: 'absolute', left: g.x - 165, top: 412, fontSize: 38, fontWeight: 800, color: colors.muted, opacity: appear(f, c(0.5))}}>yes</div>
			<div style={{position: 'absolute', left: g.x + 105, top: 412, fontSize: 38, fontWeight: 800, color: colors.muted, opacity: appear(f, c(0.59))}}>no</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* QuoteClips: words need quotes, numbers do not                        */
/* ------------------------------------------------------------------ */

const QuoteClips: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const q = ease(f, c(0.14), c(0.28));
	const off = ease(f, c(0.5), c(0.6));
	const err = pop(f, fps, c(0.68));
	const clip = (side: number) => (
		<span style={{display: 'inline-block', color: topic.accent, transform: `translate(${side * (1 - q) * 160}px, ${-(1 - q) * 80}px) rotate(${side * (1 - q) * 40}deg)`, opacity: q}}>"</span>
	);
	const drop = (k: string, x: number) => (
		<span key={k} style={{display: 'inline-block', width: `${1 - off}ch`, color: topic.accent, transform: `translate(${x * off}px, ${off * 90}px) rotate(${x * off}deg)`, opacity: 1 - off}}>"</span>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Box x={40} y={10} w={900} h={250} border={topic.accent} style={{flexDirection: 'column', gap: 0}}>
				<div style={{fontFamily: mono, fontSize: 130, lineHeight: 1.15}}>{clip(-1)}Re-order{clip(1)}</div>
				<div style={{fontSize: 42, color: topic.accent, opacity: appear(f, c(0.24))}}>a word → in quotes</div>
			</Box>
			<Box x={1000} y={10} w={640} h={250} border={BLUE} scale={pop(f, fps, c(0.33))} style={{flexDirection: 'column', gap: 0}}>
				<div style={{fontFamily: mono, fontSize: 130, lineHeight: 1.15, color: BLUE}}>10</div>
				<div style={{fontSize: 42, color: BLUE}}>a number → no quotes</div>
			</Box>
			<div style={{position: 'absolute', left: 40, top: 300, fontSize: 42, fontWeight: 800, color: colors.muted, opacity: appear(f, c(0.42))}}>Forget the quotes:</div>
			<Box x={40} y={370} w={1080} h={130} border={off > 0.5 ? colors.bad : colors.line} o={appear(f, c(0.42))} style={{fontFamily: mono, fontSize: 64, gap: 0, whiteSpace: 'pre'}}>
				=IF(B2&lt;10,{drop('a', -30)}<span style={{color: off > 0.5 ? colors.bad : undefined}}>Re-order</span>{drop('b', 20)},{drop('c', -20)}<span style={{color: off > 0.5 ? colors.bad : undefined}}>OK</span>{drop('d', 30)})
			</Box>
			<Curve x1={1140} y1={435} x2={1236} y2={435} p={appear(f, c(0.64), 10)} color={colors.bad} w={8} />
			<Box x={1260} y={370} w={380} h={130} border={colors.bad} bg={RED_BG} scale={err} style={{fontFamily: mono, fontSize: 80, color: colors.bad}}>#NAME?</Box>
			<Badge x={1640} y={366} ok={false} size={84} scale={err} />
			<div style={{position: 'absolute', left: 40, top: 530, width: 1600, textAlign: 'right', fontSize: 40, fontWeight: 700, color: colors.muted, opacity: appear(f, c(0.82))}}>“I do not know a name like that.”</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* The sales sheet with one more column (H)                             */
/* ------------------------------------------------------------------ */

const sg = geo({x: 4, y: 4, cols: [...SALES_COLS, 176], rows: 13, fs: 27});

const SalesGate: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const g: GateGeo = {x: 1412, top: 60, gate: 170, spread: 140, end: 392};
	const BIG = topic.accent;
	const SMALL = '#8A6A1F';
	const FL = 20;
	const startOf = (r: number) => (r === 2 ? c(0.36) : c(0.74) + (r - 3) * Math.max(2.5, (c(0.93) - c(0.74)) / 11));
	const lenOf = (r: number) => (r === 2 ? c(0.6) - c(0.36) : FL);
	const big = (r: number) => SALES[r - 2].total >= 2000;
	const landed = (r: number) => f >= startOf(r) + lenOf(r);
	const rows = Array.from({length: 12}, (_, i) => i + 2);
	const nBig = rows.filter((r) => landed(r) && big(r)).length;
	const nSmall = rows.filter((r) => landed(r) && !big(r)).length;
	const cur = rows.filter((r) => f >= startOf(r)).pop() ?? 2;
	const h2 = cellBox(sg, 7, 2);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Sheet
				g={sg}
				addr={`H${cur}`}
				barFs={36}
				formula={f > c(0.14) ? <Fx parts={['=IF(', [`E${cur}`, BLUE], '>=2000,', ['"Big sale"', BIG], ',', ['"Small sale"', SMALL], ')']} chars={typed(f, c(0.14), 40, 2.8)} /> : ''}
				cell={(cc, r): CellLook | string | number => {
					if (cc < 7) return cc === 4 && r > 1 && landed(r) && big(r) ? {v: saleCell(cc, r), bold: true, bg: topic.soft} : saleCell(cc, r);
					if (r === 1) return 'Size';
					const o = landed(r) ? appear(f, startOf(r) + lenOf(r), 6) : 0;
					return {v: big(r) ? 'Big sale' : 'Small sale', bold: true, o, color: big(r) ? 'white' : SMALL, bg: big(r) && o > 0.3 ? BIG : undefined};
				}}
			/>
			<SelBox g={sg} c={4} r={cur} color={BLUE} o={f > c(0.2) ? 1 : 0} />
			{f > c(0.14) && f < c(0.74) ? <SelBox g={sg} c={7} r={2} handle /> : null}
			{f >= c(0.74) ? <SelBox g={sg} c={7} r={2} r2={cur} handle /> : null}
			{f > c(0.72) && f < c(0.95) ? <div style={{position: 'absolute', left: h2.r - 16, top: cellBox(sg, 7, cur).b - 30, fontSize: 56, lineHeight: 1}}>+</div> : null}
			<Gate g={g} label="2000 or more?" labelW={330} signW={250} fs={42} yes="Big sale" no="Small sale" yesColor={BIG} noColor={SMALL} oLabel={appear(f, c(0.22))} oYes={pop(f, fps, c(0.56))} oNo={pop(f, fps, c(0.64))} hot={0} roadW={52} >
			{rows.map((r) => {
				const a = startOf(r);
				const L = lenOf(r);
				if (f < a || landed(r)) return null;
				const e = cellBox(sg, 4, r);
				const m = a + L * 0.4;
				const t = ease(f, a, m);
				const p = f < m ? {x: e.cx + (g.x - e.cx) * t, y: e.cy + (g.top - e.cy) * t} : onRoad(g, big(r) ? -1 : 1, ease(f, m, a + L));
				return <Chip key={r} x={p.x} y={p.y} fs={36} w={116} color={BLUE}>{SALES[r - 2].total}</Chip>;
			})}
			</Gate>
			{[{n: nBig, x: g.x - 140, col: BIG}, {n: nSmall, x: g.x + 140, col: SMALL}].map((k, i) => (
				<div key={i} style={{position: 'absolute', left: k.x - 100, top: 484, width: 200, textAlign: 'center', fontSize: 120, fontWeight: 800, lineHeight: 1.1, color: k.col, opacity: k.n ? 1 : 0}}>{k.n}</div>
			))}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* AndOr: two gates in a row, two gates side by side                    */
/* ------------------------------------------------------------------ */

const Post: React.FC<{x: number; y: number; h: number; label: React.ReactNode; w?: number; o?: number}> = ({x, y, h, label, w = 180, o = 1}) => (
	<div style={{opacity: o}}>
		<div style={{position: 'absolute', left: x - 9, top: y + 60, width: 18, height: h, background: '#8A5A33', borderRadius: 6}} />
		<Box x={x - w / 2} y={y} w={w} h={68} fs={36} border="#8A5A33" bg="#FFF6DF" style={{gap: 8, padding: 0}}>{label}</Box>
	</div>
);

const AndOr: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const Panel: React.FC<{x: number; w: number; o: number; title: string; sub: string}> = ({x, w, o, title, sub}) => (
		<div style={{position: 'absolute', left: x, top: 4, width: w, height: 630, background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 30, boxSizing: 'border-box', opacity: o}}>
			<div style={{fontSize: 58, fontWeight: 800, padding: '12px 30px', color: topic.accent}}>{title} <span style={{color: colors.ink, fontSize: 44}}>{sub}</span></div>
		</div>
	);
	const lane1 = 280;
	const lane2 = 500;
	// AND: child 1 has only the fee; child 2 has both
	const k1 = glide(f, [[c(0.26), 80, lane1], [c(0.42), 465, lane1], [c(0.44), 455, lane1]]);
	const k2 = glide(f, [[c(0.3), 80, lane2], [c(0.55), 640, lane2]]);
	// OR
	const ox = 870;
	const o1 = glide(f, [[c(0.72), ox + 80, 390], [c(0.76), ox + 160, 390], [c(0.81), ox + 260, lane1], [c(0.87), ox + 500, lane1], [c(0.93), ox + 640, 372]]);
	const o2 = glide(f, [[c(0.8), ox + 80, 390], [c(0.84), ox + 160, 390], [c(0.89), ox + 260, lane2], [c(0.94), ox + 500, lane2], [c(1), ox + 640, 408]]);
	const oOR = appear(f, c(0.55));
	const Who: React.FC<{p: {x: number; y: number}; e: string; has: string; o?: number}> = ({p, e, has, o = 1}) => (
		<div style={{position: 'absolute', left: p.x - 50, top: p.y - 62, width: 100, textAlign: 'center', opacity: o}}>
			<div style={{fontSize: 86, lineHeight: 1}}>{e}</div>
			<div style={{fontSize: 44, lineHeight: 1, whiteSpace: 'nowrap', marginTop: -6, letterSpacing: -4}}>{has}</div>
		</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Panel x={0} w={835} o={appear(f, 2)} title="AND" sub="both tests must be true" />
			<Panel x={865} w={835} o={oOR} title="OR" sub="one is enough" />
			<svg width={1} height={1} style={{position: 'absolute', overflow: 'visible'}}>
				{[lane1, lane2].map((y) => <line key={y} x1={60} y1={y} x2={y === lane1 ? 640 : 700} y2={y} stroke={ROAD} strokeWidth={70} strokeLinecap="round" opacity={appear(f, 6)} />)}
				{[lane1, lane2].map((y) => <polyline key={y} points={`${ox + 60},390 ${ox + 160},390 ${ox + 270},${y} ${ox + 520},${y} ${ox + 640},390 ${ox + 690},390`} fill="none" stroke={ROAD} strokeWidth={62} strokeLinejoin="round" strokeLinecap="round" opacity={oOR} />)}
			</svg>
			{/* AND gates */}
			<Post x={270} y={132} h={430} label={<>🧾 fee?</>} o={appear(f, c(0.09))} />
			<Post x={540} y={132} h={430} w={230} label={<>👕 uniform?</>} o={appear(f, c(0.16))} />
			<div style={{position: 'absolute', left: 664, top: 418, fontSize: 124, lineHeight: 1, opacity: appear(f, c(0.25))}}>🏫</div>
			<Who p={k1} e="🧒🏾" has="🧾" o={appear(f, c(0.22))} />
			<Who p={k2} e="👧🏿" has="🧾👕" o={appear(f, c(0.24))} />
			<Badge x={270} y={lane1 - 62} ok size={50} scale={pop(f, fps, c(0.36))} />
			<Badge x={540} y={lane1} ok={false} size={76} scale={pop(f, fps, c(0.42))} />
			<Badge x={270} y={lane2 - 62} ok size={50} scale={pop(f, fps, c(0.4))} />
			<Badge x={540} y={lane2 - 62} ok size={50} scale={pop(f, fps, c(0.5))} />
			<Badge x={770} y={414} ok size={68} scale={pop(f, fps, c(0.55))} />
			{/* OR gates */}
			<Post x={ox + 395} y={142} h={166} w={200} label={<>🎫 ticket?</>} o={oOR * appear(f, c(0.6))} />
			<Post x={ox + 395} y={372} h={156} w={200} label={<>🪪 pass?</>} o={oOR * appear(f, c(0.65))} />
			<div style={{position: 'absolute', left: ox + 650, top: 316, fontSize: 140, lineHeight: 1, transform: 'scaleX(-1)', opacity: oOR}}>🚌</div>
			<Who p={o1} e="👩🏾" has="🎫" o={oOR * (f > c(0.95) ? 0 : 1) * appear(f, c(0.68))} />
			{f > c(0.78) ? <Who p={o2} e="👨🏿" has="🪪" o={appear(f, c(0.78), 5)} /> : null}
			<Badge x={ox + 395} y={lane1 + 46} ok size={56} scale={pop(f, fps, c(0.86))} />
			<Badge x={ox + 395} y={lane2 + 46} ok size={56} scale={pop(f, fps, c(0.93))} />
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* AndRows: every sale meets two gates in a row                         */
/* ------------------------------------------------------------------ */

const AndRows: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const a = c(0.3);
	const per = (c(0.9) - a) / 12;
	const idx = Math.floor((f - a) / per);
	const cur = Math.max(2, Math.min(13, idx + 2));
	const started = f >= a;
	const over = idx >= 12;
	const inRow = over ? 1 : (f - a) / per - idx;
	const okRow = (r: number) => SALES[r - 2].crop === 'Maize' && SALES[r - 2].paid === 'Yes';
	const judged = (r: number) => started && (over || r < cur || (r === cur && inRow > 0.65));
	const count = Array.from({length: 12}, (_, i) => i + 2).filter((r) => judged(r) && okRow(r)).length;
	const sale = SALES[cur - 2];
	const g1 = sale.crop === 'Maize';
	const g2 = sale.paid === 'Yes';
	const parts: FxPart[] = ['=IF(AND(', [`B${cur}="Maize"`, '#8A5A33'], ',', [`G${cur}="Yes"`, topic.accent], '),', ['"OK"', colors.good], ',"Check")'];
	const X = 1120;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Sheet
				g={sg}
				addr={`H${cur}`}
				barFs={34}
				formula={<Fx parts={parts} chars={typed(f, c(0.14), 60, 0.85)} />}
				cell={(cc, r): CellLook | string | number => {
					const j = r > 1 && judged(r);
					if (cc < 7) return j && okRow(r) ? {v: saleCell(cc, r), bg: GREEN_BG, bold: cc === 1 || cc === 6} : saleCell(cc, r);
					if (r === 1) return 'Maize paid?';
					return okRow(r) ? {v: 'OK ✓', bold: true, color: 'white', bg: j ? colors.good : undefined, o: j ? 1 : 0} : {v: 'Check', color: colors.muted, o: j ? 1 : 0};
				}}
			/>
			{started && !over ? (
				<>
					<SelBox g={sg} c={1} r={cur} color="#8A5A33" />
					<SelBox g={sg} c={6} r={cur} color={topic.accent} />
				</>
			) : null}
			<svg width={1} height={1} style={{position: 'absolute', overflow: 'visible'}}>
				<line x1={X + 290} y1={40} x2={X + 290} y2={470} stroke={ROAD} strokeWidth={70} strokeLinecap="round" />
			</svg>
			<Box x={X + 60} y={80} w={460} h={100} fs={48} border="#8A5A33" bg="#FFF6DF" scale={pop(f, fps, c(0.14))}>Maize?</Box>
			<Box x={X + 60} y={270} w={460} h={100} fs={48} border={topic.accent} bg="#FFF6DF" scale={pop(f, fps, c(0.22))}>paid = Yes?</Box>
			{started && !over ? (
				<>
					<Chip x={X + 290} y={interpolate(inRow, [0, 0.25, 0.6, 0.85], [30, g1 ? 220 : 40, g1 ? (g2 ? 420 : 232) : 40, g1 ? (g2 ? 480 : 232) : 40], clamp)} w={210} fs={38} color={BLUE}>{sale.crop}</Chip>
					{inRow > 0.2 ? <Badge x={X + 520} y={90} ok={g1} size={70} /> : null}
					{g1 && inRow > 0.5 ? <Badge x={X + 520} y={280} ok={g2} size={70} /> : null}
				</>
			) : null}
			<Box x={X + 60} y={490} w={460} h={134} fs={84} border={colors.good} bg={over ? colors.good : 'white'} scale={appear(f, c(0.5)) * (over ? 1.04 : 1)} style={{color: over ? 'white' : colors.good}}>
				{count} <span style={{fontSize: 60}}>OK</span>
			</Box>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Answer to the Try-it: OWES                                           */
/* ------------------------------------------------------------------ */

const OwesRows: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = cues(beats, beat);
	const at: Record<number, number> = {4: c(0.36), 8: c(0.45), 12: c(0.56)};
	const list = [4, 8, 12];
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Sheet
				g={sg}
				addr="H2"
				barFs={36}
				formula={<Fx parts={['=IF(', ['G2="No"', '#8A5A33'], ',', ['"OWES"', colors.bad], ',"")']} />}
				cell={(cc, r): CellLook | string | number => {
					const no = r > 1 && SALES[r - 2].paid === 'No';
					const lit = no && f >= at[r];
					if (cc === 7) return r === 1 ? 'Owes?' : no ? {v: 'OWES', bold: true, color: 'white', bg: appear(f, 8 + r * 2, 6) > 0.5 ? colors.bad : undefined, o: appear(f, 8 + r * 2, 6)} : {v: '', bg: f > c(0.67) ? GREEN_BG : undefined};
					return lit ? {v: saleCell(cc, r), bg: RED_BG, bold: cc === 6} : saleCell(cc, r);
				}}
			/>
			{list.map((r, i) => (
				<Box key={r} x={1150} y={40 + i * 140} w={520} h={112} fs={46} border={colors.bad} scale={pop(f, fps, at[r])} style={{justifyContent: 'space-between', padding: '0 28px'}}>
					<span style={{color: colors.muted}}>row {r}</span>
					<span style={{color: colors.bad}}>OWES</span>
				</Box>
			))}
			<Box x={1150} y={490} w={520} h={120} fs={44} border={colors.good} bg={GREEN_BG} scale={pop(f, fps, c(0.68))}>paid → stays empty</Box>
		</div>
	);
};

export const visuals = {StoreShelf, IfGate, QuoteClips, SalesGate, AndOr, AndRows, OwesRows};
