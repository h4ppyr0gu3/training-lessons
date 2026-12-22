import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import lesson from '../../lessons/3-17.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, BrowserWindow, Btn, Cursor, Dialog, KeyCombo, Mark, Ripple, glide, kf} from './1-13';
import {BROWN, CalcWindow, DlgRow, TAB_COLORS, calcGeom, flash, makeCue, makeHookCue, salesCells, typed} from './3-13';
import type {CalcOpts, CellSpec, Cells, TabSpec} from './3-13';

/*
 * Lesson 3.17 "Links in a workbook".
 * Slide (exported): the "LinkJump" move, one view slides out to the left while
 * the next slides in from the right (p: 0..1).
 */

const C = TAB_COLORS;
const T: Record<string, TabSpec> = {
	Contents: {name: 'Contents', color: C.yellow},
	Sales: {name: 'Sales', color: C.green},
	Prices: {name: 'Prices', color: C.orange},
	Summary: {name: 'Summary', color: C.blue},
	Practice: {name: 'Practice', color: C.grey},
};
const ALL = [T.Contents, T.Sales, T.Prices, T.Summary, T.Practice];
const WHAT: Record<string, string> = {
	Sales: 'Every sale: date, crop, kg, price',
	Prices: "Today's price for each crop",
	Summary: 'Totals from the other tabs',
	Practice: 'Practice for $ and errors',
};
const NAMES = ['Sales', 'Prices', 'Summary', 'Practice'];
const link = (t: string, extra: Partial<CellSpec> = {}): CellSpec => ({v: t, link: true, bold: true, ...extra});
/** The Contents tab; `links` = how many of the four names are links. */
const contentsCells = (links = 4): Cells => {
	const c: Cells = {A1: 'Market sales workbook', A3: {v: 'Tab', bold: true, color: colors.ink}, B3: {v: 'What is on it', bold: true, color: colors.ink}};
	NAMES.forEach((n, i) => {
		c[`A${4 + i}`] = i < links ? link(n) : undefined;
		c[`B${4 + i}`] = WHAT[n];
	});
	c.A1 = {v: 'Market sales workbook', overflow: true, bold: true, z: 3};
	return c;
};
const SALES_COLS: [string, number][] = [['A', 190], ['B', 180], ['C', 90], ['D', 110], ['E', 130], ['F', 270], ['G', 100]];

export const Slide: React.FC<{p: number; w: number; h: number; from: React.ReactNode; to: React.ReactNode; back?: boolean}> = ({p, w, h, from, to, back}) => {
	const d = back ? -1 : 1;
	return (
		<div style={{position: 'absolute', left: -30, top: -20, width: w + 60, height: h + 60, overflow: 'hidden'}}>
			{p < 1 ? <div style={{position: 'absolute', left: 30 - d * p * (w + 80), top: 20}}>{from}</div> : null}
			{p > 0 ? <div style={{position: 'absolute', left: 30 + d * (1 - p) * (w + 80), top: 20}}>{to}</div> : null}
		</div>
	);
};

/* ---------------- hook ---------------- */

const MarketGate: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = makeHookCue(lesson)(beats);
	const tBoard = c('there is a signboard');
	const signs = [
		{t: 'Vegetables', e: '🍅', dir: -1, at: c('vegetables this'), col: C.green},
		{t: 'Grain', e: '🌽', dir: 1, at: c('grain that'), col: C.orange},
		{t: 'Animals', e: '🐐', dir: -1, at: c('animals over'), col: C.blue},
	];
	const tLost = c('It saves');
	const walk = kf(f, [[tLost, 0], [tLost + 50, 1]]);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			{/* gate */}
			<div style={{position: 'absolute', left: 20, top: 90, width: 34, height: 340, background: BROWN, borderRadius: 8}} />
			<div style={{position: 'absolute', left: 706, top: 90, width: 34, height: 340, background: BROWN, borderRadius: 8}} />
			<div style={{position: 'absolute', left: 0, top: 20, width: 760, height: 84, background: '#A8713C', borderRadius: 18, color: 'white', textAlign: 'center', fontSize: 54, fontWeight: 800, lineHeight: '80px', letterSpacing: 6}}>MARKET</div>
			<div style={{position: 'absolute', left: 0, top: 428, width: 760, height: 14, background: '#C9B78F', borderRadius: 7}} />
			{/* signboard */}
			<div style={{position: 'absolute', left: 367, top: 122, width: 26, height: 308, background: '#5E3A1A', borderRadius: 6, transform: `scaleY(${pop(f, fps, tBoard)})`, transformOrigin: '50% 100%'}} />
			{signs.map((s, i) => {
				const p = pop(f, fps, s.at);
				const w = 420;
				const x = s.dir < 0 ? 176 : 236;
				const pts = s.dir < 0 ? `46,0 ${w},0 ${w},78 46,78 0,39` : `0,0 ${w - 46},0 ${w},39 ${w - 46},78 0,78`;
				return (
					<div key={s.t} style={{position: 'absolute', left: x, top: 128 + i * 92, width: w, height: 78, transform: `scaleX(${p})`, transformOrigin: s.dir < 0 ? '60% 50%' : '40% 50%'}}>
						<svg width={w} height={78}>
							<polygon points={pts} fill={s.col} />
						</svg>
						<div style={{position: 'absolute', left: 0, top: 0, width: w, height: 78, lineHeight: '76px', textAlign: 'center', fontSize: 46, fontWeight: 800, color: 'white', whiteSpace: 'nowrap'}}>
							{s.e} {s.t}
						</div>
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 48 + walk * 26, top: 300, fontSize: 118, transform: 'scaleX(-1)', opacity: appear(f, 10)}}>{f > tLost ? '🚶🏾' : '🧍🏾'}</div>
			<div style={{position: 'absolute', left: 84, top: 226, fontSize: 74, fontWeight: 900, color: colors.bad, opacity: appear(f, 16) * (1 - appear(f, signs[0].at - 12))}}>?</div>
		</div>
	);
};

/* ---------------- contents tab ---------------- */

const conCue = makeCue(lesson, '3-17/ContentsTab');
const CON_COLS: [string, number][] = [['A', 340], ['B', 720]];

const ContentsTab: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = conCue(beats, beat);
	const tTab = c('a tab called');
	const tFront = c('at the front');
	const tList = c('It lists');
	const tWhat = c('and what is');
	const g1 = Math.min(1, pop(f, fps, tTab));
	const on = f > tTab + 14;
	const per = Math.max(7, (tWhat - tList) / 5);
	const tabs = f > tTab ? [{...T.Contents, grow: g1, glow: Math.max(flash(f, tTab, 40), flash(f, tFront, 40))}, ...ALL.slice(1)] : ALL.slice(1);
	const cells: Cells = {};
	if (f > tTab + 18) cells.A1 = {v: 'Market sales workbook', overflow: true, bold: true, z: 3};
	if (f > tList - 6) Object.assign(cells, {A3: {v: 'Tab', bold: true, color: colors.ink}, B3: {v: 'What is on it', bold: true, color: colors.ink, o: appear(f, tList)}});
	NAMES.forEach((n, i) => {
		const a = appear(f, tList + 4 + i * per, 10);
		const b = appear(f, tWhat + i * 9, 10);
		cells[`A${4 + i}`] = {v: n, bold: true, o: a, dx: (1 - a) * -30, bg: a > 0 ? `color-mix(in srgb, ${T[n].color} ${22 * a}%, white)` : undefined};
		cells[`B${4 + i}`] = {v: WHAT[n], o: b, dx: (1 - b) * 60};
	});
	const opts = {w: 1180, h: 626, tabs, tabFs: 38, rowH: 58, rows: [1, 2, 3, 4, 5, 6, 7, 8]};
	const s = pop(f, fps, 4);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{on ? (
				<CalcWindow {...opts} cols={CON_COLS} fs={40} cells={cells} active={0} sel="A1" formula="Market sales workbook" />
			) : (
				<CalcWindow {...opts} cols={SALES_COLS} fs={34} cells={salesCells()} active={0} sel="A1" formula="Date" />
			)}
			{/* the signboard */}
			<div style={{position: 'absolute', left: 1240, top: 10, width: 440, height: 600, transform: `scale(${s})`, transformOrigin: '50% 100%'}}>
				<div style={{position: 'absolute', left: 205, top: 40, width: 30, height: 560, background: '#5E3A1A', borderRadius: 8}} />
				<div style={{position: 'absolute', left: 30, top: 6, width: 380, height: 76, background: C.yellow, borderRadius: 14, textAlign: 'center', fontSize: 46, fontWeight: 800, lineHeight: '74px', color: colors.ink}}>Contents</div>
				{NAMES.map((n, i) => {
					const p = pop(f, fps, tList + 4 + i * per);
					const left = i % 2 === 1;
					const w = 350;
					return (
						<div key={n} style={{position: 'absolute', left: left ? 10 : 80, top: 110 + i * 100, width: w, height: 80, transform: `scaleX(${p})`}}>
							<svg width={w} height={80}>
								<polygon points={left ? `40,0 ${w},0 ${w},80 40,80 0,40` : `0,0 ${w - 40},0 ${w},40 ${w - 40},80 0,80`} fill={T[n].color} />
							</svg>
							<div style={{position: 'absolute', left: 0, top: 0, width: w, textAlign: 'center', lineHeight: '78px', color: 'white', fontSize: 44, fontWeight: 800}}>{n}</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

/* ---------------- Ctrl + K ---------------- */

const kCue = makeCue(lesson, '3-17/CtrlK');

/** The Hyperlink dialog: kinds on the left, fields on the right. */
const LinkDialog: React.FC<{x: number; y: number; h?: number; kind: 'Internet' | 'Document'; kindHot?: number; o?: number; s?: number; children: React.ReactNode; okHot?: number}> = ({x, y, h = 470, kind, kindHot = 0, o = 1, s = 1, children, okHot = 0}) => (
	<Dialog x={x} y={y} w={960} h={h} title="Hyperlink" opacity={o} scale={s}>
		<div style={{position: 'absolute', left: 0, top: 0, width: 220, height: '100%', background: '#E9E7E4', borderRight: '2px solid #CFCBC5'}}>
			{(['Internet', 'Mail', 'Document', 'New Document'] as const).map((k, i) => (
				<div key={k} style={{position: 'absolute', left: 8, right: 8, top: 14 + i * 84, height: 72, lineHeight: '72px', borderRadius: 12, padding: '0 14px', fontSize: k.length > 9 ? 26 : 32, fontWeight: 700, background: k === kind ? '#3584E4' : 'transparent', color: k === kind ? 'white' : '#444', boxShadow: k === kind && kindHot ? `0 0 0 ${6 * kindHot}px #F2B705` : 'none', whiteSpace: 'nowrap'}}>{k}</div>
			))}
		</div>
		<div style={{position: 'absolute', left: 220, top: 0, right: 0, bottom: 0}}>
			{children}
			<div style={{position: 'absolute', right: 24, bottom: 18}}>
				<Btn label="OK" primary hot={okHot} />
			</div>
		</div>
	</Dialog>
);

const CtrlK: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = kCue(beats, beat);
	const conOpts = {w: 1700, h: 626, cols: [['A', 360], ['B', 700], ['C', 200], ['D', 200]] as [string, number][], rows: [1, 2, 3, 4, 5, 6, 7, 8], rowH: 58, tabFs: 38, tabs: ALL};
	const g = calcGeom(conOpts);
	const A4 = g.rect('A4');
	if (beat === 0) {
		const tClick = c('Click a cell');
		const tK = c('press Control');
		const tDoc = c('Choose Document');
		const tPath = c('Leave the path');
		const tFile = c('which means');
		const tTarget = c('Click Target');
		const tPick = c('pick the Sales');
		const tApply = c('then Apply');
		const tClose = c('and Close');
		const tText = c('Type the text');
		const tOk = c('and click OK');
		const DX = 700;
		const DY = 20;
		const open = f > tK + 26 && f < tOk + 26;
		const s = spring({frame: f - tK - 26, fps, config: {damping: 16}});
		const list = f > tTarget + 14 && f < tClose + 14;
		const picked = f > tPick + 12;
		const done = f > tOk + 26;
		const cells = contentsCells(0);
		if (done) cells.A4 = link('Sales', {ring: flash(f, tOk + 28, 60)});
		// target list window: over the lower left
		const LX = 330;
		const LY = 230;
		const cur = glide(f, [
			[0, 900, 470],
			[tClick + 14, A4.cx, A4.cy],
			[tK + 26, A4.cx, A4.cy],
			[tDoc + 6, DX + 120, DY + 42 + 14 + 2 * 84 + 40],
			[tPath + 4, DX + 120, DY + 42 + 14 + 2 * 84 + 40],
			[tTarget + 8, DX + 890, DY + 42 + 152],
			[tTarget + 18, DX + 890, DY + 42 + 152],
			[tPick + 8, LX + 150, LY + 42 + 106],
			[tApply - 6, LX + 150, LY + 42 + 106],
			[tApply + 8, LX + 180, LY + 42 + 286],
			[tClose + 8, LX + 350, LY + 42 + 286],
			[tText, DX + 560, DY + 42 + 262],
			[tOk, DX + 560, DY + 42 + 262],
			[tOk + 16, DX + 870, DY + 42 + 386],
		]);
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<CalcWindow {...conOpts} fs={40} cells={cells} active={0} sel={f > tClick + 14 ? 'A4' : 'A1'} formula={done ? 'Sales' : ''} />
				<KeyCombo keys={['Ctrl', 'K']} f={f} at={tK} hold={Math.max(34, tDoc - tK - 16)} x={90} y={410} size={56} />
				{open ? (
					<LinkDialog x={DX} y={DY} h={484} kind={f > tDoc + 6 ? 'Document' : 'Internet'} kindHot={flash(f, tDoc + 6)} o={Math.min(1, s)} s={0.88 + 0.12 * s} okHot={flash(f, tOk + 8, 24)}>
						{f > tDoc + 6 ? (
							<>
								<DlgRow x={24} y={26} label="Path:" labelW={110} value="" w={560} hot={flash(f, tPath, 60)} />
								<div style={{position: 'absolute', left: 172, top: 36, fontSize: 30, fontWeight: 700, color: '#5F6864', opacity: appear(f, tFile - 4)}}>empty = this file</div>
								<DlgRow x={24} y={124} label="Target:" labelW={110} value={f > tApply + 10 ? 'Sales' : ''} w={440} hot={flash(f, tApply + 10, 40)} />
								<div style={{position: 'absolute', left: 612, top: 124, width: 100, height: 56, borderRadius: 10, background: '#DCE9F9', border: '3px solid #3584E4', boxSizing: 'border-box', textAlign: 'center', fontSize: 34, lineHeight: '48px', boxShadow: flash(f, tTarget, 40) ? `0 0 0 ${7 * flash(f, tTarget, 40)}px #F2B705` : 'none'}}>🎯</div>
								<div style={{position: 'absolute', left: 430, top: 186, width: 286, textAlign: 'right', fontSize: 27, fontWeight: 700, color: '#444', opacity: appear(f, tTarget - 6)}}>Target in Document</div>
								<DlgRow x={24} y={234} label="Text:" labelW={110} value={typed('Sales', f, tText + 6, tOk - 4)} w={560} hot={flash(f, tText, 40)} />
							</>
						) : (
							<DlgRow x={24} y={26} label="URL:" labelW={110} value="" w={560} />
						)}
					</LinkDialog>
				) : null}
				{list ? (
					<Dialog x={LX} y={LY} w={460} h={376} title="Target in Document" opacity={appear(f, tTarget + 14, 8)}>
						<div style={{position: 'absolute', left: 22, top: 14, right: 22, height: 238, background: 'white', border: '3px solid #A9A49B', borderRadius: 8, overflow: 'hidden', fontSize: 32, fontWeight: 700}}>
							<div style={{padding: '4px 14px', color: '#555'}}>▼ Sheets</div>
							{['Contents', 'Sales', 'Prices', 'Summary'].map((n) => (
								<div key={n} style={{height: 45, lineHeight: '45px', padding: '0 14px 0 50px', background: n === 'Sales' && picked ? '#3584E4' : 'white', color: n === 'Sales' && picked ? 'white' : BROWN}}>{n}</div>
							))}
						</div>
						<div style={{position: 'absolute', right: 22, bottom: 14, display: 'flex', gap: 14}}>
							<Btn label="Apply" primary hot={flash(f, tApply + 8, 24)} />
							<Btn label="Close" hot={flash(f, tClose + 6, 18)} />
						</div>
					</Dialog>
				) : null}
				<Cursor x={cur.x} y={cur.y} size={60} opacity={done ? 0.0 : 1} />
				<Ripple x={cur.x} y={cur.y} f={f} at={[tClick + 15, tDoc + 6, tTarget + 9, tPick + 10, tApply + 9, tClose + 9, tOk + 17]} />
			</div>
		);
	}
	const tHold = c('hold Control');
	const tJump = c('and click');
	const tPlain = c('A plain click');
	const tOnly = c('only selects');
	const tEx = c('In Excel');
	const w = 1140;
	const con: CalcOpts = {...conOpts, w, cols: [['A', 320], ['B', 700]]};
	const gc = calcGeom(con);
	const a4 = gc.rect('A4');
	const jump = kf(f, [[tJump + 14, 0], [tJump + 40, 1]]);
	const back = kf(f, [[tPlain - 14, 0], [tPlain, 1]]);
	const cells = contentsCells(1);
	cells.A4 = link('Sales', {ring: f < tJump + 16 ? 0.5 + 0.5 * Math.sin(f / 6) : 0});
	const selected = f > tOnly;
	const contents = <CalcWindow {...con} fs={37} cells={cells} active={0} sel={selected || f > tJump + 12 ? 'A4' : 'A1'} formula={selected || f > tJump + 12 ? 'Sales' : ''} />;
	const sales = <CalcWindow {...con} cols={SALES_COLS} fs={33} cells={salesCells()} active={1} sel="A1" formula="Date" />;
	const cur = glide(f, [[0, 820, 460], [tHold, 820, 460], [tJump + 4, a4.x + 80, a4.cy + 4], [tPlain, a4.x + 80, a4.cy + 4]]);
	const ctrlDown = f > tHold && f < tPlain - 16;
	const card = (y: number, h: number, at: number, title: string, res: string, ok: string, keycap?: boolean) => (
		<div style={{position: 'absolute', left: 1190, top: y, width: 510, height: h, background: 'white', borderRadius: 24, border: `5px solid ${ok}`, boxSizing: 'border-box', padding: '16px 26px', opacity: appear(f, at), transform: `translateX(${(1 - appear(f, at)) * 50}px)`}}>
			<div style={{fontSize: 42, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 12}}>
				{keycap ? <><span style={{background: ctrlDown ? '#FCE9A8' : 'white', border: '4px solid #B9B0A0', borderRadius: 12, padding: '4px 18px', boxShadow: `0 ${ctrlDown ? 0 : 7}px 0 #B9B0A0`, transform: `translateY(${ctrlDown ? 7 : 0}px)`}}>Ctrl</span> + </> : null}
				{title}
			</div>
			<div style={{fontSize: 40, fontWeight: 800, color: ok, marginTop: 14}}>{res}</div>
		</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{f < tPlain - 14 ? <Slide p={jump} w={w} h={630} from={contents} to={sales} /> : <Slide p={back} w={w} h={630} from={sales} to={contents} back />}
			{jump < 0.1 || back > 0.95 ? <Cursor x={cur.x} y={cur.y} kind={ctrlDown && f > tHold + 10 ? 'hand' : 'arrow'} size={64} /> : null}
			<Ripple x={cur.x} y={cur.y} f={f} at={[tJump + 8, tOnly - 4]} />
			{card(10, 170, tHold - 4, '🖱️ click', 'jump to the tab ✓', colors.good, true)}
			{card(206, 170, tPlain, '🖱️ plain click', 'only selects the cell', '#B87503')}
			{card(402, 200, tEx, 'Excel, Google Sheets', '🖱️ plain click jumps ✓', '#3670C0')}
		</div>
	);
};

/* ---------------- HYPERLINK formula ---------------- */

const hCue = makeCue(lesson, '3-17/HyperlinkFormula');

const HyperlinkFormula: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = hCue(beats, beat);
	const tEq = c('Equals HYPERLINK');
	const tOpen = c('open bracket', true);
	const tHash = c('hash Prices');
	const tA1 = c('A one', true);
	const tComma = c('comma, in');
	const tWord = c('quotes Prices, close');
	const tEnd = c('close bracket', true);
	const tMeans = c('The hash means');
	const tSecond = c('The second part');
	const WHERE = '#C97A1C';
	const SHOW = '#1A5FD0';
	const a = typed('=HYPERLINK(', f, tEq, tOpen);
	const b = typed('"#Prices.A1"', f, tHash - 10, tA1);
	const comma = f > tComma ? ',' : '';
	const d = typed('"Prices"', f, tWord, tEnd - 10);
	const e = f > tEnd - 6 ? ')' : '';
	const done = f > tEnd + 14;
	const hashS = 1 + 0.35 * flash(f, tMeans, 60);
	const opts = {w: 1180, h: 340, cols: [['A', 380], ['B', 740]] as [string, number][], rows: [3, 4, 5], rowH: 72, tabFs: 36, bar: false, tabs: ALL.map((t) => ({...t, glow: t.name === 'Prices' ? flash(f, tMeans + 20, 70) : 0}))};
	const cells: Cells = {A3: {v: 'Tab', bold: true, color: colors.ink}, B3: {v: 'What is on it', bold: true, color: colors.ink}, A4: link('Sales'), B4: 'Every sale: date, crop, kg, price', A5: done ? link('Prices', {ring: Math.max(flash(f, tEnd + 14, 30), flash(f, tSecond + 10, 70))}) : undefined, B5: "Today's price for each crop"};
	const label = (t: string, col: string, at: number, left: number, w: number) => (
		<div style={{position: 'absolute', left, top: 142, width: w, textAlign: 'center', opacity: appear(f, at), transform: `translateY(${(1 - appear(f, at)) * -20}px)`}}>
			<svg width={w} height={26} style={{display: 'block'}}>
				<path d={`M 4 4 V 14 H ${w - 4} V 4 M ${w / 2} 14 V 26`} stroke={col} strokeWidth={6} fill="none" />
			</svg>
			<span style={{fontSize: 44, fontWeight: 800, color: col, whiteSpace: 'nowrap'}}>{t}</span>
		</div>
	);
	// Ubuntu Mono: every letter has the same width, so parts can be placed exactly.
	const FS = 86;
	const cw = 1620 / 33;
	const L0 = 40;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 0, top: 6, width: 1700, height: 130, background: 'white', borderRadius: 24, border: '5px solid #1B7F79', boxSizing: 'border-box', fontFamily: mono, fontSize: FS, fontWeight: 700, lineHeight: '118px'}}>
				{[
					...[...a].map((ch) => ({ch, col: colors.ink})),
					...[...b].map((ch) => ({ch, col: WHERE})),
					...[...comma].map((ch) => ({ch, col: colors.ink})),
					...[...d].map((ch) => ({ch, col: SHOW})),
					...[...e].map((ch) => ({ch, col: colors.ink})),
				].map((q, i) => (
					<span key={i} style={{position: 'absolute', left: L0 + i * cw - 10, width: cw + 20, textAlign: 'center', color: q.col, transform: q.ch === '#' ? `scale(${hashS})` : undefined, background: q.ch === '#' && hashS > 1.02 ? '#FCE9A8' : undefined}}>{q.ch}</span>
				))}
			</div>
			{label('where', WHERE, tA1 - 6, L0 + 11 * cw, 12 * cw)}
			{label('text to show', SHOW, tEnd - 10, L0 + 24 * cw, 8 * cw)}
			<div style={{position: 'absolute', left: 0, top: 272}}>
				<CalcWindow {...opts} fs={42} cells={cells} active={0} sel="A5" />
			</div>
			<div style={{position: 'absolute', left: 1220, top: 282, width: 480, height: 150, borderRadius: 24, background: '#FDF1E1', border: `5px solid ${WHERE}`, boxSizing: 'border-box', padding: '16px 26px', fontSize: 42, fontWeight: 800, transform: `scale(${pop(f, fps, tMeans)})`}}>
				<span style={{fontFamily: mono, color: WHERE, fontSize: 56}}>#</span> = inside this file
				<div style={{fontSize: 36, color: colors.muted}}>tab Prices, cell A1</div>
			</div>
			<div style={{position: 'absolute', left: 1220, top: 452, width: 480, height: 150, borderRadius: 24, background: '#E8F0FC', border: `5px solid ${SHOW}`, boxSizing: 'border-box', padding: '16px 26px', fontSize: 42, fontWeight: 800, transform: `scale(${pop(f, fps, tSecond)})`}}>
				<span style={{color: SHOW, textDecoration: 'underline'}}>Prices</span>
				<div style={{fontSize: 36, color: colors.muted}}>the word you see</div>
			</div>
		</div>
	);
};

/* ---------------- web, and back to Contents ---------------- */

const wCue = makeCue(lesson, '3-17/WebAndBack');

const WebAndBack: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = wCue(beats, beat);
	const opts: CalcOpts = {w: 1700, h: 626, cols: [['A', 420], ['B', 700], ['C', 180], ['D', 200]], rows: [1, 3, 4, 5, 6, 7, 9, 11], rowH: 58, tabFs: 38, tabs: ALL};
	if (beat === 0) {
		const tWeb = c('A link can');
		const tK = c('Control K');
		const tInt = c('choose Internet');
		const tType = c('and type the');
		const tOpen = c('It opens');
		const tOnly = c('only when');
		const cells = contentsCells(4);
		cells.A9 = 'Number of sales';
		cells.B9 = 12;
		const url = 'https://www.libreoffice.org';
		const dlgOn = f > tK + 24 && f < tOpen - 14;
		const made = f > tOpen - 14;
		if (made) cells.A11 = link('LibreOffice website', {ring: flash(f, tOpen - 14, 40)});
		const s = spring({frame: f - tK - 24, fps, config: {damping: 16}});
		const p = kf(f, [[tOpen + 14, 0], [tOpen + 42, 1]]);
		const g = calcGeom(opts);
		const a11 = g.rect('A11');
		const cur = glide(f, [[tOpen - 20, 900, 420], [tOpen + 4, a11.x + 160, a11.cy + 4]]);
		const wifi = appear(f, tOnly);
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<Slide
					p={p}
					w={1700}
					h={630}
					from={<CalcWindow {...opts} fs={40} cells={cells} active={0} sel="A11" formula={made ? 'LibreOffice website' : ''} />}
					to={
						<BrowserWindow w={1700} h={626} url={url} tabs={[{title: 'LibreOffice', active: true}]}>
							<div style={{textAlign: 'center', paddingTop: 60}}>
								<div style={{fontSize: 130, lineHeight: 1.1}}>🌍</div>
								<div style={{fontSize: 76, fontWeight: 800, color: colors.ink}}>LibreOffice</div>
								<div style={{fontSize: 40, fontWeight: 700, color: colors.muted}}>a web page, in the browser</div>
							</div>
						</BrowserWindow>
					}
				/>
				<div style={{position: 'absolute', left: 1240, top: 400, zIndex: 12, fontSize: 130, opacity: appear(f, tWeb) * (1 - appear(f, tK + 14)), transform: `scale(${pop(f, fps, tWeb)})`}}>🌍</div>
				<KeyCombo keys={['Ctrl', 'K']} f={f} at={tK} hold={34} x={560} y={400} size={56} />
				{dlgOn ? (
					<LinkDialog x={690} y={40} h={420} kind={f > tInt + 6 ? 'Internet' : 'Document'} kindHot={flash(f, tInt + 6)} o={Math.min(1, s)} s={0.88 + 0.12 * s} okHot={flash(f, tOpen - 30, 20)}>
						{f > tInt + 6 ? (
							<>
								<DlgRow x={24} y={40} label="URL:" labelW={90} value={typed(url, f, tType, tOpen - 44)} w={590} hot={flash(f, tType, 50)} />
								<DlgRow x={24} y={150} label="Text:" labelW={90} value={f > tOpen - 40 ? 'LibreOffice website' : ''} w={590} />
							</>
						) : null}
					</LinkDialog>
				) : null}
				{made && p < 0.1 ? <Cursor x={cur.x} y={cur.y} kind="hand" size={64} /> : null}
				<Ripple x={cur.x} y={cur.y} f={f} at={tOpen + 8} />
				<KeyCombo keys={['Ctrl', 'click']} f={f} at={tOpen - 4} hold={26} x={560} y={400} size={50} />
				<div style={{position: 'absolute', left: 400, top: 496, width: 900, height: 100, borderRadius: 26, background: '#D98E04', color: 'white', fontSize: 48, fontWeight: 800, textAlign: 'center', lineHeight: '100px', transform: `scale(${wifi})`, zIndex: 30}}>📶 needs the internet</div>
			</div>
		);
	}
	const tPut = c('Put a Back');
	const tEach = c('on each tab');
	const tNob = c('so nobody');
	const tNow = c('Now anyone');
	const tStart = c('starts at the');
	const W2 = 520;
	const p1 = pop(f, fps, tPut + 6);
	const p2 = pop(f, fps, tEach);
	const mini = (x: number, y: number, title: string, color: string, body: React.ReactNode, glow: number, dim = 1) => (
		<div style={{position: 'absolute', left: x, top: y, width: W2, height: 270, background: 'white', borderRadius: 18, border: `6px solid ${color}`, boxSizing: 'border-box', boxShadow: glow ? `0 0 0 ${12 * glow}px rgba(242,183,5,0.75)` : '0 10px 22px rgba(0,0,0,0.12)', opacity: dim}}>
			<div style={{padding: '14px 22px', fontSize: 36, fontWeight: 800}}>{body}</div>
			<div style={{position: 'absolute', left: 18, bottom: -62, height: 62, padding: '0 28px', borderRadius: '0 0 16px 16px', background: color, color: 'white', fontSize: 40, fontWeight: 800, lineHeight: '58px'}}>{title}</div>
		</div>
	);
	const backLink = (s: number) => (
		<div style={{color: '#1A5FD0', textDecoration: 'underline', fontSize: 38, transform: `scale(${s})`, transformOrigin: '0 50%', whiteSpace: 'nowrap', background: '#EAF2FE', borderRadius: 10, padding: '4px 12px', display: 'inline-block'}}>← Back to Contents</div>
	);
	const line = (a: string, b: string) => (
		<div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 36}}>
			<span style={{color: BROWN}}>{a}</span>
			<span style={{color: BLUE}}>{b}</span>
		</div>
	);
	// a visitor dot jumps Contents → Prices → Contents → Summary → Contents
	const pts: [number, number][] = [[850, 150], [300, 420], [850, 150], [1400, 420], [850, 150]];
	const tour0 = tNob;
	const leg = Math.max(18, (tNow - tNob - 6) / 4);
	const k = Math.max(0, Math.min(3.999, (f - tour0) / leg));
	const seg = Math.floor(k);
	const q = kf(k - seg, [[0.25, 0], [0.95, 1]]);
	const from = pts[seg];
	const to = pts[seg + 1];
	const vx = interpolate(q, [0, 1], [from[0], to[0]]);
	const vy = interpolate(q, [0, 1], [from[1], to[1]]) - Math.sin(q * Math.PI) * 90;
	const arrow = (d: string, o: number, col: string) => <path d={d} stroke={col} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{mini(590, 0, 'Contents', '#D3A50F', (
				<>
					<div>Market sales workbook</div>
					{['Sales', 'Prices', 'Summary'].map((n) => (
						<div key={n} style={{color: '#1A5FD0', textDecoration: 'underline', marginTop: 6}}>{n}</div>
					))}
				</>
			), f > tStart ? 0.6 + 0.4 * Math.sin(f / 6) : 0)}
			{mini(40, 280, 'Prices', C.orange!, <>{line('Maize', '45')}{line('Beans', '130')}<div style={{marginTop: 20}}>{backLink(p1)}</div></>, 0)}
			{mini(1140, 280, 'Summary', C.blue!, <>{line('Total money', '21500')}{line('Number of sales', '12')}<div style={{marginTop: 20}}>{backLink(p2)}</div></>, 0)}
			<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}>
				{arrow('M 575 90 C 420 90, 330 150, 300 262 M 278 236 L 300 264 L 328 244', appear(f, 8), '#1A5FD0')}
				{arrow('M 1125 90 C 1280 90, 1370 150, 1400 262 M 1372 244 L 1400 264 L 1422 236', appear(f, 14), '#1A5FD0')}
				{arrow('M 575 470 C 680 470, 760 440, 780 356 M 758 380 L 781 352 L 802 382', appear(f, tPut + 20), colors.good)}
				{arrow('M 1125 470 C 1020 470, 940 440, 920 356 M 898 382 L 919 352 L 942 380', appear(f, tEach + 14), colors.good)}
			</svg>
			{f > tour0 - 6 && f < tStart + 400 ? (
				<div style={{position: 'absolute', left: (f > tNow ? 850 : vx) - 55, top: (f > tNow ? 150 : vy) - 60, fontSize: 104, zIndex: 20, filter: 'drop-shadow(0 6px 6px rgba(0,0,0,0.3))'}}>🧍🏾</div>
			) : null}
			<Mark x={1130} y={30} ok s={pop(f, fps, tStart)} size={84} />
			<div style={{position: 'absolute', left: 600, top: 520, width: 500, textAlign: 'center', fontSize: 46, fontWeight: 800, color: topic.accent, opacity: appear(f, tNow)}}>start at the signboard</div>
		</div>
	);
};

export const visuals = {MarketGate, ContentsTab, CtrlK, HyperlinkFormula, WebAndBack};
