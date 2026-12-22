import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Btn, Cursor, Dialog, Mark, Menu, Ripple, UI, beatClock, glide, kf, menuRowY} from './1-13';
import {Arrow, CalcSheet, Chip, GOLDEN, PAPER, SHADOW, clamp, makeSteps, sheetGeom, typing} from './3-09';
import {CROP, SALES} from './3-11';
import type {Sale} from './3-11';

/*
 * Lesson 3.12 "Pivot tables".
 *   PivotGrid   a month × crop pivot table with your own cell contents
 *   Steps: Month, Layout, Slide, Totals, Refresh, Chart
 */

const MONTHS = ['2026-01', '2026-02', '2026-03'];
const CROPS: Sale['crop'][] = ['Beans', 'Maize', 'Tomatoes'];
const MTINT = ['#DCEBFA', '#E6F3DC', '#FBE6D2'];
/** Sum of a field for month m and crop c (index 3 = all). */
const sum = (m: number, c: number, field: 'total' | 'kg' = 'total') =>
	SALES.filter((v) => (m === 3 || v.date.startsWith(MONTHS[m])) && (c === 3 || v.crop === CROPS[c])).reduce((a, v) => a + v[field], 0);

/* ------------------------------------------------------------------ */
/* PivotGrid                                                           */
/* ------------------------------------------------------------------ */

type GridSize = {rowW: number; colW: number; totW: number; headH: number; rowH: number; totH: number; fs: number};
const pivotGeom = (z: GridSize) => ({
	x: (c: number) => z.rowW + c * z.colW,
	y: (r: number) => z.headH + r * z.rowH,
	w: z.rowW + 3 * z.colW + z.totW,
	h: z.headH + 3 * z.rowH + z.totH,
	cw: (c: number) => (c === 3 ? z.totW : z.colW),
	rh: (r: number) => (r === 3 ? z.totH : z.rowH),
});

export const PivotGrid: React.FC<{
	x: number;
	y: number;
	size: GridSize;
	value: (r: number, c: number) => React.ReactNode;
	bg?: (r: number, c: number) => string | undefined;
	totals?: number;
	grey?: number;
	emoji?: boolean;
	children?: React.ReactNode;
}> = ({x, y, size: z, value, bg, totals = 1, grey = 0, emoji = true, children}) => {
	const topic = useTopic();
	const g = pivotGeom(z);
	const box = (left: number, top: number, w: number, h: number, style: React.CSSProperties, child: React.ReactNode, key: string) => (
		<div key={key} style={{position: 'absolute', left, top, width: w, height: h, boxSizing: 'border-box', border: '2px solid #CFC7B5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: z.fs, fontWeight: 800, whiteSpace: 'nowrap', ...style}}>
			{child}
		</div>
	);
	const head = {background: topic.accent, color: 'white', fontSize: z.fs * 0.74};
	return (
		<div style={{position: 'absolute', left: x, top: y, width: g.w, height: g.h, filter: grey ? `grayscale(${grey})` : undefined}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: z.rowW + 3 * z.colW + totals * z.totW, height: z.headH + 3 * z.rowH + totals * z.totH, background: 'white', boxShadow: SHADOW, borderRadius: 8}} />
			{box(0, 0, z.rowW, z.headH, head, 'Month', 'm')}
			{CROPS.map((c, i) => box(g.x(i), 0, z.colW, z.headH, head, `${emoji ? CROP[c].emoji + ' ' : ''}${c}`, c))}
			{MONTHS.map((m, i) => box(0, g.y(i), z.rowW, z.rowH, {background: MTINT[i], fontSize: z.fs * 0.86}, m, m))}
			{totals > 0 ? (
				<div style={{opacity: totals}}>
					{box(g.x(3), 0, z.totW, z.headH, {...head, background: '#125C58'}, 'Total', 't1')}
					{box(0, g.y(3), z.rowW, z.totH, {...head, background: '#125C58'}, 'Total', 't2')}
				</div>
			) : null}
			{[0, 1, 2, 3].map((r) =>
				[0, 1, 2, 3].map((c) => {
					const tot = r === 3 || c === 3;
					if (tot && totals <= 0) return null;
					return box(g.x(c), g.y(r), g.cw(c), g.rh(r), {background: bg?.(r, c) ?? (tot ? '#EAF5F3' : 'white'), color: BLUE, opacity: tot ? totals : 1}, value(r, c), `${r}${c}`);
				}),
			)}
			{children}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Hook: hand-drawn tally sheet                                        */
/* ------------------------------------------------------------------ */

const TallySheet: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = (p: number) => 20 + p * (beats[0].dur - 65);
	const X = 130;
	const Y = 84;
	const CW = 196;
	const RH = 112;
	const pen = '#2B4A8B';
	const line = (x1: number, y1: number, x2: number, y2: number, at: number, k: string) => {
		const p = interpolate(f, [at, at + 12], [0, 1], clamp);
		return <path key={k} d={`M ${x1} ${y1} Q ${(x1 + x2) / 2 + 3} ${(y1 + y2) / 2 - 4} ${x1 + (x2 - x1) * p} ${y1 + (y2 - y1) * p}`} stroke={pen} strokeWidth={5} fill="none" strokeLinecap="round" opacity={p > 0 ? 1 : 0} />;
	};
	let n = 0;
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: 740, height: 440, background: PAPER, border: '4px solid #D8CBA6', borderRadius: 16, boxShadow: SHADOW, transform: `rotate(-1.2deg) scale(${pop(f, fps, 2)})`}}>
			<svg width={740} height={440} style={{position: 'absolute', left: 0, top: 0}}>
				{[0, 1, 2, 3].map((i) => line(X + i * CW, 16, X + i * CW + (i % 2 ? 3 : -2), Y + 3 * RH + 4, 10 + i * 4, `v${i}`))}
				{[0, 1, 2, 3].map((i) => line(12, Y + i * RH, X + 3 * CW + 4, Y + i * RH + (i % 2 ? -3 : 2), 14 + i * 4, `h${i}`))}
				{MONTHS.map((m, r) =>
					CROPS.map((c, k) =>
						SALES.filter((v) => v.date.startsWith(m) && v.crop === c).map((_, j) => {
							const at = t(0.66) + n++ * 4;
							const x = X + k * CW + 24 + j * 22;
							return line(x + 5, Y + r * RH + 34, x, Y + r * RH + 82, at, `${r}${k}${j}`);
						}),
					),
				)}
			</svg>
			{['Jan', 'Feb', 'Mar'].map((m, i) => (
				<div key={m} style={{position: 'absolute', left: 26, top: Y + i * RH + 28, fontSize: 46, fontStyle: 'italic', fontWeight: 700, color: pen, opacity: appear(f, t(0.38) + i * 7)}}>{m}</div>
			))}
			{CROPS.map((c, i) => (
				<div key={c} style={{position: 'absolute', left: X + i * CW, width: CW, textAlign: 'center', top: 24, fontSize: 38, fontStyle: 'italic', fontWeight: 700, color: pen, opacity: appear(f, t(0.55) + i * 7)}}>{c}</div>
			))}
			{MONTHS.map((_, r) =>
				CROPS.map((_c, k) => (
					<div key={`${r}${k}`} style={{position: 'absolute', left: X + k * CW, width: CW - 16, textAlign: 'right', top: Y + r * RH + 30, fontSize: 42, fontStyle: 'italic', fontWeight: 700, color: colors.bad, opacity: appear(f, t(0.82) + (r * 3 + k) * 2)}}>{sum(r, k)}</div>
				)),
			)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 1: the Month helper column                                     */
/* ------------------------------------------------------------------ */

const Month: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const cols = [{n: 'A', w: 180}, {n: 'B', w: 160}, {n: '…', w: 50}, {n: 'E', w: 110}, {n: 'H', w: 200}];
	const rh = 38;
	const g = sheetGeom(cols, rh);
	const filled = f < t(0.66) ? (f > t(0.62) ? 1 : 0) : 1 + Math.floor(interpolate(f, [t(0.7), t(0.88)], [0, 11.01], clamp));
	const drop = kf(f, [[t(0.5), 0], [t(0.6), 1]]);
	const parts: [string, string, number][] = [['2026', 'yyyy', 280], ['-', '-', 60], ['01', 'mm', 160], ['-05', 'dd', 200]];
	let x = 860;
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={0}
				y={0}
				cols={cols}
				rows={13}
				rh={rh}
				fs={29}
				at="H2"
				formula={typing(f, t(0.16), t(0.42), '=TEXT(A2,"yyyy-mm")')}
				sel={filled > 1 ? [4, 2, 4, 1 + filled] : [4, 2, 4, 2]}
				cell={(c, r) => {
					if (c === 2) return {bg: '#EFEEEC'};
					if (r === 1) return {t: ['Date', 'Crop', '', 'Total', f > 6 ? 'Month' : ''][c], bold: true, bg: c === 4 ? GOLDEN : undefined};
					const v = SALES[r - 2];
					const m = MONTHS.indexOf(v.date.slice(0, 7));
					if (c === 0) return {t: v.date, num: true, bg: r === 2 && f > t(0.2) && f < t(0.6) ? '#D3EEEB' : undefined};
					if (c === 1) return {t: v.crop};
					if (c === 3) return {t: v.total, num: true};
					return r - 1 <= filled ? {t: v.date.slice(0, 7), bold: true, bg: MTINT[m]} : {};
				}}
			/>
			{/* the pattern */}
			<div style={{position: 'absolute', left: 860, top: 10, fontSize: 44, fontWeight: 700, color: colors.muted, opacity: appear(f, t(0.2))}}>The date in A2</div>
			{parts.map(([big, pat, w], i) => {
				const left = x;
				x += w;
				const last = i === 3;
				const dash = i === 1;
				return (
					<React.Fragment key={i}>
						<div style={{position: 'absolute', left, top: 90 + (last ? drop * drop * 260 : 0), width: w, textAlign: 'center', fontSize: 130, fontWeight: 800, color: last ? colors.muted : BLUE, opacity: appear(f, t(0.22)) * (last ? 1 - drop : 1), transform: last ? `rotate(${drop * 30}deg)` : undefined}}>{big}</div>
						{!last ? (
							<div style={{position: 'absolute', left: left + 6, top: 290, width: w - 12, textAlign: 'center', fontFamily: mono, fontSize: 84, fontWeight: 700, background: dash ? undefined : GOLDEN, borderRadius: 18, opacity: appear(f, t(0.36 + i * 0.07))}}>{pat}</div>
						) : null}
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: 860, top: 440, display: 'flex', gap: 20}}>
				{['January', 'February', 'March'].map((m, i) => (
					<div key={m} style={{background: MTINT[i], borderRadius: 18, padding: '14px 24px', textAlign: 'center', fontSize: 36, fontWeight: 700, width: 226, boxSizing: 'border-box', transform: `scale(${pop(f, fps, t(0.7) + i * 12)})`}}>
						{m}
						<div style={{fontSize: 48, fontWeight: 800, color: BLUE}}>{MONTHS[i]}</div>
					</div>
				))}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 2: Insert > Pivot Table, and the layout dialog                 */
/* ------------------------------------------------------------------ */

const IMENU = ['Image...', 'Chart...', 'Sparkline...', 'Pivot Table...', '-', 'Function...'];
const FIELDS = ['Date', 'Crop', 'Kg', 'Price', 'Total', 'Buyer', 'Paid', 'Month'];

const Layout: Visual = ({beat, beatFrame: f, beats}) => {
	const t = beatClock(beats, beat);
	const cols = [150, 126, 48, 72, 74, 184, 64, 120].map((w, i) => ({n: 'ABCDEFGH'[i], w}));
	const rh = 34;
	const g = sheetGeom(cols, rh, true);
	const selRow = Math.floor(interpolate(f, [6, t(0.14)], [1, 13.01], clamp));
	const mOpen = t(0.18);
	const mClick = t(0.25);
	const ok = t(0.35);
	const mx = g.menuX('Insert');
	const DX = 660;
	const DY = 0;
	const top = 42;
	// available field button centres (dialog body coordinates)
	const AV = (i: number) => ({x: 850, y: 78 + 24 + i * 58});
	const drops = [
		{name: 'Month', a: t(0.44), b: t(0.55), to: {x: 170, y: 400}, zone: 'Row Fields'},
		{name: 'Crop', a: t(0.61), b: t(0.71), to: {x: 500, y: 130}, zone: 'Column Fields'},
		{name: 'Total', a: t(0.78), b: t(0.9), to: {x: 500, y: 400}, zone: 'Data Fields'},
	];
	const pts: [number, number, number][] = [
		[0, 200, 200],
		[t(0.14), 700, 560],
		[mOpen - 2, mx + 34, 62],
		[mClick - 2, mx + 120, g.menuY + menuRowY(IMENU, 3)],
		[ok - 2, 640, 408],
	];
	drops.forEach((d) => {
		const s = AV(FIELDS.indexOf(d.name));
		pts.push([d.a, DX + s.x, DY + top + s.y], [d.b, DX + d.to.x, DY + top + d.to.y], [d.b + 5, DX + d.to.x, DY + top + d.to.y]);
	});
	const cur = glide(f, pts);
	const zones: [string, number, number][] = [['Filters', 20, 30], ['Column Fields', 350, 30], ['Row Fields', 20, 300], ['Data Fields', 350, 300]];
	const button = (label: string, x: number, y: number, hot: boolean, o = 1, w = 230) => (
		<div style={{position: 'absolute', left: x - w / 2, top: y - 24, width: w, height: 48, lineHeight: '44px', boxSizing: 'border-box', textAlign: 'center', borderRadius: 8, border: `2px solid ${hot ? '#125C58' : '#B9B4AC'}`, background: hot ? '#1B7F79' : 'white', color: hot ? 'white' : '#222', fontSize: 32, fontWeight: 700, opacity: o, zIndex: hot ? 5 : 1}}>{label}</div>
	);
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={0}
				y={0}
				cols={cols}
				rows={13}
				rh={rh}
				fs={25}
				menus
				menuHot={f > mOpen && f < mClick + 6 ? 'Insert' : undefined}
				at="A1"
				formula="Date"
				sel={[0, 1, 7, selRow]}
				cell={(c, r) => {
					if (r === 1) return {t: FIELDS[c], bold: true, s: {padding: '0 6px'}};
					const v = SALES[r - 2];
					return {t: [v.date, v.crop, v.kg, v.price, v.total, v.buyer, v.paid, v.date.slice(0, 7)][c], num: c === 0 || (c > 1 && c < 5)};
				}}
			/>
			<Chip x={940} y={300} bg={GOLDEN} size={44} o={appear(f, t(0.08)) * (1 - appear(f, mOpen, 8))}>
				A1:H13
			</Chip>
			{f > mOpen && f < mClick + 6 ? <Menu x={mx} y={g.menuY} items={IMENU} active={f > (mOpen + mClick) / 2 ? 3 : -1} w={300} /> : null}
			{f > mClick + 4 && f < ok + 12 ? (
				<Dialog x={250} y={170} w={520} h={280} title="Select Source" opacity={Math.min(appear(f, mClick + 4, 7), 1 - appear(f, ok + 3, 8))}>
					<div style={{position: 'absolute', left: 40, top: 40, display: 'flex', alignItems: 'center', gap: 16, fontSize: 36, fontWeight: 700}}>
						<div style={{width: 32, height: 32, borderRadius: 16, border: '3px solid #3584E4', display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>
							<div style={{width: 16, height: 16, borderRadius: 8, background: '#3584E4'}} />
						</div>
						Current selection
					</div>
					<div style={{position: 'absolute', right: 30, bottom: 26}}>
						<Btn label="OK" primary w={200} hot={appear(f, ok - 8, 8)} />
					</div>
				</Dialog>
			) : null}
			{f > ok + 8 ? (
				<Dialog x={DX} y={DY} w={1030} h={624} title="Pivot Table Layout" opacity={appear(f, ok + 8, 8)}>
					{zones.map(([n, x, y]) => {
						const d = drops.find((q) => q.zone === n);
						const active = d && f > d.a && f < d.b + 14;
						return (
							<React.Fragment key={n}>
								<div style={{position: 'absolute', left: x, top: y - 14, fontSize: 32, fontWeight: 700, color: active ? '#1B7F79' : '#222'}}>{n}</div>
								<div style={{position: 'absolute', left: x, top: y + 32, width: 300, height: 200, boxSizing: 'border-box', background: active ? '#E2F4F1' : 'white', border: `${active ? 5 : 2}px solid ${active ? '#1B7F79' : '#C6C1BA'}`, borderRadius: 6}} />
							</React.Fragment>
						);
					})}
					<div style={{position: 'absolute', left: 690, top: 16, fontSize: 32, fontWeight: 700}}>Available Fields</div>
					<div style={{position: 'absolute', left: 690, top: 62, width: 320, height: 490, boxSizing: 'border-box', background: 'white', border: '2px solid #C6C1BA', borderRadius: 6}} />
					{FIELDS.map((n, i) => {
						const p = AV(i);
						return <React.Fragment key={n}>{button(n, p.x, p.y, false, drops.some((d) => d.name === n && f > d.a) ? 0.35 : 1)}</React.Fragment>;
					})}
					{drops.map((d) => {
						if (f < d.a) return null;
						const landed = f >= d.b + 4;
						const at = landed ? d.to : {x: cur.x - DX, y: cur.y - DY - top};
						return <React.Fragment key={d.name}>{button(landed && d.name === 'Total' ? 'Sum - Total' : d.name, at.x, at.y, true)}</React.Fragment>;
					})}
				</Dialog>
			) : null}
			<Cursor x={cur.x} y={cur.y} />
			<Ripple x={mx + 34} y={62} f={f} at={mOpen} />
			<Ripple x={mx + 120} y={g.menuY + menuRowY(IMENU, 3)} f={f} at={mClick} />
			<Ripple x={640} y={408} f={f} at={ok} />
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 3: each sale slides into its box                               */
/* ------------------------------------------------------------------ */

const BIG: GridSize = {rowW: 190, colW: 270, totW: 210, headH: 74, rowH: 134, totH: 100, fs: 50};
const GX = 500;

const SaleCard: React.FC<{v: Sale; x: number; y: number; hot?: boolean; short?: number}> = ({v, x, y, hot, short = 0}) => (
	<div style={{position: 'absolute', left: x, top: y, width: 400 - short * 200, height: 46, lineHeight: '40px', boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${CROP[v.crop].edge}`, background: CROP[v.crop].bg, fontSize: 32, fontWeight: 800, display: 'flex', overflow: 'hidden', whiteSpace: 'nowrap', padding: '0 14px', justifyContent: 'space-between', zIndex: 20, boxShadow: hot ? '0 0 0 6px rgba(242,183,5,0.6)' : undefined}}>
		{short < 0.5 ? <span style={{color: colors.muted}}>{v.date.slice(0, 7)}</span> : null}
		<span>{CROP[v.crop].emoji}</span>
		<span style={{color: BLUE}}>{v.total}</span>
	</div>
);

const slot = (i: number) => {
	const v = SALES[i];
	const r = MONTHS.indexOf(v.date.slice(0, 7));
	const c = CROPS.indexOf(v.crop);
	const mates = SALES.map((w, k) => ({w, k})).filter(({w}) => w.crop === v.crop && w.date.slice(0, 7) === v.date.slice(0, 7));
	const n = mates.findIndex((q) => q.k === i);
	const g = pivotGeom(BIG);
	const y0 = g.y(r) + (BIG.rowH - mates.length * 46 - (mates.length - 1) * 8) / 2;
	return {x: GX + g.x(c) + 35, y: y0 + n * 54, r, c};
};

const Slide: Visual = ({beat, beatFrame: f, beats}) => {
	const t = beatClock(beats, beat);
	// the two January maize sales go last, as they are named
	const others = SALES.map((_, i) => i).filter((i) => i !== 0 && i !== 2);
	const start = (i: number) => (i === 0 ? t(0.7) - 26 : i === 2 ? t(0.84) - 26 : t(0.06) + others.indexOf(i) * ((t(0.38) - t(0.06)) / 9));
	const hot = f > t(0.45);
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<PivotGrid x={GX} y={6} size={BIG} totals={0} value={() => ''} bg={(r, c) => (r === 0 && c === 1 && hot ? GOLDEN : undefined)} />
			{SALES.map((v, i) => {
				const a = start(i);
				const p = kf(f, [[a, 0], [a + 26, 1]]);
				const to = slot(i);
				return <SaleCard key={i} v={v} x={interpolate(p, [0, 1], [10, to.x])} y={interpolate(p, [0, 1], [6 + i * 51, to.y + 6]) - Math.sin(p * Math.PI) * 30} short={p} hot={(i === 0 || i === 2) && hot && p < 1} />;
			})}
			{hot ? (
				<div style={{position: 'absolute', left: GX + 190 + 270 - 5, top: 6 + 74 - 5, width: 280, height: 144, border: '7px solid #D9730D', borderRadius: 10, boxSizing: 'border-box', zIndex: 25, opacity: appear(f, t(0.45))}} />
			) : null}
			<div style={{position: 'absolute', left: GX, width: 1000, top: 520, textAlign: 'center', fontSize: 50, fontWeight: 800, opacity: appear(f, t(0.48))}}>
				January 🌽 = <span style={{color: BLUE, opacity: appear(f, t(0.7))}}>2000</span> <span style={{color: BLUE, opacity: appear(f, t(0.84))}}>+ 1200</span>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 4: totals                                                      */
/* ------------------------------------------------------------------ */

const Totals: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const melt = interpolate(f, [4, 24], [0, 1], clamp);
	const up = (at: number, len: number, v: number) => Math.round((interpolate(f, [at, at + len], [0, 1], clamp) * v) / 10) * 10;
	const march = f > t(0.12);
	const feb = f > t(0.3);
	const grand = f > t(0.5);
	const X = 540;
	const same = pop(f, fps, t(0.74));
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<PivotGrid
				x={X}
				y={6}
				size={{...BIG, colW: 250, totW: 210}}
				totals={appear(f, 14)}
				value={(r, c) => {
					const v = sum(r, c);
					if (r === 3 && c === 3) return <span style={{fontSize: grand ? 62 : 50}}>{grand ? up(t(0.5), 30, v) : ''}</span>;
					return <span style={{opacity: melt}}>{up(8 + r * 3, 26, v)}</span>;
				}}
				bg={(r, c) => (r === 3 && c === 3 && grand ? '#CDEBD8' : r === 2 && c === 3 && march ? GOLDEN : r === 1 && c === 1 && feb ? GOLDEN : undefined)}
			/>
			{/* cards melting into the totals */}
			{melt < 1
				? SALES.map((v, i) => {
						const q = slot(i);
						return (
							<div key={i} style={{opacity: 1 - melt}}>
								<SaleCard v={v} x={q.x + (X - GX) * melt - 20 * q.c * melt} y={q.y + 6} short={1} />
							</div>
						);
					})
				: null}
			<Chip x={0} y={330} bg={GOLDEN} size={42} o={appear(f, t(0.12)) * (grand ? 0.5 : 1)}>
				Most: March 8050
			</Chip>
			<Arrow x1={440} y1={368} x2={X + 6} y2={400} p={march && !feb ? appear(f, t(0.13)) : 0} color="#D9730D" />
			<Chip x={0} y={220} bg={GOLDEN} size={42} o={appear(f, t(0.3)) * (grand ? 0.5 : 1)}>
				Feb 🌽 4500
			</Chip>
			<Arrow x1={330} y1={258} x2={X + 6} y2={284} p={feb && !grand ? appear(f, t(0.31)) : 0} color="#D9730D" />
			<div style={{position: 'absolute', left: 0, top: 440, width: 470, background: 'white', border: `6px solid ${colors.good}`, borderRadius: 24, padding: '16px 0', textAlign: 'center', transform: `scale(${same})`, boxSizing: 'border-box'}}>
				<div style={{fontFamily: mono, fontSize: 48, fontWeight: 700}}>=SUM(E2:E13)</div>
				<div style={{fontSize: 68, fontWeight: 800, color: BLUE}}>
					21500 <span style={{color: colors.good}}>✓</span>
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, top: 40, width: 470, fontSize: 52, fontWeight: 800, color: colors.good, textAlign: 'center', lineHeight: 1.25, opacity: appear(f, t(0.9))}}>
				Always check
				<br />
				the grand total
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 5: refresh                                                     */
/* ------------------------------------------------------------------ */

const PMENU = ['Edit Layout...', 'Refresh', 'Filter...', 'Delete'];

const Refresh: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const cols = [{n: 'B', w: 130}, {n: 'C', w: 80}, {n: 'D', w: 110}, {n: 'E', w: 130}];
	const g = sheetGeom(cols, 60);
	const change = t(0.5);
	const changed = f > change;
	const rc = t(0.66);
	const click = t(0.84);
	const fresh = f > click + 4;
	const Z: GridSize = {rowW: 170, colW: 220, totW: 190, headH: 70, rowH: 104, totH: 96, fs: 46};
	const PX = 670;
	const PY = 0;
	const pg = pivotGeom(Z);
	const old = changed && !fresh;
	const extra = (r: number, c: number) => (fresh && (r === 0 || r === 3) && (c === 1 || c === 3) ? 500 : 0);
	const mx = PX + 420;
	const my = PY + 250;
	const cur = glide(f, [[0, 300, 540], [change - 14, g.x(2) + 70, g.cy(2) + 10], [change + 8, g.x(2) + 70, g.cy(2) + 10], [rc - 2, mx, my], [click - 4, mx + 110, my + 1.5 * menuRowY(PMENU, 1)], [click + 30, mx + 330, my + 160]]);
	const link = appear(f, t(0.04), 24) * (1 - appear(f, t(0.44), 10));
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={0}
				y={0}
				cols={cols}
				rows={3}
				rh={60}
				fs={36}
				title="Sales"
				at="D2"
				formula={changed ? '50' : '40'}
				sel={f > change - 14 ? [2, 2, 2, 2] : null}
				cell={(c, r) => {
					if (r === 1) return {t: ['Crop', 'Kg', 'Price', 'Total'][c], bold: true};
					const v = SALES[r - 2];
					if (r === 2 && c === 2) return {t: <span style={{display: 'inline-block', transform: `scale(${changed ? pop(f, fps, change) : 1})`}}>{changed ? 50 : 40}</span>, num: true, bold: changed, bg: changed ? GOLDEN : undefined};
					if (r === 2 && c === 3) return {t: changed ? 2500 : 2000, num: true, bold: changed, bg: changed ? GOLDEN : undefined};
					return {t: [v.crop, v.kg, v.price, v.total][c], num: c > 0};
				}}
			/>
			<PivotGrid
				x={PX}
				y={PY}
				size={Z}
				grey={old ? 0.9 : 0}
				value={(r, c) => {
					const e = extra(r, c);
					return <span style={{display: 'inline-block', color: e ? colors.good : undefined, transform: `scale(${e ? pop(f, fps, click + 4) : 1})`}}>{sum(r, c) + e}</span>;
				}}
				bg={(r, c) => (extra(r, c) ? '#CDEBD8' : old && r === 0 && c === 1 ? '#FBDAD6' : undefined)}
			/>
			{/* no automatic link */}
			<Arrow x1={g.w + 10} y1={420} x2={PX - 14} y2={420} p={link} color={colors.muted} w={12} />
			{f < t(0.5) ? <Mark x={(g.w + PX) / 2 - 4} y={420} ok={false} size={96} s={pop(f, fps, t(0.14)) * (1 - appear(f, t(0.44), 10))} /> : null}
			<div style={{position: 'absolute', left: 0, top: 380, width: g.w, textAlign: 'center', fontSize: 46, fontWeight: 800, lineHeight: 1.25}}>
				{!changed ? (
					<span style={{opacity: appear(f, t(0.12))}}>
						No update
						<br />
						by itself
					</span>
				) : (
					<span style={{opacity: appear(f, change + 8)}}>
						50 kg × 50
						<br />
						<span style={{color: BLUE}}>= 2500</span>
					</span>
				)}
			</div>
			<Chip x={PX + 150} y={PY + pg.h + 34} size={46} bg="#E3E0D8" o={old ? appear(f, change + 14) : 0}>
				⏳ Pivot: still the old totals
			</Chip>
			<Chip x={PX + 150} y={PY + pg.h + 34} size={46} bg="#CDEBD8" o={fresh ? appear(f, click + 14) : 0}>
				✓ January 🌽 is now 3700
			</Chip>
			{f > rc && f < click + 8 ? <div style={{position: 'absolute', left: mx, top: my, transform: 'scale(1.5)', transformOrigin: '0 0', zIndex: 40, fontFamily: UI}}><Menu x={0} y={0} items={PMENU} active={f > (rc + click) / 2 ? 1 : -1} w={230} /></div> : null}
			{f > change - 40 && f < click + 40 ? <Cursor x={cur.x} y={cur.y} /> : null}
			<Ripple x={g.x(2) + 70} y={g.cy(2) + 10} f={f} at={change - 12} />
			<Ripple x={mx} y={my} f={f} at={rc} />
			<Ripple x={mx + 110} y={my + 1.5 * menuRowY(PMENU, 1)} f={f} at={click} />
			<Chip x={mx + 20} y={my - 76} size={36} bg={colors.ink} color="white" o={f > rc && f < click ? 1 : 0}>
				right-click
			</Chip>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 6: crop totals rise into bars                                  */
/* ------------------------------------------------------------------ */

const Chart: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const Z: GridSize = {rowW: 140, colW: 160, totW: 130, headH: 60, rowH: 72, totH: 80, fs: 34};
	const g = pivotGeom(Z);
	const BX = 890;
	const base = 520;
	const px = (v: number) => (v / 10000) * 440;
	const win = f > t(0.8);
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<PivotGrid x={0} y={90} size={Z} emoji={false} value={(r, c) => sum(r, c)} bg={(r, c) => (r === 3 && c < 3 && f > t(0.06) ? GOLDEN : undefined)}>
				<div style={{position: 'absolute', left: g.x(0) - 3, top: g.y(3) - 3, width: (3 * Z.colW + 6) * appear(f, t(0.06), 18), height: Z.totH + 6, border: '6px solid #1E6FD9', boxSizing: 'border-box', opacity: f > t(0.06) ? 1 : 0}} />
			</PivotGrid>
			<div style={{position: 'absolute', left: 0, top: 24, fontSize: 34, fontWeight: 700, color: colors.muted}}>Price back to 40, and Refresh ✓</div>
			{/* chart frame */}
			<div style={{position: 'absolute', left: BX - 110, top: 0, width: 910, height: 610, background: 'white', borderRadius: 20, border: '3px solid #CFC7B5', boxShadow: SHADOW, boxSizing: 'border-box', opacity: appear(f, t(0.24))}} />
			<div style={{opacity: appear(f, t(0.28))}}>
				{[0, 2500, 5000, 7500, 10000].map((v) => (
					<React.Fragment key={v}>
						<div style={{position: 'absolute', left: BX, top: base - px(v), width: 790, height: v ? 2 : 5, background: v ? '#E4DCCB' : colors.ink}} />
						<div style={{position: 'absolute', left: BX - 110, width: 96, textAlign: 'right', top: base - px(v) - 20, fontSize: 30, color: colors.muted}}>{v}</div>
					</React.Fragment>
				))}
			</div>
			{CROPS.map((c, i) => {
				const v = sum(3, i);
				const a = t(0.36) + i * 7;
				const p = kf(f, [[a, 0], [a + 34, 1]]);
				const x = BX + 50 + i * 250;
				const h = px(v) * p;
				const mv = kf(f, [[t(0.26) + i * 5, 0], [a + 6, 1]]);
				return (
					<React.Fragment key={c}>
						<div style={{position: 'absolute', left: x, top: base - h, width: 180, height: h, background: 'white'}} />
						<div style={{position: 'absolute', left: x, top: base - h, width: 180, height: h, background: CROP[c].edge, borderRadius: '10px 10px 0 0', opacity: win && i !== 1 ? 0.45 : 1}} />
						<div style={{position: 'absolute', left: x - 40, width: 260, whiteSpace: 'nowrap', textAlign: 'center', top: base + 14, fontSize: 38, fontWeight: 800, opacity: appear(f, t(0.3) + i * 5)}}>
							{CROP[c].emoji} {c}
						</div>
						{mv > 0 && p < 0.02 ? (
							<div style={{position: 'absolute', left: interpolate(mv, [0, 1], [g.x(i) + 30, x + 30]), top: interpolate(mv, [0, 1], [90 + g.y(3) + 16, base - 60]), fontSize: 44, fontWeight: 800, color: BLUE, zIndex: 30}}>{v}</div>
						) : null}
						{p >= 0.02 ? <div style={{position: 'absolute', left: x - 30, width: 240, textAlign: 'center', top: base - h - 60, fontSize: 46, fontWeight: 800, color: BLUE}}>{Math.round((v * p) / 10) * 10}</div> : null}
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: BX + 50 + 250 + 164, top: 26, fontSize: 90, zIndex: 31, transform: `scale(${pop(f, fps, t(0.82))})`}}>🏆</div>
			{/* the meeting */}
			<div style={{position: 'absolute', left: 60, top: 500, display: 'flex', gap: 16, fontSize: 100}}>
				{['👩🏾', '👨🏿', '👵🏾', '👨🏾‍🌾', '👩🏿'].map((e, i) => (
					<span key={i} style={{transform: `translateY(${win ? -Math.abs(Math.sin((f - t(0.8)) / 6 + i)) * 12 : 0}px) scale(${pop(f, fps, t(0.5) + i * 4)})`, color: topic.accent}}>{e}</span>
				))}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Try and quiz pictures                                               */
/* ------------------------------------------------------------------ */

/** Try-it: the Kg pivot, with two boxes to find. */
const KgPivot: Visual = ({beatFrame: f, beats, secs = 10}) => {
	const {fps} = useVideoConfig();
	const end = beats[0].dur - 35 - (secs as number) * 30;
	const jan = end - 150;
	const grand = end - 90;
	return (
		<PivotGrid
			x={0}
			y={0}
			size={{rowW: 150, colW: 190, totW: 160, headH: 54, rowH: 56, totH: 60, fs: 36}}
			value={(r, c) => {
				const at = r === 0 && c === 1 ? jan : r === 3 && c === 3 ? grand : undefined;
				if (at === undefined) return '';
				const on = f > at;
				return <span style={{display: 'inline-block', color: on ? colors.good : '#B5AE9F', transform: `scale(${on ? pop(f, fps, at) : 1})`}}>{on ? sum(r, c, 'kg') : '?'}</span>;
			}}
			bg={(r, c) => ((r === 0 && c === 1) || (r === 3 && c === 3) ? GOLDEN : undefined)}
		/>
	);
};

/** Quiz: sheet says 2500, pivot still says 3200 until the answer. */
const QuizOld: Visual = ({beatFrame: f, beats, back = 110}) => {
	const {fps} = useVideoConfig();
	const at = beats[0].dur - (back as number);
	const on = f > at;
	const card = (x: number, w: number, head: string, body: React.ReactNode, tone: string, a: number) => (
		<div style={{position: 'absolute', left: x, top: 14, width: w, height: 190, background: 'white', border: `5px solid ${tone}`, borderRadius: 22, textAlign: 'center', boxSizing: 'border-box', transform: `scale(${pop(f, fps, a)})`}}>
			<div style={{fontSize: 36, fontWeight: 700, color: colors.muted, marginTop: 20}}>{head}</div>
			<div style={{fontSize: 66, fontWeight: 800, color: BLUE, marginTop: 6}}>{body}</div>
		</div>
	);
	return (
		<div style={{position: 'absolute', inset: 0}}>
			{card(0, 560, 'Sales: maize price', '40 → 50', '#D99A00', 20)}
			<Arrow x1={590} y1={108} x2={740} y2={108} p={on ? appear(f, at) : 0} color={colors.good} w={14} />
			{!on ? <div style={{position: 'absolute', left: 610, top: 50, fontSize: 90, fontWeight: 800, color: '#B5AE9F', width: 110, textAlign: 'center'}}>?</div> : null}
			{card(770, 560, 'Pivot: January maize', on ? <span style={{color: colors.good}}>3700 ✓</span> : <span style={{color: colors.muted}}>3200 (old)</span>, on ? colors.good : '#B9B0A0', 34)}
		</div>
	);
};

export const visuals = {TallySheet, Steps: makeSteps({Month, Layout, Slide, Totals, Refresh, Chart}), KgPivot, QuizOld};
