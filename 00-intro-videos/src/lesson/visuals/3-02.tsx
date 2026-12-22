import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {beatClock, Btn, Cursor, Dialog, glide, Keycap, kf, Mark, Menu, menuRowY, Ripple} from './1-13';
import {BLUE, Calc, calcGeom, CELL_TEXT, Caret, CellSpec, quizReveal, Ring, Tag, typed} from './3-01';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/* ------------------------------------------------------------------ */
/* TwoBaskets (hook): a price drops into NUMBERS, a phone into TEXT.   */
/* ------------------------------------------------------------------ */

export const TwoBaskets: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const D = beats[0].dur - 65;
	const t = (p: number) => 20 + p * D;
	const drop = (at: number) => spring({frame: f - at, fps, config: {damping: 13, stiffness: 90}});
	const item = (at: number, x: number, node: React.ReactNode) => {
		const d = drop(at);
		return <div style={{position: 'absolute', left: x, top: 30 + d * 120, transform: `translateX(-50%) scale(${pop(f, fps, at - 22)})`, whiteSpace: 'nowrap'}}>{node}</div>;
	};
	const chip = (v: string, color: string): React.CSSProperties => ({background: 'white', border: `5px solid ${color}`, color, borderRadius: 16, fontFamily: mono, fontWeight: 800, fontSize: v.length > 4 ? 46 : 64, padding: '4px 22px'});
	const sum = appear(f, t(0.17), 10);
	const digits = '0700000101';
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			{[
				{x: 180, w: 'numbers', c: BLUE},
				{x: 560, w: 'text', c: CELL_TEXT},
			].map((b) => (
				<div key={b.w} style={{position: 'absolute', left: b.x, top: 190, transform: 'translateX(-50%)', textAlign: 'center'}}>
					<div style={{fontSize: 180, lineHeight: 1.1}}>🧺</div>
					<div style={{fontSize: 50, fontWeight: 800, color: b.c}}>{b.w}</div>
				</div>
			))}
			{item(t(0.07), 180, <div style={chip('40', BLUE)}>40</div>)}
			<div style={{position: 'absolute', left: 180, top: 66, transform: 'translateX(-50%)', fontFamily: mono, fontSize: 46, fontWeight: 800, color: BLUE, opacity: sum, whiteSpace: 'nowrap'}}>40 + 120 = 160</div>
			{item(
				t(0.42),
				560,
				<div style={chip(digits, CELL_TEXT)}>
					{digits.split('').map((c, i) => {
						const h = interpolate(f - t(0.6) - i * 4, [0, 5, 10], [0, 1, 0], clamp);
						return (
							<span key={i} style={{display: 'inline-block', transform: `translateY(${-14 * h}px)`}}>
								{c}
							</span>
						);
					})}
				</div>,
			)}
			<div style={{position: 'absolute', left: 560, top: 60, transform: 'translateX(-50%)', fontSize: 44, fontWeight: 800, color: colors.bad, opacity: appear(f, t(0.5), 8), whiteSpace: 'nowrap'}}>not for adding</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* SideSlide: what you type slides left (text) or right (number, date) */
/* ------------------------------------------------------------------ */

const DAY0 = 46027; // 2026-01-05 as a day number
const DATES = Array.from({length: 8}, (_, i) => `2026-01-${String(5 + i).padStart(2, '0')}`);

const Arrow: React.FC<{x1: number; x2: number; y: number; color: string; p: number}> = ({x1, x2, y, color, p}) => {
	const x = x1 + (x2 - x1) * p;
	const d = Math.sign(x2 - x1);
	return (
		<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1} opacity={p > 0.03 ? 1 : 0}>
			<path d={`M ${x1} ${y} L ${x} ${y} M ${x} ${y} l ${-22 * d} -18 M ${x} ${y} l ${-22 * d} 18`} stroke={color} strokeWidth={9} fill="none" strokeLinecap="round" />
		</svg>
	);
};

export const SideSlide: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const g = calcGeom({
		x: 60,
		w: 90 + 520 + 480 + 480,
		h: 80 + 60 + 90 + 150,
		cols: [['A', 520], ['B', 480], ['C', 480]],
		rows: 2,
		rowH: 120,
		hdrH: 60,
		hdrW: 90,
		barH: 80,
	});
	const push = (at: number) => spring({frame: f - at, fps, config: {damping: 14, stiffness: 60}});
	const cells: Record<string, CellSpec> = {
		A1: {v: 'Date', bold: true},
		B1: {v: 'Crop', bold: true},
		C1: {v: 'Kg', bold: true},
	};
	let sel = 'B2';
	let bar = '';
	let extra: React.ReactNode = null;
	const under = g.gy + 240 + 26;

	if (beat === 0) {
		const e1 = t(0.36);
		const e2 = t(0.68);
		const w1 = typed('Maize', f, t(0.18), t(0.31));
		const w2 = typed('50', f, t(0.53), t(0.61));
		cells.B2 = {v: w1, push: push(e1), side: 'l', caret: f < e1};
		if (w2) cells.C2 = {v: w2, push: push(e2), side: 'r'};
		sel = f < t(0.5) ? 'B2' : 'C2';
		bar = f < t(0.5) ? w1 : w2;
		const b = g.cell('B2');
		const c = g.cell('C2');
		extra = (
			<>
				<Arrow x1={b.cx + 110} x2={b.x + 20} y={under + 30} color={CELL_TEXT} p={push(e1)} />
				<Arrow x1={c.cx - 110} x2={c.x + c.w - 20} y={under + 30} color={BLUE} p={push(e2)} />
				<Tag x={b.cx} y={under + 120} text="left = text" align="c" size={56} bg={CELL_TEXT} s={pop(f, fps, t(0.5) - 12)} />
				<Tag x={c.cx} y={under + 120} text="right = number" align="c" size={56} bg={BLUE} s={pop(f, fps, t(0.86))} />
			</>
		);
	} else {
		cells.B2 = {v: 'Maize'};
		cells.C2 = {v: '50'};
		sel = 'A2';
		const parts: [string, number][] = [['2026', 0.31], ['-', 0.42], ['01', 0.45], ['-', 0.52], ['05', 0.56]];
		const D = parts.filter(([, a]) => f >= t(a)).map(([p]) => p).join('');
		const e = t(0.65);
		cells.A2 = {v: D, push: push(e), side: 'r', color: BLUE};
		bar = D;
		const a = g.cell('A2');
		const plan = 1 - appear(f, t(0.64), 10);
		const words: [string, number, string][] = [['year', 0.1, 'YYYY'], ['–', 0.15, '-'], ['month', 0.2, 'MM'], ['–', 0.25, '-'], ['day', 0.28, 'DD']];
		const step = Math.floor(interpolate(f, [t(0.9), t(0.99)], [0, 7], clamp));
		const cnt = appear(f, t(0.75), 10);
		extra = (
			<>
				<div style={{position: 'absolute', left: a.x, top: under, display: 'flex', gap: 22, alignItems: 'center', opacity: plan}}>
					{words.map(([w, at], i) =>
						w === '–' ? (
							<div key={i} style={{fontSize: 90, fontWeight: 800, color: topic.accent, transform: `scale(${pop(f, fps, t(at))})`}}>-</div>
						) : (
							<div key={i} style={{background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 20, padding: '8px 34px', textAlign: 'center', transform: `scale(${pop(f, fps, t(at))})`}}>
								<div style={{fontSize: 40, fontWeight: 800, color: colors.muted}}>{w}</div>
								<div style={{fontSize: 74, fontWeight: 800, fontFamily: mono, color: BLUE, lineHeight: 1.1}}>
									{f >= t([0.31, 0, 0.45, 0, 0.56][i]) ? ['2026', '', '01', '', '05'][i] : ['····', '', '··', '', '··'][i]}
								</div>
							</div>
						),
					)}
				</div>
				{f > e ? <Arrow x1={a.cx - 120} x2={a.x + a.w - 20} y={under + 20} color={BLUE} p={push(e)} /> : null}
				{cnt > 0 ? (
					<div style={{position: 'absolute', left: a.x, top: under + 60, display: 'flex', alignItems: 'center', gap: 28, opacity: cnt, whiteSpace: 'nowrap'}}>
						<div style={{fontFamily: mono, fontSize: 64, fontWeight: 800, color: BLUE}}>{DATES[step]}</div>
						<div style={{fontSize: 60, fontWeight: 800}}>=</div>
						<div style={{background: 'white', border: `5px solid ${BLUE}`, borderRadius: 20, padding: '6px 26px', fontSize: 56, fontWeight: 800}}>
							day <span style={{fontFamily: mono, color: BLUE}}>{DAY0 + step}</span>
						</div>
						<div style={{fontSize: 56, fontWeight: 800, color: colors.good, opacity: step > 0 ? 1 : 0}}>+ {step} days</div>
					</div>
				) : null}
			</>
		);
	}
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Calc g={g} fs={66} sel={sel} bar={bar} cell={(a) => cells[a]}>
				{extra}
			</Calc>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* LostZero: the 0 falls off a phone number; the ' keeps it.           */
/* ------------------------------------------------------------------ */

const PHONE = '0700000101';

export const LostZero: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const FS = 78;
	const g = calcGeom({w: 1000, h: 80 + 60 + 3 * 124, cols: [['H', 620], ['I', 290]], rows: 3, rowH: 124, hdrH: 60, hdrW: 90, barH: 80});
	const c2 = g.cell('H2');
	const cells: Record<string, CellSpec> = {H1: {v: 'Phone', bold: true}};
	const enter = beat === 0 ? t(0.4) : t(0.3);
	const entered = f >= enter;
	const down = interpolate(f, [enter - 5, enter, enter + 6, enter + 12], [0, 1, 1, 0], clamp);
	let bar = '';
	let extra: React.ReactNode;
	const push = spring({frame: f - enter - 2, fps, config: {damping: 14, stiffness: 60}});

	if (beat === 0) {
		// digits in step with the voice: 0700 · 000 · 101
		const n = Math.floor(kf(f, [[t(0.12), 0], [t(0.22), 4], [t(0.23), 4], [t(0.31), 7], [t(0.32), 7], [t(0.37), 10]]) + 0.01);
		const txt = PHONE.slice(0, n);
		bar = entered ? '' : txt;
		cells.H2 = entered ? {v: '700000101', push, side: 'r', bg: f > t(0.88) ? '#FBE0DC' : undefined} : {v: txt, side: 'l'};
		// the 0 that falls
		const k = (f - enter) / 30;
		const zx = c2.x + 24;
		const floor = 560;
		const y0 = c2.cy - FS * 0.62;
		const T1 = 0.55;
		const fall = k < T1 ? y0 + (floor - y0) * (k / T1) ** 2 : floor - Math.abs(Math.sin((k - T1) * 7)) * 60 * Math.exp(-(k - T1) * 2.5);
		const roll = Math.max(0, k - 0.3) * 230;
		const rx = Math.min(zx + roll, 860);
		const tag = pop(f, fps, t(0.53));
		extra = (
			<>
				{entered ? (
					<div style={{position: 'absolute', left: rx, top: fall, fontSize: FS * 1.25, lineHeight: 1, fontWeight: 800, color: colors.bad, transform: `rotate(${((rx - zx) / 40) * 57}deg)`}}>0</div>
				) : null}
				<div style={{position: 'absolute', left: 1070, top: 10, transform: `scale(${pop(f, fps, t(0.3))})`, transformOrigin: 'left center'}}>
					<Keycap label="Enter ↵" size={62} down={down} />
				</div>
				<div style={{position: 'absolute', left: 1070, top: 165, width: 630, transform: `scale(${tag})`, transformOrigin: 'left center'}}>
					<div style={{background: 'white', border: `5px solid ${BLUE}`, borderRadius: 26, padding: '18px 28px', fontSize: 48, fontWeight: 800, lineHeight: 1.3, width: 'fit-content'}}>
						💻 “A number!”
						<div style={{fontFamily: mono, fontSize: 56, opacity: appear(f, t(0.66), 8)}}>
							<span style={{color: colors.bad, textDecoration: 'line-through', textDecorationThickness: 7}}>0</span>
							<span style={{color: BLUE}}>700000101</span>
						</div>
					</div>
				</div>
				<div style={{position: 'absolute', left: 1070, top: 420, display: 'flex', alignItems: 'center', gap: 24, transform: `scale(${pop(f, fps, t(0.89))})`, transformOrigin: 'left center'}}>
					<span style={{fontSize: 130}}>📱</span>
					<span style={{fontSize: 56, fontWeight: 800, color: colors.bad}}>
						Wrong
						<br />
						number ✗
					</span>
				</div>
			</>
		);
	} else {
		const full = `'${PHONE}`;
		const txt = f < t(0.12) ? '' : f < t(0.19) ? "'" : typed(full, f, t(0.17), t(0.27));
		bar = entered ? '' : txt;
		const good = appear(f, t(0.72), 8);
		cells.H2 = entered
			? {node: <span>{f < t(0.47) ? <span style={{color: colors.good, position: 'absolute', left: -2, opacity: 1 - appear(f, enter, 16), transform: `translateY(${-appear(f, enter, 16) * 40}px)`}}>'</span> : null}{PHONE}</span>, side: 'l', bg: good > 0.5 ? '#E3F3EA' : undefined}
			: {v: txt, side: 'l'};
		const kd = interpolate(f, [t(0.12) - 5, t(0.12), t(0.16), t(0.16) + 5], [0, 1, 1, 0], clamp);
		const pulse = f < t(0.28) ? 1 + 0.05 * Math.sin(f / 5) : 1;
		const zero = {x: c2.x + 18, y: c2.y + 14, w: 50, h: c2.h - 28, cx: 0, cy: 0};
		extra = (
			<>
				<div style={{position: 'absolute', left: 1070, top: 10, display: 'flex', alignItems: 'center', gap: 34}}>
					<div style={{transform: `scale(${pop(f, fps, 4) * pulse})`}}>
						<Keycap label="'" size={120} down={kd} />
					</div>
					<div style={{fontSize: 48, fontWeight: 800, lineHeight: 1.2, opacity: appear(f, t(0.06), 10)}}>
						apostrophe
						<br />
						<span style={{color: topic.accent}}>type it first</span>
					</div>
				</div>
				<div style={{position: 'absolute', left: 1070, top: 270, transform: `scale(${pop(f, fps, t(0.5))})`, transformOrigin: 'left center'}}>
					<div style={{background: 'white', border: `5px solid ${CELL_TEXT}`, borderRadius: 26, padding: '18px 28px', fontSize: 48, fontWeight: 800, color: CELL_TEXT, whiteSpace: 'nowrap'}}>💻 “This is text.”</div>
				</div>
				{good > 0 ? <Ring r={zero} o={good} color={colors.good} pad={0} /> : null}
				{good > 0 ? <Mark x={c2.x + c2.w + 80} y={c2.cy} ok s={pop(f, fps, t(0.74))} size={100} /> : null}
				<Arrow x1={c2.x + 260} x2={c2.x + 20} y={c2.y + c2.h + 50} color={CELL_TEXT} p={appear(f, t(0.86), 14)} />
				<div style={{position: 'absolute', left: 1070, top: 440, display: 'flex', alignItems: 'center', gap: 24, transform: `scale(${pop(f, fps, t(0.74))})`, transformOrigin: 'left center'}}>
					<span style={{fontSize: 130}}>📱</span>
					<span style={{fontSize: 56, fontWeight: 800, color: colors.good}}>
						The 0 stays ✓
					</span>
				</div>
			</>
		);
	}
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Calc g={g} fs={FS} sel={entered ? 'H3' : 'H2'} bar={bar} cell={(a) => cells[a]}>
				{extra}
			</Calc>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* FormatText: column I → right-click → Format Cells… → Text → OK      */
/* ------------------------------------------------------------------ */

const CTX = ['Cut', 'Copy', 'Paste', '-', 'Insert Columns Before', 'Insert Columns After', 'Delete Columns', 'Clear Contents', '-', 'Format Cells...'];
const CATS = ['All', 'Number', 'Percent', 'Currency', 'Date', 'Time', 'Scientific', 'Fraction', 'Boolean Value', 'Text'];

export const FormatText: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = beatClock(beats, beat);
	const g = calcGeom({
		w: 1200,
		h: 640,
		cols: [['G', 210], ['H', 300], ['I', 340], ['J', 290]],
		rows: 7,
		rowH: 66,
		hdrH: 56,
		title: 'market-sales.ods – LibreOffice Calc',
		barH: 74,
	});
	const hx = g.col('I').x + 170;
	const hy = g.gy - 28;
	const T = {click: t(0.2), right: t(0.28), menuPick: t(0.38), text: t(0.44), ok: t(0.52)};
	const colSel = f >= T.click;
	const typing = f >= t(0.62);
	const mx = hx + 10;
	const my = hy + 12;
	const itemY = my + 1.22 * menuRowY(CTX, 9);
	const dlg = {x: 250, y: 40, w: 760, h: 570};
	const catY = (i: number) => dlg.y + 42 + 116 + i * 38 + 19;
	const okP = {x: dlg.x + 660, y: dlg.y + 525};
	const p = glide(f, [
		[t(0.06), 700, 560],
		[T.click - 4, hx, hy],
		[T.right, hx, hy],
		[T.right + 8, hx, hy],
		[T.menuPick - 4, mx + 110, itemY],
		[T.menuPick + 6, mx + 110, itemY],
		[T.text - 3, dlg.x + 150, catY(9)],
		[T.text + 8, dlg.x + 150, catY(9)],
		[T.ok - 3, okP.x, okP.y],
		[T.ok + 12, okP.x, okP.y],
		[t(0.62), 1080, 600],
	]);
	const menuO = f >= T.right && f < T.menuPick + 5 ? 1 : 0;
	const dlgO = f >= T.menuPick + 5 && f < T.ok + 5 ? 1 : 0;
	const picked = f >= T.text;
	const phones = ['0700000102', '0700000103', '0700000104'];
	const starts = [0.64, 0.76, 0.86];
	const texts = phones.map((ph, i) => typed(ph, f, t(starts[i]), t(starts[i] + 0.08)));
	const done = phones.map((_, i) => f >= t(starts[i] + 0.09));
	const cur = done[2] ? 5 : done[1] ? 4 : done[0] ? 3 : 2;
	const steps: [number, string][] = [[0.13, 'Click the letter I'], [0.27, 'Right-click'], [0.36, 'Format Cells...'], [0.43, 'Text'], [0.5, 'OK'], [0.57, 'Now type']];
	const active = steps.reduce((a, [at], i) => (f >= t(at) ? i : a), -1);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Calc
				g={g}
				fs={38}
				sel={typing ? `I${cur}` : colSel ? undefined : 'H2'}
				name={typing ? `I${cur}` : colSel ? 'I1:I1048576' : 'H2'}
				bar={typing && cur < 5 && !done[cur - 2] ? texts[cur - 2] : ''}
				colHot={{I: colSel ? (typing ? 0 : 1) : 0}}
				cell={(a) => {
					if (a === 'I1') return {v: 'Phone', bold: true};
					if (a[0] === 'I') {
						const i = Number(a.slice(1)) - 2;
						if (texts[i]) return {v: texts[i], side: 'l', color: CELL_TEXT, bg: done[i] ? '#E3F3EA' : undefined};
					}
					return undefined;
				}}
			>
				{colSel && !typing ? <Ring r={{x: g.col('I').x, y: g.gy, w: 340, h: 640 - g.gy, cx: 0, cy: 0}} w={5} pad={-2} /> : null}
				{menuO ? (
					<div style={{position: 'absolute', left: mx, top: my, transform: 'scale(1.22)', transformOrigin: '0 0', zIndex: 40}}>
						<Menu x={0} y={0} items={CTX} active={f > T.menuPick - 8 ? 9 : -1} w={340} />
					</div>
				) : null}
				{dlgO ? (
					<Dialog x={dlg.x} y={dlg.y} w={dlg.w} h={dlg.h} title="Format Cells" scale={0.94 + 0.06 * Math.min(1, pop(f, fps, T.menuPick + 5))}>
						<div style={{display: 'flex', gap: 6, padding: '12px 20px 0', borderBottom: '2px solid #CFCBC5'}}>
							{['Numbers', 'Font', 'Font Effects', 'Alignment', 'Borders'].map((x, i) => (
								<div key={x} style={{fontSize: 24, fontWeight: i === 0 ? 800 : 500, padding: '6px 14px', borderBottom: i === 0 ? '5px solid #3584E4' : '5px solid transparent'}}>{x}</div>
							))}
						</div>
						<div style={{position: 'absolute', left: 24, top: 74, fontSize: 24, fontWeight: 700}}>Category</div>
						<div style={{position: 'absolute', left: 24, top: 114, width: 290, height: 384, background: 'white', border: '2px solid #C6C1BA', boxSizing: 'border-box'}}>
							{CATS.map((c, i) => {
								const on = picked ? i === 9 : i === 0;
								return (
									<div key={c} style={{height: 38, lineHeight: '38px', padding: '0 14px', fontSize: 25, fontWeight: on ? 800 : 500, background: on ? '#3584E4' : undefined, color: on ? 'white' : '#222'}}>{c}</div>
								);
							})}
						</div>
						<div style={{position: 'absolute', left: 350, top: 74, fontSize: 24, fontWeight: 700}}>Format</div>
						<div style={{position: 'absolute', left: 350, top: 114, width: 370, height: 180, background: 'white', border: '2px solid #C6C1BA', boxSizing: 'border-box'}}>
							<div style={{height: 38, lineHeight: '38px', padding: '0 14px', fontSize: 25, background: '#DCE9F8'}}>{picked ? '@' : 'General'}</div>
						</div>
						<div style={{position: 'absolute', right: 24, bottom: 18, display: 'flex', gap: 14}}>
							<Btn label="Cancel" />
							<Btn label="OK" primary hot={f > T.text + 8 ? 1 : 0} />
						</div>
					</Dialog>
				) : null}
				<Ripple x={hx} y={hy} f={f} at={[T.click, T.right]} />
				<Ripple x={mx + 110} y={itemY} f={f} at={T.menuPick} />
				<Ripple x={dlg.x + 150} y={catY(9)} f={f} at={T.text} />
				<Ripple x={okP.x} y={okP.y} f={f} at={T.ok} />
				{f < t(0.64) ? <Cursor x={p.x} y={p.y} size={64} /> : null}
			</Calc>
			{steps.map(([at, w], i) => {
				const on = i === active;
				return (
					<div key={w} style={{position: 'absolute', left: 1240, top: 6 + i * 104, display: 'flex', alignItems: 'center', gap: 20, opacity: f >= t(at) ? 1 : 0.3, transform: `scale(${on ? 0.92 + 0.08 * pop(f, fps, t(at)) : 0.92})`, transformOrigin: 'left center'}}>
						<div style={{width: 66, height: 66, borderRadius: 33, background: on ? topic.accent : i < active ? colors.good : '#B5AE9F', color: 'white', fontSize: 38, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i < active ? '✓' : i + 1}</div>
						<div style={{fontSize: 44, fontWeight: 800, whiteSpace: 'nowrap', color: on ? topic.accent : colors.ink}}>{w}</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* SortLabels: six labels sort themselves into TEXT and NUMBER.        */
/* ------------------------------------------------------------------ */

const LABELS: {n: string; ex: string; to: 0 | 1; at: number}[] = [
	{n: '📱 Phone', ex: '0700000101', to: 0, at: 0.2},
	{n: '💰 Money', ex: '2000', to: 1, at: 0.68},
	{n: '👤 ID number', ex: '00451207', to: 0, at: 0.32},
	{n: '🌽 Kilos', ex: '50', to: 1, at: 0.76},
	{n: '👥 Member no.', ex: '001', to: 0, at: 0.42},
	{n: '🔢 Count', ex: '12', to: 1, at: 0.84},
];

export const SortLabels: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = beatClock(beats, beat);
	const X = [0, 1120];
	const W = 580;
	const slot = [0, 0];
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{['TEXT', 'NUMBER'].map((h, i) => {
				const c = i === 0 ? CELL_TEXT : BLUE;
				const hot = appear(f, t(i === 0 ? 0.55 : 0.9), 10);
				return (
					<div key={h} style={{position: 'absolute', left: X[i], top: 0, width: W, height: 620, boxSizing: 'border-box', borderRadius: 30, border: `6px solid ${c}`, background: 'white', boxShadow: `0 0 0 ${10 * hot}px ${i === 0 ? '#EAD9C4' : '#CFE0F3'}`}}>
						<div style={{background: c, color: 'white', fontSize: 60, fontWeight: 800, textAlign: 'center', padding: '10px 0', borderRadius: '20px 20px 0 0'}}>{h}</div>
					</div>
				);
			})}
			{LABELS.map((l, i) => {
				const k = slot[l.to]++;
				const go = spring({frame: f - t(l.at), fps, config: {damping: 15, stiffness: 80}});
				const sx = 850;
				const sy = 50 + i * 104;
				const ex = X[l.to] + W / 2;
				const ey = 176 + k * 152;
				const x = sx + (ex - sx) * go;
				const y = sy + (ey - sy) * go - Math.sin(Math.min(1, Math.max(0, go)) * Math.PI) * 40;
				const c = l.to === 0 ? CELL_TEXT : BLUE;
				const exO = appear(f, t(l.at) + 14, 10);
				return (
					<React.Fragment key={l.n}>
						<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${pop(f, fps, 4 + i * 3)})`, background: go > 0.5 ? '#FBF8F1' : 'white', border: `4px solid ${go > 0.5 ? c : '#CFC8B8'}`, borderRadius: 20, padding: '10px 30px', fontSize: 50, fontWeight: 800, whiteSpace: 'nowrap', zIndex: go > 0.02 && go < 0.98 ? 5 : 1}}>{l.n}</div>
						<div style={{position: 'absolute', left: X[l.to] + 40, width: W - 80, top: ey + 42, textAlign: l.to === 0 ? 'left' : 'right', fontFamily: mono, fontSize: 46, fontWeight: 800, color: c, opacity: exO}}>{l.ex}</div>
					</React.Fragment>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* TypeTarget: Try-it picture, an empty cell waiting for the number.   */
/* ------------------------------------------------------------------ */

export const TypeTarget: Visual = ({beatFrame: f}) => {
	const topic = useTopic();
	const g = calcGeom({y: 10, w: 960, h: 54 + 2 * 90, cols: [['H', 520], ['I', 370]], first: 2, rows: 2, rowH: 90, hdrH: 54, hdrW: 70});
	const c = g.cell('H2');
	const b = (Math.sin(f / 9) + 1) / 2;
	return (
		<div style={{position: 'relative', width: 960, height: 290}}>
			<Calc g={g} fs={54} sel="H2" cell={(a) => (a === 'H2' ? {node: <Caret f={f} h={60} />} : undefined)}>
				<div style={{position: 'absolute', left: c.x + 40, top: c.y, height: c.h, display: 'flex', alignItems: 'center', gap: 14, fontSize: 44, fontWeight: 800, color: topic.accent, opacity: 0.45 + 0.55 * b}}>← left?</div>
			</Calc>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* LeftNumber: quiz picture. 500 sits left; the hidden space shows.    */
/* ------------------------------------------------------------------ */

export const LeftNumber: Visual = ({beatFrame: f, beats, share = 0.4}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const dur = beats[0].dur;
	const R = quizReveal(dur, share as number);
	const len = Math.max(30, dur - R - 58);
	const space = appear(f, R + len * 0.42, 10);
	const apo = pop(f, fps, R + len * 0.78);
	const g = calcGeom({x: 100, y: 2, w: 70 + 700, h: 48 + 3 * 62, cols: [['K', 420], ['L', 280]], rows: 3, rowH: 62, hdrH: 48, hdrW: 70});
	const c = g.cell('K2');
	const pulse = f < R ? (Math.sin(f / 8) + 1) / 2 : 0;
	const cells: Record<string, CellSpec> = {
		K1: {v: 'Money', bold: true},
		K2: {
			side: 'l',
			color: f >= R ? CELL_TEXT : colors.ink,
			node: (
				<span>
					1<span style={{background: `rgba(242,183,5,${space})`, borderRadius: 4, padding: '4px 2px'}}> </span>200
				</span>
			),
		},
		K3: {v: '2400'},
	};
	return (
		<div style={{position: 'relative', width: 1700, height: 240}}>
			<Calc g={g} fs={46} cell={(a) => cells[a]}>
				<Ring r={c} o={appear(f, 20)} pulse={pulse} color={f >= R ? colors.good : topic.accent} />
			</Calc>
			<div style={{position: 'absolute', left: 960, top: 30, fontSize: 52, fontWeight: 800, color: '#A87900', opacity: space, whiteSpace: 'nowrap'}}>a space inside</div>
			<div style={{position: 'absolute', left: 960, top: 130, display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${apo})`, transformOrigin: 'left center', fontSize: 52, fontWeight: 800, whiteSpace: 'nowrap'}}>
				or <Keycap label="'" size={56} /> first
			</div>
			{f < R ? <div style={{position: 'absolute', left: 960, top: 40, fontSize: 130, opacity: appear(f, 30)}}>🤔</div> : null}
		</div>
	);
};

export const visuals = {TwoBaskets, SideSlide, LostZero, FormatText, SortLabels, TypeTarget, LeftNumber};
