import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, clamp, ease, glide} from './1-05';
import {Badge, Box, Curve, Fx, SelBox, Sheet, TabBar, cellBox, cues, geo, geoW, typed} from './3-05';
import type {CellLook, FxPart, Geo} from './3-05';

const GREEN_BG = '#E3F3EA';
const RED_BG = '#FBE4E0';
const WHAT = '#8A5A33';
const WHERE = '#6B4BA3';
const YEL = '#F7D774';

const PRICES: [string, number][] = [['Maize', 45], ['Beans', 130], ['Tomatoes', 55], ['Cassava', 30], ['Groundnuts', 150]];
const ORDER: [string, number][] = [['Maize', 20], ['Beans', 5], ['Groundnuts', 12], ['Rice', 3]];
const TABS = ['Sales', 'Prices', 'Order'];

type Cell = CellLook | string | number;

/** The Prices tab, with its tab bar. look(row) can colour a row. */
const PricesTab: React.FC<{g: Geo; hotCol?: number; look?: (c: number, r: number) => Partial<CellLook> | undefined}> = ({g, hotCol, look}) => (
	<>
		<Sheet g={g} hotCol={hotCol} cell={(c, r): Cell => (r === 1 ? ['Crop', 'Price per kg'][c] : {v: PRICES[r - 2][c], ...(look?.(c, r) ?? {})})} />
		<TabBar x={g.x} y={g.y + g.barH + g.headH + g.rows * g.rowH} w={geoW(g)} names={TABS} active="Prices" h={52} fs={30} />
	</>
);

/* ------------------------------------------------------------------ */
/* Hook: a finger slides down the price board                           */
/* ------------------------------------------------------------------ */

const BoardFinger: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = cues(beats, 0);
	const rowY = (i: number) => 86 + i * 70;
	const found = f > c(0.5);
	const p = glide(f, [[c(0.24), 236, rowY(0)], [c(0.36), 236, rowY(0)], [c(0.44), 236, rowY(1)], [c(0.56), 236, rowY(1)], [c(0.66), 500, rowY(1)]]);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 280, top: 0, width: 470, height: 440, boxSizing: 'border-box', background: '#3C2A1C', border: '12px solid #A9713F', borderRadius: 20, color: 'white'}}>
				<div style={{fontSize: 34, fontWeight: 700, textAlign: 'center', marginTop: 10, color: '#E8D5B5'}}>Prices for 1 kg</div>
				{PRICES.map(([n, v], i) => (
					<div key={n} style={{position: 'absolute', left: 14, right: 14, top: rowY(i) - 24, height: 62, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 18px', borderRadius: 12, fontSize: 46, fontWeight: 700, background: i === 1 && found ? 'rgba(247,215,116,0.28)' : undefined}}>
						<span>{n}</span>
						<span style={{color: '#FFE08A', transform: `scale(${i === 1 && f > c(0.68) ? 1 + 0.35 * pop(f, fps, c(0.68)) : 1})`}}>{v}</span>
					</div>
				))}
			</div>
			<div style={{position: 'absolute', left: 10, top: 220, fontSize: 150, lineHeight: 1}}>👨🏿</div>
			<Box x={0} y={90} w={215} h={100} fs={42} scale={pop(f, fps, c(0.1))}>Beans?</Box>
			<div style={{position: 'absolute', left: p.x, top: p.y - 28, fontSize: 80, lineHeight: 1, opacity: appear(f, c(0.22))}}>👉🏾</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* FourSlots: the four parts of VLOOKUP                                 */
/* ------------------------------------------------------------------ */

const FourSlots: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const at = [0.18, 0.35, 0.49, 0.7].map(c);
	const slots = [
		{t: 'what', w: 170, col: WHAT, q: 'What am I looking for?'},
		{t: 'where', w: 200, col: WHERE, q: 'Where is the list?'},
		{t: 'which column', w: 390, col: BLUE, q: 'Which column has the answer?'},
		{t: 'FALSE', w: 200, col: topic.accent, q: 'Exact match only'},
	];
	const now = at.filter((a) => f >= a).length - 1;
	const pic = (i: number) => {
		if (i === 0) return <div style={{fontSize: 56, fontWeight: 800}}><span style={{fontSize: 76}}>🔍</span> Maize</div>;
		if (i === 3)
			return (
				<div style={{fontSize: 40, fontWeight: 800, lineHeight: 1.7}}>
					<div>Maize = Maize <span style={{color: colors.good}}>✓</span></div>
					<div style={{opacity: appear(f, c(0.88))}}>Maiz = Maize <span style={{color: colors.bad}}>✗</span></div>
				</div>
			);
		return (
			<div style={{width: 300, border: `4px solid ${i === 1 ? WHERE : colors.line}`, borderRadius: 10, overflow: 'hidden', background: 'white'}}>
				{i === 2 ? <div style={{display: 'flex', fontSize: 34, fontWeight: 800}}><div style={{width: 180, textAlign: 'center', color: colors.muted}}>1</div><div style={{flex: 1, textAlign: 'center', background: BLUE, color: 'white'}}>2</div></div> : null}
				{PRICES.slice(0, 3).map(([n, v]) => (
					<div key={n} style={{display: 'flex', fontSize: 34, fontWeight: 700, borderTop: `2px solid ${colors.line}`}}>
						<div style={{width: 180, paddingLeft: 12, boxSizing: 'border-box'}}>{n}</div>
						<div style={{flex: 1, textAlign: 'center', color: BLUE, background: i === 2 ? '#D9E6F5' : undefined}}>{v}</div>
					</div>
				))}
			</div>
		);
	};
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 10, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, fontFamily: mono, fontSize: 52, fontWeight: 700}}>
				<span>=VLOOKUP(</span>
				{slots.map((s, i) => {
					const k = pop(f, fps, at[i]);
					return (
						<React.Fragment key={i}>
							<div style={{position: 'relative', width: s.w, height: 88, borderRadius: 18, border: `5px dashed ${s.col}`, boxSizing: 'border-box', opacity: appear(f, 4 + i * 4)}}>
								<div style={{position: 'absolute', inset: -5, borderRadius: 18, border: `5px solid ${s.col}`, background: now === i ? s.col : 'white', color: now === i ? 'white' : s.col, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, k * 2), transform: `translateY(${(1 - k) * 130}px)`}}>{s.t}</div>
							</div>
							<span>{i < 3 ? ',' : ')'}</span>
						</React.Fragment>
					);
				})}
			</div>
			{slots.map((s, i) => {
				const k = pop(f, fps, at[i] + 3);
				return (
					<div key={i} style={{position: 'absolute', left: 10 + i * 425, top: 160, width: 400, height: 440, boxSizing: 'border-box', background: 'white', border: `6px solid ${s.col}`, borderRadius: 28, transform: `scale(${k})`, boxShadow: now === i ? `0 14px 0 ${topic.soft}` : undefined, textAlign: 'center', opacity: now === i ? 1 : 0.8}}>
						<div style={{width: 70, height: 70, borderRadius: 40, background: s.col, color: 'white', fontSize: 44, fontWeight: 800, margin: '18px auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
						<div style={{fontSize: 42, fontWeight: 800, lineHeight: 1.15, height: 100, padding: '0 16px', color: s.col, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{s.q}</div>
						<div style={{height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{pic(i)}</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* LookupDemo: a word travels from Order to Prices, a price comes back  */
/* ------------------------------------------------------------------ */

const og = geo({x: 4, y: 130, cols: [230, 90, 190], rows: 5, rowH: 68, fs: 38, headH: 40, barH: 0, gutter: 52});
const pg = geo({x: 1090, y: 110, cols: [260, 250], rows: 6, rowH: 68, fs: 38, headH: 40, barH: 0, gutter: 52});

const Token: React.FC<{x: number; y: number; children: React.ReactNode; color?: string; bg?: string; w?: number}> = ({x, y, children, color = WHAT, bg = 'white', w = 230}) => (
	<div style={{position: 'absolute', left: x - w / 2, top: y - 32, width: w, height: 64, borderRadius: 32, border: `5px solid ${color}`, boxSizing: 'border-box', background: bg, color, fontSize: 40, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 0 rgba(0,0,0,0.14)'}}>{children}</div>
);

type Trip = {row: number; word: string; from: number; reach: number; scan: number; back: number; end: number; res: string; stop: number};
/** One lookup: go to the list, step down column A, then carry the result home. */
const tripState = (t: Trip, f: number, c: (x: number) => number) => {
	const a = cellBox(og, 0, t.row);
	const cc = cellBox(og, 2, t.row);
	const top = cellBox(pg, 0, 2);
	const na = t.res === '#N/A';
	const last = cellBox(pg, 0, t.stop);
	const F = [t.from, t.reach, t.scan, t.back, t.end].map(c);
	if (f < F[0]) return null;
	if (f >= F[4]) return {done: true, x: 0, y: 0, carry: false, row: 0, na};
	if (f < F[1]) {
		const k = ease(f, F[0], F[1]);
		return {done: false, x: a.cx + (top.cx - a.cx) * k, y: a.cy + (top.cy - a.cy) * k - Math.sin(k * Math.PI) * 50, carry: false, row: 0, na};
	}
	if (f < F[2]) {
		const steps = t.stop - 2;
		const pos = steps ? ((f - F[1]) / (F[2] - F[1])) * (steps + 1) : 0;
		const row = Math.min(t.stop, 2 + Math.floor(pos));
		const frac = steps ? Math.min(1, (pos - Math.floor(pos)) * 2.5) : 1;
		const y = row === 2 ? top.cy : cellBox(pg, 0, row - 1).cy + frac * pg.rowH;
		return {done: false, x: top.cx, y: Math.min(y, last.cy), carry: false, row, na};
	}
	if (f < F[3]) {
		const b = cellBox(pg, 1, t.stop);
		const k = na ? 0 : ease(f, F[2], F[2] + (F[3] - F[2]) * 0.7);
		return {done: false, x: last.cx + (b.cx - last.cx) * k, y: last.cy, carry: k > 0.9, row: t.stop, na};
	}
	const s = na ? last : cellBox(pg, 1, t.stop);
	const k = ease(f, F[3], F[4]);
	return {done: false, x: s.cx + (cc.cx - s.cx) * k, y: s.cy + (cc.cy - s.cy) * k - Math.sin(k * Math.PI) * 60, carry: true, row: t.stop, na};
};

const LookupDemo: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const trips: Trip[][] = [
		[{row: 2, word: 'Maize', from: 0.2, reach: 0.4, scan: 9, back: 10, end: 11, res: '45', stop: 2}],
		[
			{row: 2, word: 'Maize', from: -2, reach: -1, scan: 0.11, back: 0.3, end: 0.44, res: '45', stop: 2},
			{row: 3, word: 'Beans', from: 0.5, reach: 0.56, scan: 0.61, back: 0.66, end: 0.75, res: '130', stop: 3},
			{row: 4, word: 'Groundnuts', from: 0.76, reach: 0.81, scan: 0.88, back: 0.91, end: 0.98, res: '150', stop: 6},
		],
		[{row: 5, word: 'Rice', from: 0, reach: 0.07, scan: 0.19, back: 0.22, end: 0.34, res: '#N/A', stop: 6}],
		[{row: 2, word: 'Maiz', from: 0.36, reach: 0.41, scan: 0.48, back: 0.49, end: 0.57, res: '#N/A', stop: 6}],
	];
	const mine = trips[beat];
	const states = mine.map((t) => ({t, s: tripState(t, f, c)}));
	const active = states.filter((x) => x.s && !x.s.done).pop();
	const cur = active ?? states.filter((x) => x.s).pop() ?? states[0];
	const misspelt = beat === 3 && f > c(0.08);
	const result = (row: number): string | null => {
		const here = states.find((x) => x.t.row === row);
		if (here) {
			if (here.s?.done) return here.t.res;
			if (beat === 3 && !misspelt) return '45';
			return null;
		}
		if (beat === 0) return null;
		if (beat === 1) return null;
		if (row === 5) return beat === 3 ? '#N/A' : null;
		return ['45', '130', '150'][row - 2];
	};
	const r = cur.t.row;
	const part = beat === 0 ? (f < c(0.13) ? 0 : f < c(0.23) ? 1 : f < c(0.73) ? 2 : f < c(0.92) ? 3 : 4) : 0;
	const pins = beat === 0 && f > c(0.54) && f < c(0.73);
	const hl = (n: number, col: string): string | undefined => (part === n ? `${col}33` : undefined);
	const D = (t: string): [string, string, string?] => [t, pins ? '#C04A00' : WHERE, pins ? YEL : hl(2, WHERE)];
	const W = (t: string): [string, string, string?] => [t, WHERE, hl(2, WHERE)];
	const parts: FxPart[] = ['=VLOOKUP(', [`A${r}`, WHAT, hl(1, WHAT)], ',', W('Prices!'), D('$'), W('A'), D('$'), W('2:'), D('$'), W('B'), D('$'), W('6'), ',', ['2', BLUE, hl(3, BLUE)], ',', ['FALSE', topic.accent, hl(4, topic.accent)], ')'];
	const rescan = beat === 2 && f > c(0.48) && f < c(0.71) ? 2 + Math.min(4, Math.floor(((f - c(0.48)) / (c(0.7) - c(0.48))) * 5)) : 0;
	const passed = (row: number) => {
		if (beat < 2) return false;
		if (rescan) return row <= rescan;
		return !!active?.s?.row && !active.s.carry && row <= active.s.row;
	};
	const match = beat < 2 && active?.s?.row === cur.t.stop ? cur.t.stop : 0;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Box x={4} y={0} w={1060} h={84} fs={48} border={topic.accent} style={{justifyContent: 'flex-start'}}><Fx parts={parts} /></Box>
			<Sheet
				g={og}
				cell={(cc, row): Cell => {
					if (row === 1) return ['Crop', 'Kg', 'Price'][cc];
					const [n, kg] = ORDER[row - 2];
					if (cc === 0) return row === 2 && misspelt ? {v: 'Maiz', bold: true, color: colors.bad, bg: RED_BG} : {v: n, bg: row === r && beat < 3 && f > c(beat ? 0 : 0.13) ? '#F7E3C8' : undefined, bold: row === r};
					if (cc === 1) return kg;
					const v = result(row);
					if (!v) return '';
					return v === '#N/A' ? {v, align: 'right', bold: true, color: colors.bad, bg: RED_BG} : {v: Number(v), bold: true, color: colors.good, bg: GREEN_BG};
				}}
			/>
			<TabBar x={og.x} y={510} w={geoW(og)} names={TABS} active="Order" h={52} fs={30} />
			<SelBox g={og} c={2} r={r} handle={beat === 1} />
			<PricesTab
				g={pg}
				hotCol={part === 3 ? 1 : -1}
				look={(cc, row) => {
					if (match === row) return {bg: cc === 0 || active?.s?.carry || (active?.s?.x ?? 0) > cellBox(pg, 1, 2).x ? YEL : undefined, bold: true};
					if (part === 3 && cc === 1) return {bg: '#D9E6F5', bold: true};
					if (passed(row) && cc === 0) return {bg: RED_BG, color: colors.muted};
					return undefined;
				}}
			/>
			{part === 2 && f > c(0.44) ? <SelBox g={pg} c={0} r={2} c2={1} r2={6} color={WHERE} /> : null}
			{beat >= 2 ? [2, 3, 4, 5, 6].filter(passed).map((row) => <Badge key={row} x={pg.x - 26} y={cellBox(pg, 0, row).cy} ok={false} size={44} />) : null}
			{match ? <Badge x={pg.x - 30} y={cellBox(pg, 0, match).cy} ok size={52} /> : null}

			{/* middle column: what is happening */}
			{beat === 0 ? (
				<>
					<Curve x1={620} y1={300} x2={1060} y2={300} by={-90} p={appear(f, c(0.24), 24)} color={WHERE} w={8} o={0.35} />
					<Box x={640} y={360} w={390} h={86} fs={40} border={WHERE} scale={pop(f, fps, c(0.54))} o={f < c(0.73) ? 1 : 0.5}>📌 $ = pinned</Box>
					<Box x={640} y={460} w={390} h={86} fs={40} border={BLUE} scale={pop(f, fps, c(0.74))} o={f < c(0.92) ? 1 : 0.5}>column 2 = price</Box>
					<Box x={640} y={560} w={390} h={76} fs={40} border={topic.accent} scale={pop(f, fps, c(0.92))}>FALSE = exact</Box>
				</>
			) : null}
			{beat === 2 ? (
				<>
					<div style={{position: 'absolute', left: 610, top: 330, width: 450, textAlign: 'center', transform: `scale(${pop(f, fps, c(0.36))})`}}>
						<div style={{display: 'inline-block', background: RED_BG, border: `6px solid ${colors.bad}`, borderRadius: 24, color: colors.bad, fontFamily: mono, fontWeight: 700, fontSize: 100, lineHeight: 1.15, padding: '0 28px'}}>#N/A</div>
						<div style={{fontSize: 44, fontWeight: 800, marginTop: 6}}>Not Available</div>
					</div>
					<Box x={630} y={556} w={410} h={80} fs={38} border={colors.good} bg={GREEN_BG} scale={pop(f, fps, c(0.71))}>🙂 an honest answer</Box>
				</>
			) : null}
			{beat === 3 ? (
				<>
					<div style={{position: 'absolute', left: 604, top: 340, display: 'flex', gap: 8, opacity: f < c(0.78) ? 1 : 0}}>
						{['M', 'a', 'i', 'z', 'e'].map((ch, i) => {
							const miss = i === 4;
							return <div key={i} style={{width: 78, height: 104, borderRadius: 14, boxSizing: 'border-box', border: `5px ${miss ? 'dashed' : 'solid'} ${miss ? colors.bad : colors.ink}`, background: 'white', color: miss ? colors.bad : colors.ink, fontSize: 70, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop(f, fps, c([0.27, 0.3, 0.33, 0.35, 0.38][i]))})`}}>{miss ? '?' : ch}</div>;
						})}
					</div>
					<Box x={620} y={470} w={430} h={84} fs={42} border={colors.good} scale={pop(f, fps, c(0.61))} o={f < c(0.78) ? 1 : 0}>🔎 spelling?</Box>
					<div style={{position: 'absolute', left: 610, top: 330, width: 450, textAlign: 'center', opacity: appear(f, c(0.78))}}>
						<div style={{fontFamily: mono, fontSize: 76, fontWeight: 700, whiteSpace: 'pre', lineHeight: 1.3}}>"Maize<span style={{background: '#F5B7AE', borderRadius: 8}}> </span>"</div>
						<div style={{fontSize: 42, fontWeight: 800, color: colors.bad}}>↑ extra space ✗</div>
					</div>
				</>
			) : null}

			{active && active.s ? (
				<Token x={active.s.x} y={active.s.y} w={active.s.carry ? 150 : 240} color={active.s.carry ? (active.s.na ? colors.bad : BLUE) : WHAT} bg={active.s.carry && active.s.na ? RED_BG : 'white'}>
					{active.s.carry ? active.t.res : active.t.word}
				</Token>
			) : null}
			{beat === 0 && f > c(0.13) && f < c(0.2) ? <SelBox g={og} c={0} r={2} color={WHAT} /> : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* LazyClerk: no FALSE gives the wrong price                            */
/* ------------------------------------------------------------------ */

const LazyClerk: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = cues(beats, beat);
	const base = (end: FxPart[]): FxPart[] => ['=VLOOKUP(', ['"Cassava"', WHAT], ',', ['Prices!$A$2:$B$6', WHERE], ',', ['2', BLUE], ...end, ')'];
	const fall = ease(f, c(0.09), c(0.15));
	const row = (n: number) => cellBox(pg, 0, n).cy;
	const X = pg.x - 80;
	const p = glide(f, [[c(0.22), X, 40], [c(0.26), X, 40], [c(0.29), X, row(4)], [c(0.32), X, row(4)], [c(0.35), X, row(3)]]);
	const hop = f > c(0.26) && f < c(0.35) ? Math.abs(Math.sin(((f - c(0.26)) / (c(0.35) - c(0.26))) * Math.PI * 2)) * 24 : 0;
	const wrong = f > c(0.35);
	const right = f > c(0.62);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Box x={0} y={0} w={990} h={80} fs={38} border={f > c(0.09) ? colors.bad : colors.line} style={{justifyContent: 'flex-start', whiteSpace: 'pre', gap: 0}}>
				<Fx parts={base([]).slice(0, -1)} />
				<span style={{fontFamily: mono, display: 'inline-block', color: topic.accent, width: `${6 * (1 - fall)}ch`, transform: `translateY(${fall * 70}px) rotate(${fall * 20}deg)`, opacity: 1 - fall}}>,FALSE</span>
				<span style={{fontFamily: mono}}>)</span>
			</Box>
			<Box x={0} y={96} w={990} h={80} fs={38} border={colors.bad} o={appear(f, c(0.15))} style={{justifyContent: 'flex-start'}}>
				<Fx parts={base([',', ['TRUE', colors.bad, RED_BG]])} />
			</Box>
			<PricesTab
				g={pg}
				look={(cc, r) => {
					if (r === 3 && wrong) return {bg: '#F5B7AE', bold: true, color: colors.bad};
					if (r === 5 && right) return {bg: '#BFE3CD', bold: true, color: colors.good};
					if (r === 5 && f > c(0.23)) return {bg: '#F7E3C8', bold: true};
					return cc < 0 ? {} : undefined;
				}}
			/>
			<div style={{position: 'absolute', left: p.x - 60, top: p.y - 60 - hop, fontSize: 110, lineHeight: 1, opacity: appear(f, c(0.2))}}>🥱</div>
			<Box x={0} y={204} w={460} h={190} border={colors.bad} bg={RED_BG} scale={pop(f, fps, c(0.36))} style={{flexDirection: 'column', gap: 0}}>
				<div style={{fontSize: 38, color: colors.muted}}>Calc says</div>
				<div style={{fontSize: 104, lineHeight: 1.05, color: colors.bad}}>130</div>
			</Box>
			<Badge x={440} y={224} ok={false} size={84} scale={pop(f, fps, c(0.5))} />
			<div style={{position: 'absolute', left: 0, top: 402, width: 460, textAlign: 'center', fontSize: 40, fontWeight: 800, color: colors.bad, opacity: appear(f, c(0.51))}}>the beans price!</div>
			<Box x={510} y={204} w={420} h={190} border={colors.good} bg={GREEN_BG} scale={pop(f, fps, c(0.62))} style={{flexDirection: 'column', gap: 0}}>
				<div style={{fontSize: 38, color: colors.muted}}>Cassava is</div>
				<div style={{fontSize: 104, lineHeight: 1.05, color: colors.good}}>30</div>
			</Box>
			<div style={{position: 'absolute', left: 0, top: 462, width: 930, fontSize: 46, fontWeight: 800, textAlign: 'center', opacity: appear(f, c(0.71))}}>🤫 wrong price, no warning</div>
			<Box x={0} y={546} w={1050} h={84} fs={38} border={colors.good} scale={pop(f, fps, c(0.87))} style={{justifyContent: 'flex-start'}}>
				<Fx parts={base([',', ['FALSE', 'white', topic.accent]])} /> <span style={{color: colors.good}}>✓</span>
			</Box>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* IferrorCover: wrap the lookup, cover the #N/A                        */
/* ------------------------------------------------------------------ */

const orderPrice = (row: number): number | string => ({2: 45, 3: 130, 4: 150} as Record<number, number>)[row] ?? '#N/A';

const IferrorCover: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = cues(beats, beat);
	const wrap = ease(f, c(0.49), c(0.66));
	const cover = pop(f, fps, c(0.78));
	const g = {...og, cols: [230, 90, 230], y: 150};
	const c5 = cellBox(g, 2, 5);
	const covered = f > c(0.78);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Box x={4} y={4} w={1690} h={100} fs={48} border={wrap > 0.5 ? colors.good : colors.line} style={{fontFamily: mono, whiteSpace: 'pre', gap: 0}}>
				<span>=</span>
				<span style={{color: colors.good, display: 'inline-block', width: `${8 * wrap}ch`, opacity: wrap, overflow: 'hidden', verticalAlign: 'bottom'}}>IFERROR(</span>
				<span style={{background: wrap > 0.5 ? '#EFECE4' : undefined, borderRadius: 10}}>
					<Fx parts={['VLOOKUP(', ['A5', WHAT], ',', ['Prices!$A$2:$B$6', WHERE], ',', ['2', BLUE], ',FALSE)']} />
				</span>
				<span style={{color: colors.good, display: 'inline-block', width: `${15 * wrap}ch`, opacity: wrap, overflow: 'hidden', verticalAlign: 'bottom'}}>,"Not in list")</span>
			</Box>
			<Sheet
				g={g}
				cell={(cc, row): Cell => {
					if (row === 1) return ['Crop', 'Kg', 'Price'][cc];
					if (cc === 0) return {v: ORDER[row - 2][0], bold: row === 5};
					if (cc === 1) return ORDER[row - 2][1];
					const v = orderPrice(row);
					if (row === 5) return covered ? {v: 'Not in list', bold: true, color: colors.good, bg: GREEN_BG} : {v, align: 'right', bold: true, color: colors.bad, bg: RED_BG};
					return {v, bold: true};
				}}
			/>
			<TabBar x={g.x} y={530} w={geoW(g)} names={TABS} active="Order" h={52} fs={30} />
			<SelBox g={g} c={2} r={5} handle />
			<Curve x1={c5.r + 14} y1={c5.cy} x2={860} y2={370} by={-40} p={appear(f, 12, 14)} color={covered ? colors.good : colors.bad} />
			<div style={{position: 'absolute', left: 890, top: 200, width: 700, height: 330, borderRadius: 36, background: RED_BG, border: `8px solid ${colors.bad}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 190, fontWeight: 700, color: colors.bad, transform: `scale(${pop(f, fps, 14)})`}}>#N/A</div>
			{covered ? (
				<div style={{position: 'absolute', left: 878, top: 188 - (1 - cover) * 300, width: 724, height: 354, borderRadius: 40, background: colors.good, boxShadow: '0 14px 0 rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 116, fontWeight: 800, opacity: Math.min(1, cover * 1.6), transform: `rotate(${(1 - cover) * -10}deg)`}}>
					Not in list
				</div>
			) : null}
			<div style={{position: 'absolute', left: 890, top: 556, width: 700, textAlign: 'center', fontSize: 42, fontWeight: 800, color: colors.muted, opacity: interpolate(f, [c(0.49), c(0.55)], [0, 1], clamp)}}>If error → show this instead</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Answer to the Try-it: 12 kg of groundnuts                            */
/* ------------------------------------------------------------------ */

const OrderAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const c = cues(beats, beat);
	const topic = useTopic();
	const g = geo({x: 4, y: 20, cols: [246, 90, 214, 180], rows: 5, rowH: 74, fs: 40, headH: 42, barH: 72, gutter: 54});
	const second = f > c(0.41);
	const look: FxPart[] = ['=VLOOKUP(A4,Prices!$A$2:$B$6,2,FALSE)'];
	const mult: FxPart[] = ['=', ['B4', topic.accent], '*', ['C4', BLUE]];
	const p150 = f > c(0.26);
	const done = f > c(0.72);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Sheet
				g={g}
				addr={second ? 'D4' : 'C4'}
				barFs={33}
				formula={second ? <Fx parts={mult} chars={typed(f, c(0.41), 6, 3)} /> : <Fx parts={look} chars={typed(f, 6, 40, 0.8)} />}
				cell={(cc, r): Cell => {
					if (r === 1) return ['Crop', 'Kg', 'Price', 'Total'][cc];
					const on = r === 4;
					if (cc < 2) return {v: ORDER[r - 2][cc], bold: on, bg: on ? '#FDF5D8' : undefined};
					if (cc === 2) return r === 5 ? {v: 'Not in list', color: colors.muted} : on ? {v: p150 ? 150 : '', bold: true, bg: '#FDF5D8'} : orderPrice(r);
					return on && done ? {v: 1800, bold: true, color: colors.good, bg: GREEN_BG} : '';
				}}
			/>
			<TabBar x={g.x} y={504} w={geoW(g)} names={TABS} active="Order" h={56} fs={30} />
			<SelBox g={g} c={second ? 3 : 2} r={4} handle />
			{second ? (
				<>
					<SelBox g={g} c={1} r={4} color={topic.accent} />
					<SelBox g={g} c={2} r={4} color={BLUE} />
				</>
			) : null}
			<div style={{position: 'absolute', left: 860, top: 60, width: 800, fontSize: 64, fontWeight: 800}}>
				<div style={{opacity: appear(f, 6)}}>🥜 Groundnuts</div>
				<div style={{marginTop: 26, opacity: appear(f, c(0.24))}}>price: <span style={{color: BLUE}}>150</span> for 1 kg</div>
				<div style={{marginTop: 44, fontSize: 84, opacity: appear(f, c(0.43))}}><span style={{color: topic.accent}}>12</span> × <span style={{color: BLUE}}>150</span> = <span style={{color: colors.good, opacity: done ? 1 : 0}}>1800</span></div>
			</div>
			<Badge x={1540} y={440} ok size={110} scale={appear(f, c(0.8), 8)} />
		</div>
	);
};

export const visuals = {BoardFinger, FourSlots, LookupDemo, LazyClerk, IferrorCover, OrderAnswer};
