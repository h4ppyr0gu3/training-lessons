import React from 'react';
import {Easing, interpolate, interpolateColors, spring, useVideoConfig} from 'remotion';
import {appear, colors, font, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

/*
 * Shared pieces for lessons that show code (import them from './2-13'):
 *   CodeView    light code panel: line numbers, syntax colours, a moving highlight on the
 *               current line, lines that type in or slide, and a kraal fence round a block
 *   Values      labelled tins with live variable values
 *   ShellPanel  dark output panel, typed input, red errors
 *   CodeTrace   ready-made visual, data only: walks through a program line by line with
 *               live values and output (use it in JSON as "2-13/CodeTrace")
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
const STRING = '#2B7A4B';
const YELLOW = '#FFE9A3';
const WOOD = '#A9713A';

/** 0 → 1 between two frames, eased both ways. Safe when b <= a. */
export const tween = (f: number, a: number, b: number) =>
	interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});

/* ------------------------------------------------------------------ */
/* CodeView                                                            */
/* ------------------------------------------------------------------ */

export type CodeRow = {
	t: string;
	/** Continuation of a long line: no line number. */
	cont?: boolean;
	/** The continuation starts inside a quoted text. */
	str?: boolean;
	/** 0..1: room made for a new row. */
	grow?: number;
	/** 0..1: part of the text typed so far. */
	typed?: number;
	/** Slide right by this many characters. */
	dx?: number;
	/** 0..1: soft background glow. */
	glow?: number;
	glowColor?: string;
	/** 0..1: how faded the row is. */
	dim?: number;
};

export type Fence = {from: number; to: number; indent: number; p: number; width?: number; color?: string};

const TOKENS = /(#.*$)|("[^"]*"?|'[^']*'?)|(\b(?:while|if|elif|else|for|in|break|continue|try|except|True|False|None|def|return|import|from|and|or|not)\b)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*|\s+|.)/g;

/** Coloured code text. Only the first `count` characters are shown. */
export const Code: React.FC<{t: string; str?: boolean; count?: number; marks?: {from: number; to: number; color: string; p?: number}[]}> = ({t, str, count, marks = []}) => {
	const topic = useTopic();
	const out: {s: string; c: string; b?: boolean}[] = [];
	let rest = t;
	if (str) {
		const end = t.lastIndexOf('"') + 1;
		out.push({s: t.slice(0, end), c: STRING});
		rest = t.slice(end);
	}
	for (const m of rest.matchAll(TOKENS)) {
		out.push({s: m[0], c: m[1] ? colors.muted : m[2] ? STRING : m[3] ? topic.accent : m[4] ? BLUE : colors.ink, b: Boolean(m[3])});
	}
	let pos = 0;
	return (
		<>
			{out.map((o, i) => {
				const chars = [...o.s];
				const start = pos;
				pos += chars.length;
				const vis = count === undefined ? chars.length : Math.max(0, Math.min(chars.length, count - start));
				if (vis <= 0) return null;
				if (!marks.some((k) => k.from < start + vis && k.to > start)) {
					return <span key={i} style={{color: o.c, fontWeight: o.b ? 700 : 500}}>{chars.slice(0, vis).join('')}</span>;
				}
				return chars.slice(0, vis).map((ch, j) => {
					const k = marks.find((q) => q.from <= start + j && q.to > start + j);
					return (
						<span key={`${i}-${j}`} style={{color: o.c, fontWeight: o.b ? 700 : 500, background: k ? interpolateColors(k.p ?? 1, [0, 1], ['rgba(255,255,255,0)', k.color]) : undefined}}>
							{ch}
						</span>
					);
				});
			})}
		</>
	);
};

/** Width of one Ubuntu Mono character, in em. */
export const MONO = 0.56;

export const codeMetrics = (size: number) => ({ch: size * MONO, lh: size * 1.38, gutter: size * 1.75, bar: 52, pad: 14});

/** Split long lines the way an editor wraps them, so nothing runs out of the panel. */
export const wrapCode = (code: string[], max: number): CodeRow[] =>
	code.flatMap((t): CodeRow[] => {
		if (t.length <= max) return [{t}];
		const cut = t.lastIndexOf(' ', max);
		const indent = t.length - t.trimStart().length;
		if (cut <= indent) return [{t}];
		const head = t.slice(0, cut);
		return [{t: head}, {t: ' '.repeat(indent + 6) + t.slice(cut + 1), cont: true, str: (head.split('"').length - 1) % 2 === 1}];
	});

export const CodeView: React.FC<{
	rows: CodeRow[];
	width: number;
	height: number;
	size?: number;
	title?: string;
	/** Row index of the current line; fractions glide between rows. null = none. */
	current?: number | null;
	/** How many rows the highlight covers (2 for a wrapped line). */
	currentRows?: number;
	tone?: 'now' | 'good' | 'bad';
	/** Rows scrolled off the top (may be a fraction). */
	scroll?: number;
	fences?: Fence[];
	marks?: Record<number, {from: number; to: number; color: string; p?: number}[]>;
	style?: React.CSSProperties;
}> = ({rows, width, height, size = 40, title = 'program.py', current = null, currentRows = 1, tone = 'now', scroll = 0, fences = [], marks = {}, style}) => {
	const topic = useTopic();
	const {ch, lh, gutter, bar, pad} = codeMetrics(size);
	const tops: number[] = [];
	let y = 0;
	for (const r of rows) {
		tops.push(y);
		y += (r.grow ?? 1) * lh;
	}
	tops.push(y);
	const at = (i: number) => {
		const a = Math.max(0, Math.min(rows.length, Math.floor(i)));
		return tops[a] + ((tops[a + 1] ?? tops[a] + lh) - tops[a]) * (i - a);
	};
	const hl = tone === 'good' ? '#CFEBDA' : tone === 'bad' ? '#F8D5D0' : YELLOW;
	const edge = tone === 'good' ? colors.good : tone === 'bad' ? colors.bad : '#D98E04';
	let no = 0;
	return (
		<div style={{width, height, background: 'white', border: `4px solid ${colors.line}`, borderRadius: 22, overflow: 'hidden', position: 'relative', boxSizing: 'border-box', boxShadow: '0 12px 0 rgba(0,0,0,0.05)', ...style}}>
			<div style={{height: bar, background: topic.soft, display: 'flex', alignItems: 'center', padding: '0 22px', fontFamily: mono, fontSize: 32, fontWeight: 700, color: topic.accent}}>{title}</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: bar, bottom: 0, overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: pad * (1 - Math.min(1, scroll)) - scroll * lh}}>
					{current !== null ? (
						<>
							<div style={{position: 'absolute', left: 0, right: 0, top: at(current), height: lh * currentRows, background: hl}} />
							<div style={{position: 'absolute', left: 0, width: 9, top: at(current), height: lh * currentRows, background: edge}} />
						</>
					) : null}
					{rows.map((r, i) => {
						const g = r.grow ?? 1;
						if (!r.cont && g > 0.5) no++;
						if (g <= 0) return null;
						const typed = r.typed ?? 1;
						const n = [...r.t].length;
						const count = Math.round(typed * n);
						return (
							<div key={i} style={{position: 'absolute', left: 0, right: 0, top: tops[i], height: g * lh, overflow: 'hidden', opacity: 1 - 0.65 * (r.dim ?? 0)}}>
								{r.glow ? <div style={{position: 'absolute', left: gutter - 6 + (r.dx ?? 0) * ch + (r.t.length - r.t.trimStart().length) * ch, width: r.t.trim().length * ch + 12, top: 2, bottom: 2, borderRadius: 10, background: r.glowColor ?? topic.soft, opacity: r.glow}} /> : null}
								<div style={{position: 'absolute', left: 0, width: gutter - size * 0.5, textAlign: 'right', fontFamily: mono, fontSize: size * 0.8, lineHeight: `${lh}px`, color: '#A79F8E'}}>{r.cont ? '' : no}</div>
								<div style={{position: 'absolute', left: gutter + (r.dx ?? 0) * ch, fontFamily: mono, fontSize: size, lineHeight: `${lh}px`, whiteSpace: 'pre'}}>
									<Code t={r.t} str={r.str} count={count} marks={marks[i]} />
									{typed > 0 && typed < 1 ? <span style={{display: 'inline-block', width: 4, height: size, background: topic.accent, verticalAlign: 'middle'}} /> : null}
								</div>
							</div>
						);
					})}
					{fences.map((f, i) => {
						if (f.p <= 0) return null;
						const top = at(f.from) - 1;
						const h = at(f.to + 1) - at(f.from) + 2;
						const left = gutter + f.indent * ch - 14;
						const w = f.width ? f.width * ch + 28 : width - left - 24;
						const c = f.color ?? WOOD;
						return (
							<svg key={i} width={w + 20} height={h + 20} style={{position: 'absolute', left: left - 10, top: top - 10, overflow: 'visible'}}>
								<rect x={10} y={10} width={w} height={h} rx={14} fill={c} fillOpacity={0.07 * f.p} stroke={c} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - f.p} />
								{Array.from({length: Math.floor(w / 90) + 1}).map((_, k) => (
									<g key={k} opacity={f.p > (k * 90) / w ? 1 : 0}>
										<rect x={30 + k * 90} y={2} width={9} height={16} rx={4} fill={c} />
										<rect x={30 + k * 90} y={h + 2} width={9} height={16} rx={4} fill={c} />
									</g>
								))}
							</svg>
						);
					})}
				</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Values: labelled tins with live values                              */
/* ------------------------------------------------------------------ */

export type Tin = {name: string; value: string; /** frames since the value changed */ age?: number; show?: number; dim?: boolean};

export const TinJar: React.FC<Tin & {width?: number; scale?: number}> = ({name, value, age = 999, show = 1, dim, width, scale = 1}) => {
	const topic = useTopic();
	const flash = age < 0 ? 0 : interpolate(age, [0, 8, 34], [1, 1, 0], clamp);
	const drop = interpolate(age, [0, 12], [-34, 0], {...clamp, easing: Easing.out(Easing.back(1.6))});
	const w = width ?? Math.max(150, Math.max(name.length * 19.5, value.length * 25) + 44);
	return (
		<div style={{width: w * scale, height: 122 * scale, opacity: show * (dim ? 0.35 : 1), flexShrink: 0}}>
			<div style={{width: w, height: 122, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'relative'}}>
				<div style={{position: 'absolute', left: 10, right: 10, top: 0, height: 14, borderRadius: 7, background: topic.accent}} />
				<div style={{position: 'absolute', left: 0, right: 0, top: 10, height: 110, boxSizing: 'border-box', borderRadius: '10px 10px 24px 24px', border: `5px solid ${topic.accent}`, background: interpolateColors(flash, [0, 1], ['#FFFFFF', YELLOW]), overflow: 'hidden'}}>
					<div style={{height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 44, fontWeight: 700, color: BLUE, transform: `translateY(${drop}px)`, whiteSpace: 'pre'}}>{value}</div>
					<div style={{height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 34, fontWeight: 700, background: topic.soft, color: colors.ink}}>{name}</div>
				</div>
			</div>
		</div>
	);
};

export const Values: React.FC<{tins: Tin[]; style?: React.CSSProperties; scale?: number}> = ({tins, style, scale}) => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 18, alignContent: 'flex-start', ...style}}>
		{tins.map((t) => (
			<TinJar key={t.name} {...t} scale={scale} />
		))}
	</div>
);

/* ------------------------------------------------------------------ */
/* ShellPanel: program output                                          */
/* ------------------------------------------------------------------ */

export type ShellRow = {
	t: string;
	/** What the person types after t (green). */
	input?: string;
	/** 0..1 */
	typed?: number;
	kind?: 'out' | 'err' | 'dim' | 'good';
	show?: number;
};

export const ShellPanel: React.FC<{rows: ShellRow[]; width: number; height: number; size?: number; title?: string; caret?: boolean; style?: React.CSSProperties; children?: React.ReactNode}> = ({
	rows, width, height, size = 34, title = 'Output', caret = false, style, children,
}) => {
	const cols = Math.floor((width - 48) / (size * MONO));
	const lh = size * 1.36;
	const lines = rows.reduce((n, r) => n + Math.max(1, Math.ceil((r.t.length + (r.input ?? '').length) / cols)), 0);
	const over = lines * lh > height - 52 - 24;
	const col = {out: '#E8EDE9', err: '#FF8A80', dim: '#8D9991', good: '#7FD18B'};
	return (
		<div style={{width, height, background: '#1E2420', borderRadius: 22, overflow: 'hidden', position: 'relative', ...style}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 52, background: '#2C3430', color: '#AEB8B1', fontFamily: mono, fontSize: 30, display: 'flex', alignItems: 'center', padding: '0 24px', zIndex: 2}}>{title}</div>
			<div style={{position: 'absolute', left: 24, right: 24, ...(over ? {bottom: 12} : {top: 64}), fontFamily: mono, fontSize: size, lineHeight: `${lh}px`, whiteSpace: 'pre-wrap', overflowWrap: 'break-word'}}>
				{rows.map((r, i) => {
					const inp = r.input ? [...r.input].slice(0, Math.round((r.typed ?? 1) * [...r.input].length)).join('') : '';
					return (
						<div key={i} style={{color: col[r.kind ?? 'out'], opacity: r.show ?? 1, minHeight: lh}}>
							{r.t}
							{inp ? <span style={{color: '#FFD76A'}}>{inp}</span> : null}
							{caret && i === rows.length - 1 ? <span style={{display: 'inline-block', width: size * 0.45, height: size * 0.85, background: '#E8EDE9', verticalAlign: 'middle'}} /> : null}
						</div>
					);
				})}
				{children}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* CodeTrace: walk through a program, data only.                       */
/* props.code: string[]   the program                                  */
/* props.steps: Step[][]  steps for each beat:                         */
/*   {line, at?, vars?, out?, input?, err?}                            */
/*   line  1-based line number that lights up                          */
/*   at    when, as a fraction of the beat (else spread evenly)        */
/*   vars  values that change on this line, e.g. {"low": "501"}        */
/*   out   a line printed; input: what the person types after it       */
/* props.title, outTitle, size (code), codeWidth, badge (last beat)    */
/* props.noOutput: true gives the tins the whole right side            */
/* ------------------------------------------------------------------ */

export type TraceStep = {line: number; at?: number; vars?: Record<string, string>; out?: string; input?: string; err?: boolean};

export const CodeTrace: Visual = ({beat, beatFrame, beats, code = [], steps = [], title = 'program.py', outTitle = 'Output', size = 33, codeWidth = 1136, badge, noOutput}) => {
	const {fps} = useVideoConfig();
	const S = size as number;
	const W = codeWidth as number;
	const {ch, lh, gutter, bar} = codeMetrics(S);
	const H = 640;
	const rows = wrapCode(code as string[], Math.floor((W - gutter - 20) / ch));
	const rowOf = (line: number) => {
		let n = 0;
		for (let i = 0; i < rows.length; i++) if (!rows[i].cont && ++n === line) return i;
		return 0;
	};
	const span = (i: number) => (rows[i + 1]?.cont ? 2 : 1);
	const all = (steps as TraceStep[][]).flatMap((list, b) =>
		b > beat || !beats[b] ? [] : list.map((s, i) => {
			const start = beats[b].from + 8 + (s.at ?? i / list.length) * (beats[b].dur - 16);
			return {...s, f: start - beats[beat].from};
		}),
	);
	const done = all.filter((s) => beatFrame >= s.f);
	const now = done[done.length - 1];
	const prev = done[done.length - 2];
	const visible = Math.floor((H - bar - 8) / lh);
	const scrollFor = (s?: TraceStep) => (s ? Math.max(0, Math.min(rows.length - visible, rowOf(s.line) - Math.floor(visible / 2))) : 0);
	const move = now ? tween(beatFrame, now.f, now.f + 9) : 0;
	const current = now ? interpolate(move, [0, 1], [rowOf((prev ?? now).line), rowOf(now.line)]) : null;
	const scroll = now ? interpolate(move, [0, 1], [scrollFor(prev ?? now), scrollFor(now)]) : 0;

	const tins: Tin[] = [];
	const names = [...new Set((steps as TraceStep[][]).flat().flatMap((s) => Object.keys(s.vars ?? {})))];
	for (const name of names) {
		const last = [...done].reverse().find((s) => s.vars && name in s.vars);
		if (last) tins.push({name, value: last.vars![name], age: beatFrame - last.f - 6});
	}
	const shell: ShellRow[] = done.filter((s) => s.out !== undefined).map((s) => ({
		t: s.out!, input: s.input, typed: tween(beatFrame, s.f + 8, s.f + 8 + (s.input ?? '').length * 3), kind: s.err ? 'err' : 'out', show: appear(beatFrame, s.f + 4, 8),
	}));
	const RW = 1700 - W - 22;
	const lastBeat = beat === beats.length - 1;
	return (
		<div style={{position: 'relative', width: 1700, height: H, margin: '0 auto'}}>
			<CodeView rows={rows} width={W} height={H} size={S} title={title as string} current={current} currentRows={now ? span(rowOf(now.line)) : 1} scroll={scroll} />
			<Values tins={tins} style={{position: 'absolute', left: W + 22, top: 0, width: RW}} />
			{noOutput ? null : <ShellPanel rows={shell} width={RW} height={330} title={outTitle as string} style={{position: 'absolute', left: W + 22, bottom: 0}} />}
			{badge && lastBeat ? (
				<div style={{position: 'absolute', zIndex: 5, right: 14, bottom: 272, background: colors.good, color: 'white', fontSize: 40, fontWeight: 800, borderRadius: 16, padding: '6px 22px', transform: `scale(${pop(beatFrame, fps, beats[beat].dur * 0.86)}) rotate(-3deg)`}}>{badge as string}</div>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* LoopRing: the loop as a path, with an exit door marked break        */
/* ------------------------------------------------------------------ */

const LoopRing: React.FC<{turn: number; door: number; exit: number; label: string; width?: number; height?: number}> = ({turn, door, exit, label, width = 542, height = 318}) => {
	const topic = useTopic();
	const cx = 190;
	const cy = height / 2;
	const rx = 165;
	const ry = height / 2 - 34;
	const a = turn * Math.PI * 2 - Math.PI / 2;
	const doorX = width - 118;
	const wx = interpolate(exit, [0, 1], [cx + rx * Math.cos(a), doorX + 45]);
	const wy = interpolate(exit, [0, 1], [cy + ry * Math.sin(a), cy + 20]);
	const heads = [0.05, 0.38, 0.72];
	return (
		<div style={{position: 'relative', width, height}}>
			<svg width={width} height={height} style={{position: 'absolute', overflow: 'visible'}}>
				{door > 0 ? <line x1={cx + rx} x2={doorX - 4} y1={cy + 20} y2={cy + 20} stroke={colors.good} strokeWidth={8} strokeDasharray="16 12" opacity={door} /> : null}
				<ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="white" stroke={topic.accent} strokeWidth={14} />
				{heads.map((h) => {
					const t = h * Math.PI * 2;
					const deg = (Math.atan2(ry * Math.cos(t), -rx * Math.sin(t)) * 180) / Math.PI;
					return <path key={h} d="M -16 -20 L 18 0 L -16 20 Z" fill={topic.accent} transform={`translate(${cx + rx * Math.cos(t)} ${cy + ry * Math.sin(t)}) rotate(${deg})`} />;
				})}
			</svg>
			<div style={{position: 'absolute', left: cx - 140, width: 280, top: cy - 48, textAlign: 'center', fontSize: 38, fontWeight: 800, lineHeight: 1.2, whiteSpace: 'pre-line'}}>{label}</div>
			{door > 0 ? (
				<div style={{position: 'absolute', left: doorX, top: cy - 100, width: 110, opacity: door}}>
					<div style={{fontFamily: mono, fontSize: 38, fontWeight: 700, color: colors.good, textAlign: 'center', width: 130, marginLeft: -10}}>break</div>
					<div style={{height: 160, background: '#CFEBDA', border: `8px solid ${WOOD}`, borderBottom: 'none', borderRadius: '12px 12px 0 0', position: 'relative', boxSizing: 'border-box'}}>
						<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${interpolate(exit, [0, 0.5], [100, 18], clamp)}%`, background: '#C98B4E'}} />
					</div>
				</div>
			) : null}
			<div style={{position: 'absolute', left: wx - 36, top: wy - 46, fontSize: 64}}>🧺</div>
		</div>
	);
};

/** Quiz picture: the door in the loop opens when the answer is shown (props.revealAt = fraction of the scene). */
export const LoopDoor: Visual = ({beatFrame, beats, revealAt = 0.7}) => {
	const r = (revealAt as number) * beats[0].dur;
	const stop = Math.ceil(r / 70 - 0.25) + 0.25;
	const turn = Math.min(beatFrame / 70, stop);
	const exit = tween(beatFrame, stop * 70, stop * 70 + 34);
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 60, height: '100%'}}>
			<LoopRing turn={turn} door={appear(beatFrame, 10)} exit={exit} label={'How many\nkg?'} height={240} width={640} />
			<ShellPanel width={820} height={200} title="Terminal" rows={[{t: 'How many kg? ', input: '1.5'}, {t: 'How many kg? ', input: '⏎', typed: tween(beatFrame, 40, 46)}]} size={42} />
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* BasketReceipt: hook picture                                         */
/* ------------------------------------------------------------------ */

export const BasketReceipt: Visual = ({beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const dur = beats[0].dur;
	const items = [
		{e: '🍅', n: 'Tomatoes', m: 300, f: 0.25},
		{e: '🧅', n: 'Onions', m: 240, f: 0.36},
		{e: '🫘', n: 'Beans', m: 300, f: 0.45},
	];
	const total = items.reduce((s, it) => s + it.m * tween(beatFrame, dur * it.f + 14, dur * it.f + 28), 0);
	const paper = items.reduce((s, it) => s + tween(beatFrame, dur * it.f + 6, dur * it.f + 18), 0);
	const strong = appear(beatFrame, dur * 0.76);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 10, top: 190, fontSize: 250, lineHeight: 1}}>🧺</div>
			{items.map((it, i) => {
				const p = spring({frame: beatFrame - dur * it.f, fps, config: {damping: 14, stiffness: 90}});
				return <div key={it.n} style={{position: 'absolute', left: 32 + i * 68, top: interpolate(p, [0, 1], [-60, 160]), fontSize: 84, opacity: Math.min(1, p * 4)}}>{it.e}</div>;
			})}
			<div style={{position: 'absolute', left: 340, top: 10, width: 400, height: 116 + paper * 66 + 54, background: 'white', borderRadius: '10px 10px 0 0', borderBottom: `8px dashed ${colors.line}`, boxShadow: '0 10px 0 rgba(0,0,0,0.05)', padding: '18px 26px', boxSizing: 'border-box', overflow: 'hidden'}}>
				<div style={{fontSize: 38, fontWeight: 800, textAlign: 'center', marginBottom: 12}}>🧾 Receipt</div>
				{items.map((it) => {
					const a = appear(beatFrame, dur * it.f + 10);
					return a > 0 ? (
						<div key={it.n} style={{display: 'flex', justifyContent: 'space-between', fontSize: 40, fontWeight: 600, height: 62 * a, opacity: a}}>
							<span>{it.n}</span>
							<span style={{color: BLUE, fontWeight: 800}}>{it.m}</span>
						</div>
					) : null;
				})}
				<div style={{display: 'flex', justifyContent: 'space-between', fontSize: 48, fontWeight: 800, borderTop: `4px solid ${colors.ink}`, marginTop: 8, paddingTop: 8, transform: `scale(${1 + 0.05 * Math.sin(strong * Math.PI)})`}}>
					<span>Total</span>
					<span style={{color: BLUE}}>{Math.round(total)}</span>
				</div>
			</div>
			<div style={{position: 'absolute', left: 340, top: 412, width: 400, textAlign: 'center', fontSize: 30, color: colors.muted}}>example prices</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* MarketBuild: market2.py grows, beat by beat                         */
/* ------------------------------------------------------------------ */

type MRow = {t: string; b: number; at: number; cont?: boolean; str?: boolean; push?: boolean};

// b = beat in which the row is typed, at = when (fraction of that beat)
const MARKET: MRow[] = [
	{t: 'amounts = []', b: 3, at: 0.05},
	{t: 'total = 0', b: 0, at: 0},
	{t: 'total_kg = 0', b: 5, at: 0},
	{t: 'while True:', b: 0, at: 0.05},
	{t: '    kg_text = input("How many kg? ")', b: 0, at: 0.6},
	{t: '    if kg_text == "":', b: 1, at: 0.46},
	{t: '        break', b: 1, at: 0.7},
	{t: '    try:', b: 4, at: 0.16},
	{t: '    kg = float(kg_text)', b: 2, at: 0.01, push: true},
	{t: '    price = float(input("Price per kg? "))', b: 2, at: 0.13, push: true},
	{t: '    except ValueError:', b: 4, at: 0.24},
	{t: '        print("Please type a number, like 2.5.', b: 4, at: 0.42},
	{t: '              Let\'s do that item again.")', b: 4, at: 0.52, cont: true, str: true},
	{t: '        continue', b: 4, at: 0.66},
	{t: '    amount = kg * price', b: 2, at: 0.2},
	{t: '    amounts.append(amount)', b: 3, at: 0.28},
	{t: '    total = total + amount', b: 2, at: 0.24},
	{t: '    total_kg = total_kg + kg', b: 5, at: 0},
	{t: '    print("Total so far:", round(total, 2))', b: 2, at: 0.29},
	{t: 'print("Number of items:", len(amounts))', b: 5, at: 0.04},
	{t: 'print("Total to pay:", round(total, 2))', b: 5, at: 0.12},
	{t: 'if total_kg > 0:', b: 5, at: 0.2},
	{t: '    print("Average price per kg:",', b: 5, at: 0.22},
	{t: '          round(total / total_kg, 2))', b: 5, at: 0.27, cont: true},
	{t: 'else:', b: 5, at: 0.3},
	{t: '    print("No kg entered, so there is no average price.")', b: 5, at: 0.32},
];
const idx = (t: string) => MARKET.findIndex((r) => r.t.trim().startsWith(t));

const Panel: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
	<div style={{position: 'absolute', left: 1158, top: 0, width: 542, height: 330, ...style}}>{children}</div>
);

/** A till: the total counts up and a slip shows what was added. */
export const RunningTotal: React.FC<{total: number; add?: string; addP?: number; width?: number}> = ({total, add, addP = 0, width = 542}) => (
	<div style={{position: 'relative', width, height: 136, background: '#2C3430', borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', boxSizing: 'border-box'}}>
		<div style={{color: 'white', fontSize: 40, fontWeight: 800}}>Total</div>
		<div style={{background: '#EAF2FB', borderRadius: 14, padding: '4px 22px', fontFamily: mono, fontWeight: 700, fontSize: 76, color: BLUE, minWidth: 210, textAlign: 'right'}}>{total === 0 ? '0' : total.toFixed(1)}</div>
		{add && addP > 0 && addP < 1 ? (
			<div style={{position: 'absolute', right: 60, top: interpolate(addP, [0, 1], [-70, 20]), background: YELLOW, borderRadius: 12, padding: '2px 18px', fontSize: 44, fontWeight: 800, color: BLUE, opacity: interpolate(addP, [0, 0.1, 0.8, 1], [0, 1, 1, 0])}}>+ {add}</div>
		) : null}
	</div>
);

export const MarketBuild: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const dur = beats[beat].dur;
	const at = (x: number) => x * dur;
	const big = beat < 2 ? 1 : beat === 2 ? 1 - tween(beatFrame, 0, 16) : 0;
	const size = interpolate(big, [0, 1], [33, 50]);
	const {lh, bar} = codeMetrics(size);
	const pushIn = beat > 4 ? 1 : beat === 4 ? tween(beatFrame, at(0.19), at(0.19) + 16) : 0;

	/* what is running now: row that lights up in the traced beats */
	const trace: [number, number][] =
		beat === 2
			? [[0.35, idx('kg = ')], [0.42, idx('price')], [0.5, idx('amount = ')], [0.57, idx('total = total')], [0.6, idx('print("Total so')], [0.63, idx('kg = ')], [0.68, idx('price')], [0.73, idx('amount = ')], [0.8, idx('total = total')], [0.85, idx('print("Total so')]]
			: beat === 3
				? [[0.29, idx('amounts.append')]]
				: beat === 4
					? [[0.2, idx('kg = ')], [0.32, idx('except')], [0.45, idx('print("Please')], [0.7, idx('continue')], [0.8, idx('while')]]
					: beat === 5
						? [[0.38, idx('print("Average')], [0.63, idx('if total_kg')], [0.82, idx('else')]]
						: beat === 1
							? [[0.24, idx('kg_text = ')], [0.48, idx('if kg_text')], [0.71, idx('break')]]
							: [];
	const rows: CodeRow[] = MARKET.map((r) => {
		const f = beatFrame - at(r.at);
		const isNew = r.b === beat;
		const there = r.b < beat;
		const len = r.t.trim().length;
		const pre = r.t.length - len;
		const quick = beat === 5 && r.at === 0;
		const grow = there ? 1 : isNew ? (quick ? 1 : tween(f, 0, 8)) : 0;
		const chars = pre + interpolate(f, [6, 6 + Math.min(30, len * 1.1)], [0, len], clamp);
		return {
			t: r.t, cont: r.cont, str: r.str, grow,
			typed: there || quick ? 1 : isNew ? chars / r.t.length : 0,
			dx: r.push ? 4 * pushIn : 0,
			glow: isNew && !trace.length ? 0.6 * appear(f, 6) : quick ? interpolate(f, [0, 60, 90], [1, 1, 0], clamp) : 0,
		};
	});
	const stepNow = trace.filter(([x]) => beatFrame >= at(x));
	const last = stepNow[stepNow.length - 1];
	const before = stepNow[stepNow.length - 2];
	const current = last ? interpolate(tween(beatFrame, at(last[0]), at(last[0]) + 8), [0, 1], [(before ?? last)[1], last[1]]) : null;
	const tone = beat === 4 && last && last[0] === 0.2 && beatFrame > at(0.26) ? 'bad' : 'now';

	/* scroll so the newest rows are in view */
	const seen = rows.reduce((n, r) => n + (r.grow ?? 1), 0);
	const visible = Math.floor((630 - bar - 8) / lh);
	const scroll =
		beat === 4
			? 3 * (tween(beatFrame, at(0.02), at(0.02) + 16) - tween(beatFrame, at(0.76), at(0.76) + 14))
			: beat === 5
				? Math.max(0, seen - visible) * tween(beatFrame, 0, 14)
				: 0;

	const fenceP = beat === 0 ? tween(beatFrame, at(0.62), at(0.8)) : beat === 1 ? 1 : 0;

	/* right side */
	const right = (() => {
		if (beat === 0) {
			const n = Math.floor(beatFrame / 80);
			const ans = ['2.5', '3', '1.5', '4'];
			const shell: ShellRow[] = Array.from({length: Math.min(4, n + 1)}).map((_, i) => ({t: 'How many kg? ', input: ans[i], typed: tween(beatFrame, i * 80 + 40, i * 80 + 52)}));
			return (
				<>
					<Panel><LoopRing turn={beatFrame / 80} door={0} exit={0} label={'on and on,\nlike forever'} /></Panel>
					<ShellPanel rows={shell} width={542} height={280} size={42} style={{position: 'absolute', left: 1158, top: 350}} />
				</>
			);
		}
		if (beat === 1) {
			const enter = at(0.27);
			const stop = Math.ceil(at(0.68) / 80 - 0.25) + 0.25;
			const turn = Math.min(beatFrame / 80, stop);
			const exit = tween(beatFrame, stop * 80, stop * 80 + 26);
			const press = interpolate(beatFrame, [enter, enter + 5, enter + 14], [0, 1, 0], clamp);
			return (
				<>
					<Panel><LoopRing turn={turn} door={appear(beatFrame, at(0.46))} exit={exit} label={'How many\nkg?'} /></Panel>
					<ShellPanel rows={[{t: 'How many kg? ', input: '2.5'}, {t: 'How many kg? ', input: '3'}, {t: 'How many kg? '}]} caret={beatFrame < enter + 4 && Math.floor(beatFrame / 9) % 2 === 0} width={542} height={280} size={42} style={{position: 'absolute', left: 1158, top: 350}} />
					<div style={{position: 'absolute', left: 1500, top: 538, transform: `translateY(${press * 8}px) scale(${pop(beatFrame, fps, at(0.2))})`, background: 'white', border: `4px solid ${topic.accent}`, borderBottomWidth: 12 - press * 8, borderRadius: 16, fontSize: 38, fontWeight: 800, padding: '4px 20px'}}>Enter ⏎</div>
				</>
			);
		}
		if (beat === 2) {
			const second = beatFrame >= at(0.63);
			const o = second ? 0.63 : 0.35;
			const v = second ? {kg: '3.0', price: '80.0', amount: '240.0'} : {kg: '2.5', price: '120.0', amount: '300.0'};
			const t1 = tween(beatFrame, at(0.57), at(0.57) + 16);
			const t2 = tween(beatFrame, at(0.8), at(0.8) + 16);
			const pAt = second ? 0.68 : 0.42;
			const aAt = second ? 0.73 : 0.5;
			const run = beatFrame >= at(0.33);
			const tins: Tin[] = [
				{name: 'kg', value: beatFrame >= at(o) + 6 ? v.kg : second ? '2.5' : ' ', age: beatFrame - at(o) - 6, show: appear(beatFrame, 10)},
				{name: 'price', value: beatFrame >= at(pAt) + 6 ? v.price : second ? '120.0' : ' ', age: beatFrame - at(pAt) - 6, show: appear(beatFrame, at(0.14))},
				{name: 'amount', value: beatFrame >= at(aAt) + 6 ? v.amount : second ? '300.0' : ' ', age: beatFrame - at(aAt) - 6, show: appear(beatFrame, at(0.2))},
			];
			const shell: ShellRow[] = run
				? [
						{t: 'How many kg? ', input: '2.5'},
						{t: 'Price per kg? ', input: '120', show: appear(beatFrame, at(0.42), 5)},
						{t: 'Total so far: 300.0', kind: 'good' as const, show: appear(beatFrame, at(0.6), 5)},
						{t: 'How many kg? ', input: '3', show: appear(beatFrame, at(0.63), 5)},
						{t: 'Price per kg? ', input: '80', show: appear(beatFrame, at(0.68), 5)},
						{t: 'Total so far: 540.0', kind: 'good' as const, show: appear(beatFrame, at(0.85), 5)},
					].filter((r) => r.show === undefined || r.show > 0)
				: [];
			return (
				<>
					<Panel>
						<Values tins={tins} style={{flexWrap: 'nowrap', gap: 14}} />
						<div style={{marginTop: 18, opacity: appear(beatFrame, at(0.24))}}>
							<RunningTotal total={300 * t1 + 240 * t2} add={second ? '240.0' : '300.0'} addP={second ? interpolate(beatFrame, [at(0.75), at(0.8) + 10], [0, 1], clamp) : interpolate(beatFrame, [at(0.52), at(0.57) + 10], [0, 1], clamp)} />
						</div>
					</Panel>
					<ShellPanel rows={shell} width={542} height={332} size={34} style={{position: 'absolute', left: 1158, top: 298}} />
				</>
			);
		}
		if (beat === 3) {
			const vals = ['300.0', '240.0', '300.0'];
			const when = [0.3, 0.42, 0.54];
			const n = when.filter((w) => beatFrame >= at(w) + 14).length;
			const lenA = appear(beatFrame, at(0.7));
			return (
				<div style={{position: 'absolute', left: 1158, top: 0, width: 542, height: 630}}>
					<div style={{fontFamily: mono, fontSize: 46, fontWeight: 700}}>amounts</div>
					<div style={{position: 'relative', height: 220, marginTop: 14, background: topic.soft, border: `5px solid ${topic.accent}`, borderRadius: 24, transform: `scale(${pop(beatFrame, fps, at(0.04))})`}}>
						<div style={{position: 'absolute', left: 14, right: 14, bottom: 22, height: 12, borderRadius: 6, background: WOOD}} />
						{vals.map((v, i) => {
							const p = spring({frame: beatFrame - at(when[i]), fps, config: {damping: 15, stiffness: 100}});
							if (p <= 0) return <div key={i} style={{position: 'absolute', left: 22 + i * 170, top: 66, width: 148, height: 112, boxSizing: 'border-box', border: `4px dashed ${topic.accent}`, borderRadius: 18, opacity: 0.35}} />;
							return (
								<div key={i} style={{position: 'absolute', left: interpolate(p, [0, 1], [-420, 22 + i * 170]), top: 62 + Math.sin(Math.min(1, p) * Math.PI) * 90, width: 148}}>
									<div style={{height: 14, margin: '0 10px', borderRadius: 7, background: topic.accent}} />
									<div style={{height: 104, boxSizing: 'border-box', background: 'white', border: `5px solid ${topic.accent}`, borderRadius: '10px 10px 24px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 46, fontWeight: 700, color: BLUE}}>{v}</div>
								</div>
							);
						})}
					</div>
					<div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 24, opacity: lenA}}>
						<div style={{fontFamily: mono, fontSize: 52, fontWeight: 700}}>len(amounts) →</div>
						<div style={{fontSize: 110, lineHeight: 1, fontWeight: 800, color: BLUE, transform: `scale(${pop(beatFrame, fps, at(0.74))})`}}>{n}</div>
					</div>
					<div style={{position: 'absolute', left: 0, bottom: 0}}>
						<RunningTotal total={540 + 300 * tween(beatFrame, at(0.58), at(0.58) + 14)} add="300.0" addP={interpolate(beatFrame, [at(0.54), at(0.6) + 6], [0, 1], clamp)} />
					</div>
				</div>
			);
		}
		if (beat === 4) {
			// the paper slip "two" falls and a net catches it
			const fall = interpolate(beatFrame, [at(0.08), at(0.26)], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
			const sag = beatFrame > at(0.26) ? Math.exp(-(beatFrame - at(0.26)) / 16) * Math.cos((beatFrame - at(0.26)) / 4) : 0;
			const caught = beatFrame >= at(0.26);
			const depth = 26 + 34 * sag * (caught ? 1 : 0);
			const slipY = caught ? 168 + depth * 0.55 : interpolate(fall, [0, 1], [-10, 184]);
			const net = appear(beatFrame, at(0.18));
			const back = appear(beatFrame, at(0.7));
			const shell: ShellRow[] = [{t: 'How many kg? ', input: 'two', typed: tween(beatFrame, 6, at(0.07) + 8)}];
			if (beatFrame > at(0.46)) shell.push({t: "Please type a number, like 2.5. Let's do that item again.", kind: 'good', show: appear(beatFrame, at(0.46))});
			if (back > 0) shell.push({t: 'How many kg? ', show: back});
			return (
				<>
					<Panel>
						<div style={{position: 'absolute', left: 201, top: slipY, width: 140, height: 74, background: '#FFFBEF', border: `4px solid ${colors.line}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 46, fontWeight: 700, color: STRING, transform: `rotate(${caught ? -4 : fall * -16}deg)`}}>"two"</div>
						<svg width={542} height={330} style={{position: 'absolute', overflow: 'visible', opacity: net}}>
							{[60, 482].map((x) => <rect key={x} x={x - 9} y={210} width={18} height={118} rx={6} fill={WOOD} />)}
							{[0, 1, 2].map((k) => <path key={k} d={`M 60 ${222 + k * 16} Q 271 ${222 + k * 16 + depth * 2.4} 482 ${222 + k * 16}`} fill="none" stroke={topic.accent} strokeWidth={5} />)}
							{Array.from({length: 13}).map((_, k) => {
								const u = (k + 1) / 14;
								const y = 222 + 2 * u * (1 - u) * depth * 2.4;
								return <line key={k} x1={60 + u * 422} x2={60 + u * 422} y1={y} y2={y + 32} stroke={topic.accent} strokeWidth={4} />;
							})}
						</svg>
						<div style={{position: 'absolute', left: 0, top: 14, fontFamily: mono, fontSize: 38, fontWeight: 700, opacity: appear(beatFrame, at(0.05))}}>float( )</div>
						<div style={{position: 'absolute', right: 0, top: 14, fontSize: 40, fontWeight: 800, color: colors.bad, opacity: appear(beatFrame, at(0.27))}}>ValueError</div>
						<div style={{position: 'absolute', right: 0, top: 66, fontSize: 40, fontWeight: 800, color: colors.good, opacity: appear(beatFrame, at(0.33))}}>caught!</div>
					</Panel>
					<ShellPanel rows={shell} width={542} height={296} title="Output" size={32} caret={back > 0 && Math.floor(beatFrame / 9) % 2 === 0} style={{position: 'absolute', left: 1158, top: 334}} />
					<div style={{position: 'absolute', right: 16, bottom: 14, background: colors.good, color: 'white', fontSize: 40, fontWeight: 800, borderRadius: 16, padding: '4px 20px', transform: `scale(${pop(beatFrame, fps, at(0.9))}) rotate(-3deg)`}}>No crash ✓</div>
				</>
			);
		}
		const shell: ShellRow[] = [
			{t: 'How many kg? ', kind: 'out' as const},
			{t: 'Number of items: 3', show: appear(beatFrame, at(0.07), 6)},
			{t: 'Total to pay: 840.0', show: appear(beatFrame, at(0.15), 6)},
			{t: 'Average price per kg: 120.0', kind: 'good' as const, show: appear(beatFrame, at(0.24), 6)},
		].filter((r) => r.show === undefined || r.show > 0);
		const sums: [string, string, number][] = [['300 + 240 + 300', '840', 0.31], ['2.5 + 3 + 1.5', '7', 0.39], ['840 ÷ 7', '120', 0.47]];
		const zero = tween(beatFrame, at(0.78), at(0.78) + 12);
		return (
			<>
				<ShellPanel rows={shell} width={542} height={268} size={32} style={{position: 'absolute', left: 1158, top: 0}} />
				<div style={{position: 'absolute', left: 1158, top: 288, width: 542, height: 342, background: 'white', border: `5px solid ${colors.good}`, borderRadius: 24, boxSizing: 'border-box', padding: '16px 28px', opacity: appear(beatFrame, at(0.29)) * (1 - zero)}}>
					<div style={{fontSize: 38, fontWeight: 800, color: colors.good}}>Check by hand</div>
					{sums.map(([l, r, w]) => (
						<div key={l} style={{fontSize: 48, fontWeight: 700, marginTop: 14, display: 'flex', justifyContent: 'space-between', opacity: appear(beatFrame, at(w))}}>
							<span>{l}</span>
							<span style={{color: BLUE, fontWeight: 800}}>= {r}</span>
						</div>
					))}
				</div>
				<div style={{position: 'absolute', left: 1158, top: 288, width: 542, height: 342, background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 24, boxSizing: 'border-box', padding: '16px 28px', opacity: zero}}>
					<div style={{fontSize: 40, fontWeight: 800, color: topic.accent}}>No items?</div>
					<div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 12}}>
						<TinJar name="total_kg" value="0" />
						<div style={{fontSize: 60, fontWeight: 800, color: BLUE}}>0 ÷ 0 <span style={{color: colors.bad}}>✗</span></div>
					</div>
					<div style={{fontSize: 42, fontWeight: 800, marginTop: 20, color: colors.good, opacity: appear(beatFrame, at(0.86))}}>So check first: &gt; 0 ?</div>
				</div>
			</>
		);
	})();

	return (
		<div style={{position: 'relative', width: 1700, height: 630, margin: '0 auto', fontFamily: font}}>
			<CodeView
				rows={rows}
				width={1136}
				height={630}
				size={size}
				title="market2.py"
				current={current}
				currentRows={last && MARKET[last[1] + 1]?.cont ? 2 : 1}
				tone={tone}
				scroll={scroll}
				fences={fenceP > 0 ? [{from: idx('kg_text = '), to: idx('kg_text = ') + (beat === 1 ? 2 : 0), indent: 4, p: fenceP, width: 32}] : []}
			/>
			{right}
		</div>
	);
};

export const visuals = {CodeTrace, MarketBuild, BasketReceipt, LoopDoor};
