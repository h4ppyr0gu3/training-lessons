import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import lesson from '../../lessons/3-16.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Cursor, KeyCombo, Mark, Menu, Ripple, UI, glide, kf, menuRowY} from './1-13';
import {BROWN, CalcWindow, PRICES, TAB_COLORS, calcGeom, flash, makeCue, makeHookCue, priceCells, salesCells, typed} from './3-13';
import type {CellSpec, Cells, TabSpec} from './3-13';

/*
 * Lesson 3.16 "Sheet tabs". CalcWindow (from 3-13) draws the tab bar;
 * TabsEdit shows a big one where tabs are added, renamed, coloured, dragged,
 * copied, deleted and brought back. MiniSheet (exported) is a small page with
 * a title and rows, for flying tables about.
 */

const C = TAB_COLORS;
const SALES_COLS: [string, number][] = [['A', 190], ['B', 190], ['C', 90], ['D', 110], ['E', 130], ['F', 270], ['G', 100]];

export const MiniSheet: React.FC<{title: string; color: string; rows: [string, string][]; w?: number; rowH?: number; fs?: number}> = ({title, color, rows, w = 360, rowH = 54, fs = 33}) => (
	<div style={{width: w, background: 'white', borderRadius: 16, overflow: 'hidden', border: `5px solid ${color}`, boxShadow: '0 12px 24px rgba(0,0,0,0.18)', boxSizing: 'border-box', fontFamily: UI}}>
		<div style={{background: color, color: 'white', fontWeight: 800, fontSize: fs + 3, padding: '6px 18px'}}>{title}</div>
		{rows.map(([a, b], i) => (
			<div key={i} style={{display: 'flex', justifyContent: 'space-between', height: rowH, alignItems: 'center', padding: '0 18px', fontSize: fs, fontWeight: 800, borderTop: i ? '2px solid #E4DCCB' : undefined, whiteSpace: 'nowrap'}}>
				<span style={{color: BROWN}}>{a}</span>
				<span style={{color: BLUE}}>{b}</span>
			</div>
		))}
	</div>
);

/* ---------------- hook: the box file ---------------- */

const BoxFile: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = makeHookCue(lesson)(beats);
	const parts = [
		{t: 'Members', col: C.green, at: c('Members in')},
		{t: 'Payments', col: C.orange, at: c('payments in')},
		{t: 'Prices', col: C.blue, at: c('prices in')},
	];
	const tNever = c('You never');
	const try_ = kf(f, [[tNever, 0], [tNever + 24, 1], [tNever + 36, 1], [tNever + 56, 0]]);
	return (
		<div style={{position: 'relative', width: 760, height: 460, transform: `scale(${pop(f, fps, 2)})`}}>
			{/* back of the box */}
			<div style={{position: 'absolute', left: 30, top: 60, width: 700, height: 370, background: '#8C6239', borderRadius: 16}} />
			{parts.map((p, i) => {
				const up = pop(f, fps, p.at);
				const y = 100 + i * 78;
				return (
					<div key={p.t} style={{position: 'absolute', left: 60, top: y + (1 - up) * 90, width: 640, height: 330 - i * 78, opacity: Math.min(1, up * 1.5)}}>
						<div style={{position: 'absolute', left: 20 + i * 205, top: -52, width: 195, height: 60, borderRadius: '16px 16px 0 0', background: p.col, color: 'white', textAlign: 'center', fontSize: 37, fontWeight: 800, lineHeight: '58px'}}>{p.t}</div>
						<div style={{position: 'absolute', left: 0, top: 0, width: 640, height: '100%', background: p.col, borderRadius: 10, boxShadow: '0 -4px 8px rgba(0,0,0,0.15)'}} />
						<div style={{position: 'absolute', left: 24, top: 12, width: 592, height: '100%', background: '#FFFDF3', borderRadius: 4}} />
					</div>
				);
			})}
			{/* front of the box */}
			<div style={{position: 'absolute', left: 14, top: 340, width: 732, height: 112, background: '#A87646', borderRadius: 16, textAlign: 'center', color: 'white', fontSize: 46, fontWeight: 800, lineHeight: '108px'}}>Co-op file</div>
			{/* a price card tries the members part, and is sent back */}
			{f > tNever - 2 ? (
				<div style={{position: 'absolute', left: interpolate(try_, [0, 1], [230, 190]), top: interpolate(try_, [0, 1], [272, 90]), width: 230, background: 'white', border: `5px solid ${try_ > 0.9 ? colors.bad : C.blue}`, borderRadius: 12, textAlign: 'center', fontSize: 36, fontWeight: 800, padding: '8px 0', transform: `rotate(${try_ * -8}deg)`, color: BROWN}}>
					Maize <span style={{color: BLUE}}>45</span>
				</div>
			) : null}
			<Mark x={410} y={96} ok={false} s={kf(f, [[tNever + 22, 0], [tNever + 28, 1], [tNever + 60, 1], [tNever + 68, 0]])} size={80} />
		</div>
	);
};

/* ---------------- tour ---------------- */

const tourCue = makeCue(lesson, '3-16/TabsTour');
const practiceCells: Cells = {A1: 'Price per kg', B1: 45, A3: 'Kg', B3: 'Money', A4: 10, B4: 450, A5: 20, B5: 900, A6: 30, B6: 1350, A7: 40, B7: 1800, A8: 50, B8: 2250};

const TabsTour: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = tourCue(beats, beat);
	const base = {w: 1180, h: 626, title: 'market-sales.ods — LibreOffice Calc', cols: SALES_COLS, rows: [1, 2, 3, 4, 5, 6, 7, 8], rowH: 50, tabFs: 34};
	const pracCols: [string, number][] = [['A', 280], ['B', 280], ['C', 160], ['D', 160], ['E', 200]];
	const label = (t: string, sub: string, at: number, y: number, hot: boolean) => (
		<div style={{position: 'absolute', left: 1240, top: y, width: 450, height: 150, borderRadius: 24, background: hot ? topic.accent : 'white', color: hot ? 'white' : colors.ink, border: `5px solid ${topic.accent}`, boxSizing: 'border-box', padding: '14px 26px', opacity: appear(f, at), transform: `translateX(${(1 - appear(f, at)) * 50}px)`}}>
			<div style={{fontSize: 50, fontWeight: 800}}>{t}</div>
			<div style={{fontSize: 38, fontWeight: 700, opacity: 0.9}}>{sub}</div>
		</div>
	);
	if (beat === 0) {
		const tBook = c('A Calc file');
		const tSheet = c('Each page');
		const tTab = c('At the bottom');
		const tClick = c('Click a tab');
		const onP = f > tClick + 16;
		const tabs: TabSpec[] = [{name: 'Sales', color: C.green, glow: flash(f, tTab, 60)}, {name: 'Practice', color: C.grey, glow: Math.max(flash(f, tTab + 12, 60), flash(f, tClick + 14, 40))}];
		const opts = {...base, tabs, cols: onP ? pracCols : SALES_COLS};
		const g = calcGeom(opts);
		const cur = glide(f, [[tTab, 900, 420], [tTab + 30, g.tabs[0].cx, g.tabs[0].cy + 6], [tClick, g.tabs[0].cx, g.tabs[0].cy + 6], [tClick + 14, g.tabs[1].cx, g.tabs[1].cy + 6]]);
		const ring = (x: number, y: number, w: number, h: number, a: number) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, border: `9px solid #F2B705`, borderRadius: 16, boxSizing: 'border-box', opacity: a, zIndex: 20}} />;
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<div style={{transform: `scale(${0.94 + 0.06 * pop(f, fps, 0)})`}}>
					<CalcWindow {...opts} cells={onP ? practiceCells : salesCells()} active={onP ? 1 : 0} sel="A1" formula={onP ? 'Price per kg' : 'Date'} />
				</div>
				{ring(-8, -8, 1198, 644, appear(f, tBook + 6) * (1 - appear(f, tSheet - 4)))}
				{ring(0, 94, 1182, 470, appear(f, tSheet + 6) * (1 - appear(f, tTab - 4)))}
				{label('Workbook', 'the whole file', tBook + 6, 20, f < tSheet)}
				{label('Sheet', 'one page in it', tSheet + 6, 200, f >= tSheet && f < tTab)}
				{label('Tab', 'the page’s label', tTab + 6, 380, f >= tTab)}
				{f > tTab ? <Cursor x={cur.x} y={cur.y} /> : null}
				<Ripple x={cur.x} y={cur.y} f={f} at={tClick + 15} />
			</div>
		);
	}
	const tDown = c('Control and Page Down');
	const tUp = c('Control and Page Up');
	const tFn = c('On small laptops');
	const pos = kf(f, [[tDown + 14, 0], [tDown + 30, 1], [tUp + 14, 1], [tUp + 30, 0]]);
	const onP = pos > 0.5;
	const tabs: TabSpec[] = [{name: 'Sales', color: C.green}, {name: 'Practice', color: C.grey}];
	const opts = {...base, tabs, cols: onP ? pracCols : SALES_COLS};
	const g = calcGeom(opts);
	const keyBox = (keys: string[], arrow: string, sub: string, at: number, y: number, press: number) => (
		<div style={{position: 'absolute', left: 1225, top: y, width: 475, textAlign: 'center', opacity: appear(f, at)}}>
			<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, fontSize: 40, fontWeight: 800}}>
				{keys.map((k, i) => (
					<React.Fragment key={k}>
						{i ? '+' : null}
						<div style={{background: 'white', border: '4px solid #B9B0A0', borderRadius: 14, boxShadow: `0 ${8 * (1 - press)}px 0 #B9B0A0`, transform: `translateY(${press * 8}px)`, padding: '12px 18px', fontSize: 38, whiteSpace: 'nowrap'}}>{k}</div>
					</React.Fragment>
				))}
			</div>
			<div style={{fontSize: 42, fontWeight: 800, color: topic.accent, marginTop: 20}}>{arrow} {sub}</div>
		</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<CalcWindow {...opts} cells={onP ? practiceCells : salesCells()} active={onP ? 1 : 0} sel="A1" formula={onP ? 'Price per kg' : 'Date'}>
				<div style={{position: 'absolute', left: interpolate(pos, [0, 1], [g.tabs[0].x, g.tabs[1].x]) - 5, top: g.tabY - 5, width: interpolate(pos, [0, 1], [g.tabs[0].w, g.tabs[1].w]) + 10, height: g.tabH + 8, border: '7px solid #F2B705', borderRadius: 12, boxSizing: 'border-box', zIndex: 12, opacity: appear(f, 8)}} />
			</CalcWindow>
			<div style={{position: 'absolute', left: 1225, top: 0, width: 475, textAlign: 'center', fontSize: 80, opacity: 1 - appear(f, tDown - 4), transform: `translateY(${appear(f, 10) * 60}px)`}}>
				🖱️<div style={{position: 'absolute', left: 170, top: 46, width: 140, height: 10, borderRadius: 5, background: colors.bad, transform: 'rotate(-25deg)'}} />
			</div>
			{keyBox(['Ctrl', 'Page Down'], '→', 'next tab', tDown - 4, 30, flash(f, tDown + 8, 34))}
			{keyBox(['Ctrl', 'Page Up'], '←', 'tab before', tUp - 4, 230, flash(f, tUp + 8, 34))}
			<div style={{position: 'absolute', left: 1235, top: 440, width: 455, borderRadius: 22, background: '#FDF1E1', border: `5px solid ${C.orange}`, boxSizing: 'border-box', textAlign: 'center', padding: '14px 10px', fontSize: 40, fontWeight: 800, transform: `scale(${pop(f, fps, tFn)})`}}>
				💻 Small laptop?
				<div style={{fontSize: 36, marginTop: 8}}>hold <span style={{background: 'white', border: '3px solid #B9B0A0', borderRadius: 10, padding: '2px 14px'}}>Fn</span> too</div>
			</div>
		</div>
	);
};

/* ---------------- edit tabs ---------------- */

const editCue = makeCue(lesson, '3-16/TabsEdit');
const TAB_MENU = ['Insert Sheet...', 'Delete Sheet...', 'Rename Sheet...', 'Move or Copy Sheet...', 'Tab Color...'];

const TabsEdit: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = editCue(beats, beat);
	const base = {w: 1700, h: 600, cols: [['A', 260], ['B', 240], ['C', 180], ['D', 200], ['E', 200], ['F', 360], ['G', 180]] as [string, number][], rows: [1, 2, 3, 4, 5, 6, 7], rowH: 58, tabFs: 48};
	const BIGMENU = (x: number, active: number, o: number, bottom: number) => (
		<div style={{position: 'absolute', left: x, top: bottom - 226 * 1.3, transform: 'scale(1.3)', transformOrigin: 'top left', zIndex: 30, opacity: o}}>
			<Menu x={0} y={0} items={TAB_MENU} active={active} w={300} />
		</div>
	);
	const MH = 226 * 1.3;
	const itemY = (bottom: number, i: number) => bottom - MH + menuRowY(TAB_MENU, i) * 1.3;
	if (beat === 0) {
		const tR = 2;
		const tIns = c('Insert Sheet');
		const tName = c('Name it Prices');
		const tAdd = c('Add another');
		const tSum = c('called Summary');
		const tDbl = c('Double-click');
		const tCol = c('Tab Color');
		const g1 = pop(f, fps, tIns + 26);
		const g2 = pop(f, fps, tAdd + 8);
		const editing = f > tDbl + 10 && f < tCol - 6;
		// rename shown on Summary: retyped once
		const sumName = f < tSum ? 'Sheet4' : f > tDbl + 10 && f < tCol - 6 ? typed('Summary', f, tDbl + 14, tCol - 18) || ' ' : 'Summary';
		const col = (i: number) => f > tCol + 4 + i * 9;
		const tabs: TabSpec[] = [
			{name: 'Sales', color: col(0) ? C.green : undefined},
			{name: 'Practice'},
			...(f > tIns + 24 ? [{name: f < tName + 10 ? 'Sheet3' : 'Prices', color: col(1) ? C.orange : undefined, grow: Math.min(1, g1), glow: flash(f, tName + 8, 30)}] : []),
			...(f > tAdd + 6 ? [{name: sumName, color: col(2) ? C.blue : undefined, grow: Math.min(1, g2), editing, glow: Math.max(flash(f, tSum, 26), flash(f, tDbl + 6, 26))}] : []),
		];
		const opts = {...base, tabs};
		const g = calcGeom(opts);
		const last = g.tabs[g.tabs.length - 1];
		const p = g.tabs[1];
		const mX = p.cx + 6;
		const by = g.tabY + 8;
		const menuO = f > tR + 14 && f < tIns + 24 ? 1 : 0;
		const cur = glide(f, [
			[0, 800, 400],
			[tR + 12, p.cx, p.cy + 8],
			[tIns, p.cx, p.cy + 8],
			[tIns + 16, mX + 120, itemY(by, 0)],
			[tIns + 26, mX + 120, itemY(by, 0)],
			[tName + 10, 900, 440],
			[tDbl - 4, 900, 440],
			[tDbl + 6, last.cx, last.cy + 12],
			[tCol, last.cx + 10, last.cy + 14],
			[tCol + 24, last.cx + 160, last.cy - 80],
		]);
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<CalcWindow {...opts} fs={38} cells={salesCells()} active={0} sel="A1" formula="Date" />
				{menuO ? BIGMENU(mX, f > tIns + 8 ? 0 : -1, 1, by) : null}
				<Cursor x={cur.x} y={cur.y} size={66} />
				<Ripple x={cur.x} y={cur.y} f={f} at={[tR + 13, tIns + 20, tDbl + 6, tDbl + 14]} />
				{/* palette */}
				<div style={{position: 'absolute', left: 560, top: 300, display: 'flex', gap: 20, background: 'white', border: '4px solid #B9B4AC', borderRadius: 22, padding: '20px 26px', transform: `scale(${pop(f, fps, tCol)})`, zIndex: 20}}>
					{[C.green, C.orange, C.blue, C.yellow, C.grey].map((k, i) => (
						<div key={k} style={{width: 86, height: 86, borderRadius: 14, background: k, boxShadow: i < 3 && flash(f, tCol + 4 + i * 9, 24) ? '0 0 0 8px #F2B705' : 'none'}} />
					))}
				</div>
			</div>
		);
	}
	const tDrag = c('Drag a tab');
	const tCopy = c('Move or Copy');
	const tCalled = c('called Sales');
	const tDel = c('Delete Sheet');
	const tGone = c('removes');
	const tZ = c('Control Z');
	const d = kf(f, [[tDrag + 10, 0], [tDrag + 44, 1]]);
	const dropped = f > tDrag + 48;
	const copyG = Math.min(1, pop(f, fps, tCalled - 8));
	const del = kf(f, [[tGone, 0], [tGone + 12, 1], [tZ + 18, 1], [tZ + 30, 0]]);
	const S: TabSpec = {name: 'Sales', color: C.green};
	const P: TabSpec = {name: 'Practice', color: C.grey};
	const R: TabSpec = {name: 'Prices', color: C.orange};
	const U: TabSpec = {name: 'Summary', color: C.blue};
	const g0 = calcGeom({...base, tabs: [S, P, R, U]});
	const g1 = calcGeom({...base, tabs: [S, R, U, P]});
	const tabs: TabSpec[] = !dropped
		? [S, {...P, dx: d * (g1.tabs[3].x - g0.tabs[1].x), dy: d > 0 && d < 1 ? -26 : 0}, {...R, dx: -d * (g0.tabs[2].x - g1.tabs[1].x)}, {...U, dx: -d * (g0.tabs[3].x - g1.tabs[2].x)}]
		: [S, R, U, P, ...(f > tCalled - 10 && del < 0.97 ? [{name: 'Sales_2', color: C.green, grow: copyG * (1 - del), glow: Math.max(flash(f, tCalled, 40), flash(f, tZ + 26, 40))}] : [])];
	const opts = {...base, tabs};
	const g = calcGeom(opts);
	const gFull = calcGeom({...base, tabs: [S, R, U, P, {name: 'Sales_2'}]});
	const s2 = gFull.tabs[4];
	const by = g.tabY + 8;
	const copyMenu = f > tCopy - 10 && f < tCalled - 8;
	const delMenu = f > tDel - 8 && f < tGone;
	const px = g0.tabs[1].cx;
	const cur = glide(f, [
		[0, px, g0.tabs[1].cy + 6],
		[tDrag + 10, px, g0.tabs[1].cy + 6],
		[tDrag + 44, px + (g1.tabs[3].x - g0.tabs[1].x), g0.tabs[1].cy - 6],
		[tDrag + 50, px + (g1.tabs[3].x - g0.tabs[1].x), g0.tabs[1].cy - 6],
		[tCopy - 12, g1.tabs[0].cx, g.tabs[0].cy + 6],
		[tCopy + 12, g1.tabs[0].cx + 130, itemY(by, 3)],
		[tCalled - 8, g1.tabs[0].cx + 130, itemY(by, 3)],
		[tDel - 10, s2.cx, s2.cy + 6],
		[tDel + 10, s2.cx + 130, itemY(by, 1)],
		[tGone, s2.cx + 130, itemY(by, 1)],
		[tGone + 30, s2.cx + 60, 300],
	]);
	const step = (t: string, at: number, end: number, col: string) =>
		f > at - 2 && f < end ? (
			<div style={{position: 'absolute', left: 420, top: 236, width: 860, textAlign: 'center', zIndex: 15}}>
				<span style={{display: 'inline-block', background: col, color: 'white', fontSize: 54, fontWeight: 800, borderRadius: 24, padding: '12px 40px', transform: `scale(${pop(f, fps, at)})`}}>{t}</span>
			</div>
		) : null;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<CalcWindow {...opts} fs={38} cells={salesCells()} active={0} sel="A1" formula="Date" />
			{step('drag = move', tDrag + 8, tCopy - 10, BLUE)}
			{step('a full copy: Sales_2', tCalled, tDel - 8, colors.good)}
			{step('page gone!', tGone + 8, tZ, colors.bad)}
			{step('it is back ✓', tZ + 26, 99999, colors.good)}
			{copyMenu ? BIGMENU(g1.tabs[0].cx + 6, f > tCopy + 6 ? 3 : -1, 1, by) : null}
			{delMenu ? BIGMENU(s2.cx - 6, f > tDel + 4 ? 1 : -1, 1, by) : null}
			<KeyCombo keys={['Ctrl', 'Z']} f={f} at={tZ} hold={60} x={700} y={390} size={56} />
			<Cursor x={cur.x} y={cur.y} size={66} kind={d > 0 && d < 1 ? 'move' : 'arrow'} />
			<Ripple x={cur.x} y={cur.y} f={f} at={[tCopy - 11, tCalled - 12, tDel - 9, tGone - 4]} />
		</div>
	);
};

/* ---------------- one table per tab ---------------- */

const oneCue = makeCue(lesson, '3-16/OneTable');

const OneTable: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = oneCue(beats, beat);
	const tSort = c('Then sorting');
	const tKnow = c('everyone knows');
	const t = [
		{title: 'Sales', col: '#3B8C57', tab: C.green, at: c('Sales on Sales'), rows: [['Maize', '2000'], ['Beans', '2400'], ['Maize', '1200']] as [string, string][], sx: 640, sy: 40, r: -7},
		{title: 'Prices', col: '#C97A1C', tab: C.orange, at: c('Prices on Prices'), rows: PRICES.slice(0, 3).map(([a, b]) => [a, String(b)]) as [string, string][], sx: 560, sy: 110, r: 6},
		{title: 'Summary', col: '#3670C0', tab: C.blue, at: c('Totals on Summary'), rows: [['Total', '21500'], ['Sales', '12'], ['Kg', '345']] as [string, string][], sx: 740, sy: 126, r: 3},
	];
	const srt = appear(f, tSort + 10, 20);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{/* one messy page */}
			<div style={{position: 'absolute', left: 510, top: 10, width: 680, height: 440, borderRadius: 20, border: `6px dashed ${colors.bad}`, boxSizing: 'border-box', opacity: 1 - appear(f, t[0].at + 8), textAlign: 'center', paddingTop: 370, fontSize: 42, fontWeight: 800, color: colors.bad}}>all on one page ✗</div>
			{t.map((b, i) => {
				const p = spring({frame: f - b.at, fps, config: {damping: 17, stiffness: 90}});
				const ex = 60 + i * 560;
				const x = interpolate(p, [0, 1], [b.sx, ex + 50]);
				const y = interpolate(p, [0, 1], [b.sy, 110]) - Math.sin(Math.min(1, p) * Math.PI) * 60;
				const rows = i === 0 && srt > 0.5 ? ([['Beans', '2400'], ['Maize', '2000'], ['Maize', '1200']] as [string, string][]) : b.rows;
				return (
					<React.Fragment key={b.title}>
						<div style={{position: 'absolute', left: ex, top: 60, width: 460, height: 390, background: 'white', border: `5px solid ${b.tab}`, borderRadius: 16, boxSizing: 'border-box', opacity: 0.25 + 0.75 * appear(f, b.at - 6)}} />
						<div style={{position: 'absolute', left: ex + 30, top: 450, width: 270, height: 78, background: b.tab, borderRadius: '0 0 18px 18px', color: 'white', fontSize: 46, fontWeight: 800, textAlign: 'center', lineHeight: '72px', opacity: 0.35 + 0.65 * appear(f, b.at - 6), transform: `scale(${1 + 0.1 * flash(f, tKnow + i * 8, 26)})`}}>{b.title}</div>
						<div style={{position: 'absolute', left: x, top: y, transform: `rotate(${b.r * (1 - p)}deg) scale(${1 + 0.12 * p})`, transformOrigin: 'top left', zIndex: 5 + i, opacity: i === 0 && srt > 0 && srt < 1 ? 0.6 + 0.4 * Math.abs(srt * 2 - 1) : 1}}>
							<MiniSheet title={b.title} color={b.col} rows={rows} w={320} />
						</div>
						<Mark x={ex + 446} y={74} ok s={pop(f, fps, b.at + 26)} size={72} />
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: 0, right: 0, top: 552, textAlign: 'center', fontSize: 46, fontWeight: 800, color: colors.good, opacity: appear(f, tSort)}}>
				{f > tKnow ? '👀 everyone knows where to look' : '↓ sort one table: the others stay safe'}
			</div>
		</div>
	);
};

/* ---------------- reach across ---------------- */

const reachCue = makeCue(lesson, '3-16/ReachAcross');

const ReachAcross: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = reachCue(beats, beat);
	const tOn = c('On Summary');
	const tType = c('type equals');
	const tOpen = c('open bracket', true);
	const tClick = c('then click');
	const tDrag = c('and drag');
	const tDragEnd = c('to E thirteen', true);
	const tClose = c('Close the bracket');
	const tEnter = c('press Enter');
	const tAns = c('Twenty-one');
	const onSales = f > tClick + 14 && f < tEnter + 10;
	const done = f >= tEnter + 10;
	const row = Math.max(2, Math.min(13, Math.round(kf(f, [[tDrag + 6, 2], [tDragEnd, 13]]))));
	const dragging = f > tDrag + 4;
	const full = '=SUM(Sales!E2:E13)';
	const text: React.ReactNode =
		f < tClick + 14 ? (
			typed('=SUM(', f, tType, tOpen)
		) : (
			<>
				=SUM(<span style={{color: C.green}}>Sales!</span>
				<span style={{color: BLUE}}>{dragging ? `E2:E${row}` : ''}</span>
				{f > tClose + 6 ? ')' : ''}
			</>
		);
	const tabs: TabSpec[] = [{name: 'Sales', color: C.green, glow: flash(f, tClick + 6, 40)}, {name: 'Prices', color: C.orange}, {name: 'Summary', color: C.blue, glow: flash(f, tOn, 40)}, {name: 'Practice', color: C.grey}];
	const base = {w: 1120, h: 636, tabs, rowH: 37, rows: Array.from({length: 13}, (_, i) => i + 1)};
	const sumOpts = {...base, rows: [1, 2, 3, 4, 5, 6, 7, 8], rowH: 60, cols: [['A', 500], ['B', 440], ['C', 120]] as [string, number][]};
	const salOpts = {...base, cols: [['A', 180], ['B', 160], ['C', 80], ['D', 100], ['E', 140], ['F', 260], ['G', 100]] as [string, number][]};
	const gs = calcGeom(salOpts);
	const gm = calcGeom(sumOpts);
	const B3 = gm.rect('B3');
	const e2 = gs.rect('E2');
	const e13 = gs.rect('E13');
	const sum: Cells = {
		A1: {v: 'Market sales summary', bold: true},
		A3: 'Total money',
		B3: done ? {v: 21500, ring: flash(f, tAns, 60)} : {v: typed('=SUM(', f, tType, tOpen), mono: true, color: colors.ink},
	};
	const sales = salesCells();
	const cur = glide(f, [
		[tOn, 900, 460],
		[tOn + 14, B3.cx, B3.cy],
		[tClick, B3.cx, B3.cy],
		[tClick + 12, gm.tabs[0].cx, gm.tabs[0].cy + 6],
		[tDrag - 2, gm.tabs[0].cx, gm.tabs[0].cy + 6],
		[tDrag + 6, e2.cx + 20, e2.cy + 4],
		[tDragEnd, e2.cx + 20, e13.cy + 4],
	]);
	const steps: [string, number, number][] = [
		['Type  =SUM(', tType, tClick],
		['Click the Sales tab', tClick, tDrag],
		['Drag over E2 to E13', tDrag, tClose],
		['Type  )  then Enter', tClose, tAns],
	];
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{onSales ? (
				<CalcWindow {...salOpts} fs={27} cells={sales} active={0} range={dragging ? ['E2', `E${row}`] : undefined} rangeDash rangeColor={BLUE} name="B3" formula={text} formulaGlow={flash(f, tClose, 30)} />
			) : (
				<CalcWindow {...sumOpts} fs={40} cells={sum} active={2} sel="B3" formula={done ? full : text} />
			)}
			{f < tClose ? <Cursor x={cur.x} y={cur.y} kind="arrow" /> : null}
			<Ripple x={cur.x} y={cur.y} f={f} at={[tOn + 15, tClick + 13, tDrag + 5]} />
			<KeyCombo keys={['Enter ↵']} f={f} at={tEnter} hold={30} x={700} y={420} size={50} />
			<div style={{position: 'absolute', left: 1160, top: 6, width: 540}}>
				{steps.map(([t, a, b], i) => {
					const on = f >= a && f < b;
					const past = f >= b;
					return (
						<div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, height: 84, marginBottom: 14, borderRadius: 20, padding: '0 18px', background: on ? '#FCE9A8' : 'white', border: `4px solid ${on ? '#F2B705' : past ? colors.good : colors.line}`, opacity: on || past ? 1 : 0.45, fontSize: 38, fontWeight: 800, boxSizing: 'border-box', whiteSpace: 'pre'}}>
							<span style={{width: 50, height: 50, borderRadius: 25, background: past ? colors.good : '#1B7F79', color: 'white', textAlign: 'center', lineHeight: '50px', fontSize: 32, flexShrink: 0}}>{past ? '✓' : i + 1}</span>
							{t}
						</div>
					);
				})}
				<div style={{marginTop: 20, textAlign: 'center', transform: `scale(${pop(f, fps, tEnter + 10)})`}}>
					<svg width={520} height={80} style={{display: 'block'}}>
						<path d="M 90 14 C 160 76, 360 76, 430 20" stroke={BLUE} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - appear(f, tEnter + 12, 26))} />
						<path d="M 406 24 L 432 16 L 434 44" stroke={BLUE} strokeWidth={8} fill="none" strokeLinecap="round" opacity={appear(f, tEnter + 34, 6)} />
					</svg>
					<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
						<span style={{background: C.green, color: 'white', borderRadius: 16, padding: '8px 18px', fontSize: 36, fontWeight: 800}}>Sales</span>
						<span style={{fontSize: 68, fontWeight: 800, color: BLUE}}>21500</span>
						<span style={{background: C.blue, color: 'white', borderRadius: 16, padding: '8px 14px', fontSize: 36, fontWeight: 800}}>Summary</span>
					</div>
				</div>
			</div>
		</div>
	);
};

/* ---------------- how to read the address ---------------- */

const readCue = makeCue(lesson, '3-16/ReadAddress');

const ReadAddress: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = readCue(beats, beat);
	const tTab = c('the tab name');
	const tBang = c('an exclamation');
	const tCell = c('then the cell');
	const tP = c('the maize price');
	const tCalc = c('With Calc');
	const tSame = c('Same cell');
	const PINK = '#B4338A';
	const tabCol = '#C97A1C';
	const opts = {w: 600, h: 560, cols: [['A', 300], ['B', 244]] as [string, number][], rows: [1, 2, 3, 4, 5, 6], rowH: 66, tabFs: 34, bar: false, tabs: [{name: 'Sales', color: C.green}, {name: 'Prices', color: C.orange, glow: flash(f, tTab, 60)}, {name: 'Summary', color: C.blue}]};
	const g = calcGeom(opts);
	const cells = priceCells();
	(cells as Record<string, CellSpec>).B2 = {v: 45, ring: f > tCell ? 0.7 + 0.3 * Math.sin(f / 6) : 0, bg: f > tCell ? '#FFF4CC' : undefined};
	cells.B1 = 'Price';
	cells.A2 = {v: 'Maize', bg: f > tCell ? '#FFF4CC' : undefined};
	const B2 = g.rect('B2');
	const X0 = 1090;
	const part = (t: string, col: string, at: number, lab?: string) => (
		<span style={{position: 'relative', display: 'inline-block', color: f > at ? col : '#B5AE9F', transform: `scale(${1 + 0.18 * flash(f, at, 26)})`}}>
			{t}
			{lab ? <span style={{position: 'absolute', left: '50%', top: 128, transform: 'translateX(-50%)', fontFamily: UI, fontSize: 36, color: col, whiteSpace: 'nowrap', opacity: appear(f, at)}}>{lab}</span> : null}
		</span>
	);
	const line = (y0: number, at: number) => {
		const p = appear(f, at, 20);
		return (
			<path d={`M 960 ${y0} C 1030 ${y0}, 1010 ${B2.cy + 20}, ${X0 - 12} ${B2.cy + 20} M ${X0 - 36} ${B2.cy - 2} L ${X0 - 10} ${B2.cy + 20} L ${X0 - 36} ${B2.cy + 42}`} stroke="#F2B705" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={700} strokeDashoffset={700 * (1 - p)} />
		);
	};
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 0, top: 10, width: 960, height: 270, background: 'white', borderRadius: 26, border: '5px solid #1B7F79', boxSizing: 'border-box'}}>
				<div style={{position: 'absolute', left: 26, top: 12, fontSize: 34, fontWeight: 800, color: colors.muted}}>On our laptops</div>
				<div style={{marginTop: 48, textAlign: 'center', fontFamily: mono, fontWeight: 700, fontSize: 116, lineHeight: 1.1, whiteSpace: 'pre'}}>
					{part('Prices', tabCol, tTab, 'tab')}
					{part('!', colors.bad, tBang)}
					{part('B2', PINK, tCell, 'cell')}
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, top: 316, width: 960, height: 250, background: 'white', borderRadius: 26, border: `5px solid ${colors.line}`, boxSizing: 'border-box', opacity: appear(f, tCalc), transform: `translateY(${(1 - appear(f, tCalc)) * 40}px)`}}>
				<div style={{position: 'absolute', left: 26, top: 12, fontSize: 34, fontWeight: 800, color: colors.muted}}>Calc's own setting</div>
				<div style={{marginTop: 62, textAlign: 'center', fontFamily: mono, fontWeight: 700, fontSize: 116, lineHeight: 1.1, whiteSpace: 'pre'}}>
					<span style={{color: tabCol}}>$Prices</span>
					<span style={{color: colors.bad}}>.</span>
					<span style={{color: PINK}}>B2</span>
				</div>
			</div>
			<div style={{position: 'absolute', left: X0, top: 20}}>
				<CalcWindow {...opts} fs={42} cells={cells} active={1} sel={f > tCell ? 'B2' : 'A1'} />
			</div>
			<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0, zIndex: 20}}>
				{line(145, tP - 6)}
				{line(440, tSame - 24)}
			</svg>
			<div style={{position: 'absolute', left: 130, top: 582, width: 700, textAlign: 'center', fontSize: 46, fontWeight: 800, color: colors.good, transform: `scale(${pop(f, fps, tSame)})`}}>Same cell: 45 ✓</div>
		</div>
	);
};

/* ---------------- rename and delete ---------------- */

const rdCue = makeCue(lesson, '3-16/RenameDelete');

const RenameDelete: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = rdCue(beats, beat);
	const tRen = c('Rename a tab');
	const tFol = c('and formulas follow');
	const tDel = c('Delete a tab');
	const tRef = c('and formulas that');
	const name = f < tRen + 12 ? 'Prices' : typed('PriceList', f, tRen + 14, tFol - 2) || ' ';
	const followed = f > tFol + 6;
	const gone = kf(f, [[tDel + 14, 0], [tDel + 28, 1]]);
	const broken = f > tRef;
	const side = (x: number, title: string, tabs: TabSpec[], cell: string, formula: React.ReactNode, val: CellSpec, glow: number, res: React.ReactNode, o: number) => {
		const opts = {w: 820, h: 400, cols: [['A', 480], ['B', 282]] as [string, number][], rows: cell === 'B7' ? [6, 7, 8] : [10, 11, 12], rowH: 74, tabFs: 36, tabs};
		return (
			<div style={{position: 'absolute', left: x, top: 0, width: 820, opacity: o}}>
				<div style={{fontSize: 46, fontWeight: 800, height: 70}}>{title}</div>
				<CalcWindow {...opts} fs={42} cells={{A6: 'Total kg', B6: 345, A7: 'Maize price today', A8: '', A11: 'Price from the copy', [cell]: val}} active={0} sel={cell} formula={formula} formulaGlow={glow} />
				<div style={{textAlign: 'center', marginTop: 28}}>{res}</div>
			</div>
		);
	};
	const badge = (t: string, ok: boolean, at: number) => (
		<span style={{display: 'inline-block', background: ok ? colors.good : colors.bad, color: 'white', borderRadius: 22, padding: '14px 36px', fontSize: 48, fontWeight: 800, transform: `scale(${pop(f, fps, at)})`}}>{t}</span>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{side(
				0,
				'Rename: Prices → PriceList',
				[{name: 'Summary', color: C.blue}, {name, color: C.orange, editing: f > tRen + 10 && f < tFol, glow: flash(f, tRen + 4, 50)}],
				'B7',
				<>=<span style={{color: '#C97A1C'}}>{followed ? 'PriceList' : 'Prices'}</span>!B2</>,
				{v: 45},
				flash(f, tFol + 6, 40),
				badge('formula follows ✓', true, tFol + 10),
				1,
			)}
			{side(
				880,
				'Delete: Prices_2',
				[{name: 'Summary', color: C.blue}, ...(gone < 0.97 ? [{name: 'Prices_2', color: C.orange, grow: 1 - gone, glow: flash(f, tDel, 20)}] : [])],
				'B11',
				broken ? <span style={{color: colors.bad}}>=#REF!B2</span> : '=Prices_2!B2',
				broken ? {v: '#REF!', color: colors.bad, bold: true, al: 'center', bg: '#FBE0DC'} : {v: 45},
				flash(f, tRef, 40),
				badge('#REF! page is gone ✗', false, tRef + 8),
				0.3 + 0.7 * appear(f, tDel - 6),
			)}
		</div>
	);
};

export const visuals = {BoxFile, TabsTour, TabsEdit, OneTable, ReachAcross, ReadAddress, RenameDelete};
