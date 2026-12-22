import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Btn, Cursor, Dialog, Menu, Ripple, beatClock, glide, kf, menuRowY} from './1-13';
import {Arrow, CalcSheet, Chip, GOLDEN, PAPER, SHADOW, clamp, makeSteps, sheetGeom, typing} from './3-09';

/*
 * Lesson 3.11 "Live lists: UNIQUE, SORT, FILTER", plus the market sales data
 * (SALES, CROP) used by 3.12.
 */

export type Sale = {date: string; crop: 'Maize' | 'Beans' | 'Tomatoes'; kg: number; price: number; total: number; buyer: string; paid: 'Yes' | 'No'};
const s = (date: string, crop: Sale['crop'], kg: number, price: number, buyer: string, paid: Sale['paid']): Sale => ({date, crop, kg, price, total: kg * price, buyer, paid});
/** Rows 2-13 of the Sales sheet. */
export const SALES: Sale[] = [
	s('2026-01-05', 'Maize', 50, 40, 'Hillside School', 'Yes'),
	s('2026-01-12', 'Beans', 20, 120, "Rose's Shop", 'Yes'),
	s('2026-01-19', 'Maize', 30, 40, 'Town Trader', 'No'),
	s('2026-01-26', 'Tomatoes', 15, 60, "Rose's Shop", 'Yes'),
	s('2026-02-02', 'Maize', 40, 45, 'Hillside School', 'Yes'),
	s('2026-02-09', 'Beans', 10, 120, 'Town Trader', 'Yes'),
	s('2026-02-16', 'Tomatoes', 25, 50, "Rose's Shop", 'No'),
	s('2026-02-23', 'Maize', 60, 45, 'Town Trader', 'Yes'),
	s('2026-03-02', 'Beans', 15, 130, 'Hillside School', 'Yes'),
	s('2026-03-09', 'Tomatoes', 20, 55, "Rose's Shop", 'Yes'),
	s('2026-03-16', 'Maize', 35, 50, 'Town Trader', 'No'),
	s('2026-03-23', 'Beans', 25, 130, "Rose's Shop", 'Yes'),
];
const NEW_SALE = s('2026-03-30', 'Beans', 10, 130, 'Town Trader', 'No');

export const CROP: Record<Sale['crop'], {emoji: string; bg: string; edge: string}> = {
	Maize: {emoji: '🌽', bg: '#FFF1C2', edge: '#D99A00'},
	Beans: {emoji: '🫘', bg: '#EFDFD0', edge: '#8A5A35'},
	Tomatoes: {emoji: '🍅', bg: '#FBDCD7', edge: '#CF4634'},
};

/* ------------------------------------------------------------------ */
/* Hook: the register, each name once                                  */
/* ------------------------------------------------------------------ */

const REG = ['Amina', 'John', 'Amina', 'Grace', 'Amina', 'John', 'Amina', 'Amina'];

const Register: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = (p: number) => 20 + p * (beats[0].dur - 65);
	const walk = interpolate(f, [t(0.12), t(0.66)], [0, 8], clamp);
	const gather = kf(f, [[t(0.72), 0], [t(0.86), 1]]);
	const firsts = REG.map((n, i) => REG.indexOf(n) === i);
	let slot = 0;
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 440, height: 448, background: PAPER, border: '4px solid #D8CBA6', borderRadius: 16, boxShadow: SHADOW}}>
				{Array.from({length: 8}).map((_, i) => (
					<div key={i} style={{position: 'absolute', left: 0, right: 0, top: 14 + (i + 1) * 52, height: 2, background: '#B9D2E8'}} />
				))}
				{REG.map((n, i) => {
					const first = firsts[i];
					const seen = walk >= i + 0.2;
					const to = first ? slot++ : i;
					const y = 14 + (first ? i + (to - i) * gather : i) * 52;
					return (
						<div key={i} style={{position: 'absolute', left: 20, right: 20, top: y, height: 52, display: 'flex', alignItems: 'center', gap: 16, fontSize: 42, fontWeight: 700, opacity: !first && seen ? 0.3 * (1 - gather) : 1, background: seen && first ? '#E3F3EA' : undefined, borderRadius: 10}}>
							<span style={{width: 40, color: colors.good}}>{seen && first ? '✓' : ''}</span>
							<span style={{textDecoration: !first && seen ? 'line-through' : undefined}}>{n}</span>
						</div>
					);
				})}
			</div>
			<div style={{position: 'absolute', left: 520, top: 10, fontSize: 150, transform: `scale(${pop(f, fps, 6)})`}}>👩🏾‍💼</div>
			<div style={{position: 'absolute', left: 480, top: 220, width: 260, textAlign: 'center', fontSize: 40, fontWeight: 700, opacity: appear(f, t(0.44))}}>
				Amina paid
				<div style={{fontSize: 72, fontWeight: 800, color: BLUE, transform: `scale(${pop(f, fps, t(0.5))})`}}>5 times</div>
				<div style={{color: topic.accent, fontWeight: 800, opacity: appear(f, t(0.76))}}>called once</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 1: check the version                                           */
/* ------------------------------------------------------------------ */

const HELP = ['LibreOffice Help', 'User Guides...', 'Get Help Online', '-', 'About LibreOffice'];

/** The About box with the version circled. */
const About: React.FC<{x: number; y: number; version: string; o?: number; ring?: number; w?: number; h?: number}> = ({x, y, version, o = 1, ring = 0, w = 620, h = 330}) => (
	<Dialog x={x} y={y} w={w} h={h} title="About LibreOffice" opacity={o}>
		<div style={{position: 'absolute', left: 40, top: 22, fontSize: 44, fontWeight: 800, color: '#1B8E3D'}}>LibreOffice</div>
		<div style={{position: 'absolute', left: 40, top: 96, fontSize: 50, fontWeight: 700}}>Version: {version}</div>
		<svg width={w} height={200} style={{position: 'absolute', left: 0, top: 60, overflow: 'visible'}}>
			<ellipse cx={294} cy={68} rx={64} ry={38} fill="none" stroke={colors.bad} strokeWidth={8} strokeDasharray={440} strokeDashoffset={440 * (1 - ring)} />
		</svg>
		{h > 300 ? (
			<div style={{position: 'absolute', right: 30, bottom: 20}}>
				<Btn label="Close" />
			</div>
		) : null}
	</Dialog>
);

const Version: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const cols = [{n: 'A', w: 180}, {n: 'B', w: 170}, {n: 'C', w: 90}, {n: 'D', w: 110}, {n: 'E', w: 120}, {n: 'F', w: 260}];
	const g = sheetGeom(cols, 46, true);
	const open = t(0.05);
	const click = t(0.11);
	const mx = g.menuX('Help');
	const cur = glide(f, [[0, 600, 420], [open - 2, mx + 30, 62], [click - 2, mx - 120, g.menuY + menuRowY(HELP, 4)], [click + 40, 860, 560]]);
	const need: [string, string, number][] = [
		['📗', 'Calc 24.8 or newer', 0.2],
		['📊', 'Excel 2021 or 365', 0.36],
		['🌐', 'Google Sheets', 0.54],
	];
	const old = appear(f, t(0.63));
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={0}
				y={0}
				cols={cols}
				rows={9}
				rh={46}
				fs={30}
				menus
				menuHot={f > open && f < click + 8 ? 'Help' : undefined}
				at="A1"
				formula="Date"
				cell={(c, r) => {
					if (r === 1) return {t: ['Date', 'Crop', 'Kg', 'Price', 'Total', 'Buyer'][c], bold: true};
					const v = SALES[r - 2];
					return {t: [v.date, v.crop, v.kg, v.price, v.total, v.buyer][c], num: c !== 1 && c !== 5};
				}}
			/>
			{f > open && f < click + 8 ? <Menu x={mx - 240} y={g.menuY} items={HELP} active={f > (open + click) / 2 ? 4 : -1} w={320} /> : null}
			{f > click ? <About x={170} y={190} version="24.8" o={appear(f, click + 4, 8)} ring={appear(f, t(0.2), 20)} /> : null}
			<Ripple x={mx + 30} y={62} f={f} at={open} />
			<Ripple x={mx - 120} y={g.menuY + menuRowY(HELP, 4)} f={f} at={click} />
			{f < t(0.24) ? <Cursor x={cur.x} y={cur.y} /> : null}
			<div style={{position: 'absolute', left: 1050, top: 0, width: 640}}>
				{need.map(([e, n, a], i) => {
					const p = pop(f, fps, t(a));
					return (
						<div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, height: 92, marginBottom: 18, padding: '0 24px', background: 'white', border: `5px solid ${colors.good}`, borderRadius: 20, fontSize: 46, fontWeight: 800, transform: `scale(${p})`}}>
							<span>{e}</span>
							<span style={{flex: 1}}>{n}</span>
							<span style={{color: colors.good}}>✓</span>
						</div>
					);
				})}
				<div style={{height: 92, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20, background: '#FBDAD6', border: `5px solid ${colors.bad}`, borderRadius: 20, fontSize: 46, fontWeight: 800, boxSizing: 'border-box', opacity: old, transform: `scale(${pop(f, fps, t(0.63))})`}}>
					Older: <span style={{fontFamily: mono, color: colors.bad}}>#NAME?</span>
				</div>
				<div style={{marginTop: 24, fontSize: 46, fontWeight: 800, textAlign: 'center', lineHeight: 1.35, opacity: appear(f, t(0.78))}}>
					Then use <span style={{color: BLUE}}>AutoFilter</span>
					<br />
					and <span style={{color: BLUE}}>pivot tables</span>
				</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beats 2 and 3: UNIQUE, then SORT                                    */
/* ------------------------------------------------------------------ */

const FIRST: Sale['crop'][] = ['Maize', 'Beans', 'Tomatoes'];
const SORTED: Sale['crop'][] = ['Beans', 'Maize', 'Tomatoes'];
const UCOLS = [{n: 'A', w: 180}, {n: 'B', w: 180}, {n: '…', w: 60}, {n: 'J', w: 220}];

const Lists: React.FC<{f: number; t: (p: number) => number; sort: boolean}> = ({f, t, sort}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const rh = 38;
	const g = sheetGeom(UCOLS, rh);
	const CX = 900;
	const CW = 620;
	const cardY = (k: number) => 70 + k * 180;
	const land = sort ? t(0.42) : t(0.58);
	const mv = sort ? kf(f, [[t(0.4), 0], [t(0.55), 1]]) : 0;
	const fly = (i: number) => (sort ? 1 : kf(f, [[t(0.18) + i * 3, 0], [t(0.18) + i * 3 + 26, 1]]));
	const formula = sort ? (f < t(0.12) ? '=UNIQUE(B2:B13)' : `=${typing(f, t(0.12), t(0.26), 'SORT(')}UNIQUE(B2:B13)${f > t(0.3) ? ')' : ''}`) : typing(f, 6, t(0.17), '=UNIQUE(B2:B13)');
	const order = sort && f > t(0.48) ? SORTED : FIRST;
	const spilt = (k: number) => sort || f > land + 14 + k * 6;
	const seen: Record<string, number> = {Maize: 0, Beans: 0, Tomatoes: 0};
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={0}
				y={0}
				cols={UCOLS}
				rows={13}
				rh={rh}
				fs={29}
				at="J2"
				formula={formula}
				sel={!sort && f < t(0.18) ? [1, 2, 1, 13] : spilt(2) ? [3, 2, 3, 4] : [3, 2, 3, 2]}
				cell={(c, r) => {
					if (c === 2) return {bg: '#EFEEEC'};
					if (r === 1) return {t: ['Date', 'Crop', '', 'Crops'][c], bold: true};
					const v = SALES[r - 2];
					if (c === 0) return {t: v.date, num: true};
					if (c === 1) return {t: v.crop, bg: CROP[v.crop].bg};
					if (r <= 4 && spilt(r - 2)) return {t: order[r - 2], bold: true, bg: CROP[order[r - 2]].bg};
					return {};
				}}
			/>
			{/* cards on the right */}
			{FIRST.map((c, k) => {
				const y = cardY(k + (SORTED.indexOf(c) - k) * mv);
				const n = SALES.filter((v, i) => v.crop === c && fly(i) > 0.9).length;
				const lift = sort ? Math.sin(mv * Math.PI) * (k === 1 ? 60 : k === 0 ? -60 : 0) : 0;
				return (
					<div
						key={c}
						style={{
							position: 'absolute',
							left: CX + lift,
							top: y,
							width: CW,
							height: 140,
							boxSizing: 'border-box',
							borderRadius: 24,
							background: n ? CROP[c].bg : 'transparent',
							border: `6px ${n ? 'solid' : 'dashed'} ${n ? CROP[c].edge : '#CFC7B5'}`,
							display: 'flex',
							alignItems: 'center',
							gap: 20,
							padding: '0 26px',
							fontSize: 62,
							fontWeight: 800,
							zIndex: k === 1 ? 3 : 2,
						}}
					>
						{n ? (
							<>
								<span style={{fontSize: 76}}>{CROP[c].emoji}</span>
								<span style={{flex: 1}}>
									<span style={{color: sort && mv > 0.95 ? topic.accent : undefined, textDecoration: sort && mv > 0.95 ? 'underline' : undefined}}>{c[0]}</span>
									{c.slice(1)}
								</span>
								{!sort ? <span style={{fontSize: 44, color: colors.muted, whiteSpace: 'nowrap'}}>{n} → 1</span> : null}
							</>
						) : null}
					</div>
				);
			})}
			{/* flying crop cells */}
			{!sort
				? SALES.map((v, i) => {
						const p = fly(i);
						const k = FIRST.indexOf(v.crop);
						const nth = seen[v.crop]++;
						if (p <= 0 || p >= 1) return null;
						return (
							<div key={i} style={{position: 'absolute', left: interpolate(p, [0, 1], [g.x(1), CX + 120]), top: interpolate(p, [0, 1], [g.y(i + 2), cardY(k) + 46]) - Math.sin(p * Math.PI) * (40 + nth * 6), width: 180, height: 40, lineHeight: '40px', padding: '0 10px', boxSizing: 'border-box', background: CROP[v.crop].bg, border: `3px solid ${CROP[v.crop].edge}`, borderRadius: 8, fontSize: 29, fontWeight: 700, zIndex: 20}}>
								{v.crop}
							</div>
						);
					})
				: null}
			{/* cards land in J2:J4 */}
			{!sort
				? FIRST.map((c, k) => {
						const p = kf(f, [[land - 10 + k * 6, 0], [land + 16 + k * 6, 1]]);
						if (p <= 0 || p >= 1) return null;
						return (
							<div key={c} style={{position: 'absolute', left: interpolate(p, [0, 1], [CX, g.x(3)]), top: interpolate(p, [0, 1], [cardY(k) + 40, g.y(k + 2)]), width: 220, height: 40, lineHeight: '40px', padding: '0 10px', boxSizing: 'border-box', background: CROP[c].bg, border: `3px solid ${CROP[c].edge}`, borderRadius: 8, fontSize: 30, fontWeight: 800, zIndex: 20}}>
								{c}
							</div>
						);
					})
				: null}
			{!sort ? (
				<>
					<Arrow x1={g.cx(3)} y1={g.y(5) + 14} x2={g.cx(3)} y2={g.y(5) + 150} p={appear(f, t(0.78), 24)} color={topic.accent} w={12} />
					<div style={{position: 'absolute', left: g.x(3), width: 220, top: g.y(5) + 168, textAlign: 'center', fontSize: 50, fontWeight: 800, color: topic.accent, opacity: appear(f, t(0.8))}}>spills</div>
				</>
			) : (
				<>
					<Arrow x1={1570} y1={90} x2={1570} y2={560} p={appear(f, t(0.56), 24)} color={topic.accent} w={14} />
					<div style={{position: 'absolute', left: 1600, top: 60, fontSize: 80, fontWeight: 800, color: topic.accent, opacity: appear(f, t(0.54))}}>A</div>
					<div style={{position: 'absolute', left: 1600, top: 490, fontSize: 80, fontWeight: 800, color: topic.accent, opacity: appear(f, t(0.62))}}>Z</div>
				</>
			)}
			{!sort ? null : <div style={{position: 'absolute', left: CX, top: 0, fontSize: 40, color: colors.muted, fontWeight: 700, opacity: 1 - appear(f, t(0.38), 8)}}>in the order they first appear</div>}
			<div style={{position: 'absolute', left: CX, top: 0, fontSize: 44, fontWeight: 800, color: BLUE, opacity: sort ? 0 : appear(f, t(0.3)), transform: `scale(${pop(f, fps, t(0.3))})`, transformOrigin: 'left'}}>12 rows → 3 crops</div>
		</div>
	);
};

const Unique: Visual = ({beat, beatFrame, beats}) => <Lists f={beatFrame} t={beatClock(beats, beat)} sort={false} />;
const Sort: Visual = ({beat, beatFrame, beats}) => <Lists f={beatFrame} t={beatClock(beats, beat)} sort />;

/* ------------------------------------------------------------------ */
/* Beats 4 and 5: FILTER                                               */
/* ------------------------------------------------------------------ */

const FW = [150, 132, 48, 74, 74, 184, 66];
const HEADS = ['Date', 'Crop', 'Kg', 'Price', 'Total', 'Buyer', 'Paid'];
const LCOLS = FW.map((w, i) => ({n: 'ABCDEFG'[i], w}));
const RCOLS = FW.map((w, i) => ({n: 'JKLMNOP'[i], w}));
const field = (v: Sale, c: number) => [v.date, v.crop, v.kg, v.price, v.total, v.buyer, v.paid][c];
const LRH = 35;
const RRH = 46;
const RX = 918;
const RY = 40;
const SX = 850;

/** The sieve standing between the two sheets. */
const Sieve: React.FC<{shake: number}> = ({shake}) => (
	<svg width={90} height={440} style={{position: 'absolute', left: SX - 45 + shake, top: 130, overflow: 'visible', zIndex: 10}}>
		<defs>
			<clipPath id="sieve311">
				<ellipse cx={45} cy={220} rx={48} ry={212} />
			</clipPath>
		</defs>
		<ellipse cx={45} cy={220} rx={48} ry={212} fill="rgba(217,154,0,0.12)" stroke="#8A5A35" strokeWidth={12} />
		<g clipPath="url(#sieve311)" stroke="#A88A5C" strokeWidth={3}>
			{Array.from({length: 18}).map((_, i) => (
				<line key={i} x1={0} x2={90} y1={i * 26} y2={i * 26} />
			))}
			{[5, 18, 31, 45, 59, 72, 85].map((x) => (
				<line key={x} x1={x} x2={x} y1={0} y2={440} />
			))}
		</g>
		<text x={45} y={-24} textAnchor="middle" fontSize={40} fontWeight={800} fill="#8A5A35">
			sieve
		</text>
	</svg>
);

const Pill: React.FC<{v: Sale; x: number; y: number; o?: number}> = ({v, x, y, o = 1}) => (
	<div style={{position: 'absolute', left: x - 70, top: y - 22, width: 140, height: 44, lineHeight: '38px', boxSizing: 'border-box', textAlign: 'center', borderRadius: 22, background: v.paid === 'No' ? GOLDEN : 'white', border: `3px solid ${v.paid === 'No' ? '#D99A00' : '#B9B0A0'}`, fontSize: 28, fontWeight: 800, opacity: o, zIndex: 20, whiteSpace: 'nowrap'}}>
		{CROP[v.crop].emoji} {v.total}
	</div>
);

const Filter: Visual = ({beat, beatFrame: f, beats}) => {
	const t = beatClock(beats, beat);
	const gl = sheetGeom(LCOLS, LRH);
	const gr = sheetGeom(RCOLS, RRH);
	const no = SALES.filter((v) => v.paid === 'No');
	const F = '=FILTER(A2:G13,G2:G13="No")';
	const landAt = (k: number) => t(0.46) + k * 8;
	const hot = [0.56, 0.7, 0.87].map((a) => f > t(a));
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={0}
				y={0}
				cols={LCOLS}
				rows={13}
				rh={LRH}
				fs={25}
				at="A1"
				formula="Date"
				cell={(c, r) => {
					if (r === 1) return {t: HEADS[c], bold: true};
					const v = SALES[r - 2];
					const isNo = v.paid === 'No';
					return {t: field(v, c), num: c === 0 || (c > 1 && c < 5), bold: c === 6 && isNo, bg: isNo && f > t(0.26) ? GOLDEN : undefined, color: c === 6 && isNo ? colors.bad : undefined};
				}}
			/>
			<CalcSheet
				x={RX}
				y={RY}
				cols={RCOLS}
				rows={7}
				first={7}
				rh={RRH}
				fs={25}
				at="J8"
				formula={typing(f, 6, t(0.24), F)}
				sel={f > landAt(2) ? [0, 2, 6, 4] : [0, 2, 0, 2]}
				cell={(c, r) => {
					if (r === 7) return c === 0 ? {t: 'Not paid', bold: true} : {};
					const k = r - 8;
					if (k < 3 && f > landAt(k)) return {t: field(no[k], c), num: c === 0 || (c > 1 && c < 5), bold: c === 4 && hot[k], bg: c === 4 && hot[k] ? '#CDEBD8' : GOLDEN, s: c === 4 && hot[k] ? {fontSize: 30, padding: '0 4px'} : undefined};
					return {};
				}}
			/>
			<Sieve shake={f > t(0.14) && f < landAt(2) ? Math.sin(f * 0.9) * 5 : 0} />
			{SALES.map((v, i) => {
				const y0 = gl.cy(i + 2);
				const isNo = v.paid === 'No';
				const a = isNo ? landAt(no.indexOf(v)) - 34 : t(0.14) + i * 3;
				const y1 = 165 + i * 34;
				if (f < a) return null;
				if (isNo) {
					const k = no.indexOf(v);
					if (f > a + 34) return null;
					const x = kf(f, [[a, 700], [a + 17, SX], [a + 34, RX + 130]]);
					const y = kf(f, [[a, y0], [a + 17, (y0 + RY + gr.cy(k + 2)) / 2], [a + 34, RY + gr.cy(k + 2)]]);
					return <Pill key={i} v={v} x={x} y={y} />;
				}
				const x = kf(f, [[a, 690], [a + 16, SX - 74]]);
				const y = kf(f, [[a, y0], [a + 16, y1]]) + Math.pow(Math.max(0, f - a - 18), 2) * 0.9;
				return y > 640 ? null : <Pill key={i} v={v} x={x} y={y} o={interpolate(y, [520, 640], [1, 0], clamp)} />;
			})}
			<Chip x={RX + 120} y={RY + gr.h(7) + 24} size={44} bg="#CDEBD8" o={appear(f, landAt(2) + 14)}>
				3 unpaid sales
			</Chip>
		</div>
	);
};

const Grow: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const gl = sheetGeom(LCOLS, LRH);
	const gr = sheetGeom(RCOLS, RRH);
	const rows = [...SALES.filter((v) => v.paid === 'No'), NEW_SALE];
	const added = f > 8;
	const wide = f > t(0.12);
	const land = t(0.24);
	const four = f > land;
	const block = f > t(0.5) && f < t(0.84);
	const err = f > t(0.56) && f < t(0.86);
	const emptyGlow = f > t(0.33) && f < t(0.49);
	const pulse = 0.5 + 0.5 * Math.sin(f / 5);
	const back = f >= t(0.86);
	const a = land - 34;
	const n = four ? 4 : 3;
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={0}
				y={0}
				cols={LCOLS}
				rows={14}
				rh={LRH}
				fs={25}
				at="A14"
				formula={added ? '2026-03-30' : ''}
				sel={[0, 2, 6, wide ? 14 : 13]}
				cell={(c, r) => {
					if (r === 1) return {t: HEADS[c], bold: true};
					if (r === 14 && !(f > 8 + c * 3)) return {};
					const v = r === 14 ? NEW_SALE : SALES[r - 2];
					const isNo = v.paid === 'No';
					return {t: field(v, c), num: c === 0 || (c > 1 && c < 5), bold: r === 14 || (c === 6 && isNo), bg: r === 14 ? '#CDEBD8' : isNo ? GOLDEN : undefined, color: c === 6 && isNo ? colors.bad : undefined};
				}}
			/>
			<CalcSheet
				x={RX}
				y={RY}
				cols={RCOLS}
				rows={7}
				first={7}
				rh={RRH}
				fs={25}
				at="J8"
				formula={wide ? '=FILTER(A2:G14,G2:G14="No")' : '=FILTER(A2:G13,G2:G13="No")'}
				sel={err ? [0, 2, 0, 2] : [0, 2, 6, 1 + n]}
				cell={(c, r) => {
					if (r === 7) return c === 0 ? {t: 'Not paid', bold: true} : {};
					const k = r - 8;
					if (block && r === 10 && c === 0) return {t: 'my notes', bold: true, bg: '#FBDAD6'};
					if (err) return k === 0 && c === 0 ? {t: '✗ error', bold: true, color: colors.bad, bg: '#FBDAD6', s: {fontSize: 32}} : {};
					if (k < n) return {t: field(rows[k], c), num: c === 0 || (c > 1 && c < 5), bg: k === 3 && f < land + 40 ? '#CDEBD8' : GOLDEN};
					if (emptyGlow) return {bg: `rgba(27,127,121,${0.12 + 0.16 * pulse})`};
					return {};
				}}
			/>
			<Sieve shake={f > a && f < land ? Math.sin(f * 0.9) * 5 : 0} />
			{f > a && f < land ? <Pill v={NEW_SALE} x={kf(f, [[a, 700], [a + 17, SX], [land, RX + 130]])} y={kf(f, [[a, gl.cy(14)], [a + 17, 460], [land, RY + gr.cy(5)]])} /> : null}
			<div style={{position: 'absolute', left: RX, top: RY + gr.h(7) + 22, width: 750, height: 130}}>
				<Chip x={150} y={0} size={44} bg="#CDEBD8" o={appear(f, land + 4) * (1 - appear(f, t(0.32), 8))} s={pop(f, fps, land)}>
					3 rows → 4 rows
				</Chip>
				<Chip x={110} y={0} size={44} bg="#D3EEEB" color={topic.accent} o={appear(f, t(0.34)) * (1 - appear(f, t(0.5), 8))}>
					Keep these cells empty
				</Chip>
				<Chip x={0} y={0} size={42} bg="#FBDAD6" o={appear(f, t(0.6)) * (1 - appear(f, t(0.86), 8))}>
					Excel: #SPILL!
				</Chip>
				<Chip x={390} y={0} size={42} bg="#FBDAD6" o={appear(f, t(0.7)) * (1 - appear(f, t(0.86), 8))}>
					Calc: an error
				</Chip>
				<Chip x={130} y={0} size={44} bg="#CDEBD8" o={back ? appear(f, t(0.89)) : 0}>
					✓ Cleared: it is back
				</Chip>
			</div>
		</div>
	);
};

/** Quiz: which version is this? */
const QuizVersion: Visual = ({beatFrame: f, beats, back = 200}) => {
	const at = beats[0].dur - (back as number);
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<About x={0} y={10} version="24.2" w={620} h={220} ring={appear(f, 40, 20)} />
			<div style={{position: 'absolute', left: 720, top: 76, fontSize: 60, fontWeight: 800, color: colors.bad, opacity: appear(f, at), whiteSpace: 'nowrap'}}>24.2 is older than 24.8</div>
		</div>
	);
};

export const visuals = {Register, Steps: makeSteps({Version, Unique, Sort, Filter, Grow}), QuizVersion};
