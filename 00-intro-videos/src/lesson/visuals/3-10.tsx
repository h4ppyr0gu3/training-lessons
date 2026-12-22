import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Btn, Cursor, Dialog, Menu, Ripple, beatClock, glide, menuRowY} from './1-13';
import {Arrow, CalcSheet, Chip, GOLDEN, PAPER, SHADOW, clamp, makeSteps, sheetGeom, typing} from './3-09';

/*
 * Lesson 3.10 "Dates and money".
 *   CalendarStrip  (inside Subtract) 22 day boxes with a goat hopping 21 times
 *   Steps: DayNumber, Subtract, WrongFormat, Edate, Round, Loan
 */

const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** A calendar leaf: coloured band on top, big text below. */
const Leaf: React.FC<{w: number; h: number; top: string; big: React.ReactNode; hot?: boolean; tone?: string; bigSize?: number; topSize?: number}> = ({w, h, top, big, hot, tone, bigSize, topSize}) => {
	const topic = useTopic();
	return (
		<div style={{width: w, height: h, borderRadius: 14, overflow: 'hidden', background: hot ? GOLDEN : 'white', border: `4px solid ${tone ?? (hot ? topic.accent : '#CFC7B5')}`, boxSizing: 'border-box', textAlign: 'center'}}>
			<div style={{background: tone ?? (hot ? topic.accent : '#8C8676'), color: 'white', fontSize: topSize ?? h * 0.2, lineHeight: 1.35, fontWeight: 800, whiteSpace: 'nowrap'}}>{top}</div>
			<div style={{fontSize: bigSize ?? h * 0.42, fontWeight: 800, lineHeight: 1.3, whiteSpace: 'nowrap'}}>{big}</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Hook: wall calendar and goat                                        */
/* ------------------------------------------------------------------ */

const VetCalendar: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = (p: number) => 20 + p * (beats[0].dur - 65);
	// December 2026 begins on a Tuesday
	const cells = Array.from({length: 35}, (_, i) => i - 0).map((i) => (i >= 1 && i <= 31 ? i : 0));
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 480, height: 440, background: 'white', border: '4px solid #CFC7B5', borderRadius: 18, boxShadow: SHADOW, overflow: 'hidden', transform: `scale(${pop(f, fps, 2)})`}}>
				<div style={{background: topic.accent, color: 'white', textAlign: 'center', fontSize: 38, fontWeight: 800, padding: '6px 0'}}>December 2026</div>
				<div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', padding: '8px 12px'}}>
					{DOW.map((d) => (
						<div key={d} style={{textAlign: 'center', fontSize: 24, color: colors.muted, fontWeight: 700}}>{d}</div>
					))}
					{cells.map((n, i) => (
						<div key={i} style={{position: 'relative', textAlign: 'center', fontSize: 36, fontWeight: 700, height: 62, lineHeight: '62px', color: n === 22 ? colors.bad : colors.ink}}>
							{n || ''}
							{n === 22 ? <div style={{position: 'absolute', left: '50%', top: 31, width: 60, height: 60, marginLeft: -30, marginTop: -30, borderRadius: 30, border: `6px solid ${colors.bad}`, boxSizing: 'border-box', transform: `scale(${pop(f, fps, t(0.1))})`}} /> : null}
						</div>
					))}
				</div>
			</div>
			<div style={{position: 'absolute', left: 520, top: 10, fontSize: 130, transform: `scale(${pop(f, fps, 8)})`}}>🐐</div>
			<div style={{position: 'absolute', left: 650, top: 0, fontSize: 80, opacity: appear(f, t(0.1)), transform: `translate(${(1 - appear(f, t(0.1))) * 40}px, 0) scaleX(-1)`}}>💉</div>
			<div style={{position: 'absolute', left: 520, top: 190, display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${pop(f, fps, t(0.28))})`, transformOrigin: 'left'}}>
				<Leaf w={156} h={118} top="+3 weeks" topSize={32} bigSize={54} big="?" hot />
				<span style={{fontSize: 70}}>💉</span>
			</div>
			<div style={{position: 'absolute', left: 520, top: 325, display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${pop(f, fps, t(0.58))})`, transformOrigin: 'left'}}>
				<Leaf w={156} h={118} top="Loan due" topSize={32} bigSize={54} big="?" hot />
				<span style={{fontSize: 70}}>💰</span>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 1: a date is a number of days                                  */
/* ------------------------------------------------------------------ */

const DayNumber: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const W = 226;
	const days = [-3, -2, -1, 0, 1, 2, 3];
	const hop = appear(f, t(0.84), 20);
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 10, textAlign: 'center', fontSize: 60, fontWeight: 800}}>
				<span style={{opacity: appear(f, 4)}}>2026-12-22</span>
				<span style={{color: BLUE, opacity: appear(f, t(0.52))}}>{'  =  day 46378'}</span>
			</div>
			{days.map((d) => {
				const mine = d === 0 ? t(0.44) : t(0.64) + Math.abs(d) * 5;
				const p = interpolate(f, [mine, mine + 20], [0, 1], clamp);
				const num = p > 0.5;
				const big = d === 0;
				const w = big ? 260 : 190;
				const h = big ? 230 : 170;
				const cx = 850 + d * W + Math.sign(d) * 30;
				return (
					<div key={d} style={{position: 'absolute', left: cx - w / 2, top: 290 - h / 2, transform: `scale(${pop(f, fps, 4 + (d + 3) * 4)}) rotateY(${(num ? p - 1 : p) * 180}deg)`}}>
						<Leaf w={w} h={h} top={num ? 'day' : `Dec · ${DOW[(d + 8) % 7]}`} big={<span style={{color: num ? BLUE : colors.ink}}>{num ? 46378 + d : 22 + d}</span>} hot={big} bigSize={num ? (big ? 84 : 58) : big ? 110 : 80} topSize={big ? 40 : 32} />
					</div>
				);
			})}
			{/* + and - one day */}
			<Arrow x1={860} y1={440} x2={850 + W + 30} y2={440} p={hop} color={colors.good} w={10} />
			<Arrow x1={840} y1={440} x2={850 - W - 30} y2={440} p={hop} color={colors.bad} w={10} />
			<Chip x={850 + W + 60} y={404} bg="#CDEBD8" size={48} o={hop}>
				+ 1 day
			</Chip>
			<Chip x={850 - W - 270} y={404} bg="#FBDAD6" size={48} o={hop}>
				− 1 day
			</Chip>
			<div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', fontSize: 60, fontWeight: 800, color: topic.accent, opacity: appear(f, t(0.88))}}>Add and subtract dates</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 2: B3 - B1 = 21                                                */
/* ------------------------------------------------------------------ */

const DCOLS = [{n: 'A', w: 260}, {n: 'B', w: 270}];
const dateCell = (r: number, c: number, b4: string, hotB4: boolean) => {
	const L: Record<number, [string, string]> = {1: ['Today', '2026-12-22'], 3: ['Vaccination', '2027-01-12'], 4: ['Days to wait', b4]};
	const v = L[r]?.[c];
	return v === undefined ? {} : {t: v, num: c === 1, bold: c === 1, bg: r === 4 && c === 1 && hotB4 ? GOLDEN : undefined};
};

const Subtract: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const g = sheetGeom(DCOLS, 54);
	const n = interpolate(f, [t(0.6), t(0.92)], [0, 21], clamp);
	const k = Math.floor(n + 0.001);
	const done = f > t(0.6);
	const TW = 77;
	const sx = (i: number) => 3 + i * TW;
	const Y = 480;
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={60}
				y={0}
				cols={DCOLS}
				rows={4}
				rh={54}
				fs={38}
				title="coop-ledger.ods - LibreOffice Calc"
				at="B4"
				formula={typing(f, t(0.44), t(0.58), '=B3-B1')}
				sel={[1, 4, 1, 4]}
				cell={(c, r) => {
					const v = dateCell(r, c, done ? '21' : '', true);
					if (c === 1 && r === 1 && f > t(0.0) && f < t(0.16)) return {...v, bg: '#D3EEEB'};
					if (c === 1 && r === 3 && f > t(0.18) && f < t(0.44)) return {...v, bg: '#FFD9B8'};
					return v;
				}}
			/>
			<div style={{position: 'absolute', left: 60 + g.w + 90, top: 60, fontSize: 60, fontWeight: 800, lineHeight: 1.45, fontFamily: mono, whiteSpace: 'pre'}}>
				<div style={{opacity: appear(f, t(0.46))}}>{'  46399   12 Jan'}</div>
				<div style={{opacity: appear(f, t(0.5)), borderBottom: `6px solid ${colors.ink}`}}>{'− 46378   22 Dec'}</div>
				<div style={{color: BLUE, opacity: appear(f, t(0.6)), transform: `scale(${pop(f, fps, t(0.6))})`, transformOrigin: 'left'}}>{'     21   days'}</div>
			</div>
			{/* the strip */}
			{Array.from({length: 22}).map((_, i) => {
				const day = i < 10 ? 22 + i : i - 9;
				const end = i === 0 || i === 21;
				const vis = pop(f, fps, i === 0 ? t(0.02) : i === 21 ? t(0.2) : t(0.22) + i * 3);
				const passed = done && i > 0 && i <= k;
				return (
					<div key={i} style={{position: 'absolute', left: sx(i), top: Y, transform: `scale(${vis})`}}>
						<Leaf w={TW - 6} h={86} top={i < 10 ? 'Dec' : 'Jan'} topSize={22} big={day} bigSize={36} tone={i === 0 ? topic.accent : i === 21 ? '#D9730D' : passed ? BLUE : undefined} hot={end} />
						<div style={{textAlign: 'center', fontSize: 32, fontWeight: 800, color: BLUE, marginTop: 4, opacity: passed ? 1 : 0}}>{i}</div>
					</div>
				);
			})}
			{f > t(0.44) ? (
				<div style={{position: 'absolute', left: sx(n) - 4, top: Y - 86 - Math.abs(Math.sin(n * Math.PI)) * 26, fontSize: 68, transform: 'scaleX(-1)', opacity: appear(f, t(0.46))}}>🐐</div>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 3: a date instead of 21: only the format                       */
/* ------------------------------------------------------------------ */

const FMENU = ['Text ›', 'Align Text ›', 'Number Format ›', '-', 'Cells...', 'Rows ›', 'Columns ›'];
const CATS = ['All', 'User-defined', 'Number', 'Percent', 'Currency', 'Date'];

const WrongFormat: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const cols = [{n: 'A', w: 300}, {n: 'B', w: 310}, {n: 'C', w: 250}];
	const g = sheetGeom(cols, 60, true);
	const X = 20;
	const mOpen = t(0.44);
	const mClick = t(0.52);
	const dOpen = mClick + 6;
	const cat = t(0.66);
	const ok = t(0.76);
	const fixed = f > ok + 4;
	const mx = X + g.menuX('Format');
	const my = 10 + g.menuY;
	const DX = 960;
	const DY = 40;
	const cur = glide(f, [
		[t(0.36), 700, 480],
		[mOpen - 4, mx + 40, my - 16],
		[mClick - 4, mx + 90, my + menuRowY(FMENU, 4)],
		[cat - 6, DX + 130, DY + 42 + 70 + 2.5 * 52],
		[ok - 4, DX + 560, DY + 470],
		[ok + 30, DX + 560, DY + 520],
	]);
	const flip = interpolate(f, [ok + 4, ok + 22], [0, 1], clamp);
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={X}
				y={10}
				cols={cols}
				rows={5}
				rh={60}
				fs={42}
				menus
				menuHot={f > mOpen && f < mClick + 4 ? 'Format' : undefined}
				title="coop-ledger.ods - LibreOffice Calc"
				at="B4"
				formula="=B3-B1"
				sel={[1, 4, 1, 4]}
				cell={(c, r) => {
					if (c > 1) return {};
					const v = dateCell(r, c, '', false);
					if (r === 4 && c === 1)
						return {
							t: <span style={{display: 'inline-block', transform: `rotateX(${(flip > 0.5 ? flip - 1 : flip) * 180}deg)`}}>{flip > 0.5 ? '21' : '1900-01-20'}</span>,
							num: true,
							bold: true,
							color: flip > 0.5 ? colors.good : colors.bad,
							bg: flip > 0.5 ? '#CDEBD8' : '#FBDAD6',
						};
					return v;
				}}
			/>
			<Chip x={X + 60} y={g.y(5) + 90} bg="#FBDAD6" size={46} o={appear(f, 12) * (1 - appear(f, ok, 8))} s={pop(f, fps, 12)}>
				🤔 A date? Only the wrong format
			</Chip>
			<Chip x={X + 60} y={g.y(5) + 90} bg="#CDEBD8" size={46} o={appear(f, ok + 14)}>
				✓ 1900-01-20 is day 21
			</Chip>
			{f > mOpen && f < mClick + 8 ? <Menu x={mx} y={my} items={FMENU} active={f > (mOpen + mClick) / 2 ? 4 : -1} w={300} /> : null}
			{f > dOpen ? (
				<Dialog x={DX} y={DY} w={680} h={520} title="Format Cells" opacity={Math.min(appear(f, dOpen, 8), 1 - appear(f, ok + 6, 10))}>
					<div style={{position: 'absolute', left: 30, top: 18, fontSize: 28, fontWeight: 700}}>Numbers · Category</div>
					<div style={{position: 'absolute', left: 30, top: 70, width: 300, background: 'white', border: '2px solid #C6C1BA'}}>
						{CATS.map((c) => {
							const sel = f > cat ? c === 'Number' : c === 'Date';
							return (
								<div key={c} style={{height: 52, lineHeight: '52px', padding: '0 18px', fontSize: 32, background: sel ? '#3584E4' : undefined, color: sel ? 'white' : '#222'}}>
									{c}
								</div>
							);
						})}
					</div>
					<div style={{position: 'absolute', left: 370, top: 70, width: 270, textAlign: 'center'}}>
						<div style={{fontSize: 26, color: colors.muted}}>Preview</div>
						<div style={{marginTop: 10, border: '2px solid #C6C1BA', background: 'white', padding: '26px 0', fontSize: 42, fontWeight: 800, color: BLUE}}>{f > cat + 4 ? '21' : '1900-01-20'}</div>
					</div>
					<div style={{position: 'absolute', right: 40, bottom: 26}}>
						<Btn label="OK" primary w={160} hot={appear(f, ok - 8, 8)} />
					</div>
				</Dialog>
			) : null}
			<Ripple x={mx + 40} y={my - 16} f={f} at={mOpen} />
			<Ripple x={mx + 90} y={my + menuRowY(FMENU, 4)} f={f} at={mClick} />
			<Ripple x={DX + 130} y={DY + 42 + 70 + 2.5 * 52} f={f} at={cat} />
			<Ripple x={DX + 560} y={DY + 470} f={f} at={ok} />
			{f > t(0.36) && f < ok + 24 ? <Cursor x={cur.x} y={cur.y} /> : null}
			{fixed ? (
				<div style={{position: 'absolute', left: 960, top: 130, width: 720, textAlign: 'center'}}>
					<div style={{fontSize: 220, fontWeight: 800, color: BLUE, lineHeight: 1.1, transform: `scale(${pop(f, fps, ok + 16)})`}}>21</div>
					<div style={{fontSize: 52, fontWeight: 700, color: colors.muted, opacity: appear(f, ok + 26)}}>same answer, right format</div>
				</div>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 4: EDATE jumps month by month                                  */
/* ------------------------------------------------------------------ */

const MON = ['Oct 2026', 'Nov 2026', 'Dec 2026', 'Jan 2027', 'Feb 2027', 'Mar 2027', 'Apr 2027'];

const Edate: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const cols = [{n: 'C', w: 290}, {n: 'D', w: 200}, {n: 'E', w: 310}];
	const g = sheetGeom(cols, 60);
	const X = (1700 - g.w) / 2;
	const n = interpolate(f, [t(0.54), t(0.76)], [0, 6], clamp);
	const k = Math.floor(n + 0.001);
	const due = f > t(0.77);
	const TW = 236;
	const cx = (i: number) => 142 + i * TW;
	const Y = 430;
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<CalcSheet
				x={X}
				y={0}
				cols={cols}
				rows={2}
				rh={60}
				fs={42}
				title="coop-ledger.ods - LibreOffice Calc"
				at="E2"
				formula={typing(f, 8, t(0.18), '=EDATE(C2,6)')}
				sel={[2, 2, 2, 2]}
				cell={(c, r) => {
					if (r === 1) return {t: ['Start', 'Months', 'Due date'][c], bold: true};
					if (c === 0) return {t: '2026-10-01', num: true, bg: f > t(0.26) && f < t(0.52) ? '#D3EEEB' : undefined};
					if (c === 1) return {t: '6', num: true, bg: f > t(0.5) && f < t(0.68) ? GOLDEN : undefined};
					return {t: <span style={{display: 'inline-block', transform: `scale(${due ? pop(f, fps, t(0.77)) : 1})`}}>{due ? '2027-04-01' : ''}</span>, num: true, bold: true, bg: due ? '#CDEBD8' : undefined, color: colors.good};
				}}
			/>
			{MON.map((m, i) => {
				const reached = i <= k && f > t(0.27);
				return (
					<div key={m} style={{position: 'absolute', left: cx(i) - 105, top: Y, transform: `scale(${pop(f, fps, 6 + i * 4) * (i === 6 && due ? 1.06 : 1)})`}}>
						<Leaf w={210} h={170} top={m} topSize={34} big="1" bigSize={90} hot={reached && (i === 0 || (i === 6 && due))} tone={i === 6 && due ? colors.good : reached && i > 0 ? BLUE : undefined} />
					</div>
				);
			})}
			{/* arcs */}
			<svg width={1700} height={650} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
				{MON.slice(1).map((_, i) => {
					const p = interpolate(n, [i, i + 1], [0, 1], clamp);
					const len = 300;
					return p > 0 ? <path key={i} d={`M ${cx(i)} ${Y - 10} Q ${cx(i) + TW / 2} ${Y - 110} ${cx(i + 1)} ${Y - 10}`} stroke={topic.accent} strokeWidth={8} fill="none" strokeDasharray={len} strokeDashoffset={len * (1 - p)} /> : null;
				})}
			</svg>
			{MON.slice(1).map((_, i) => (
				<div key={i} style={{position: 'absolute', left: cx(i) + TW / 2 - 40, width: 80, textAlign: 'center', top: Y - 122, fontSize: 44, fontWeight: 800, color: topic.accent, opacity: n >= i + 0.9 ? 1 : 0}}>{i + 1}</div>
			))}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 5: ROUND to the cent                                           */
/* ------------------------------------------------------------------ */

const Round: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const S = [...'1234.567'];
	const cut = appear(f, t(0.5));
	const snap = t(0.64);
	const fall = interpolate(f, [snap, snap + 26], [0, 1], clamp);
	const done = f > snap + 6;
	const TW = 126;
	const x0 = 340;
	const nx = (v: number) => 400 + ((v - 1234.56) / 0.01) * 900;
	const dot = interpolate(fall, [0, 1], [1234.567, 1234.57]);
	const nl = appear(f, t(0.54));
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 4, textAlign: 'center', fontFamily: mono, fontWeight: 700, fontSize: 68}}>
				{typing(f, t(0.12), t(0.44), '=ROUND(1234.567,2)')}
				<span style={{color: BLUE, opacity: appear(f, snap + 10)}}>{'  →  1234.57'}</span>
			</div>
			{S.map((c, i) => {
				const last = i === 7;
				const six = i === 6;
				const ch = six && done ? '7' : c;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x0 + i * TW + (last ? fall * 60 : 0),
							top: 130 + (last ? fall * fall * 420 : 0),
							width: TW - 14,
							height: 150,
							borderRadius: 18,
							boxSizing: 'border-box',
							background: c === '.' ? undefined : six && done ? '#CDEBD8' : last && cut > 0.5 ? '#FBDAD6' : 'white',
							border: c === '.' ? 'none' : `5px solid ${six && done ? colors.good : last && cut > 0.5 ? colors.bad : colors.line}`,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: 110,
							fontWeight: 800,
							color: six && done ? colors.good : BLUE,
							opacity: last ? 1 - fall : appear(f, i * 3),
							transform: `rotate(${last ? fall * 70 : 0}deg) scale(${six && done ? 0.8 + 0.2 * pop(f, fps, snap + 6) : 1})`,
						}}
					>
						{ch}
					</div>
				);
			})}
			{/* two places */}
			<div style={{position: 'absolute', left: x0 + 5 * TW - 4, top: 292, width: 2 * TW - 6, height: 20, borderLeft: `7px solid ${colors.good}`, borderRight: `7px solid ${colors.good}`, borderBottom: `7px solid ${colors.good}`, opacity: cut}} />
			<div style={{position: 'absolute', left: x0 + 5 * TW - 60, top: 318, width: 2 * TW + 106, textAlign: 'center', fontSize: 44, fontWeight: 800, color: colors.good, opacity: cut}}>2 places</div>
			{/* number line */}
			<div style={{opacity: nl}}>
				<div style={{position: 'absolute', left: nx(1234.56) - 40, top: 506, width: 980, height: 10, borderRadius: 5, background: colors.ink}} />
				{Array.from({length: 11}).map((_, i) => {
					const big = i % 5 === 0;
					return <div key={i} style={{position: 'absolute', left: 400 + i * 90 - 3, top: big ? 486 : 496, width: 6, height: big ? 50 : 30, background: colors.ink}} />;
				})}
				{[1234.56, 1234.57].map((v) => (
					<div key={v} style={{position: 'absolute', left: nx(v) - 120, top: 544, width: 240, textAlign: 'center', fontSize: 48, fontWeight: 800, color: v > 1234.565 && done ? colors.good : colors.ink}}>{v}</div>
				))}
				<div style={{position: 'absolute', left: nx(dot) - 22, top: 489, width: 44, height: 44, borderRadius: 22, background: '#D9730D', border: '5px solid white', boxSizing: 'border-box'}} />
				<div style={{position: 'absolute', left: nx(dot) - 150, top: 424, width: 300, textAlign: 'center', fontSize: 40, fontWeight: 800, color: '#B4590A'}}>{fall > 0.9 ? 'nearest cent' : '1234.567'}</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Beat 6: the practice loan                                           */
/* ------------------------------------------------------------------ */

const Loan: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const up = t(0.62);
	const lift = interpolate(f, [up, up + 24], [0, 1], clamp);
	const lines: [string, React.ReactNode, number, string?][] = [
		['Borrowed', '5000', 0.08],
		['Rate', '2% a month', 0.15],
		['Months', '6', 0.27],
		['Interest', '5000 × 2% × 6 = 600', 0.33],
		['Total', '5000 + 600 = 5600', 0.43],
		['Each month', <b style={{color: colors.good}}>934</b>, 0.66],
	];
	const ry = (v: number) => 340 - (v - 933) * 220;
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<div style={{position: 'absolute', left: 20, top: 0, width: 830, height: 600, background: PAPER, border: `5px solid ${topic.accent}`, borderRadius: 24, boxShadow: SHADOW, overflow: 'hidden'}}>
				<div style={{background: topic.accent, color: 'white', fontSize: 42, fontWeight: 800, padding: '12px 30px'}}>Practice loan · flat interest</div>
				{lines.map(([k, v, a], i) => {
					const o = appear(f, t(a));
					return (
						<div key={i} style={{display: 'flex', alignItems: 'center', height: 82, margin: '0 30px', borderBottom: '2px solid #DCCFA9', background: i === 5 && o > 0 ? '#E3F3EA' : undefined}}>
							<div style={{width: 250, fontSize: 40, fontWeight: 700, color: colors.muted}}>{k}</div>
							<div style={{fontSize: i === 5 ? 62 : 46, fontWeight: 800, color: BLUE, opacity: o, transform: `translateX(${(1 - o) * 30}px)`, whiteSpace: 'nowrap'}}>{v}</div>
						</div>
					);
				})}
			</div>
			{/* rounding up */}
			<div style={{opacity: appear(f, t(0.53))}}>
				<div style={{position: 'absolute', left: 910, top: 0, fontFamily: mono, fontSize: 56, fontWeight: 700}}>=ROUNDUP(5600/6,0)</div>
				<div style={{position: 'absolute', left: 1180, top: 90, width: 10, height: 290, borderRadius: 5, background: colors.ink}} />
				{[933, 934].map((v) => (
					<React.Fragment key={v}>
						<div style={{position: 'absolute', left: 1155, top: ry(v) - 5, width: 60, height: 10, background: colors.ink}} />
						<div style={{position: 'absolute', left: 1010, top: ry(v) - 36, width: 130, textAlign: 'right', fontSize: 56, fontWeight: 800, color: v === 934 && lift > 0.9 ? colors.good : colors.ink}}>{v}</div>
					</React.Fragment>
				))}
				<div style={{position: 'absolute', left: 1163, top: ry(933.33 + lift * 0.67) - 22, width: 44, height: 44, borderRadius: 22, background: lift > 0.9 ? colors.good : '#D9730D', border: '5px solid white', boxSizing: 'border-box'}} />
				<div style={{position: 'absolute', left: 1240, top: ry(933.33) - 28, fontSize: 44, fontWeight: 800, color: '#B4590A', opacity: 1 - lift * 0.4}}>933.33…</div>
				<Arrow x1={1460} y1={ry(933.33)} x2={1460} y2={ry(934)} p={lift} color={colors.good} w={12} />
				<div style={{position: 'absolute', left: 1500, top: 160, fontSize: 48, fontWeight: 800, color: colors.good, opacity: lift}}>UP</div>
			</div>
			<Chip x={910} y={410} bg="#CDEBD8" size={42} o={appear(f, t(0.74))} s={0.9 + 0.1 * pop(f, fps, t(0.74))}>
				934 × 6 = 5604 ✓ covers 5600
			</Chip>
			<Chip x={910} y={510} bg={GOLDEN} size={42} o={appear(f, t(0.82))} s={0.9 + 0.1 * pop(f, fps, t(0.82))}>
				📄 Real loans: read the terms
			</Chip>
		</div>
	);
};

/** Quiz: six payments of 933 or of 934; totals show `back` frames before the end. */
const QuizLoan: Visual = ({beatFrame: f, beats, back = 200}) => {
	const at = beats[0].dur - (back as number);
	return (
		<div style={{position: 'absolute', inset: 0}}>
			{[
				{fn: 'ROUND', v: 933, sum: 5598, ok: false},
				{fn: 'ROUNDUP', v: 934, sum: 5604, ok: true},
			].map((r, k) => (
				<div key={k} style={{position: 'absolute', left: 10, top: 10 + k * 112, display: 'flex', alignItems: 'center', gap: 12}}>
					<div style={{width: 220, fontFamily: mono, fontSize: 44, fontWeight: 700}}>{r.fn}</div>
					{Array.from({length: 6}).map((_, i) => (
						<div key={i} style={{width: 124, height: 84, borderRadius: 14, background: 'white', border: '4px solid #CFC7B5', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42, fontWeight: 800, color: BLUE, opacity: appear(f, 20 + i * 5 + k * 8)}}>
							{r.v}
						</div>
					))}
					<div style={{marginLeft: 20, fontSize: 48, fontWeight: 800, color: r.ok ? colors.good : colors.bad, opacity: appear(f, at + k * 20), whiteSpace: 'nowrap'}}>
						= {r.sum} {r.ok ? '✓' : '✗ 2 short'}
					</div>
				</div>
			))}
			<div style={{position: 'absolute', left: 1330, top: 78, fontSize: 48, fontWeight: 800, opacity: appear(f, 60) * (1 - appear(f, at - 10, 10))}}>Loan: 5600</div>
		</div>
	);
};

export const visuals = {VetCalendar, Steps: makeSteps({DayNumber, Subtract, WrongFormat, Edate, Round, Loan}), QuizLoan};
