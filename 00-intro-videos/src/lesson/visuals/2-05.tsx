import React from 'react';
import {Easing, interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import type {Lesson} from '../types';
import {BLUE, Cursor, Dialog, Field, Btn, Menu, Ripple, UI, kf, measure, menuRowY} from './1-13';
import lessonJson from '../../lessons/2-05.json';

/* ================================================================== */
/* BLOCK-CODING KIT (exported; used by 2-06, 2-07 and the Apps topic)   */
/*                                                                     */
/*  1. mk(cat, shape, tpl, args, bodies) or the ready makers in `S`     */
/*     describe a block. `S` uses the block names of Scratch 3.         */
/*  2. <Blocks f steps fs/> draws a program that grows: each step has   */
/*     the whole program at that time; new blocks fly in from `from`.   */
/*     <Program scripts fs/> draws one that does not change.            */
/*  3. <Editor> is the screen: rail, palette, code area, stage, sprites.*/
/*  4. <StageView>, <Spr>, <Bubble>, <AskBox>, <Monitor>, <TinJar>.     */
/*                                                                     */
/* Everything is our own simple drawing, not Scratch artwork.           */
/* ================================================================== */

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const inOut = (f: number, a: number, b: number) =>
	interpolate(f, [a, Math.max(a + 0.01, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------- timing: find the frame at which a phrase is spoken ------ */

const speechWeight = (s: string) => {
	let n = 0;
	for (const c of s) n += /[.?!:]/.test(c) ? 5 : c === ',' ? 3 : 1;
	return n;
};

/**
 * cue(phrase, fallback) = beat-local frame when `phrase` starts, estimated
 * from its place in the narration. If a trainer changes the words and the
 * phrase is gone, `fallback` (0..1 of the beat) is used.
 */
export const cueClock = (lesson: unknown, visual: string, beat: number, dur: number) => {
	const sc = (lesson as Lesson).scenes.find((s) => s.kind === 'show' && s.visual === visual);
	const text = sc && sc.kind === 'show' ? (sc.beats[beat]?.narration ?? '') : '';
	const total = Math.max(1, speechWeight(text));
	const len = Math.max(30, dur - 18);
	return (phrase: string, fallback: number) => {
		const i = text.toLowerCase().indexOf(phrase.toLowerCase());
		return 6 + (i < 0 ? fallback : speechWeight(text.slice(0, i)) / total) * len;
	};
};

/** Frame of the reveal in a quiz picture (which only knows the scene length). */
export const quizReveal = (lesson: unknown, dur: number) => {
	const q = (lesson as Lesson).scenes.find((s) => s.kind === 'quiz');
	if (!q || q.kind !== 'quiz') return dur * 0.6;
	const cd = (q.seconds ?? 5) * 30;
	const a = speechWeight(q.narration);
	const b = speechWeight(q.reveal);
	return 25 + ((dur - cd - 81) * a) / (a + b) + cd + 6;
};

/* ---------- categories (order and colours as in Scratch 3) ---------- */

export type Cat = 'motion' | 'looks' | 'sound' | 'events' | 'control' | 'sensing' | 'operators' | 'variables';
export const CATS: {id: Cat; name: string; colour: string; bg: string; edge: string; ink: string}[] = [
	{id: 'motion', name: 'Motion', colour: 'Blue', bg: '#3D7EE8', edge: '#2A5FB8', ink: '#fff'},
	{id: 'looks', name: 'Looks', colour: 'Purple', bg: '#8B5CE6', edge: '#6A3FC0', ink: '#fff'},
	{id: 'sound', name: 'Sound', colour: 'Pink', bg: '#D14FC0', edge: '#A6379A', ink: '#fff'},
	{id: 'events', name: 'Events', colour: 'Yellow', bg: '#FFD02E', edge: '#CE9C00', ink: '#2B2200'},
	{id: 'control', name: 'Control', colour: 'Orange', bg: '#FFAB19', edge: '#CB8000', ink: '#2B1C00'},
	{id: 'sensing', name: 'Sensing', colour: 'Light blue', bg: '#4FB4DA', edge: '#2B86AA', ink: '#06222E'},
	{id: 'operators', name: 'Operators', colour: 'Green', bg: '#4DB856', edge: '#2F8C38', ink: '#06250A'},
	{id: 'variables', name: 'Variables', colour: 'Dark orange', bg: '#FF8438', edge: '#C95B12', ink: '#2E1200'},
];
export const catOf = (id: Cat) => CATS.find((c) => c.id === id)!;

/* ---------- describing blocks --------------------------------------- */

export type Shape = 'hat' | 'stack' | 'c' | 'round' | 'bool';
type Part = {k: 'text' | 'hole' | 'drop' | 'bool' | 'flag' | 'slot'; v: string; b?: Block};
export type Block = {
	id?: string;
	cat: Cat;
	shape: Shape;
	key: string;
	parts: Part[];
	/** mouths of a C block (one for repeat, two for if-else) */
	bodies?: Block[][];
	/** words between two mouths ("else") */
	mids?: string[];
	/** no bump underneath (forever, stop all) */
	end?: boolean;
};
export type Arg = string | number | Block;

/**
 * mk('motion', 'stack', 'move %r steps', [10])
 * %r round hole · %d drop-down · %b pointed yes/no hole · %f green flag
 */
export const mk = (cat: Cat, shape: Shape, tpl: string, args: Arg[] = [], extra: Partial<Block> = {}): Block => {
	let i = 0;
	const parts: Part[] = tpl
		.split(/(%[rdbf])/)
		.map((t) => (/^%/.test(t) ? t : t.trim()))
		.filter(Boolean)
		.map((t): Part => {
			if (t === '%f') return {k: 'flag', v: ''};
			if (!/^%[rdb]$/.test(t)) return {k: 'text', v: t};
			const a = args[i++] ?? '';
			if (typeof a === 'object') return {k: 'slot', v: '', b: a};
			return {k: t === '%r' ? 'hole' : t === '%d' ? 'drop' : 'bool', v: String(a)};
		});
	return {cat, shape, key: `${cat}:${tpl}`, parts, ...extra};
};
export const withId = (id: string, b: Block): Block => ({...b, id});

const c1 = (body: Block[]): Partial<Block> => ({bodies: [body]});

/** Ready-made Scratch 3 blocks. */
export const S = {
	whenFlag: () => mk('events', 'hat', 'when %f clicked'),
	whenKey: (k: string) => mk('events', 'hat', 'when %d key pressed', [k]),
	whenClicked: () => mk('events', 'hat', 'when this sprite clicked'),
	move: (n: Arg = 10) => mk('motion', 'stack', 'move %r steps', [n]),
	turn: (n: Arg = 15) => mk('motion', 'stack', 'turn ↻ %r degrees', [n]),
	goTo: (x: Arg = 0, y: Arg = 0) => mk('motion', 'stack', 'go to x: %r y: %r', [x, y]),
	changeX: (n: Arg = 10) => mk('motion', 'stack', 'change x by %r', [n]),
	setX: (n: Arg = 0) => mk('motion', 'stack', 'set x to %r', [n]),
	changeY: (n: Arg = 10) => mk('motion', 'stack', 'change y by %r', [n]),
	setY: (n: Arg = 0) => mk('motion', 'stack', 'set y to %r', [n]),
	bounce: () => mk('motion', 'stack', 'if on edge, bounce'),
	sayFor: (t: Arg = 'Hello!', n: Arg = 2) => mk('looks', 'stack', 'say %r for %r seconds', [t, n]),
	say: (t: Arg = 'Hello!') => mk('looks', 'stack', 'say %r', [t]),
	show: () => mk('looks', 'stack', 'show'),
	hide: () => mk('looks', 'stack', 'hide'),
	startSound: (s = 'pop') => mk('sound', 'stack', 'start sound %d', [s]),
	stopSounds: () => mk('sound', 'stack', 'stop all sounds'),
	wait: (n: Arg = 1) => mk('control', 'stack', 'wait %r seconds', [n]),
	repeat: (n: Arg, body: Block[] = []) => mk('control', 'c', 'repeat %r', [n], c1(body)),
	forever: (body: Block[] = []) => mk('control', 'c', 'forever', [], {...c1(body), end: true}),
	if_: (cond: Arg, body: Block[] = []) => mk('control', 'c', 'if %b then', [cond], c1(body)),
	ifElse: (cond: Arg, a: Block[] = [], b: Block[] = []) =>
		mk('control', 'c', 'if %b then', [cond], {bodies: [a, b], mids: ['else'], key: 'control:ifelse'}),
	repeatUntil: (cond: Arg, body: Block[] = []) => mk('control', 'c', 'repeat until %b', [cond], c1(body)),
	stopAll: () => mk('control', 'stack', 'stop %d', ['all'], {end: true}),
	touching: (s = 'mouse-pointer') => mk('sensing', 'bool', 'touching %d ?', [s]),
	ask: (q: Arg = "What's your name?") => mk('sensing', 'stack', 'ask %r and wait', [q]),
	answer: () => mk('sensing', 'round', 'answer'),
	op: (a: Arg, sign: '+' | '-' | '*' | '/', b: Arg) => mk('operators', 'round', `%r ${sign} %r`, [a, b]),
	random: (a: Arg = 1, b: Arg = 10) => mk('operators', 'round', 'pick random %r to %r', [a, b]),
	compare: (a: Arg, sign: '>' | '<' | '=', b: Arg) => mk('operators', 'bool', `%r ${sign} %r`, [a, b]),
	or: (a: Arg = '', b: Arg = '') => mk('operators', 'bool', '%b or %b', [a, b]),
	join: (a: Arg = 'apple ', b: Arg = 'banana') => mk('operators', 'round', 'join %r %r', [a, b]),
	variable: (n: string) => mk('variables', 'round', n),
	setVar: (n = 'my variable', v: Arg = 0) => mk('variables', 'stack', 'set %d to %r', [n, v]),
	changeVar: (n = 'my variable', v: Arg = 1) => mk('variables', 'stack', 'change %d by %r', [n, v]),
};

/** A few blocks of each category, in the order Scratch shows them. */
export const PALETTE: Record<Cat, Block[]> = {
	motion: [S.move(), S.turn(), S.goTo(), S.changeX(), S.setX(), S.changeY(), S.bounce()],
	looks: [S.sayFor(), S.say(), S.show(), S.hide()],
	sound: [S.startSound('Meow'), S.stopSounds()],
	events: [S.whenFlag(), S.whenKey('space'), S.whenClicked()],
	control: [S.wait(), S.repeat(10), S.forever(), S.if_('')],
	sensing: [S.touching(), S.ask(), S.answer()],
	operators: [S.op('', '+', ''), S.op('', '*', ''), S.random(), S.or(), S.join()],
	variables: [S.variable('my variable'), S.setVar(), S.changeVar()],
};

/* ---------- layout --------------------------------------------------- */

export type Script = {x: number; y: number; blocks: Block[]};
export type Geo = {
	id: string;
	b: Block;
	fs: number;
	x: number;
	y: number;
	w: number;
	/** height of a hat's curved top */
	top: number;
	/** height of the row with the words */
	row: number;
	/** height of each mouth */
	bodies: number[];
	h: number;
	/** x (from block left) and size of each part */
	parts: {x: number; w: number; h: number}[];
};
type Size = Omit<Geo, 'id' | 'b' | 'x' | 'y' | 'fs'> & {bodySizes: Size[][]; slots: (Size | null)[]};

const tw = (s: string, fs: number) => measure(s, fs, UI, 700);
const ARM = 0.62;
const MID = 1.45;
const FOOT = 0.75;

const sizeOf = (b: Block, fs: number): Size => {
	const slots: (Size | null)[] = [];
	const inner = b.shape === 'round' || b.shape === 'bool';
	const ps = b.parts.map((p) => {
		slots.push(null);
		if (p.k === 'text') return {w: tw(p.v, fs), h: fs};
		if (p.k === 'flag') return {w: fs * 1.15, h: fs * 1.2};
		if (p.k === 'hole') return {w: Math.max(1.5 * fs, tw(p.v, fs * 0.94) + fs * 0.95), h: fs * 1.36};
		if (p.k === 'drop') return {w: tw(p.v, fs * 0.94) + fs * 1.65, h: fs * 1.36};
		if (p.k === 'bool') return {w: fs * 2.3, h: fs * 1.36};
		const s = sizeOf(p.b!, fs);
		slots[slots.length - 1] = s;
		return {w: s.w, h: s.h};
	});
	const maxH = Math.max(...ps.map((p) => p.h));
	const row = inner ? Math.max(1.42 * fs, maxH + 0.22 * fs) : Math.max(1.86 * fs, maxH + 0.44 * fs);
	const pad = b.shape === 'bool' ? row * 0.38 : b.shape === 'round' ? fs * 0.5 : fs * 0.55;
	let x = pad;
	const parts = ps.map((p) => {
		const r = {x, w: p.w, h: p.h};
		x += p.w + fs * 0.32;
		return r;
	});
	let w = x - fs * 0.32 + pad;
	if (!inner) w = Math.max(w, fs * (b.bodies ? 5.2 : 4));
	const top = b.shape === 'hat' ? fs * 0.6 : 0;
	const bodySizes = (b.bodies ?? []).map((list) => list.map((c) => sizeOf(c, fs)));
	const bodies = bodySizes.map((l) => Math.max(fs * 0.95, l.reduce((n, c) => n + c.h, 0)));
	const h = top + row + bodies.reduce((n, v) => n + v, 0) + (bodies.length ? (bodies.length - 1) * MID * fs + FOOT * fs : 0);
	return {w, top, row, bodies, h, parts, bodySizes, slots};
};

/** Turn scripts into a flat list, parents before children, with stable ids. */
export const layoutScripts = (scripts: Script[], fs: number): Geo[] => {
	const out: Geo[] = [];
	const count: Record<string, number> = {};
	const place = (b: Block, s: Size, x: number, y: number) => {
		count[b.key] = (count[b.key] ?? 0) + 1;
		out.push({id: b.id ?? `${b.key}#${count[b.key]}`, b, fs, x, y, w: s.w, top: s.top, row: s.row, bodies: s.bodies, h: s.h, parts: s.parts});
		b.parts.forEach((p, i) => {
			const c = s.slots[i];
			if (c) place(p.b!, c, x + s.parts[i].x, y + s.top + (s.row - c.h) / 2);
		});
		let by = y + s.top + s.row;
		(b.bodies ?? []).forEach((list, k) => {
			let cy = by;
			list.forEach((c, j) => {
				place(c, s.bodySizes[k][j], x + ARM * fs, cy);
				cy += s.bodySizes[k][j].h;
			});
			by += s.bodies[k] + MID * fs;
		});
	};
	scripts.forEach((sc) => {
		let y = sc.y;
		sc.blocks.forEach((b) => {
			const s = sizeOf(b, fs);
			place(b, s, sc.x, y);
			y += s.h;
		});
	});
	return out;
};

export const geoById = (geos: Geo[], id: string) => geos.find((g) => g.id === id);
/** Centre of part i of a block (a hole, for example), in workspace pixels. */
export const partAt = (geos: Geo[], id: string, i: number) => {
	const g = geoById(geos, id);
	if (!g || !g.parts[i]) return {x: 0, y: 0};
	return {x: g.x + g.parts[i].x + g.parts[i].w / 2, y: g.y + g.top + g.row / 2};
};
export const boundsOf = (geos: Geo[]) => ({
	w: Math.max(0, ...geos.map((g) => g.x + g.w)),
	h: Math.max(0, ...geos.map((g) => g.y + g.h)),
});

/* ---------- drawing --------------------------------------------------- */

const outline = (g: Geo) => {
	const {w, h, fs, top, row, bodies} = g;
	const r = fs * 0.2;
	const n0 = fs * 0.75;
	const nd = fs * 0.24;
	if (g.b.shape === 'round') {
		const q = Math.min(h / 2, fs * 1.1);
		return `M${q},0 H${w - q} A${q},${h / 2} 0 0 1 ${w - q},${h} H${q} A${q},${h / 2} 0 0 1 ${q},0 Z`;
	}
	if (g.b.shape === 'bool') {
		const q = h / 2;
		return `M${q},0 H${w - q} L${w},${h / 2} L${w - q},${h} H${q} L0,${h / 2} Z`;
	}
	// notch cut into a top edge, drawn left to right from x offset o
	const notch = (o: number, y: number) =>
		`H${o + n0} L${o + n0 + nd},${y + nd} H${o + n0 + nd * 4} L${o + n0 + nd * 5},${y}`;
	// bump under a bottom edge, drawn right to left
	const bump = (o: number, y: number) =>
		`H${o + n0 + nd * 5} L${o + n0 + nd * 4},${y + nd} H${o + n0 + nd} L${o + n0},${y}`;
	let d =
		g.b.shape === 'hat'
			? `M0,${top} C${fs * 0.8},${-fs * 0.2} ${fs * 3.2},${-fs * 0.2} ${fs * 4.2},${top} H${w - r} Q${w},${top} ${w},${top + r}`
			: `M0,${r} Q0,0 ${r},0 ${notch(0, 0)} H${w - r} Q${w},0 ${w},${r}`;
	let y = top + row;
	const arm = ARM * fs;
	bodies.forEach((bh, i) => {
		d += ` V${y - r} Q${w},${y} ${w - r},${y} ${bump(arm, y)} H${arm + r} Q${arm},${y} ${arm},${y + r} V${y + bh - r} Q${arm},${y + bh} ${arm + r},${y + bh} ${notch(arm, y + bh)} H${w - r} Q${w},${y + bh} ${w},${y + bh + r}`;
		y += bh + (i < bodies.length - 1 ? MID : FOOT) * fs;
	});
	d += ` V${h - r} Q${w},${h} ${w - r},${h} ${g.b.end ? '' : bump(0, h)} H${r} Q0,${h} 0,${h - r} Z`;
	return d;
};

const isNum = (v: string) => /^-?\d+(\.\d+)?$/.test(v.trim());

const BlockG: React.FC<{g: Geo; glow?: number}> = ({g, glow = 0}) => {
	const c = catOf(g.b.cat);
	const {fs} = g;
	const cy = g.top + g.row / 2;
	const d = outline(g);
	const text = (key: React.Key, x: number, y: number, v: string, fill: string, size = fs, anchor: 'start' | 'middle' = 'start') => (
		<text key={key} x={x} y={y} fontSize={size} fontWeight={700} fill={fill} textAnchor={anchor} dominantBaseline="central" fontFamily={UI} style={{whiteSpace: 'pre'}}>
			{v}
		</text>
	);
	let y = g.top + g.row;
	return (
		<g transform={`translate(${g.x},${g.y})`}>
			{glow > 0 ? <path d={d} fill="none" stroke="#FFF04D" strokeWidth={fs * 0.55 * glow} strokeLinejoin="round" opacity={0.95} /> : null}
			<path d={d} fill={c.bg} stroke={glow > 0 ? '#8A6D00' : c.edge} strokeWidth={Math.max(1.5, fs * 0.07)} strokeLinejoin="round" />
			{g.b.parts.map((p, i) => {
				const q = g.parts[i];
				if (p.k === 'text') return text(i, q.x, cy, p.v, c.ink);
				if (p.k === 'slot') return null;
				if (p.k === 'flag') return <FlagShape key={i} x={q.x} y={cy - fs * 0.62} s={fs * 1.2} />;
				if (p.k === 'bool') {
					const h = q.h;
					return (
						<path key={i} d={`M${q.x + h / 2},${cy - h / 2} H${q.x + q.w - h / 2} L${q.x + q.w},${cy} L${q.x + q.w - h / 2},${cy + h / 2} H${q.x + h / 2} L${q.x},${cy} Z`} fill={c.edge} opacity={0.75} />
					);
				}
				if (p.k === 'drop')
					return (
						<g key={i}>
							<rect x={q.x} y={cy - q.h / 2} width={q.w} height={q.h} rx={q.h * 0.28} fill="rgba(255,255,255,0.34)" stroke={c.edge} strokeWidth={1.5} />
							{text('t', q.x + fs * 0.4, cy, p.v, c.ink, fs * 0.94)}
							<path d={`M${q.x + q.w - fs * 0.92},${cy - fs * 0.15} h${fs * 0.5} l${-fs * 0.25},${fs * 0.33} Z`} fill={c.ink} />
						</g>
					);
				return (
					<g key={i}>
						<rect x={q.x} y={cy - q.h / 2} width={q.w} height={q.h} rx={q.h / 2} fill="white" stroke={c.edge} strokeWidth={1.5} />
						{text('t', q.x + q.w / 2, cy, p.v, isNum(p.v) ? BLUE : '#7A4A21', fs * 0.94, 'middle')}
					</g>
				);
			})}
			{(g.b.mids ?? []).map((m, i) => {
				y += g.bodies[i];
				const el = text(`m${i}`, fs * 0.55, y + (MID * fs) / 2, m, c.ink);
				y += MID * fs;
				return el;
			})}
		</g>
	);
};

export const FlagShape: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<g transform={`translate(${x},${y}) scale(${s / 24})`}>
		<path d="M4,2 V23" stroke="#1D6B34" strokeWidth={2.6} strokeLinecap="round" />
		<path d="M4,3 C9,0 13,7 21,3.5 V14 C13,17.5 9,10.5 4,13.5 Z" fill="#2FA84F" stroke="#1D6B34" strokeWidth={1.4} strokeLinejoin="round" />
	</g>
);

const Layer: React.FC<{children: React.ReactNode}> = ({children}) => (
	<svg width={10} height={10} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
		{children}
	</svg>
);

/** A program that stands still. */
export const Program: React.FC<{scripts: Script[]; fs: number; glow?: Record<string, number>}> = ({scripts, fs, glow = {}}) => (
	<Layer>
		{layoutScripts(scripts, fs).map((g) => (
			<BlockG key={g.id} g={g} glow={glow[g.id] ?? 0} />
		))}
	</Layer>
);

export type Step = {
	/** frame at which the block is picked up */
	at: number;
	/** how long the drag takes; the snap is at `at + len` */
	len?: number;
	/** the whole program after this step */
	scripts: Script[];
	/** where new blocks come from (workspace pixels) */
	from?: {x: number; y: number};
	fromScale?: number;
	/** text size from this step on */
	fs?: number;
};

/** The program at frame f: positions of all blocks, and the dragged block if any. */
export const buildState = (f: number, steps: Step[], fs: number) => {
	let i = -1;
	steps.forEach((s, k) => {
		if (f >= s.at) i = k;
	});
	if (i < 0) return {geos: [] as Geo[], fresh: new Set<string>(), hold: null as null | {x: number; y: number}, p: 1, snap: 99, cat: null as Cat | null, move: null as null | {tx: number; ty: number; s: number; ox: number; oy: number}};
	const size = (k: number) => {
		for (let j = k; j >= 0; j--) if (steps[j].fs) return steps[j].fs!;
		return fs;
	};
	const prev = i > 0 ? layoutScripts(steps[i - 1].scripts, size(i - 1)) : [];
	const cur = layoutScripts(steps[i].scripts, size(i));
	const st = steps[i];
	const len = st.len ?? 26;
	const p = interpolate(f, [st.at, st.at + len], [0, 1], clamp);
	const e = Easing.inOut(Easing.cubic)(p);
	const q = Easing.inOut(Easing.cubic)(interpolate(p, [0.55, 1], [0, 1], clamp));
	const old = new Map(prev.map((g) => [g.id, g]));
	const freshList = cur.filter((g) => !old.has(g.id));
	const root = freshList[0] ?? null;
	const fresh = new Set(freshList.map((g) => g.id));
	const geos = cur.map((g) => {
		const o = old.get(g.id);
		if (p >= 1) return g;
		if (!o) {
			// a new C block opens its mouth as it arrives
			if (!g.bodies.length) return g;
			const small = g.bodies.map((v) => lerp(g.fs * 0.95, v, q));
			return {...g, bodies: small, h: g.h - g.bodies.reduce((n, v) => n + v, 0) + small.reduce((n, v) => n + v, 0)};
		}
		const m = {...g, x: lerp(o.x, g.x, q), y: lerp(o.y, g.y, q), fs: lerp(o.fs, g.fs, q), w: lerp(o.w, g.w, q), row: lerp(o.row, g.row, q), top: lerp(o.top, g.top, q), h: lerp(o.h, g.h, q)};
		if (o.bodies.length === g.bodies.length) m.bodies = g.bodies.map((v, k) => lerp(o.bodies[k], v, q));
		if (o.parts.length === g.parts.length) m.parts = g.parts.map((v, k) => ({x: lerp(o.parts[k].x, v.x, q), w: lerp(o.parts[k].w, v.w, q), h: lerp(o.parts[k].h, v.h, q)}));
		// keep showing the old hole until the new block has landed
		if (q < 0.5) m.b = o.b;
		return m;
	});
	let move = null;
	let hold = null;
	if (root && p < 1) {
		const from = st.from ?? {x: root.x, y: root.y};
		const s = lerp(st.fromScale ?? 1, 1, e);
		const lift = Math.sin(e * Math.PI) * 12;
		move = {tx: lerp(from.x, root.x, e), ty: lerp(from.y, root.y, e) - lift, s, ox: root.x, oy: root.y};
		hold = {x: move.tx + root.fs * 0.8 * s, y: move.ty + (root.top + root.row * 0.6) * s};
	}
	return {geos, fresh, hold, p, snap: root ? f - st.at - len : 99, cat: root && p < 1 ? root.b.cat : null, move};
};

/** A program that is built step by step. The newest block flashes as it snaps in. */
export const Blocks: React.FC<{f: number; steps: Step[]; fs: number; glow?: Record<string, number>}> = ({f, steps, fs, glow = {}}) => {
	const st = buildState(f, steps, fs);
	const flash = st.snap >= 0 && st.snap < 14 ? 1 - st.snap / 14 : 0;
	const nudge = st.snap >= 0 && st.snap < 12 ? Math.sin((st.snap / 12) * Math.PI) * 5 : 0;
	const still = st.geos.filter((g) => !st.move || !st.fresh.has(g.id));
	const moving = st.move ? st.geos.filter((g) => st.fresh.has(g.id)) : [];
	return (
		<>
			<Layer>
				{still.map((g) => {
					const isNew = st.fresh.has(g.id);
					return (
						<g key={g.id} transform={isNew && nudge ? `translate(0,${nudge})` : undefined}>
							<BlockG g={g} glow={Math.max(glow[g.id] ?? 0, isNew ? flash : 0)} />
						</g>
					);
				})}
			</Layer>
			{st.move ? (
				<div style={{position: 'absolute', left: 0, top: 0, filter: 'drop-shadow(6px 10px 6px rgba(0,0,0,0.3))', zIndex: 20}}>
					<Layer>
						<g transform={`translate(${st.move.tx},${st.move.ty}) scale(${st.move.s}) translate(${-st.move.ox},${-st.move.oy})`}>
							{moving.map((g) => (
								<BlockG key={g.id} g={g} />
							))}
						</g>
					</Layer>
				</div>
			) : null}
		</>
	);
};

/** Mouse path that follows the dragged blocks and visits the clicks in between. */
export const cursorAt = (f: number, steps: Step[], fs: number, clicks: {at: number; x: number; y: number}[]) => {
	const st = buildState(f, steps, fs);
	if (st.hold) return st.hold;
	type P = {t: number; x: number; y: number};
	const pts: P[] = clicks.map((c) => ({t: c.at, x: c.x, y: c.y}));
	steps.forEach((s) => {
		const a = buildState(s.at, steps, fs).hold;
		const z = buildState(s.at + (s.len ?? 26) - 0.01, steps, fs).hold;
		if (a) pts.push({t: s.at, ...a});
		if (z) pts.push({t: s.at + (s.len ?? 26), ...z});
	});
	pts.sort((a, b) => a.t - b.t);
	if (!pts.length) return {x: -100, y: -100};
	let a = pts[0];
	let b = pts[0];
	for (const p of pts) {
		if (p.t <= f) a = p;
		else {
			b = p;
			break;
		}
	}
	if (b.t <= f) return {x: a.x, y: a.y};
	const t = inOut(f, Math.max(a.t + 2, b.t - 18), b.t);
	return {x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t)};
};

/* ---------- the stage --------------------------------------------------- */

const StageScale = React.createContext(1);

/** The stage: children are placed with Scratch x (-240..240) and y (-180..180). */
export const StageView: React.FC<{x: number; y: number; w: number; outdoor?: boolean; children?: React.ReactNode}> = ({x, y, w, outdoor, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: w * 0.75, borderRadius: 12, overflow: 'hidden', background: 'white', border: '3px solid #C9D2E8', boxSizing: 'border-box', fontFamily: UI}}>
		{outdoor ? (
			<svg width="100%" height="100%" viewBox="0 0 480 360" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
				<rect width={480} height={360} fill="#D9EEF8" />
				<path d="M0,282 Q120,262 240,280 T480,272 V360 H0 Z" fill="#A8CF87" />
				<path d="M0,330 H480 V360 H0 Z" fill="#8DBB6B" />
			</svg>
		) : null}
		<StageScale.Provider value={w / 480}>{children}</StageScale.Provider>
	</div>
);

/** Something standing at (x, y) on the stage; `size` in stage units. */
export const Spr: React.FC<{x: number; y: number; size: number; emoji?: string; flip?: boolean; scale?: number; rot?: number; glow?: string; opacity?: number; children?: React.ReactNode}> = ({
	x,
	y,
	size,
	emoji,
	flip,
	scale = 1,
	rot = 0,
	glow,
	opacity = 1,
	children,
}) => {
	const k = React.useContext(StageScale);
	return (
		<div
			style={{
				position: 'absolute',
				left: (240 + x) * k,
				top: (180 - y) * k,
				width: 0,
				height: 0,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				transform: `rotate(${rot}deg) scale(${flip ? -scale : scale}, ${scale})`,
				filter: glow ? `drop-shadow(0 0 ${8 * k}px ${glow}) drop-shadow(0 0 ${8 * k}px ${glow})` : undefined,
				opacity,
			}}
		>
			<div style={{fontSize: size * k * 0.86, lineHeight: 1, flexShrink: 0}}>{emoji ?? children}</div>
		</div>
	);
};

/** The wide brown basket the learners paint. Origin at its centre; 100 x 46 stage units. */
export const PaintedBasket: React.FC<{x: number; y: number; scale?: number; glow?: string}> = ({x, y, scale = 1, glow}) => {
	const k = React.useContext(StageScale);
	return (
		<Spr x={x} y={y} size={0} scale={scale} glow={glow}>
			<BasketArt w={104 * k} />
		</Spr>
	);
};
export const BasketArt: React.FC<{w: number}> = ({w}) => (
	<svg width={w} height={w * 0.46} viewBox="0 0 104 48" style={{display: 'block', overflow: 'visible'}}>
		<path d="M4,8 H100 L88,46 H16 Z" fill="#A5673B" stroke="#6E3F1D" strokeWidth={3} strokeLinejoin="round" />
		<path d="M10,20 H95 M13,32 H92" stroke="#6E3F1D" strokeWidth={2.4} opacity={0.6} />
		<path d="M28,10 L33,44 M52,10 V44 M76,10 L71,44" stroke="#6E3F1D" strokeWidth={2.4} opacity={0.6} />
		<rect x={0} y={2} width={104} height={10} rx={5} fill="#C58450" stroke="#6E3F1D" strokeWidth={3} />
	</svg>
);

/** Speech bubble; (x, y) is the sprite's mouth in stage units. */
export const Bubble: React.FC<{x: number; y: number; text: React.ReactNode; s?: number; fs?: number}> = ({x, y, text, s = 1, fs = 27}) => {
	const k = React.useContext(StageScale);
	if (s <= 0.01) return null;
	return (
		<div style={{position: 'absolute', left: (240 + x) * k, bottom: (180 + y) * k, transform: `scale(${s})`, transformOrigin: 'left bottom', zIndex: 5}}>
			<div style={{background: 'white', border: `${3 * k}px solid #B8C0D4`, borderRadius: 18 * k, padding: `${8 * k}px ${16 * k}px`, fontSize: fs * k, fontWeight: 700, color: '#4A3420', whiteSpace: 'nowrap', marginBottom: 14 * k}}>{text}</div>
			<svg width={26 * k} height={20 * k} viewBox="0 0 26 20" style={{position: 'absolute', left: 16 * k, bottom: -3 * k}}>
				<path d="M2,0 L2,18 L24,0" fill="white" stroke="#B8C0D4" strokeWidth={3} strokeLinejoin="round" />
			</svg>
		</div>
	);
};

/** The answer box that opens at the bottom of the stage after "ask". */
export const AskBox: React.FC<{value: string; s?: number; caret?: boolean}> = ({value, s = 1, caret}) => {
	const k = React.useContext(StageScale);
	if (s <= 0.01) return null;
	return (
		<div style={{position: 'absolute', left: 12 * k, right: 12 * k, bottom: 12 * k, height: 58 * k, borderRadius: 12 * k, background: 'white', border: `${3 * k}px solid #B8C0D4`, transform: `translateY(${(1 - s) * 80 * k}px)`, display: 'flex', alignItems: 'center', padding: `0 ${8 * k}px`, gap: 8 * k, boxSizing: 'border-box', zIndex: 6}}>
			<div style={{flex: 1, height: 40 * k, borderRadius: 20 * k, border: `${2.5 * k}px solid #3D7EE8`, display: 'flex', alignItems: 'center', padding: `0 ${16 * k}px`, fontSize: 28 * k, fontWeight: 800, color: BLUE}}>
				{value}
				{caret ? <span style={{width: 2.5 * k, height: 28 * k, background: '#333', marginLeft: 2 * k}} /> : null}
			</div>
			<div style={{width: 40 * k, height: 40 * k, borderRadius: 20 * k, background: '#8B5CE6', color: 'white', fontSize: 26 * k, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800}}>✓</div>
		</div>
	);
};

/** The little box a variable shows on the stage. */
export const Monitor: React.FC<{name: string; value: React.ReactNode; x?: number; y?: number; hot?: number}> = ({name, value, x = 8, y = 8, hot = 0}) => {
	const k = React.useContext(StageScale);
	return (
		<div style={{position: 'absolute', left: x * k, top: y * k, display: 'flex', alignItems: 'center', gap: 8 * k, background: '#E8EDF8', border: `${2 * k}px solid #B8C0D4`, borderRadius: 8 * k, padding: `${5 * k}px ${8 * k}px`, fontSize: 24 * k, fontWeight: 700, color: '#4A3420', transform: `scale(${1 + hot * 0.18})`, transformOrigin: 'left top', zIndex: 5}}>
			{name}
			<span style={{background: '#FF8438', color: 'white', borderRadius: 6 * k, padding: `0 ${12 * k}px`, minWidth: 24 * k, textAlign: 'center'}}>{value}</span>
		</div>
	);
};

/* ---------- tins ---------------------------------------------------------- */

/** A labelled tin (a variable). x, y = top left; about w x 1.12w. `value` null = empty. */
export const TinJar: React.FC<{x: number; y: number; w: number; label: string; value?: React.ReactNode; vs?: number; glow?: number; s?: number; tone?: string}> = ({
	x,
	y,
	w,
	label,
	value,
	vs = 1,
	glow = 0,
	s = 1,
	tone = '#FF8438',
}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: w * 1.12, transform: `scale(${s})`, transformOrigin: '50% 100%'}}>
		<svg width={w} height={w * 1.12} viewBox="0 0 100 112" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
			{glow > 0 ? <path d="M6,14 V98 A44,10 0 0 0 94,98 V14 A44,10 0 0 0 6,14 Z" fill="none" stroke="#FFD83D" strokeWidth={9 * glow} /> : null}
			<path d="M6,14 V98 A44,10 0 0 0 94,98 V14 Z" fill="#E6EAF1" stroke="#7D879B" strokeWidth={2.6} />
			<ellipse cx={50} cy={14} rx={44} ry={10} fill="#5F6878" stroke="#7D879B" strokeWidth={2.6} />
			<path d="M6,67 A44,10 0 0 0 94,67 V95 A44,10 0 0 1 6,95 Z" fill={tone} stroke="#7D879B" strokeWidth={1.6} />
		</svg>
		<div style={{position: 'absolute', left: 0, right: 0, top: w * 0.27, height: w * 0.42, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: w * 0.36, fontWeight: 800, color: BLUE, transform: `scale(${vs})`}}>{value}</div>
		<div style={{position: 'absolute', left: 0, right: 0, top: w * 0.7, height: w * 0.3, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: w * (label.length > 5 ? 0.21 : 0.26), fontWeight: 700, color: '#2E1200'}}>{label}</div>
	</div>
);

/** A number travelling through the program. */
export const Ball: React.FC<{x: number; y: number; v: string; r?: number; s?: number}> = ({x, y, v, r = 40, s = 1}) =>
	s <= 0.01 ? null : (
		<div style={{position: 'absolute', left: x - r * 1.25, top: y - r, width: r * 2.5, height: r * 2, borderRadius: r, background: BLUE, border: '5px solid white', boxShadow: '0 8px 14px rgba(0,0,0,0.3)', boxSizing: 'border-box', color: 'white', fontWeight: 800, fontSize: r * 0.92, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, zIndex: 30}}>
			{v}
		</div>
	);

/* ---------- the editor ------------------------------------------------------ */

export const ED = {
	W: 1700,
	H: 640,
	BAR: 52,
	RAIL: 118,
	PAL: 356,
	/** code area */
	CX: 474,
	CW: 664,
	/** stage */
	SX: 1152,
	SY: 104,
	SW: 534,
	/** start and stop buttons */
	flag: {x: 1184, y: 78},
	stop: {x: 1238, y: 78},
	/** sprite list */
	LY: 518,
	file: {x: 170, y: 26},
	PFS: 22,
};
export const railY = (cat: Cat, h = ED.H, top = ED.BAR) => {
	const step = (h - top) / CATS.length;
	return top + step * (CATS.findIndex((c) => c.id === cat) + 0.5);
};

/** The list of categories: a coloured dot and a name for each. */
export const Rail: React.FC<{active?: Cat | null; h?: number; top?: number; w?: number; pulse?: Partial<Record<Cat, number>>}> = ({active, h = ED.H, top = ED.BAR, w = ED.RAIL, pulse = {}}) => (
	<div style={{position: 'absolute', left: 0, top, width: w, height: h - top, background: 'white', borderRight: '3px solid #DDE3F0', fontFamily: UI}}>
		{CATS.map((c) => {
			const step = (h - top) / CATS.length;
			const on = active === c.id;
			const k = 1 + (pulse[c.id] ?? 0) * 0.35;
			return (
				<div key={c.id} style={{height: step, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: on ? '#E3E9F7' : 'transparent'}}>
					<div style={{width: 32, height: 32, borderRadius: 16, background: c.bg, border: `3px solid ${c.edge}`, boxSizing: 'border-box', transform: `scale(${k})`}} />
					<div style={{fontSize: 23, fontWeight: 700, marginTop: 3, color: '#45403A', lineHeight: 1.1}}>{c.name}</div>
				</div>
			);
		})}
	</div>
);

export const paletteScripts = (cat: Cat): Script[] => {
	let y = ED.BAR + 58;
	return PALETTE[cat].map((b) => {
		const s = {x: ED.RAIL + 16, y, blocks: [b]};
		y += sizeOf(b, ED.PFS).h + 17;
		return s;
	});
};
/** Where a palette block sits: use as `from` when dragging it out. */
export const paletteAt = (cat: Cat, index: number) => {
	const s = paletteScripts(cat)[index];
	return {x: s.x, y: s.y};
};

export type SpriteTile = {name: string; art: React.ReactNode; s?: number};

export const SpriteList: React.FC<{x: number; y: number; w: number; h: number; tiles: SpriteTile[]; selected?: number}> = ({x, y, w, h, tiles, selected = 0}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#EEF2FA', border: '3px solid #C9D2E8', borderRadius: 12, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, padding: '0 14px', fontFamily: UI}}>
		{tiles.map((t, i) => (
			<div key={t.name} style={{width: h * 1.05, height: h - 18, borderRadius: 12, background: 'white', border: `4px solid ${i === selected ? '#8B5CE6' : '#CBD3E6'}`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${t.s ?? 1})`, overflow: 'hidden'}}>
				<div style={{fontSize: h * 0.4, lineHeight: 1.1, height: h * 0.46, display: 'flex', alignItems: 'center'}}>{t.art}</div>
				<div style={{fontSize: Math.min(27, h * 0.22), fontWeight: 700, background: i === selected ? '#8B5CE6' : 'transparent', color: i === selected ? 'white' : '#45403A', width: '100%', textAlign: 'center'}}>{t.name}</div>
			</div>
		))}
	</div>
);

/** Green flag (start) and red stop sign. `run` lights the flag. */
export const RunButtons: React.FC<{x: number; y: number; run?: boolean; size?: number; stopHot?: boolean}> = ({x, y, run, size = 40, stopHot}) => (
	<>
		<div style={{position: 'absolute', left: x - size / 2 - 4, top: y - size / 2 - 3, width: size + 8, height: size + 6, borderRadius: 8, background: run ? '#CFEBD6' : 'transparent'}} />
		<svg width={size * 3} height={size} style={{position: 'absolute', left: x - size / 2, top: y - size / 2, overflow: 'visible'}}>
			<FlagShape x={size * 0.05} y={0} s={size * 0.96} />
			<g transform={`translate(${size * 1.35},0)`}>
				<path
					d={[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
						const a = ((i + 0.5) * Math.PI) / 4;
						return `${i ? 'L' : 'M'}${size / 2 + Math.cos(a) * size * 0.5},${size / 2 + Math.sin(a) * size * 0.5}`;
					}).join(' ') + ' Z'}
					fill={stopHot ? '#E3281C' : '#DB5147'}
					stroke="#9E2219"
					strokeWidth={3}
				/>
			</g>
		</svg>
	</>
);

/**
 * The whole editor in a 1700 x 640 frame. `cam` = [centre x, centre y, zoom].
 * children are drawn over it in the same coordinates (blocks, cursor, marks).
 */
export const Editor: React.FC<{
	cat: Cat;
	pulse?: Partial<Record<Cat, number>>;
	stage?: React.ReactNode;
	tiles?: SpriteTile[];
	selected?: number;
	run?: boolean;
	stopHot?: boolean;
	project?: string;
	cam?: [number, number, number];
	children?: React.ReactNode;
}> = ({cat, pulse, stage, tiles = [], selected = 0, run, stopHot, project = '', cam = [850, 320, 1], children}) => {
	const [cx, cy, z] = cam;
	const tx = Math.min(0, Math.max(ED.W - ED.W * z, ED.W / 2 - cx * z));
	const ty = Math.min(0, Math.max(ED.H - ED.H * z, ED.H / 2 - cy * z));
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: ED.W, height: ED.H, borderRadius: 22, overflow: 'hidden', border: '4px solid #B7C2DE', boxSizing: 'border-box', background: '#F7F9FD', boxShadow: '0 14px 0 rgba(63,91,169,0.12)'}}>
			<div style={{position: 'absolute', left: -4, top: -4, width: ED.W, height: ED.H, transform: `translate(${tx}px,${ty}px) scale(${z})`, transformOrigin: '0 0', fontFamily: UI}}>
				{/* menu bar */}
				<div style={{position: 'absolute', left: 0, top: 0, width: ED.W, height: ED.BAR, background: '#3F5BA9', color: 'white', fontSize: 27, fontWeight: 700}}>
					<span style={{position: 'absolute', left: 26, top: 8}}>Scratch</span>
					<span style={{position: 'absolute', left: 146, top: 8}}>File</span>
					<span style={{position: 'absolute', left: 218, top: 8}}>Edit</span>
					<span style={{position: 'absolute', left: ED.CX + 20, top: 8, fontWeight: 600, opacity: 0.95}}>{project}</span>
				</div>
				{/* palette */}
				<div style={{position: 'absolute', left: ED.RAIL, top: ED.BAR, width: ED.PAL, height: ED.H - ED.BAR, background: '#EFF2F9', borderRight: '3px solid #DDE3F0'}}>
					<div style={{fontSize: 27, fontWeight: 800, padding: '10px 16px', color: '#45403A'}}>{catOf(cat).name}</div>
				</div>
				<Rail active={cat} pulse={pulse} />
				<Program scripts={paletteScripts(cat)} fs={ED.PFS} />
				{/* code area: dotted paper */}
				<div style={{position: 'absolute', left: ED.CX, top: ED.BAR, width: ED.CW, height: ED.H - ED.BAR, background: 'white', backgroundImage: 'radial-gradient(#D5DBEA 2px, transparent 2.4px)', backgroundSize: '34px 34px'}} />
				<div style={{position: 'absolute', left: ED.CX + ED.CW, top: ED.BAR, right: 0, bottom: 0, background: '#E3E9F5'}} />
				<RunButtons {...ED.flag} run={run} stopHot={stopHot} />
				<StageView x={ED.SX} y={ED.SY} w={ED.SW}>{stage}</StageView>
				<SpriteList x={ED.SX} y={ED.LY} w={ED.SW} h={112} tiles={tiles} selected={selected} />
				{children}
			</div>
		</div>
	);
};

/** Yellow highlight box with a big label. */
export const HiBox: React.FC<{x: number; y: number; w: number; h: number; label?: string; s: number; lx?: number; ly?: number; fs?: number}> = ({x, y, w, h, label, s, lx, ly, fs = 44}) =>
	s <= 0.01 ? null : (
		<>
			<div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 18, border: '8px solid #F2B705', boxSizing: 'border-box', opacity: Math.min(1, s), transform: `scale(${1.12 - 0.12 * s})`, zIndex: 22, boxShadow: '0 0 0 4px rgba(255,255,255,0.8)'}} />
			{label ? (
				<div style={{position: 'absolute', left: lx ?? x, top: ly ?? y - fs * 1.6, background: '#FFE27A', border: '4px solid #F2B705', borderRadius: 14, padding: `${fs * 0.08}px ${fs * 0.42}px`, fontSize: fs, fontWeight: 800, color: '#3B2A00', whiteSpace: 'nowrap', transform: `scale(${s})`, transformOrigin: '0 100%', zIndex: 23}}>
					{label}
				</div>
			) : null}
		</>
	);

export const FILE_ITEMS = ['New', 'Load from your computer', 'Save to your computer'];

/** The computer's save window: folder, name being typed, Save button. */
export const SaveDialog: React.FC<{x: number; y: number; name: string; caret?: boolean; s: number; hot?: number; picked?: number}> = ({x, y, name, caret, s, hot = 0, picked = 1}) =>
	s <= 0.01 ? null : (
		<Dialog x={x} y={y} w={880} h={400} title="Save" opacity={Math.min(1, s)} scale={0.9 + 0.1 * Math.min(1, s)}>
			<div style={{position: 'absolute', left: 36, top: 26, fontSize: 32, fontWeight: 700}}>Folder</div>
			<div style={{position: 'absolute', left: 36, top: 72, display: 'flex', gap: 16}}>
				{['Documents', 'Scratch-Projects'].map((n, i) => (
					<div key={n} style={{padding: '10px 18px', borderRadius: 12, fontSize: 32, fontWeight: 700, background: i === 1 && picked > 0 ? '#CFE0FA' : 'white', border: `3px solid ${i === 1 && picked > 0 ? '#3584E4' : '#D8D4CE'}`}}>📁 {n}</div>
				))}
			</div>
			<div style={{position: 'absolute', left: 36, top: 172, fontSize: 32, fontWeight: 700}}>Name</div>
			<div style={{position: 'absolute', left: 36, top: 218, transform: 'scale(1.45)', transformOrigin: '0 0'}}>
				<Field value={name} w={556} caret={caret} />
			</div>
			<div style={{position: 'absolute', right: 32, bottom: 14}}>
				<Btn label="Save" primary hot={hot} w={170} />
			</div>
		</Dialog>
	);

/* ================================================================== */
/* 2.5 visuals                                                          */
/* ================================================================== */

const CAT = '🐈';
const useCue = (visual: string, beat: number, beats: {dur: number}[]) => cueClock(lessonJson, visual, beat, beats[beat].dur);

/** Hook: bricks drop onto a wall, then turn into blocks. */
export const BricksToBlocks: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const D = beats[0].dur;
	const turn = D * 0.6;
	const scripts: Script[] = [{x: 150, y: 40, blocks: [S.whenFlag(), S.sayFor('Hello!', 2), S.move(10), S.bounce()]}];
	const geos = layoutScripts(scripts, 40);
	const rows = 5;
	const bh = 78;
	const base = 440;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			{Array.from({length: rows}).map((_, r) =>
				[0, 1, 2, 3].map((c) => {
					const i = r * 4 + c;
					const at = 24 + i * ((turn - 50) / 20);
					const p = spring({frame: f - at, fps, config: {damping: 14, stiffness: 150}});
					if (f < at) return null;
					const fade = 1 - inOut(f, turn + (rows - r) * 5, turn + 16 + (rows - r) * 5);
					const w = 168;
					const x = 30 + c * (w + 6) + (r % 2 ? 26 : 0);
					return (
						<div key={i} style={{position: 'absolute', left: x, top: base - (r + 1) * bh - (1 - p) * 260, width: w, height: bh - 6, borderRadius: 8, background: ['#B5532F', '#C4633C', '#A94A28'][(i * 7) % 3], border: '4px solid #7E3316', boxSizing: 'border-box', opacity: fade}} />
					);
				}),
			)}
			{geos.map((g, i) => {
				const at = turn + 6 + i * 9;
				const s = pop(f, fps, at);
				if (f < at) return null;
				return (
					<div key={g.id} style={{position: 'absolute', left: (1 - s) * -60, top: (1 - s) * -40, opacity: Math.min(1, s * 1.4)}}>
						<Layer>
							<BlockG g={g} glow={Math.max(0, 1 - (f - at) / 20) * 0.8} />
						</Layer>
					</div>
				);
			})}
		</div>
	);
};

/** Beats: stage and sprite · blocks by colour · code area, start, stop. */
export const ScratchTour: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = useCue('2-05/ScratchTour', beat, beats);
	const five: Cat[] = ['motion', 'looks', 'sound', 'events', 'control'];
	let cat: Cat = 'motion';
	let cam: [number, number, number] = [850, 320, 1];
	let animal = CAT;
	let glow: string | undefined;
	let wob = 0;
	const pulse: Partial<Record<Cat, number>> = {};
	const over: React.ReactNode[] = [];
	const top: React.ReactNode[] = [];
	let run = false;
	let stopHot = false;

	if (beat === 0) {
		const tStage = cue('on the right is', 0.1);
		const tCat = cue('on the stage is a cat', 0.42);
		const tSpr = cue('a character', 0.55);
		const tGoat = cue('later', 0.8);
		cam = [kf(f, [[0, 850], [tCat - 8, 850], [tCat + 22, 1420]]), kf(f, [[0, 320], [tCat - 8, 320], [tCat + 22, 310]]), kf(f, [[0, 1], [tCat - 8, 1], [tCat + 22, 1.42]])];
		over.push(<HiBox key="s" x={ED.SX - 8} y={ED.SY - 8} w={ED.SW + 16} h={ED.SW * 0.75 + 16} label="Stage" s={f < tCat + 4 ? pop(f, fps, tStage) : 0} lx={ED.SX - 250} ly={240} fs={60} />);
		const gp = inOut(f, tGoat + 14, tGoat + 28);
		if (gp > 0.5) animal = '🐐';
		wob = f > tCat ? Math.sin((f - tCat) / 4) * 8 * Math.max(0, 1 - (f - tCat) / 40) : 0;
		over.push(<HiBox key="c" x={ED.SX + 170} y={ED.SY + 98} w={195} h={196} label={f > tGoat && gp > 0.5 ? 'sprite: a goat' : 'sprite'} s={f > tSpr ? pop(f, fps, tSpr) : 0} ly={ED.SY + 18} lx={ED.SX + 170} fs={42} />);
		const spin = gp > 0 && gp < 1 ? Math.abs(1 - 2 * gp) : 1;
		return (
			<Editor cat={cat} cam={cam} tiles={[{name: animal === CAT ? 'Cat' : 'Goat', art: animal}]} stage={<Spr x={0} y={5} size={150} emoji={animal} flip={animal === CAT} rot={wob} scale={Math.max(0.05, spin)} />}>
				{over}
			</Editor>
		);
	}

	if (beat === 1) {
		const t = five.map((c, i) => cue(`${catOf(c).colour} for`, 0.52 + i * 0.1));
		five.forEach((c, i) => {
			if (f >= t[i]) cat = c;
			pulse[c] = f >= t[i] ? Math.max(0, 1 - (f - t[i]) / 26) : 0;
		});
		const zin = [[0, 850, 320, 1], [8, 850, 320, 1], [36, 0, 0, 1.42]];
		cam = [1, 2, 3].map((k) => kf(f, zin.map((z) => [z[0], z[k]] as [number, number]))) as [number, number, number];
		over.push(
			<HiBox key="p" x={4} y={ED.BAR + 2} w={ED.RAIL + ED.PAL - 6} h={ED.H - ED.BAR - 8} s={f < t[0] - 6 ? pop(f, fps, 14) : 0} />,
		);
		t.forEach((at, i) => over.push(<Ripple key={i} x={59} y={railY(five[i]) - 12} f={f} at={at} />));
		const c0 = t.findIndex((at) => f < at);
		const tgt = c0 === -1 ? 4 : c0;
		const prevY = tgt > 0 ? railY(five[tgt - 1]) : 330;
		const gl = c0 === -1 ? 1 : inOut(f, t[tgt] - 16, t[tgt]);
		if (f > t[0] - 40) over.push(<Cursor key="cur" kind="hand" size={44} x={lerp(tgt > 0 ? 62 : 300, 62, gl)} y={lerp(prevY, railY(five[tgt]), gl) - 8} />);
		const m = appear(f, cue('like a market', 0.22), 14) * (1 - appear(f, t[0] - 12, 12));
		if (m > 0.01)
			top.push(
				<div key="m" style={{position: 'absolute', left: 760, top: 110, display: 'flex', gap: 60, opacity: m, transform: `translateY(${(1 - m) * 40}px)`}}>
					{(['🍅', '🧅'] as const).map((e, i) => {
						const s = pop(f, fps, cue(i ? 'onions' : 'tomatoes', i ? 0.42 : 0.28));
						return (
							<div key={e} style={{width: 390, textAlign: 'center', transform: `scale(${Math.max(0, s)})`}}>
								<div style={{height: 210, background: '#fff', borderRadius: '24px 24px 0 0', border: '6px solid #A5673B', borderBottom: 'none', fontSize: 88, lineHeight: 1.12, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignContent: 'center'}}>
									{Array.from({length: 6}).map((_, k) => (
										<span key={k} style={{width: 112}}>{e}</span>
									))}
								</div>
								<div style={{height: 86, background: '#A5673B', borderRadius: '0 0 20px 20px', color: 'white', fontSize: 46, fontWeight: 800, lineHeight: '86px'}}>{i ? 'onions' : 'tomatoes'}</div>
							</div>
						);
					})}
				</div>,
			);
		five.forEach((c, i) => {
			const s = pop(f, fps, t[i]);
			if (f < t[i]) return;
			const k = catOf(c);
			top.push(
				<div key={c} style={{position: 'absolute', left: 800, top: 72 + i * 110, width: 760, height: 96, borderRadius: 24, background: k.bg, border: `5px solid ${k.edge}`, boxSizing: 'border-box', color: k.ink, fontSize: 56, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', transform: `translateX(${(1 - s) * 120}px) scale(${0.9 + s * 0.1})`, opacity: Math.min(1, s)}}>
					<span>{k.name}</span>
					<span style={{fontSize: 56}}>{{motion: '👣', looks: '💬', sound: '🔊', events: '👆🏾', control: '🔁'}[c as 'motion']}</span>
				</div>,
			);
		});
	}

	if (beat === 2) {
		cat = 'motion';
		const tCode = cue('code area', 0.15);
		const tFlag = cue('the green flag', 0.58);
		const tStop = cue('the red sign', 0.8);
		cam = [kf(f, [[0, 0], [22, 850], [tFlag - 26, 850], [tFlag, 1500]]), kf(f, [[0, 0], [22, 320], [tFlag - 26, 320], [tFlag, 60]]), kf(f, [[0, 1.42], [22, 1], [tFlag - 26, 1], [tFlag, 1.3]])];
		over.push(<HiBox key="c" x={ED.CX + 4} y={ED.BAR + 6} w={ED.CW - 8} h={ED.H - ED.BAR - 14} label="Code area" s={f < tFlag - 16 ? pop(f, fps, tCode) : 0} lx={ED.CX + 190} ly={96} fs={58} />);
		// ghost program shows what the area is for
		const b = appear(f, cue('where we build', 0.27), 12);
		if (b > 0) over.push(<div key="g" style={{position: 'absolute', left: 0, top: 0, opacity: b * 0.9, transform: `translateY(${(1 - b) * 30}px)`}}><Program scripts={[{x: ED.CX + 110, y: 260, blocks: [S.whenFlag(), S.move(10)]}]} fs={42} /></div>);
		run = f > tFlag + 10 && f < tStop + 8;
		stopHot = f >= tStop;
		over.push(<HiBox key="f" x={ED.flag.x - 32} y={ED.flag.y - 28} w={62} h={56} label="Start" s={f > tFlag ? pop(f, fps, tFlag) : 0} lx={ED.flag.x - 210} ly={ED.flag.y - 14} fs={46} />);
		over.push(<HiBox key="t" x={ED.stop.x - 30} y={ED.stop.y - 28} w={62} h={56} label="Stop" s={f > tStop ? pop(f, fps, tStop) : 0} lx={ED.stop.x + 50} ly={ED.stop.y - 26} fs={46} />);
		wob = run ? Math.sin(f / 3) * 7 : 0;
	}
	return (
		<div>
			<Editor cat={cat} pulse={pulse} cam={cam} run={run} stopHot={stopHot} tiles={[{name: 'Cat', art: CAT}]} stage={<Spr x={0} y={5} size={150} emoji={animal} flip rot={wob} glow={glow} />}>
				{over}
			</Editor>
			{top}
		</div>
	);
};

/** Beats: flag + move · say + repeat · save. */
export const FirstProgram: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = useCue('2-05/FirstProgram', beat, beats);
	const FS = 34;
	const X = ED.CX + 26;
	const Y = 92;
	const at = (blocks: Block[]): Script[] => [{x: X, y: Y, blocks}];
	let cat: Cat = 'motion';
	let steps: Step[] = [];
	let clicks: {at: number; x: number; y: number}[] = [];
	let cam: [number, number, number] = [850, 320, 1];
	let catX = -150;
	let bubble = 0;
	let hello = 'Hello!';
	let run = false;
	const glow: Record<string, number> = {};
	const extra: React.ReactNode[] = [];
	const rail = (c: Cat, t: number) => ({at: t, x: 62, y: railY(c) - 6});
	const flagClick = (t: number) => ({at: t, x: ED.flag.x + 4, y: ED.flag.y + 6});
	const HAT = 'events:when %f clicked#1';
	const MOVE = 'motion:move %r steps#1';
	const SAY = 'looks:say %r for %r seconds#1';
	const REP = 'control:repeat %r#1';

	if (beat === 0) {
		const t1 = cue('click events', 0) + 12;
		const d1 = cue('drag when', 0.12) + 4;
		const t2 = cue('click motion', 0.38);
		const d2 = cue('drag move', 0.46) + 4;
		const l2 = Math.max(20, cue('snap it', 0.6) + 12 - d2);
		const tf = cue('click the green', 0.82) + 14;
		if (f >= t1) cat = 'events';
		if (f >= t2 + 8) cat = 'motion';
		steps = [
			{at: d1, len: 34, scripts: at([S.whenFlag()]), from: paletteAt('events', 0), fromScale: ED.PFS / FS},
			{at: d2, len: l2, scripts: at([S.whenFlag(), S.move(10)]), from: paletteAt('motion', 0), fromScale: ED.PFS / FS},
		];
		clicks = [{at: 0, x: 560, y: 420}, rail('events', t1), rail('motion', t2 + 8), flagClick(tf)];
		cam = [kf(f, [[0, 850], [10, 850], [34, 0], [tf - 38, 0], [tf - 12, 1700]]), kf(f, [[0, 320], [10, 320], [34, 0], [tf - 38, 0], [tf - 12, 0]]), kf(f, [[0, 1], [10, 1], [34, 1.3], [tf - 38, 1.3], [tf - 12, 1.3]])];
		run = f > tf && f < tf + 40;
		const go = inOut(f, tf + 8, tf + 20);
		catX = lerp(-150, -140, go);
		if (run) {
			glow[HAT] = 1;
			glow[MOVE] = 1;
		}
		if (f > tf + 8) {
			const a = pop(f, fps, tf + 10);
			extra.push(
				<div key="ten" style={{position: 'absolute', left: ED.SX + 170, top: ED.SY + 292, fontSize: 40, fontWeight: 800, color: BLUE, transform: `scale(${a})`, transformOrigin: '0 50%'}}>
					→ 10 steps
				</div>,
			);
		}
		// click-into-place marks beside the snap
		const sn = f - d2 - l2;
		if (sn >= 0 && sn < 34)
			extra.push(<div key="click" style={{position: 'absolute', left: X + 330, top: Y + 80, fontSize: 48, fontWeight: 800, color: colors.good, opacity: interpolate(sn, [0, 5, 26, 34], [0, 1, 1, 0], clamp)}}>click!</div>);
	}

	if (beat === 1) {
		const t1 = cue('from looks', 0) + 10;
		const d1 = cue('add say', 0.07) + 14;
		const ty = cue('type a', 0.25);
		const tyEnd = cue('from control', 0.48) - 8;
		const t2 = cue('from control', 0.48) + 8;
		const d2 = cue('add repeat', 0.56) + 8;
		const l2 = Math.max(28, cue('the move block', 0.68) + 8 - d2);
		const tf = d2 + l2 + 16;
		const word = 'Good morning!';
		if (f > ty + 8) hello = word.slice(0, Math.round(interpolate(f, [ty + 12, tyEnd], [0, word.length], clamp)));
		cat = f >= t2 ? 'control' : f >= t1 ? 'looks' : 'motion';
		steps = [
			{at: -100, scripts: at([S.whenFlag(), S.move(10)])},
			{at: d1, len: 32, scripts: at([S.whenFlag(), S.sayFor(hello, 2), S.move(10)]), from: paletteAt('looks', 0), fromScale: ED.PFS / FS},
			{at: d2, len: l2, scripts: at([S.whenFlag(), S.sayFor(hello, 2), S.repeat(10, [S.move(10)])]), from: paletteAt('control', 1), fromScale: ED.PFS / FS},
		];
		const hole = partAt(layoutScripts(steps[1].scripts, FS), SAY, 1);
		clicks = [flagClick(0), rail('looks', t1), {at: ty + 4, x: hole.x, y: hole.y + 8}, rail('control', t2), flagClick(tf)];
		cam = [kf(f, [[0, 1700], [14, 0], [tf - 30, 0], [tf - 8, 1700]]), 0, 1.3];
		const D = beats[1].dur;
		const walk0 = tf + 34;
		const n = Math.floor(interpolate(f, [walk0, D - 6], [0, 10], clamp));
		const frac = interpolate(f, [walk0, D - 6], [0, 10], clamp) - n;
		catX = -140 + Math.min(10, n + Math.min(1, frac * 2)) * 10;
		run = f > tf;
		bubble = f > tf + 4 && f < walk0 + 2 ? pop(f, fps, tf + 4) : 0;
		if (f > tf && f < walk0) glow[SAY] = 1;
		if (f >= walk0) {
			glow[REP] = 0.8;
			glow[MOVE] = frac < 0.5 ? 1 : 0;
			extra.push(
				<div key="n" style={{position: 'absolute', left: ED.SX + 130, top: ED.SY + 310, fontSize: 46, fontWeight: 800, color: BLUE}}>
					{Math.min(10, n + 1)} × 10 steps
				</div>,
			);
		}
	}

	if (beat === 2) {
		hello = 'Good morning!';
		cat = 'control';
		catX = -40;
		steps = [{at: -100, scripts: at([S.whenFlag(), S.sayFor(hello, 2), S.repeat(10, [S.move(10)])])}];
		const tFile = cue('file,', 0.12) + 4;
		const tSave = cue('save to your', 0.2) + 12;
		const tDlg = tSave + 10;
		const tPick = cue('scratch projects', 0.42) + 6;
		const tType = cue('type a name', 0.58);
		const tEnd = cue('the file ends', 0.7) + 2;
		const mx = 134;
		clicks = [{at: 0, x: ED.flag.x, y: ED.flag.y}, {at: tFile, x: ED.file.x, y: ED.file.y + 8}, {at: tSave, x: mx + 120, y: ED.BAR + menuRowY(FILE_ITEMS, 2) + 6}, {at: tPick, x: 850, y: 270}, {at: tType, x: 1120, y: 385}, {at: tEnd + 40, x: 1200, y: 478}];
		cam = [kf(f, [[0, 1700], [16, 0], [tSave + 4, 0], [tSave + 24, 850]]), kf(f, [[0, 0], [16, 0], [tSave + 4, 0], [tSave + 24, 320]]), kf(f, [[0, 1.3], [16, 1.5], [tSave + 4, 1.5], [tSave + 24, 1]])];
		if (f >= tFile && f < tSave + 8) extra.push(<Menu key="menu" x={mx} y={ED.BAR} items={FILE_ITEMS} active={f > tSave - 10 ? 2 : f > tFile + 8 ? 0 : -1} w={340} />);
		const base = 'group-mango-walk';
		const typed = base.slice(0, Math.round(interpolate(f, [tType + 4, tEnd - 4], [0, base.length], clamp)));
		const sb = f >= tEnd ? '.sb3' : '';
		extra.push(<div key="dim" style={{position: 'absolute', left: 0, top: 0, width: 1700, height: 640, background: 'rgba(31,42,36,0.35)', opacity: appear(f, tDlg, 10), zIndex: 24}} />);
		extra.push(<SaveDialog key="dlg" x={410} y={110} name={typed + sb} caret={f > tType && f < tEnd && Math.floor(f / 8) % 2 === 0} s={appear(f, tDlg, 12)} picked={f >= tPick ? 1 : 0} hot={f > tEnd + 40 ? 1 : 0} />);
		if (f > tEnd)
			extra.push(
				<div key="sb3" style={{position: 'absolute', left: 900, top: 520, background: BLUE, color: 'white', borderRadius: 18, padding: '10px 30px', fontSize: 56, fontWeight: 800, fontFamily: mono, transform: `scale(${pop(f, fps, cue('dot s', 0.86))})`, zIndex: 60, border: '5px solid white'}}>
					.sb3
				</div>,
			);
	}

	const cur = cursorAt(f, steps, FS, clicks);
	const downAt = clicks.filter((c) => c.at > 0).map((c) => c.at);
	return (
		<Editor cat={cat} cam={cam} run={run} tiles={[{name: 'Cat', art: CAT}]} stage={
			<>
				<Spr x={catX} y={-20} size={130} emoji={CAT} flip />
				<Bubble x={catX + 20} y={35} text={hello} s={bubble} fs={34} />
			</>
		}>
			<Blocks f={f} steps={steps} fs={FS} glow={glow} />
			{extra}
			{clicks.filter((c) => c.at > 0).map((c, i) => (
				<Ripple key={i} x={c.x} y={c.y} f={f} at={c.at} />
			))}
			<Cursor x={cur.x} y={cur.y} size={downAt.some((t) => f >= t && f < t + 6) ? 44 : 50} kind="hand" />
		</Editor>
	);
};

/** Try-it picture: the finished blocks, and the cat doing it again and again. */
export const TryBlocks: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const t = f % 150;
	const scripts = [{x: 0, y: 0, blocks: [S.whenFlag(), S.sayFor('Hello!', 2), S.move(10)]}];
	const talk = t > 20 && t < 80;
	const glow: Record<string, number> = talk ? {'looks:say %r for %r seconds#1': 0.8} : t >= 80 && t < 110 ? {'motion:move %r steps#1': 0.8} : {};
	return (
		<div style={{position: 'relative', height: 300}}>
			<div style={{position: 'absolute', left: 6, top: 20}}>
				<Program scripts={scripts} fs={42} glow={glow} />
			</div>
			<StageView x={690} y={6} w={380}>
				<Spr x={-60 + 40 * inOut(t, 82, 96)} y={-50} size={150} emoji={CAT} flip />
				<Bubble x={-40} y={20} text="Hello!" s={talk ? pop(t, fps, 20) : 0} fs={44} />
			</StageView>
		</div>
	);
};

/** Quiz picture: cat, flag and colours; the cat glows at the answer. */
export const SpriteQuiz: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(lessonJson, beats[0].dur);
	const on = f >= r;
	const dim = on ? 0.3 : 1;
	const s = on ? 1 + 0.12 * Math.min(1, pop(f, fps, r)) : 1;
	return (
		<div style={{position: 'relative', width: 1480, height: 240, margin: '0 auto', display: 'flex', justifyContent: 'space-around', alignItems: 'center'}}>
			<div style={{fontSize: 170, lineHeight: 1, transform: `scale(${-s}, ${s}) rotate(${on ? Math.sin(f / 5) * 5 : 0}deg)`, filter: on ? 'drop-shadow(0 0 16px #FFC400) drop-shadow(0 0 16px #FFC400)' : undefined}}>{CAT}</div>
			<svg width={150} height={160} style={{opacity: dim}}>
				<FlagShape x={8} y={8} s={140} />
			</svg>
			<div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 62px)', gap: 16, opacity: dim}}>
				{CATS.map((c) => (
					<div key={c.id} style={{width: 62, height: 62, borderRadius: 31, background: c.bg, border: `4px solid ${c.edge}`, boxSizing: 'border-box'}} />
				))}
			</div>
		</div>
	);
};

export const visuals = {BricksToBlocks, ScratchTour, FirstProgram, TryBlocks, SpriteQuiz};
