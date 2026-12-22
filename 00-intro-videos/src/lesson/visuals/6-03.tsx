import React from 'react';
import {Easing, interpolate, random, useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BrowserWindow, Btn, Cursor, Dialog, Field, KeyCombo, Menu, Ripple, measure, menuRowY} from './1-13';
import {HiBox} from './2-05';
import {Abs, AppBar, Arrow, BLUE, PHONE_UI as UI, Phone, Tag, Tap, clamp, cueClock, ease, hookCue, lerp, typed} from './6-01';
import lessonJson from '../../lessons/6-03.json';

/* ================================================================== */
/* APP INVENTOR KIT (exported; used by 6-04 to 6-07)                    */
/*                                                                     */
/*  <AppInventor> the web page, 1700 x 640 px, own simple drawing.       */
/*     mode="designer": palette, viewer with your parts, components,     */
/*       properties.   mode="blocks": block drawers and workspace.       */
/*     Children are drawn on top in the same 1700 x 640 pixels.          */
/*     Use AI.* , paletteY(), partBox(), compY(), blockItemY() to aim    */
/*     the mouse; <Mouse f pts/> moves it and shows the clicks.          */
/*                                                                     */
/*  App Inventor blocks:                                                */
/*     B.when / set / get / call / text / join / num / iff / ...        */
/*       describe blocks (every block has an id of your choice);         */
/*     <AiBlocks f steps fs/>  a program that grows; new blocks fly in   */
/*       from step.from and snap. <AiProgram blocks fs/> stands still.   */
/* ================================================================== */

/* ---------- 1. blocks: describing ------------------------------------- */

export const BC = {
	event: '#B18E35',
	set: '#266643',
	get: '#439970',
	call: '#7C5385',
	text: '#B32D5E',
	math: '#3F71B5',
	logic: '#77AB41',
	list: '#49A6D4',
	control: '#B18E35',
	variable: '#D05F2D',
	procedure: '#7C5385',
	dict: '#2D1799',
	color: '#7D7D7D',
};
export type APart = string | {d: string} | {q: string};
export type ARow = {parts: APart[]; in?: 'value' | 'do'; child?: ABlock | null; body?: ABlock[]; right?: boolean};
export type ABlock = {id: string; bg: string; shape: 'event' | 'stack' | 'value'; rows: ARow[]; gear?: boolean};
export type Placed = {x: number; y: number; b: ABlock};

const val = (parts: APart[], child?: ABlock | null, right?: boolean): ARow => ({parts, in: 'value', child: child ?? null, right});
const doo = (label: string, body: ABlock[] = []): ARow => ({parts: [label], in: 'do', body});

/** Ready-made App Inventor blocks. */
export const B = {
	when: (id: string, comp: string, event: string, body: ABlock[] = []): ABlock => ({id, bg: BC.event, shape: 'event', rows: [{parts: ['when', {d: comp}, `.${event}`]}, doo('do', body)]}),
	set: (id: string, comp: string, prop: string, child?: ABlock | null): ABlock => ({id, bg: BC.set, shape: 'stack', rows: [val(['set', {d: comp}, '.', {d: prop}, 'to'], child)]}),
	get: (id: string, comp: string, prop: string): ABlock => ({id, bg: BC.get, shape: 'value', rows: [{parts: [{d: comp}, '.', {d: prop}]}]}),
	/** call Comp.Method with named inputs; value: true = the block gives something back */
	call: (id: string, comp: string, method: string, args: [string, ABlock | null][] = [], value = false): ABlock => ({id, bg: BC.call, shape: value ? 'value' : 'stack', rows: [{parts: ['call', {d: comp}, `.${method}`]}, ...args.map(([n, c]) => val([n], c, true))]}),
	text: (id: string, s: string): ABlock => ({id, bg: BC.text, shape: 'value', rows: [{parts: ['“', {q: s}, '”']}]}),
	join: (id: string, kids: (ABlock | null)[]): ABlock => ({id, bg: BC.text, shape: 'value', gear: true, rows: kids.map((k, i) => val(i ? [] : ['join'], k))}),
	num: (id: string, n: number | string): ABlock => ({id, bg: BC.math, shape: 'value', rows: [{parts: [{q: String(n)}]}]}),
	iff: (id: string, cond: ABlock | null, then: ABlock[], other?: ABlock[]): ABlock => ({id, bg: BC.control, shape: 'stack', gear: true, rows: [val(['if'], cond), doo('then', then), ...(other ? [doo('else', other)] : [])]}),
	setVar: (id: string, name: string, child?: ABlock | null): ABlock => ({id, bg: BC.variable, shape: 'stack', rows: [val(['set', {d: name}, 'to'], child)]}),
	getVar: (id: string, name: string): ABlock => ({id, bg: BC.variable, shape: 'value', rows: [{parts: ['get', {d: name}]}]}),
	initGlobal: (id: string, name: string, child?: ABlock | null): ABlock => ({id, bg: BC.variable, shape: 'event', rows: [val(['initialize global', {q: name}, 'to'], child)]}),
	emptyList: (id: string): ABlock => ({id, bg: BC.list, shape: 'value', rows: [{parts: ['create empty list']}]}),
	makeList: (id: string, kids: (ABlock | null)[]): ABlock => ({id, bg: BC.list, shape: 'value', gear: true, rows: kids.map((k, i) => val(i ? [] : ['make a list'], k))}),
	addItems: (id: string, list: ABlock | null, item: ABlock | null): ABlock => ({id, bg: BC.list, shape: 'stack', gear: true, rows: [val(['add items to list', 'list'], list), val(['item'], item, true)]}),
	/** any block with one line of words and named inputs */
	other: (id: string, bg: string, shape: ABlock['shape'], rows: ARow[]): ABlock => ({id, bg, shape, rows}),
	row: val,
	doRow: doo,
	proc: (id: string, name: string, body: ABlock[] = []): ABlock => ({id, bg: BC.procedure, shape: 'event', gear: true, rows: [{parts: ['to', {q: name}]}, doo('do', body)]}),
	callProc: (id: string, name: string): ABlock => ({id, bg: BC.procedure, shape: 'stack', rows: [{parts: ['call', {d: name}]}]}),
};

/* ---------- 2. blocks: layout ----------------------------------------- */

type GRow = {y: number; h: number; parts: {p: APart; x: number; w: number}[]; in?: 'value' | 'do'};
export type AGeo = {id: string; b: ABlock; x: number; y: number; w: number; h: number; fs: number; arm: number; rows: GRow[]};
type ASize = {w: number; h: number; total: number; arm: number; rows: GRow[]; kids: {row: number; b: ABlock; s: ASize; dx: number; dy: number}[]};

const tw = (s: string, fs: number) => measure(s, fs, UI, 700);
const ROW = 1.72;
const FOOT = 0.42;
const partW = (p: APart, fs: number) => (typeof p === 'string' ? tw(p, fs) : 'd' in p ? tw(p.d, fs * 0.95) + fs * 1.35 : Math.max(fs * 1.1, tw(p.q.replace(/ $/, ' '), fs * 0.95) + fs * 0.7));

const aSize = (b: ABlock, fs: number): ASize => {
	const gap = fs * 0.28;
	const doW = Math.max(0, ...b.rows.filter((r) => r.in === 'do').map((r) => tw(String(r.parts[0]), fs)));
	const arm = doW + fs * 0.95;
	const lead = 0.5 * fs + (b.gear ? fs * 1.15 : 0);
	const raw = b.rows.map((r) => r.parts.map((p) => partW(p, fs)));
	const rowW = raw.map((ws, i) => ws.reduce((n, v) => n + v, 0) + gap * Math.max(0, ws.length - 1) + (i === 0 ? lead : fs * 0.5) + fs * (b.rows[i].in === 'value' ? 0.75 : 0.5));
	let w = Math.max(fs * 2.2, ...rowW.filter((_, i) => b.rows[i].in !== 'do'));
	if (doW) w = Math.max(w, arm + fs * 2.5);
	const kids: ASize['kids'] = [];
	let y = 0;
	let total = w;
	const rows = b.rows.map((r, i): GRow => {
		let h = ROW * fs;
		if (r.in === 'value' && r.child) {
			const s = aSize(r.child, fs);
			kids.push({row: i, b: r.child, s, dx: w, dy: y});
			h = Math.max(h, s.h);
			total = Math.max(total, w + s.total);
		}
		if (r.in === 'do') {
			let by = 0;
			(r.body ?? []).forEach((c) => {
				const s = aSize(c, fs);
				kids.push({row: i, b: c, s, dx: arm, dy: y + by});
				by += s.h;
				total = Math.max(total, arm + s.total);
			});
			h = Math.max(fs * 1.5, by);
		}
		const inner = raw[i].reduce((n, v) => n + v, 0) + gap * Math.max(0, raw[i].length - 1);
		let x = r.right ? w - fs * 0.75 - inner : i === 0 ? lead : fs * 0.5;
		const parts = r.parts.map((p, k) => {
			const q = {p, x, w: raw[i][k]};
			x += raw[i][k] + gap;
			return q;
		});
		const g = {y, h, parts, in: r.in};
		y += h;
		if (r.in === 'do') y += (i < b.rows.length - 1 ? 0 : FOOT) * fs;
		return g;
	});
	return {w, h: y, total, arm, rows, kids};
};

/** Flat list of placed blocks, parents before children. */
export const layoutBlocks = (list: Placed[], fs: number): AGeo[] => {
	const out: AGeo[] = [];
	const put = (b: ABlock, s: ASize, x: number, y: number) => {
		out.push({id: b.id, b, x, y, w: s.w, h: s.h, fs, arm: s.arm, rows: s.rows});
		s.kids.forEach((k) => put(k.b, k.s, x + k.dx, y + k.dy));
	};
	list.forEach((p) => put(p.b, aSize(p.b, fs), p.x, p.y));
	return out;
};
export const blockBounds = (geos: AGeo[]) => ({w: Math.max(0, ...geos.map((g) => g.x + g.w)), h: Math.max(0, ...geos.map((g) => g.y + g.h))});

/* ---------- 3. blocks: drawing ----------------------------------------- */

const T0 = 0.42; // tab starts this far below the row top
const TH = 0.78;
const TD = 0.34;
const socket = (w: number, y: number, fs: number) => {
	const a = y + T0 * fs;
	const h = TH * fs;
	const d = TD * fs;
	return `V${a} C${w},${a + 0.35 * h} ${w - d},${a - 0.1 * h} ${w - d},${a + 0.5 * h} C${w - d},${a + 1.1 * h} ${w},${a + 0.65 * h} ${w},${a + h}`;
};
const aOutline = (g: AGeo) => {
	const {w, h, fs, arm, rows, b} = g;
	const r = fs * (b.shape === 'event' ? 0.36 : 0.16);
	const n0 = fs * 0.55;
	const nw = fs * 0.85;
	const nd = fs * 0.2;
	const sl = fs * 0.2;
	const notch = (o: number, y: number) => `H${o + n0} l${sl},${nd} h${nw - 2 * sl} l${sl},${-nd}`;
	const bump = (o: number, y: number) => `H${o + n0 + nw} l${-sl},${nd} h${-(nw - 2 * sl)} l${-sl},${-nd}`;
	let d = `M0,${r} Q0,0 ${r},0 ${b.shape === 'stack' ? notch(0, 0) : ''} H${w - r} Q${w},0 ${w},${r}`;
	rows.forEach((row) => {
		if (row.in === 'value') d += ` ${socket(w, row.y, fs)}`;
		if (row.in === 'do') d += ` V${row.y} ${bump(arm, row.y)} H${arm} V${row.y + row.h} H${w}`;
	});
	d += ` V${h - r} Q${w},${h} ${w - r},${h} ${b.shape === 'stack' ? bump(0, h) : ''} H${r} Q0,${h} 0,${h - r}`;
	if (b.shape === 'value') {
		const a = T0 * fs;
		const k = TH * fs;
		const t = TD * fs;
		d += ` V${a + k} C0,${a + 0.65 * k} ${-t},${a + 1.1 * k} ${-t},${a + 0.5 * k} C${-t},${a - 0.1 * k} 0,${a + 0.35 * k} 0,${a}`;
	}
	return `${d} Z`;
};

const ABlockG: React.FC<{g: AGeo; glow?: number; slots?: Record<string, number>}> = ({g, glow = 0, slots = {}}) => {
	const {fs, b} = g;
	const d = aOutline(g);
	const txt = (k: React.Key, x: number, y: number, v: string, fill = 'white', size = fs) => (
		<text key={k} x={x} y={y} fontSize={size} fontWeight={700} fill={fill} dominantBaseline="central" fontFamily={UI} style={{whiteSpace: 'pre'}}>{v}</text>
	);
	return (
		<g transform={`translate(${g.x},${g.y})`}>
			{glow > 0 ? <path d={d} fill="none" stroke="#FFD91A" strokeWidth={fs * 0.6 * glow} strokeLinejoin="round" /> : null}
			<path d={d} fill={b.bg} stroke="rgba(0,0,0,0.42)" strokeWidth={Math.max(1.5, fs * 0.06)} strokeLinejoin="round" />
			<path d={d} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={1.5} transform="translate(1.5,2)" />
			{b.gear ? (
				<g transform={`translate(${fs * 0.95},${(ROW * fs) / 2})`}>
					<rect x={-fs * 0.46} y={-fs * 0.46} width={fs * 0.92} height={fs * 0.92} rx={fs * 0.18} fill="#1E63C8" stroke="white" strokeWidth={1.5} />
					{[0, 45, 90, 135].map((a) => <rect key={a} x={-fs * 0.08} y={-fs * 0.33} width={fs * 0.16} height={fs * 0.66} fill="white" transform={`rotate(${a})`} />)}
					<circle r={fs * 0.22} fill="white" />
					<circle r={fs * 0.1} fill="#1E63C8" />
				</g>
			) : null}
			{g.rows.map((r, i) => {
				const cy = r.y + (ROW * fs) / 2;
				const hot = slots[`${g.id}.${i}`] ?? 0;
				return (
					<g key={i}>
						{hot > 0 && r.in === 'value' ? <path d={`M${g.w},${r.y + 2} ${socket(g.w, r.y, fs)} V${r.y + r.h - 2}`} fill="none" stroke="#FFD91A" strokeWidth={fs * 0.34 * hot} strokeLinecap="round" /> : null}
						{hot > 0 && r.in === 'do' ? <path d={`M${g.arm},${r.y + r.h} V${r.y} H${g.w}`} fill="none" stroke="#FFD91A" strokeWidth={fs * 0.34 * hot} strokeLinecap="round" /> : null}
						{r.parts.map((q, k) => {
							if (typeof q.p === 'string') return txt(k, q.x, cy, q.p);
							const bh = fs * 1.26;
							if ('d' in q.p)
								return (
									<g key={k}>
										<rect x={q.x} y={cy - bh / 2} width={q.w} height={bh} rx={fs * 0.2} fill="rgba(255,255,255,0.24)" />
										{txt('t', q.x + fs * 0.28, cy, q.p.d, 'white', fs * 0.95)}
										<path d={`M${q.x + q.w - fs * 0.82},${cy - fs * 0.14} h${fs * 0.5} l${-fs * 0.25},${fs * 0.34} Z`} fill="white" />
									</g>
								);
							return (
								<g key={k}>
									<rect x={q.x} y={cy - bh / 2} width={q.w} height={bh} rx={fs * 0.16} fill="#FFF6F9" />
									{txt('t', q.x + fs * 0.35, cy, q.p.q, /^-?\d/.test(q.p.q) ? BLUE : '#7A1238', fs * 0.95)}
								</g>
							);
						})}
					</g>
				);
			})}
		</g>
	);
};

const Layer: React.FC<{children: React.ReactNode}> = ({children}) => (
	<svg width={10} height={10} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);

/** A program that stands still. slots: {"<block id>.<row>": 0..1} makes an input glow. */
export const AiProgram: React.FC<{blocks: Placed[]; fs: number; glow?: Record<string, number>; slots?: Record<string, number>}> = ({blocks, fs, glow = {}, slots}) => (
	<Layer>{layoutBlocks(blocks, fs).map((g) => <ABlockG key={g.id} g={g} glow={glow[g.id] ?? 0} slots={slots} />)}</Layer>
);

export type AStep = {
	/** frame at which the block is picked up; it snaps in at at + len */
	at: number;
	len?: number;
	/** the whole program after this step */
	blocks: Placed[];
	/** where the new block comes from */
	from?: {x: number; y: number};
};
export const aiState = (f: number, steps: AStep[], fs: number) => {
	let i = -1;
	steps.forEach((s, k) => {
		if (f >= s.at) i = k;
	});
	if (i < 0) return {geos: [] as AGeo[], fresh: new Set<string>(), off: {x: 0, y: 0}, hold: null as null | {x: number; y: number}, snap: 99};
	const st = steps[i];
	const len = st.len ?? 26;
	const prev = new Map((i > 0 ? layoutBlocks(steps[i - 1].blocks, fs) : []).map((g) => [g.id, g]));
	const cur = layoutBlocks(st.blocks, fs);
	const p = interpolate(f, [st.at, st.at + len], [0, 1], clamp);
	const e = Easing.inOut(Easing.cubic)(p);
	const q = Easing.inOut(Easing.cubic)(interpolate(p, [0.55, 1], [0, 1], clamp));
	const root = cur.find((g) => !prev.has(g.id));
	const fresh = new Set(cur.filter((g) => !prev.has(g.id)).map((g) => g.id));
	const geos = cur.map((g) => {
		const o = prev.get(g.id);
		if (!o || p >= 1) return g;
		return {
			...g,
			x: lerp(o.x, g.x, q),
			y: lerp(o.y, g.y, q),
			w: lerp(o.w, g.w, q),
			h: lerp(o.h, g.h, q),
			rows: g.rows.map((r, k) => (o.rows[k] ? {...r, y: lerp(o.rows[k].y, r.y, q), h: lerp(o.rows[k].h, r.h, q)} : r)),
		};
	});
	let off = {x: 0, y: 0};
	let hold = null;
	if (root && p < 1) {
		const from = st.from ?? {x: root.x, y: root.y};
		off = {x: lerp(from.x - root.x, 0, e), y: lerp(from.y - root.y, 0, e) - Math.sin(e * Math.PI) * 10};
		hold = {x: root.x + off.x + fs * 1.1, y: root.y + off.y + fs * 1.1};
	}
	return {geos, fresh, off, hold, snap: root ? f - st.at - len : 99};
};

/** A program built step by step; the newest block flashes as it snaps in. */
export const AiBlocks: React.FC<{f: number; steps: AStep[]; fs: number; glow?: Record<string, number>; slots?: Record<string, number>}> = ({f, steps, fs, glow = {}, slots}) => {
	const st = aiState(f, steps, fs);
	const flash = st.snap >= 0 && st.snap < 16 ? 1 - st.snap / 16 : 0;
	const nudge = st.snap >= 0 && st.snap < 10 ? Math.sin((st.snap / 10) * Math.PI) * 5 : 0;
	const moving = !!st.hold;
	return (
		<>
			<Layer>
				{st.geos.filter((g) => !moving || !st.fresh.has(g.id)).map((g) => (
					<g key={g.id} transform={st.fresh.has(g.id) ? `translate(${nudge},0)` : undefined}>
						<ABlockG g={g} glow={Math.max(glow[g.id] ?? 0, st.fresh.has(g.id) ? flash : 0)} slots={slots} />
					</g>
				))}
			</Layer>
			{moving ? (
				<div style={{position: 'absolute', left: st.off.x, top: st.off.y, zIndex: 20, filter: 'drop-shadow(6px 10px 6px rgba(0,0,0,0.32))'}}>
					<Layer>{st.geos.filter((g) => st.fresh.has(g.id)).map((g) => <ABlockG key={g.id} g={g} />)}</Layer>
				</div>
			) : null}
		</>
	);
};

/* ---------- 4. the App Inventor page ----------------------------------- */

export const AI = {
	W: 1700,
	H: 640,
	TOP: 54,
	BAR: 50,
	Y: 104,
	HEAD: 40,
	PAL: {x: 0, w: 300},
	VIEW: {x: 300, w: 620},
	COMP: {x: 920, w: 360},
	PROP: {x: 1280, w: 420},
	/** the phone drawn in the Viewer */
	PH: {x: 445, y: 150, w: 330, h: 392},
	projects: {x: 392, y: 28},
	connect: {x: 536, y: 28},
	build: {x: 668, y: 28},
	designer: {x: 1440, y: 79},
	blocks: {x: 1612, y: 79},
	rename: {x: 1010, y: 604},
};
export const PROJECT_MENU = ['My projects', 'Start new project', '-', 'Import project (.aia) from my computer', 'Export selected project (.aia) to my computer'];
export const CONNECT_MENU = ['AI Companion', 'Emulator', 'USB', '-', 'Refresh Companion Screen', 'Reset Connection', 'Hard Reset'];
export const MENU_S = 1.22;
/** Aim point of row i of a menu opened under x. */
export const menuAim = (x: number, items: string[], i: number) => ({x: x + 120, y: AI.TOP + menuRowY(items, i) * MENU_S});

export const PALETTE: Record<string, string[]> = {
	'User Interface': ['Button', 'CheckBox', 'DatePicker', 'Image', 'Label', 'ListPicker', 'ListView', 'Notifier', 'PasswordTextBox', 'Slider', 'Spinner', 'Switch', 'TextBox', 'TimePicker', 'WebViewer'],
	Media: ['Camcorder', 'Camera', 'ImagePicker', 'Player', 'Sound', 'SoundRecorder', 'SpeechRecognizer', 'TextToSpeech', 'Translator', 'VideoPlayer'],
	Storage: ['CloudDB', 'DataFile', 'File', 'Spreadsheet', 'TinyDB', 'TinyWebDB'],
	Sensors: ['AccelerometerSensor', 'BarcodeScanner', 'Barometer', 'Clock', 'GyroscopeSensor', 'Hygrometer', 'LightSensor', 'LocationSensor'],
};
export const DRAWERS = ['User Interface', 'Layout', 'Media', 'Drawing and Animation', 'Maps', 'Charts', 'Sensors', 'Social', 'Storage', 'Connectivity'];
const PR = 38;
/** y of the centre of a palette row (item or drawer title) for an open drawer. */
export const paletteY = (open: string, name: string, scroll = 0) => {
	let y = AI.Y + AI.HEAD + 4;
	for (const d of DRAWERS) {
		if (d === name) return y + PR / 2 - scroll;
		y += PR;
		if (d === open) {
			const i = (PALETTE[d] ?? []).indexOf(name);
			if (i >= 0) return y + i * PR + PR / 2 - scroll;
			y += (PALETTE[d] ?? []).length * PR;
		}
	}
	return y;
};

/** A part placed on the phone. type decides its look. */
export type AiPart = {type: string; name: string; text?: string; hint?: string; wide?: boolean; s?: number};
const NONVIS = ['TextToSpeech', 'TinyDB', 'Clock', 'Notifier', 'Sound', 'Player', 'File'];
export const isVisible = (p: AiPart) => !NONVIS.includes(p.type);
const partH = (p: AiPart) => ({Label: 50, TextBox: 58, Button: 64, Spinner: 56, ListView: 150}[p.type] ?? 56);
/** Box of visible part number i in the Viewer (window pixels). */
export const partBox = (parts: AiPart[], i: number) => {
	const vis = parts.filter(isVisible);
	let y = AI.PH.y + 76;
	for (let k = 0; k < i; k++) y += partH(vis[k]) + 8;
	return {x: AI.PH.x + 20, y, w: AI.PH.w - 40, h: vis[i] ? partH(vis[i]) : 56};
};
/** y of the centre of row i in Components (0 = Screen1, 1 = first part). */
export const compY = (i: number) => AI.Y + AI.HEAD + 10 + i * 46 + 23;

export const PartIcon: React.FC<{type: string; size?: number}> = ({type, size = 26}) => {
	const e: Record<string, string> = {TextToSpeech: '🔊', Camera: '📷', Clock: '⏰', TinyDB: '💾', Notifier: '⚠️', Image: '🌄', Sound: '🎵', Player: '🎶', Camcorder: '📹', CheckBox: '☑️', DatePicker: '📅'};
	const box: React.CSSProperties = {width: size, height: size, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.8, lineHeight: 1, fontWeight: 900, boxSizing: 'border-box'};
	if (e[type]) return <span style={box}>{e[type]}</span>;
	if (type === 'Label') return <span style={{...box, color: '#2C6E49'}}>A</span>;
	if (type === 'Button') return <span style={{...box, height: size * 0.62, borderRadius: 5, background: '#A9C98A', border: '2px solid #5E8A3C'}} />;
	if (type === 'TextBox') return <span style={{...box, height: size * 0.66, border: '2px solid #5B6660', background: 'white', justifyContent: 'flex-start', paddingLeft: 3, color: '#5B6660', fontSize: size * 0.5}}>I</span>;
	return <span style={{...box, height: size * 0.7, borderRadius: 4, border: '2px solid #8CA36F', background: '#E8F0DC'}} />;
};

export const BUILTIN: [string, string][] = [['Control', BC.control], ['Logic', BC.logic], ['Math', BC.math], ['Text', BC.text], ['Lists', BC.list], ['Dictionaries', BC.dict], ['Colors', BC.color], ['Variables', BC.variable], ['Procedures', BC.procedure]];
const BR = 30.5;
/** y of the centre of a row in the Blocks panel (a built-in drawer or a part name). */
export const blockItemY = (parts: AiPart[], name: string) => {
	const all = ['Built-in', ...BUILTIN.map((b) => b[0]), 'Screen1', ...parts.map((p) => p.name)];
	return AI.Y + AI.HEAD + 2 + Math.max(0, all.indexOf(name)) * BR + BR / 2;
};

const Col: React.FC<{x: number; w: number; title: string; children?: React.ReactNode}> = ({x, w, title, children}) => (
	<div style={{position: 'absolute', left: x, top: AI.Y, width: w, height: AI.H - AI.Y, background: 'white', borderRight: '2px solid #C9D3BC', boxSizing: 'border-box', overflow: 'hidden'}}>
		<div style={{height: AI.HEAD, background: '#DDE8CC', fontSize: 27, fontWeight: 800, padding: '0 16px', lineHeight: `${AI.HEAD}px`, color: '#2F4420'}}>{title}</div>
		{children}
	</div>
);

export type AppInventorProps = {
	mode?: 'designer' | 'blocks';
	project?: string;
	parts?: AiPart[];
	/** name of the selected part */
	selected?: string;
	open?: string;
	scroll?: number;
	/** [name, value] rows of the Properties panel */
	props?: [string, React.ReactNode][];
	/** palette row under the mouse */
	hotItem?: string;
	/** pressed look of a button at the top right */
	flash?: 'Designer' | 'Blocks';
	/** open menu in the green bar */
	menu?: {at: 'projects' | 'connect'; active?: number; o?: number} | null;
	/** hide the project (page with the list of projects) */
	empty?: boolean;
	/** drawer (built-in name or part name) selected in Blocks mode */
	drawer?: string;
	/** blocks shown in the grey pop-out drawer */
	flyout?: {o: number; w?: number; blocks: Placed[]; fs: number} | null;
	x?: number;
	y?: number;
	s?: number;
	o?: number;
	children?: React.ReactNode;
};

const DEFAULTS: Record<string, [string, React.ReactNode][]> = {
	Button: [['FontSize', '14.0'], ['Width', 'Automatic']],
	Label: [['FontSize', '14.0'], ['Width', 'Automatic']],
	TextBox: [['Hint', 'Hint for TextBox1'], ['FontSize', '14.0']],
	TextToSpeech: [['Country', ''], ['Language', ''], ['Pitch', '1.0']],
};

export const AppInventor: React.FC<AppInventorProps> = ({mode = 'designer', project = 'Greeting', parts = [], selected = 'Screen1', open = 'User Interface', scroll = 0, props, hotItem, flash, menu, empty, drawer, flyout, x = 0, y = 0, s = 1, o = 1, children}) => {
	const sel = parts.find((p) => p.name === selected);
	const rows: [string, React.ReactNode][] = props ?? (sel ? [...(sel.type === 'TextToSpeech' ? [] : ([['Text', sel.text ?? '']] as [string, React.ReactNode][])), ...(DEFAULTS[sel.type] ?? []).map(([n, v]) => [n, n === 'Hint' && sel.hint ? sel.hint : v] as [string, React.ReactNode])] : [['AlignHorizontal', 'Left : 1'], ['BackgroundColor', 'Default'], ['Title', 'Screen1']]);
	const vis = parts.filter(isVisible);
	const nonvis = parts.filter((p) => !isVisible(p));
	const tabBtn = (n: 'Designer' | 'Blocks', left: number) => {
		const on = (n === 'Designer') === (mode === 'designer');
		return <div style={{position: 'absolute', left, top: 5, width: 160, height: 40, borderRadius: 8, boxSizing: 'border-box', background: on ? '#5E8A3C' : 'white', color: on ? 'white' : '#2F4420', border: '2px solid #5E8A3C', fontSize: 27, fontWeight: 800, textAlign: 'center', lineHeight: '35px', boxShadow: flash === n ? '0 0 0 7px #F2B705' : 'none'}}>{n}</div>;
	};
	return (
		<div style={{position: 'absolute', left: x, top: y, width: AI.W, height: AI.H, transform: s === 1 ? undefined : `scale(${s})`, transformOrigin: '0 0', opacity: o, fontFamily: UI, color: '#222', background: '#F4F7EF', borderRadius: 16, boxShadow: '0 12px 30px rgba(0,0,0,0.24)', border: '2px solid #B7C2A6', boxSizing: 'border-box'}}>
			<div style={{position: 'absolute', left: 0, top: 0, right: 0, height: AI.TOP, background: '#8DB05F', borderRadius: '14px 14px 0 0', fontSize: 27, fontWeight: 700, color: '#16240A'}}>
				<span style={{position: 'absolute', left: 20, top: 9, fontWeight: 900}}>🐝 App Inventor</span>
				{([['Projects ▾', 340], ['Connect ▾', 482], ['Build ▾', 624], ['Settings ▾', 732], ['Help ▾', 884]] as [string, number][]).map(([t, l]) => {
					const on = (menu?.at === 'projects' && l === 340) || (menu?.at === 'connect' && l === 482);
					return <span key={t} style={{position: 'absolute', left: l - 8, top: 6, padding: '3px 8px', borderRadius: 8, background: on ? '#D8E8BE' : 'transparent', whiteSpace: 'nowrap'}}>{t}</span>;
				})}
				<span style={{position: 'absolute', right: 22, top: 9, fontSize: 25}}>My Projects · group.a</span>
			</div>
			{empty ? (
				<div style={{position: 'absolute', left: 60, top: 100, fontSize: 34, fontWeight: 800}}>
					My projects
					<div style={{marginTop: 30, width: 1560, height: 60, background: '#DDE8CC', borderRadius: 10, fontSize: 27, lineHeight: '60px', padding: '0 24px', boxSizing: 'border-box'}}>Name</div>
				</div>
			) : (
				<>
					<div style={{position: 'absolute', left: 0, top: AI.TOP, right: 0, height: AI.BAR, background: '#EEF4E3', borderBottom: '2px solid #C9D3BC', boxSizing: 'border-box'}}>
						<span style={{position: 'absolute', left: 20, top: 5, fontSize: 29, fontWeight: 900}}>{project}</span>
						<span style={{position: 'absolute', left: 340, top: 8, fontSize: 25, fontWeight: 700}}>Screen1 ▾</span>
						<span style={{position: 'absolute', left: 500, top: 8, fontSize: 25, color: '#666'}}>Add Screen …</span>
						{tabBtn('Designer', 1360)}
						{tabBtn('Blocks', 1532)}
					</div>
					{mode === 'designer' ? (
						<>
							<Col x={AI.PAL.x} w={AI.PAL.w} title="Palette">
								<div style={{position: 'absolute', left: 0, right: 0, top: AI.HEAD, bottom: 0, overflow: 'hidden'}}>
									<div style={{position: 'absolute', left: 0, right: 0, top: 4 - scroll}}>
										{DRAWERS.map((d) => (
											<React.Fragment key={d}>
												<div style={{height: PR - 4, marginBottom: 4, background: d === open ? '#A9C98A' : '#E8F0DC', fontSize: 23, fontWeight: 800, lineHeight: `${PR - 4}px`, padding: '0 12px', whiteSpace: 'nowrap', boxShadow: hotItem === d ? 'inset 0 0 0 4px #F2B705' : 'none'}}>{d}</div>
												{d === open ? (PALETTE[d] ?? []).map((p) => (
													<div key={p} style={{height: PR, display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', fontSize: 25, background: hotItem === p ? '#FFF1B8' : 'white'}}><PartIcon type={p} />{p}</div>
												)) : null}
											</React.Fragment>
										))}
									</div>
								</div>
							</Col>
							<Col x={AI.VIEW.x} w={AI.VIEW.w} title="Viewer">
								<div style={{position: 'absolute', left: AI.PH.x - AI.VIEW.x, top: AI.PH.y - AI.Y, width: AI.PH.w, height: AI.PH.h, boxSizing: 'border-box', border: '10px solid #3A453F', borderRadius: 26, background: 'white', overflow: 'hidden'}}>
									<div style={{height: 18, background: '#55625B'}} />
									<div style={{height: 40, background: '#6E8F4B', color: 'white', fontSize: 23, fontWeight: 700, lineHeight: '40px', padding: '0 12px'}}>Screen1</div>
								</div>
								<div style={{position: 'absolute', left: 0, right: 0, top: 442, height: 94, textAlign: 'center', fontSize: 21, color: '#5B6660', opacity: nonvis.length ? 1 : 0}}>
									Non-visible components
									<div style={{display: 'flex', justifyContent: 'center', gap: 30, marginTop: 2}}>
										{nonvis.map((p) => (
											<div key={p.name} style={{fontSize: 24, fontWeight: 700, color: '#222', display: 'flex', alignItems: 'center', gap: 8, transform: `scale(${p.s ?? 1})`, padding: '2px 12px', borderRadius: 8, border: `3px solid ${selected === p.name ? '#5E8A3C' : 'transparent'}`}}><PartIcon type={p.type} size={34} />{p.name}</div>
										))}
									</div>
								</div>
							</Col>
							{vis.map((p, i) => {
								const b = partBox(parts, i);
								const base: React.CSSProperties = {position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', fontSize: 28, fontWeight: 700, transform: `scale(${p.s ?? 1})`, whiteSpace: 'nowrap', overflow: 'hidden', outline: selected === p.name ? '4px solid #5E8A3C' : 'none', outlineOffset: 2};
								if (p.type === 'Button') return <div key={i} style={{...base, width: p.wide ? b.w : 'auto', padding: '0 16px', background: '#D9DAD7', borderRadius: 8, justifyContent: 'center'}}>{p.text}</div>;
								if (p.type === 'TextBox') return <div key={i} style={{...base, border: '2px solid #9A9F98', borderRadius: 4, padding: '0 12px', color: p.text ? '#222' : '#9A9486', fontWeight: 500}}>{p.text || p.hint}</div>;
								if (p.type === 'Spinner') return <div key={i} style={{...base, background: '#ECECEA', padding: '0 14px', justifyContent: 'space-between'}}>{p.text}<span>▾</span></div>;
								if (p.type === 'ListView') return <div key={i} style={{...base, background: '#222', color: 'white', padding: 12, alignItems: 'flex-start'}}>{p.text}</div>;
								return <div key={i} style={{...base, fontSize: 32}}>{p.text}{p.text ? '' : <span style={{color: '#B5B8B0', fontSize: 22, fontWeight: 500}}>(empty label)</span>}</div>;
							})}
							<Col x={AI.COMP.x} w={AI.COMP.w} title="Components">
								{[{type: 'Screen', name: 'Screen1'} as AiPart, ...parts].map((p, i) => (
									<div key={i} style={{position: 'absolute', left: i ? 34 : 8, right: 8, top: AI.HEAD + 10 + i * 46, height: 44, display: 'flex', alignItems: 'center', gap: 12, padding: '0 10px', fontSize: 27, fontWeight: 700, borderRadius: 8, background: selected === p.name ? '#CFE3AE' : 'transparent', whiteSpace: 'nowrap', opacity: Math.min(1, p.s ?? 1)}}><PartIcon type={p.type} />{p.name}</div>
								))}
								<div style={{position: 'absolute', left: 18, bottom: 14, display: 'flex', gap: 16}}><MiniBtn>Rename</MiniBtn><MiniBtn>Delete</MiniBtn></div>
							</Col>
							<Col x={AI.PROP.x} w={AI.PROP.w} title="Properties">
								<div style={{padding: '12px 20px'}}>
									<div style={{fontSize: 27, fontWeight: 800, marginBottom: 6}}>{selected}</div>
									{rows.map(([n, v], i) => (
										<div key={i} style={{marginBottom: 12}}>
											<div style={{fontSize: 24, color: '#5B6660', fontWeight: 700}}>{n}</div>
											<div style={{height: 50, border: '2px solid #9A9F98', borderRadius: 6, fontSize: 28, fontWeight: 600, display: 'flex', alignItems: 'center', padding: '0 12px', whiteSpace: 'nowrap', overflow: 'hidden'}}>{v}</div>
										</div>
									))}
								</div>
							</Col>
						</>
					) : (
						<>
							<div style={{position: 'absolute', left: 300, right: 0, top: AI.Y, bottom: 0, background: '#FDFDFB', backgroundImage: 'radial-gradient(#D5DACD 2px, transparent 2px)', backgroundSize: '34px 34px', borderRadius: '0 0 14px 0', overflow: 'hidden'}}>
								<div style={{height: AI.HEAD, background: '#DDE8CC', fontSize: 27, fontWeight: 800, padding: '0 16px', lineHeight: `${AI.HEAD}px`, color: '#2F4420'}}>Viewer</div>
								<div style={{position: 'absolute', right: 18, bottom: 12, fontSize: 60, opacity: 0.65, lineHeight: 1}}>🗑️</div>
							</div>
							<Col x={0} w={300} title="Blocks">
								{[['Built-in', ''], ...BUILTIN, ['Screen1', ''], ...parts.map((p) => [p.name, p.type])].map(([n, c], i) => {
									const built = c.startsWith('#');
									return (
										<div key={n} style={{position: 'absolute', left: 0, right: 0, top: AI.HEAD + 2 + i * BR, height: BR, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: c ? 36 : 12, fontSize: 23, fontWeight: c ? 600 : 800, background: drawer === n ? '#CFE3AE' : 'transparent', whiteSpace: 'nowrap'}}>
											{built ? <span style={{width: 22, height: 22, borderRadius: 4, background: c}} /> : c ? <PartIcon type={c} size={23} /> : null}{n}
										</div>
									);
								})}
							</Col>
							{flyout && flyout.o > 0.01 ? (
								<div style={{position: 'absolute', left: 300, top: AI.Y + AI.HEAD, width: flyout.w ?? 640, bottom: 0, background: 'rgba(205,208,200,0.94)', opacity: flyout.o, zIndex: 10, transform: `translateX(${(1 - flyout.o) * -40}px)`}}>
									<div style={{position: 'absolute', left: -300, top: -(AI.Y + AI.HEAD)}}><AiProgram blocks={flyout.blocks} fs={flyout.fs} /></div>
								</div>
							) : null}
						</>
					)}
				</>
			)}
			{menu ? (
				<div style={{position: 'absolute', left: menu.at === 'projects' ? 332 : 474, top: AI.TOP, transform: `scale(${MENU_S})`, transformOrigin: '0 0', opacity: menu.o ?? 1, zIndex: 40}}>
					<Menu x={0} y={0} w={menu.at === 'projects' ? 540 : 390} items={menu.at === 'projects' ? PROJECT_MENU : CONNECT_MENU} active={menu.active} />
				</div>
			) : null}
			{children}
		</div>
	);
};
const MiniBtn: React.FC<{children: React.ReactNode}> = ({children}) => (
	<div style={{padding: '4px 20px', borderRadius: 8, border: '2px solid #8A9480', background: '#F0F2EC', fontSize: 25, fontWeight: 700}}>{children}</div>
);

/** Mouse that arrives at each [frame, x, y] point; `click` frames show a ripple there. */
export const mouseAt = (f: number, pts: [number, number, number][], travel = 20) => {
	let a = pts[0];
	for (let i = 1; i < pts.length; i++) {
		const b = pts[i];
		if (f >= b[0]) {
			a = b;
			continue;
		}
		const t = ease(f, Math.max(a[0], b[0] - travel), b[0]);
		return {x: lerp(a[1], b[1], t), y: lerp(a[2], b[2], t)};
	}
	return {x: a[1], y: a[2]};
};
export const Mouse: React.FC<{f: number; pts: [number, number, number][]; clicks?: number[]; hold?: {x: number; y: number} | null; o?: number; kind?: 'arrow' | 'hand'; travel?: number}> = ({f, pts, clicks = [], hold, o = 1, kind = 'arrow', travel}) => {
	const p = hold ?? mouseAt(f, pts, travel);
	return (
		<>
			{clicks.map((c) => {
				const q = mouseAt(c, pts, travel);
				return <Ripple key={c} x={q.x} y={q.y} f={f} at={c} />;
			})}
			<Cursor x={p.x} y={p.y} kind={kind} size={56} opacity={o} />
		</>
	);
};

/** A part being dragged with the mouse. */
export const DragGhost: React.FC<{x: number; y: number; type: string; o?: number}> = ({x, y, type, o = 1}) =>
	o <= 0 ? null : (
		<div style={{position: 'absolute', left: x - 20, top: y - 24, background: 'white', border: '3px solid #5E8A3C', borderRadius: 10, fontSize: 27, fontWeight: 800, padding: '6px 18px', display: 'flex', gap: 10, alignItems: 'center', opacity: 0.95 * o, zIndex: 44, boxShadow: '6px 10px 12px rgba(0,0,0,0.25)', fontFamily: UI, whiteSpace: 'nowrap'}}><PartIcon type={type} />{type}</div>
	);

/** Pretend QR code: a picture only, it does not scan. */
export const FakeQR: React.FC<{size: number}> = ({size}) => {
	const n = 25;
	const eye = (x: number, y: number) => (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8);
	const near = (x: number, y: number) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
	const ringOn = (x: number, y: number) => {
		const u = x > n - 8 ? x - (n - 7) : x;
		const v = y > n - 8 ? y - (n - 7) : y;
		return u === 0 || v === 0 || u === 6 || v === 6 || (u > 1 && u < 5 && v > 1 && v < 5);
	};
	const cells: React.ReactNode[] = [];
	for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (eye(x, y) ? ringOn(x, y) : !near(x, y) && random(`q${x}-${y}`) > 0.52) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.03} height={1.03} />);
	return <svg width={size} height={size} viewBox={`-1 -1 ${n + 2} ${n + 2}`} style={{background: 'white', display: 'block'}}>{cells}</svg>;
};

/* ---------- 5. this lesson: hook --------------------------------------- */

const ShopHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = hookCue(lessonJson, beats[0].dur);
	const t = {shelf: cue('the shelves'), sign: cue('the sign'), counter: cue('the counter'), keeper: cue('Behind it'), listen: cue('She listens'), money: cue('counts the money'), change: cue('gives the change'), both: cue('App Inventor has')};
	const pp = (at: number) => (f < at ? 0 : pop(f, fps, at));
	const hot = (a: number, b: number) => (f >= a && f < b ? '0 0 0 9px #F2B705' : 'none');
	return (
		<div style={{position: 'relative', width: 1700, height: 460}}>
			<Abs x={40} y={0} w={640} h={450} s={pop(f, fps, 6)}>
				<div style={{position: 'absolute', left: 30, top: 80, width: 580, height: 370, background: '#F4E4CA', border: '6px solid #7C4A26', boxSizing: 'border-box'}} />
				<svg width={640} height={90} style={{position: 'absolute', left: 0, top: 50}}>
					{Array.from({length: 8}).map((_, i) => <path key={i} d={`M${i * 80},0 h80 v50 a40,34 0 0 1 -80,0 Z`} fill={i % 2 ? 'white' : topic.accent} stroke="#7C4A26" strokeWidth={3} />)}
				</svg>
				<div style={{position: 'absolute', left: 170, top: 0, width: 300, height: 62, background: '#2F6B4F', color: 'white', borderRadius: 12, fontSize: 40, fontWeight: 800, textAlign: 'center', lineHeight: '60px', boxShadow: hot(t.sign, t.counter)}}>MAMA'S SHOP</div>
				<div style={{position: 'absolute', left: 70, top: 146, width: 500, height: 170, borderRadius: 8, boxShadow: hot(t.shelf, t.sign)}}>
					{['🍞🥫🧴🧼🍬', '🥚🧂🍚🥛🕯️'].map((r, i) => <div key={i} style={{height: 74, marginTop: i ? 10 : 0, borderBottom: '10px solid #A5673B', fontSize: 60, lineHeight: 1.15, letterSpacing: 24, whiteSpace: 'nowrap', paddingLeft: 16}}>{r}</div>)}
				</div>
				<div style={{position: 'absolute', left: 0, top: 344, width: 640, height: 106, background: '#A5673B', borderRadius: 12, border: '6px solid #7C4A26', boxSizing: 'border-box', boxShadow: hot(t.counter, t.keeper)}} />
			</Abs>
			<Tag x={360} y={398} text="how it looks" mid s={pp(t.both)} size={50} />
			<Abs x={930} y={20} w={700} h={430} s={pp(t.keeper)} style={{background: 'white', borderRadius: 34, border: `6px solid ${topic.accent}`, boxSizing: 'border-box'}}>
				<div style={{position: 'absolute', left: 30, top: 40, fontSize: 230, lineHeight: 1.1}}>👩🏾‍💼</div>
				<Abs x={320} y={40} s={pp(t.listen)} origin="left center" style={{fontSize: 48, fontWeight: 800, whiteSpace: 'nowrap'}}>👂🏾 listens</Abs>
				<Abs x={320} y={130} s={pp(t.money)} origin="left center" style={{fontSize: 48, fontWeight: 800, whiteSpace: 'nowrap'}}>🧮 counts</Abs>
				<Abs x={320} y={220} s={pp(t.change)} origin="left center" style={{fontSize: 48, fontWeight: 800, whiteSpace: 'nowrap'}}>🤲🏾 gives change</Abs>
				{[0, 1, 2, 3, 4].map((i) => {
					const at = t.money + i * 7;
					const go = ease(f, t.change + i * 4, t.change + 20 + i * 4);
					return f < at ? null : <div key={i} style={{position: 'absolute', left: lerp(40 + i * 52, 380 + i * 52, go), top: 322 - (1 - pop(f, fps, at)) * 60, fontSize: 56}}>🪙</div>;
				})}
			</Abs>
			<Tag x={1130} y={398} text="what it does" mid s={pp(t.both + 10)} size={50} />
			<Tag x={805} y={210} text="+" mid s={pp(t.both)} size={90} />
		</div>
	);
};

/* ---------- 6. open the website, start a project ------------------------ */

const OpenSite: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-03/OpenSite', beat, beats);
	if (beat === 0) {
		const tT = cue('Type');
		const tE = cue('and press Enter');
		const tS = cue('Sign in');
		const url = typed(f, tT + 8, tE - tT - 16, 'ai2.appinventor.mit.edu');
		const page = f > tE + 22;
		const zoom = 1 + 0.55 * ease(f, tT - 12, tT + 6) * (1 - ease(f, tE + 14, tE + 30));
		const mail = typed(f, tS + 16, 30, 'group.a@example.com');
		return (
			<div style={{position: 'absolute', left: 0, top: 0, width: 1700, height: 632, overflow: 'hidden', borderRadius: 12, border: '2px solid #B9B4AC', boxSizing: 'border-box'}}>
				<div style={{transform: `scale(${zoom})`, transformOrigin: '0 0', width: 1700, height: 630}}>
					<BrowserWindow w={1700} h={630} url="" tabs={[{title: page ? 'MIT App Inventor' : 'New Tab', active: true}]}>
						{page ? (
							<div style={{position: 'absolute', left: 520, top: 30, width: 660, height: 440, borderRadius: 24, border: '3px solid #C9CDD2', background: 'white', textAlign: 'center', transform: `scale(${pop(f, fps, tE + 22)})`}}>
								<div style={{fontSize: 48, fontWeight: 800, marginTop: 28}}>Sign in</div>
								<div style={{fontSize: 30, color: '#5B6660', marginBottom: 24}}>your group's Google account</div>
								{[mail || <span style={{color: '#9A9486'}}>Email</span>, f > tS + 50 ? <span style={{filter: 'blur(7px)', letterSpacing: 6}}>●●●●●●●●●●</span> : <span style={{color: '#9A9486'}}>Password</span>].map((v, i) => (
									<div key={i} style={{height: 68, margin: '0 60px 20px', border: '3px solid #8FA3B8', borderRadius: 10, fontSize: 34, textAlign: 'left', lineHeight: '62px', padding: '0 20px', overflow: 'hidden'}}>{v}</div>
								))}
								<div style={{margin: '0 60px', height: 66, borderRadius: 12, background: '#3584E4', color: 'white', fontSize: 34, fontWeight: 800, lineHeight: '66px'}}>Sign in</div>
							</div>
						) : (
							<div style={{textAlign: 'center', paddingTop: 130, fontSize: 80, color: '#B9C0C6', fontWeight: 800}}>{f < tT + 8 ? 'New Tab' : ''}</div>
						)}
						<div style={{position: 'absolute', left: 172, top: -52, height: 42, display: 'flex', alignItems: 'center', fontSize: 30, fontWeight: 700, color: BLUE, fontFamily: UI}}>
							{url}{f < tE + 8 && f > tT - 8 && Math.floor(f / 12) % 2 === 0 ? <span style={{width: 3, height: 30, background: '#222'}} /> : null}
						</div>
					</BrowserWindow>
				</div>
				<div style={{position: 'absolute', right: 0, bottom: 20}}><KeyCombo keys={['Enter']} f={f} at={tE + 4} hold={36} size={62} /></div>
				{page && f > tS + 40 ? <Tag x={1210} y={270} text="🔒 you type it" size={40} s={pop(f, fps, tS + 50)} color={colors.muted} /> : null}
			</div>
		);
	}
	const tP = cue('Click Projects');
	const tN = cue('then Start');
	const tG = cue('Name it');
	const tO = cue('Click OK');
	const c1 = tP + 16;
	const c2 = tN + 26;
	const c3 = tO + 16;
	const it = menuAim(332, PROJECT_MENU, 1);
	const made = f > c3 + 10;
	const dlg = f > c2 + 8 && !made;
	return (
		<AppInventor empty={!made} menu={f > c1 && f < c2 + 8 ? {at: 'projects', active: f > c2 - 6 ? 1 : -1} : null}>
			{dlg ? (
				<div style={{position: 'absolute', left: 480, top: 170, transform: `scale(${1.5 * (0.8 + 0.2 * pop(f, fps, c2 + 8))})`, transformOrigin: '50% 30%', width: 640}}>
					<Dialog x={0} y={0} w={640} h={230} title="Create new App Inventor project">
						<div style={{position: 'absolute', left: 30, top: 30, fontSize: 27, fontWeight: 700}}>Project name:</div>
						<div style={{position: 'absolute', left: 220, top: 24}}><Field w={380} value={typed(f, tG + 6, 26, 'Greeting')} caret={Math.floor(f / 12) % 2 === 0} /></div>
						<div style={{position: 'absolute', right: 40, top: 110, display: 'flex', gap: 20}}><Btn label="Cancel" /><Btn label="OK" primary hot={f > c3 - 8 ? 1 : 0} /></div>
					</Dialog>
				</div>
			) : null}
			<Tag x={850} y={575} mid text="no spaces ✓" color={colors.good} s={f > cue('with no spaces') && !made ? pop(f, fps, cue('with no spaces')) : 0} size={48} />
			<Mouse f={f} pts={[[0, 760, 420], [c1, AI.projects.x, AI.projects.y], [c2, it.x, it.y], [c3, 1132, 440]]} clicks={[c1, c2, c3]} />
		</AppInventor>
	);
};

/* ---------- 7. Designer and Blocks -------------------------------------- */

const LABEL1: AiPart = {type: 'Label', name: 'Label1', text: 'Welcome!'};

const TwoSides: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-03/TwoSides', beat, beats);
	if (beat === 0) {
		const t = [cue('On the left'), cue('In the middle'), cue('On the right'), cue('and Properties')];
		const end = beats[0].dur + 99;
		const areas: [number, number, string, number][] = [
			[AI.PAL.x, AI.PAL.w, 'Palette: parts', 320],
			[AI.VIEW.x, AI.VIEW.w, 'Viewer: the phone', 380],
			[AI.COMP.x, AI.COMP.w, 'Components: your list', 760],
			[AI.PROP.x, AI.PROP.w, 'Properties: settings', 1160],
		];
		return (
			<AppInventor parts={[LABEL1]} selected={f > t[2] ? 'Label1' : 'Screen1'}>
				<HiBox x={-8} y={-8} w={1716} h={656} s={f < t[0] - 4 ? pop(f, fps, 8) : 0} />
				<Tag x={850} y={330} mid text="🏪 Designer = how it looks" size={68} s={f > 14 && f < t[0] - 4 ? pop(f, fps, 14) : 0} />
				{areas.map(([x, w, l, lx], i) => (
					<HiBox key={l} x={x + 2} y={AI.Y - 4} w={w - 4} h={AI.H - AI.Y} s={f >= t[i] && f < (t[i + 1] ?? end) - 2 ? pop(f, fps, t[i]) : 0} label={l} lx={lx} ly={i === 1 ? 470 : 400} fs={50} />
				))}
			</AppInventor>
		);
	}
	if (beat === 1) {
		const tD = 14;
		const tDrop = cue('In Components') - 4;
		const tR = cue('click Rename') + 8;
		const tNm = cue('Button Hello');
		const tGo = cue('If all');
		const ok = Math.min(tNm + 38, tGo - 4);
		const by = paletteY('User Interface', 'Button');
		const dropped = f >= tDrop;
		const parts: AiPart[] = [LABEL1];
		if (dropped) parts.push({type: 'Button', name: f > ok ? 'ButtonHello' : 'Button1', text: 'Text for Button1', s: pop(f, fps, tDrop)});
		const slot = partBox([LABEL1, {type: 'Button', name: '', text: ''}], 1);
		const pts: [number, number, number][] = [[0, 300, 420], [tD + 14, 110, by], [tDrop, slot.x + 110, slot.y + 32], [tR, AI.rename.x, AI.rename.y], [ok, 1147, 486]];
		const m = mouseAt(f, pts, 30);
		const g = f > tGo ? pop(f, fps, tGo) : 0;
		const sick = cue('which one') - 14;
		return (
			<AppInventor parts={parts} selected={dropped ? parts[1].name : 'Label1'} hotItem={f > tD && f < tDrop ? 'Button' : undefined}>
				{f > tD + 14 && !dropped ? <DragGhost x={m.x + 20} y={m.y + 40} type="Button" /> : null}
				<HiBox x={AI.COMP.x + 12} y={AI.H - 66} w={160} h={62} s={f > tDrop + 14 && f < tR + 4 ? pop(f, fps, tDrop + 14) : 0} />
				{f > tR + 6 && f < ok + 4 ? (
					<div style={{position: 'absolute', left: 540, top: 170, width: 600, transform: `scale(${1.5 * (0.8 + 0.2 * pop(f, fps, tR + 6))})`, transformOrigin: '50% 30%'}}>
						<Dialog x={0} y={0} w={600} h={264} title="Rename Component">
							<div style={{position: 'absolute', left: 30, top: 18, fontSize: 27}}>Old name: <b style={{marginLeft: 14}}>Button1</b></div>
							<div style={{position: 'absolute', left: 30, top: 74, fontSize: 27}}>New name:</div>
							<div style={{position: 'absolute', left: 180, top: 66}}><Field w={380} value={typed(f, tNm - 4, 26, 'ButtonHello')} caret={Math.floor(f / 12) % 2 === 0} /></div>
							<div style={{position: 'absolute', right: 38, top: 144, display: 'flex', gap: 20}}><Btn label="Cancel" /><Btn label="OK" primary hot={f > ok - 8 ? 1 : 0} /></div>
						</Dialog>
					</div>
				) : null}
				<HiBox x={AI.COMP.x + 30} y={compY(2) - 26} w={AI.COMP.w - 36} h={52} s={f > ok + 6 && f < tGo ? 1 : f > tGo ? 1 : 0} />
				{g > 0 ? (
					<Abs x={30} y={120} w={860} h={500} s={g} z={46} style={{background: 'white', borderRadius: 34, border: '6px solid #C86B1A', boxSizing: 'border-box', boxShadow: '0 18px 40px rgba(0,0,0,0.3)'}}>
						<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', padding: '60px 20px 0'}}>
							{[0, 1, 2, 3].map((i) => (
								<div key={i} style={{textAlign: 'center'}}>
									<div style={{fontSize: 140, lineHeight: 1.1, transform: f > sick && i === 2 ? `rotate(${Math.sin(f / 4) * 5}deg)` : undefined}}>🐐</div>
									<div style={{fontSize: 44, fontWeight: 800, background: '#F8E3CC', borderRadius: 12, margin: '0 16px'}}>Goat</div>
								</div>
							))}
						</div>
						<div style={{textAlign: 'center', fontSize: 58, fontWeight: 800, marginTop: 44, color: colors.bad, opacity: appear(f, sick, 10)}}>🤒 Which one is sick?</div>
					</Abs>
				) : null}
				{f < tGo ? <Mouse f={f} pts={pts} clicks={[tR, ok]} kind={f > tD && f < tDrop ? 'hand' : 'arrow'} travel={30} /> : null}
			</AppInventor>
		);
	}
	// beat 2: the Blocks side
	const c1 = cue('at the top right') + 4;
	const tK = cue('This is the shopkeeper');
	const tS = cue('Blocks snap');
	const c2 = cue('Click Designer') + 20;
	const parts: AiPart[] = [LABEL1, {type: 'Button', name: 'ButtonHello', text: 'Text for Button1'}];
	const inBlocks = f > c1 + 4 && f < c2 + 4;
	const X = 780;
	const Y = 260;
	const when = (body: ABlock[]) => B.when('w', 'ButtonHello', 'Click', body);
	const steps: AStep[] = [
		{at: tK + 6, len: 24, blocks: [{x: X, y: Y, b: when([])}], from: {x: 330, y: 520}},
		{at: tS, len: 30, blocks: [{x: X, y: Y, b: when([B.set('s', 'Label1', 'Text', null)])}], from: {x: 900, y: 560}},
		{at: tS + 34, len: 26, blocks: [{x: X, y: Y, b: when([B.set('s', 'Label1', 'Text', B.text('t', 'Hello!'))])}], from: {x: 1300, y: 500}},
	];
	return (
		<AppInventor mode={inBlocks ? 'blocks' : 'designer'} parts={parts} selected="ButtonHello" flash={f > c1 - 14 && f < c1 + 14 ? 'Blocks' : f > c2 - 14 ? 'Designer' : undefined}>
			{inBlocks ? <AiBlocks f={f} steps={steps} fs={36} /> : null}
			<Tag x={760} y={196} text="👩🏾‍💼 Blocks = what it does" size={54} s={f > tK && inBlocks ? pop(f, fps, tK) : 0} />
			<Tag x={850} y={330} mid text="🏪 back in the Designer" size={60} s={f > c2 + 8 ? pop(f, fps, c2 + 8) : 0} />
			<HiBox x={1354} y={AI.TOP - 4} w={344} h={58} s={f > 8 && f < c1 ? pop(f, fps, 8) : 0} label="top right" lx={1380} ly={130} fs={46} />
			<Mouse f={f} pts={[[0, 1000, 420], [c1, AI.blocks.x, AI.blocks.y], [c1 + 24, 1300, 600], [c2, AI.designer.x, AI.designer.y]]} clicks={[c1, c2]} travel={26} />
		</AppInventor>
	);
};

/* ---------- 8. connect the phone ---------------------------------------- */

/** The Companion app's first screen, for a 370 px phone. */
export const CompanionScreen: React.FC<{code?: string; push?: number}> = ({code = '', push = 0}) => (
	<>
		<AppBar title="MIT AI2 Companion" color="#5E8A3C" />
		<div style={{padding: '26px 24px', display: 'flex', flexDirection: 'column', gap: 22, textAlign: 'center'}}>
			<div style={{fontSize: 70}}>🐝</div>
			<div style={{height: 62, border: '3px solid #B9B2A3', borderRadius: 10, fontSize: 34, fontWeight: 700, lineHeight: '58px', letterSpacing: code ? 6 : 0, color: code ? colors.ink : '#9A9486'}}>{code || '6 letters'}</div>
			<div style={{height: 74, borderRadius: 14, background: '#5E8A3C', color: 'white', fontSize: 29, fontWeight: 800, lineHeight: '74px'}}>connect with code</div>
			<div style={{height: 74, borderRadius: 14, background: '#2C6FB0', color: 'white', fontSize: 31, fontWeight: 800, lineHeight: '74px', transform: `scale(${1 - push * 0.08})`}}>scan QR code</div>
		</div>
	</>
);

/** A Greeting app screen as it shows on the real phone. */
const LiveScreen: React.FC<{label: string; hot?: number}> = ({label, hot = 0}) => (
	<>
		<AppBar title="Screen1" color="#6E8F4B" />
		<div style={{padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 24}}>
			<div style={{fontSize: 46, fontWeight: 800, borderRadius: 10, boxShadow: hot ? `0 0 0 ${8 * hot}px #F2B705` : 'none', padding: '2px 8px'}}>{label}</div>
			<div style={{height: 76, borderRadius: 10, background: '#D9DAD7', fontSize: 32, fontWeight: 700, textAlign: 'center', lineHeight: '76px'}}>Say hello</div>
		</div>
	</>
);

const Laptop: React.FC<{x: number; y: number}> = ({x, y}) => (
	<div style={{position: 'absolute', left: x, top: y, width: 380}}>
		<div style={{height: 230, margin: '0 24px', background: '#26302B', borderRadius: 18, padding: 14, boxSizing: 'border-box'}}>
			<div style={{height: '100%', background: '#F4F7EF', borderRadius: 6, overflow: 'hidden'}}>
				<div style={{height: 32, background: '#8DB05F'}} />
				<div style={{display: 'flex', height: 170}}>{['#E8F0DC', '#FFFFFF', '#E8F0DC'].map((c, i) => <div key={i} style={{flex: i === 1 ? 2 : 1, background: c, borderRight: '2px solid #C9D3BC', display: 'flex', justifyContent: 'center'}}>{i === 1 ? <div style={{width: 74, height: 130, marginTop: 16, border: '6px solid #3A453F', borderRadius: 10}} /> : null}</div>)}</div>
			</div>
		</div>
		<div style={{height: 24, background: '#8D958F', borderRadius: '0 0 20px 20px'}} />
	</div>
);

/** Router with radio waves; name under it. */
export const Router: React.FC<{x: number; y: number; name: string; color?: string; f: number; s?: number}> = ({x, y, name, color = BLUE, f, s = 1}) => (
	<div style={{position: 'absolute', left: x - 130, top: y, width: 260, textAlign: 'center', transform: `scale(${s})`}}>
		<svg width={200} height={110} viewBox="0 0 200 110">
			{[28, 54, 80].map((r, i) => <path key={r} d={`M${100 - r * 0.77},${100 - r * 0.64} A${r},${r} 0 0 1 ${100 + r * 0.77},${100 - r * 0.64}`} fill="none" stroke={color} strokeWidth={13} strokeLinecap="round" opacity={0.35 + 0.65 * (Math.floor(f / 8) % 4 > i ? 1 : 0)} />)}
			<circle cx={100} cy={98} r={10} fill={color} />
		</svg>
		<div style={{height: 56, borderRadius: 14, background: '#E6ECF3', border: `5px solid ${color}`, margin: '4px 16px 0'}} />
		<div style={{fontSize: 42, fontWeight: 800, marginTop: 8, color, whiteSpace: 'nowrap'}}>{name}</div>
	</div>
);

const ConnectPhone: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-03/ConnectPhone', beat, beats);
	const parts: AiPart[] = [LABEL1, {type: 'Button', name: 'ButtonHello', text: 'Say hello', wide: true}];
	if (beat === 0) {
		const c1 = cue('click Connect') + 14;
		const c2 = cue('then A I') + 22;
		const tQ = c2 + 10;
		const tPh = cue('On the phone');
		const tScan = cue('tap scan') + 18;
		const tType = cue('or type');
		const it = menuAim(474, CONNECT_MENU, 0);
		const k = ease(f, tPh - 8, tPh + 18);
		const sweep = (f - tScan) / 10;
		const scanning = f > tScan + 6 && f < tType - 2;
		return (
			<>
				<AppInventor parts={parts} s={lerp(1, 0.72, k)} y={lerp(0, 80, k)} menu={f > c1 && f < c2 + 6 ? {at: 'connect', active: f > c2 - 8 ? 0 : -1} : null}>
					{f > tQ ? (
						<div style={{position: 'absolute', left: 510, top: 64, transform: `scale(${0.8 + 0.2 * pop(f, fps, tQ)})`}}>
							<Dialog x={0} y={0} w={680} h={560} title="Connect to Companion">
								<div style={{position: 'absolute', left: 175, top: 22}}><FakeQR size={330} /></div>
								<div style={{position: 'absolute', left: 0, right: 0, top: 372, textAlign: 'center', fontSize: 34, fontWeight: 700}}>
									Your code is:
									<div style={{fontSize: 74, fontWeight: 900, letterSpacing: 12, lineHeight: 1.1, color: BLUE, background: f > tType ? '#FFE27A' : 'transparent', margin: '4px 130px 0', borderRadius: 14}}>kfwbzr</div>
								</div>
							</Dialog>
						</div>
					) : null}
					{f < tPh - 8 ? <Mouse f={f} pts={[[0, 900, 420], [c1, AI.connect.x, AI.connect.y], [c2, it.x, it.y], [c2 + 40, 1350, 480]]} clicks={[c1, c2]} /> : null}
				</AppInventor>
				{k > 0 ? (
					<>
						<Phone x={1296} y={4} w={390} o={ease(f, tPh + 8, tPh + 20)} dy={(1 - k) * 120}>
							{scanning ? (
								<div style={{position: 'absolute', inset: 0, background: '#1C2320'}}>
									<div style={{position: 'absolute', left: 60, top: 150, transform: 'rotate(-3deg)'}}><FakeQR size={246} /></div>
									<div style={{position: 'absolute', left: 38, top: 130, width: 288, height: 288, border: '8px solid #7DE08A', borderRadius: 24, boxSizing: 'border-box'}} />
									<div style={{position: 'absolute', left: 46, width: 272, height: 8, background: '#FF5A4F', top: 146 + (0.5 - 0.5 * Math.cos(sweep * 1.6)) * 250}} />
									<div style={{position: 'absolute', left: 0, right: 0, top: 460, textAlign: 'center', color: 'white', fontSize: 32, fontWeight: 700}}>scanning…</div>
								</div>
							) : <CompanionScreen push={interpolate(f, [tScan - 5, tScan, tScan + 6], [0, 1, 0], clamp)} code={typed(f, tType + 6, 30, 'kfwbzr')} />}
						</Phone>
						{f < tScan + 8 ? <Tap x={1490} y={472} f={f} at={tScan} o={appear(f, tScan - 24, 12)} /> : null}
					</>
				) : null}
			</>
		);
	}
	if (beat === 1) {
		const tF = cue('If it fails');
		const tR = cue('click Reset');
		const tA = cue('and try again');
		const tOk = cue('the same Wi-Fi');
		const split = ease(f, tF, tF + 16) * (1 - ease(f, tA, tA + 16));
		const bad = split > 0.5;
		const good = !bad && (f > tOk || f > tA);
		const lx = lerp(850, 660, split);
		const rx = lerp(850, 1040, split);
		const ly = 170;
		const col = good ? colors.good : bad ? colors.bad : colors.muted;
		const ri = CONNECT_MENU.indexOf('Reset Connection');
		return (
			<>
				<Laptop x={60} y={100} />
				<Phone x={1390} y={30} w={250} h={430}>
					<AppBar title="Greeting" color="#6E8F4B" />
					<div style={{fontSize: 36, fontWeight: 800, textAlign: 'center', marginTop: 30}}>Welcome!</div>
					<div style={{height: 60, margin: '24px 18px', borderRadius: 10, background: '#D9DAD7'}} />
				</Phone>
				<Tag x={250} y={400} mid text="laptop" size={46} color={colors.muted} />
				<Tag x={1515} y={510} mid text="phone" size={46} color={colors.muted} />
				<Arrow x1={450} y1={250} x2={lx - 130} y2={250} p={appear(f, 6, 16)} color={col} w={12} />
				<Arrow x1={1370} y1={250} x2={rx + 130} y2={250} p={appear(f, 6, 16)} color={col} w={12} />
				{split > 0.01 ? <Router x={lx} y={ly} f={f} name="Wi-Fi A" color={BLUE} /> : null}
				<Router x={rx} y={ly} f={f} name={split > 0.01 ? 'Wi-Fi B' : 'same Wi-Fi'} color={split > 0.01 ? '#8A4FA3' : BLUE} />
				{good ? <Tag x={850} y={80} mid text="✓ connected" color={colors.good} s={pop(f, fps, f > tA ? tA + 14 : tOk)} size={62} /> : null}
				{bad ? <Tag x={850} y={80} mid text="✗ two different Wi-Fi" color={colors.bad} s={pop(f, fps, tF + 8)} size={56} /> : null}
				{f > tR - 6 ? (
					<Abs x={60} y={490} o={appear(f, tR - 6, 8)} z={30}>
						<div style={{display: 'flex', alignItems: 'center', gap: 26, background: 'white', border: '5px solid #8DB05F', borderRadius: 22, padding: '16px 34px', fontSize: 48, fontWeight: 800, whiteSpace: 'nowrap', width: 830, boxSizing: 'border-box'}}>
							Connect <span style={{color: colors.muted}}>→</span>
							<span style={{background: '#3584E4', color: 'white', borderRadius: 12, padding: '4px 22px'}}>{CONNECT_MENU[ri]}</span>
						</div>
					</Abs>
				) : null}
				{f > tR - 6 ? <Mouse f={f} pts={[[tR - 6, 1000, 600], [tR + 18, 640, 550]]} clicks={[tR + 18]} travel={22} /> : null}
			</>
		);
	}
	// beat 2: live testing
	const tC = 14;
	const tP = cue('The phone changes');
	const tL = cue('That is live');
	const word = f < tC + 16 ? 'Welcome!'.slice(0, Math.max(0, 8 - Math.floor(Math.max(0, f - tC) / 2))) : typed(f, tC + 16, 22, 'Karibu!');
	const live = f > tP;
	const s = 0.92;
	const lp = [{...LABEL1, text: word}, parts[1]];
	return (
		<>
			<div style={{position: 'absolute', left: 0, top: 20, width: 1216, height: 600, overflow: 'hidden', borderRadius: 16, border: '2px solid #B7C2A6', boxSizing: 'border-box'}}>
				<AppInventor parts={lp} selected="Label1" s={s} x={1212 - 1700 * s} y={-2} props={[['Text', <span key="t" style={{color: BLUE, fontWeight: 800}}>{word}{Math.floor(f / 12) % 2 === 0 ? '|' : ''}</span>], ['FontSize', '24'], ['Width', 'Automatic']]}>
					<HiBox x={AI.PROP.x + 8} y={AI.Y + 86} w={AI.PROP.w - 20} h={96} s={pop(f, fps, 4)} label="change it here" lx={AI.PROP.x + 14} ly={510} fs={44} />
				</AppInventor>
			</div>
			<Phone x={1310} y={4}>
				<LiveScreen label={live ? 'Karibu!' : 'Welcome!'} hot={live ? 0.7 + 0.3 * Math.sin((f - tP) / 5) : 0} />
			</Phone>
			<Arrow x1={1200} y1={215} x2={1330} y2={180} p={ease(f, tP - 12, tP)} w={12} />
			<Tag x={1495} y={400} mid text="see it there" s={live ? pop(f, fps, tP + 6) : 0} size={46} />
			<Tag x={1495} y={490} mid text="⚡ live testing" color={colors.good} s={f > tL ? pop(f, fps, tL) : 0} size={40} />
		</>
	);
};

export const visuals: Record<string, Visual> = {ShopHook, OpenSite, TwoSides, ConnectPhone};
