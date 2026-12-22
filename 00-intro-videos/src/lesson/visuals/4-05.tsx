import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-05.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, kf} from './1-13';
import {quizReveal} from './2-01';
import {DbIcon} from './3-15';

/*
 * Lesson 4.5 "Finding text", plus the SQL toolkit shared by 4.5-4.8 (free for
 * any lesson to import):
 *
 *   sceneCue / hookCue  frame at which a SPOKEN phrase is heard
 *   SqlEditor           white SQL editor; lines type out, words are coloured
 *   DbTable             table whose rows can glow, dim, move; cells can change
 *   NameCard, trace     a name on a card, letter by letter; = / LIKE matching
 *   Tag, Tick, At       small label, round tick or cross, absolute box
 */

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const GREEN_SOFT = '#E3F3EA';
export const RED_SOFT = '#FBE4E0';
export const YELLOW = '#FCE9A8';
export const BROWN = '#7A4A21';

/* ---------------- cues ---------------- */

type LessonLike = {scenes: {kind: string; narration?: string; reveal?: string; visual?: string; beats?: {narration: string}[]}[]};
const spoken = (s: string) => s.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1');
const weight = (s: string) => [...s].reduce((n, ch) => n + 1 + ('.?!:'.includes(ch) ? 5 : ch === ',' ? 3 : 0), 0);
const at = (raw: string, phrase: string, end: boolean) => {
	const text = spoken(raw);
	const i = text.indexOf(phrase);
	if (i < 0) {
		console.error(`CUE MISS "${phrase}"`);
		return 0.5;
	}
	return weight(text.slice(0, i + (end ? phrase.length : 0))) / weight(text);
};
type Beats = {from: number; dur: number}[];
/** sceneCue(lesson, "4-05/X")(beats, beat)("phrase", end?) → beat frame. */
export const sceneCue = (l: unknown, visual: string) => (beats: Beats, beat: number) => {
	const text = (l as LessonLike).scenes.find((s) => s.visual === visual)?.beats?.[beat]?.narration ?? '';
	return (phrase: string, end = false) => 6 + at(text, phrase, end) * Math.max(60, beats[beat].dur - 18);
};
export const hookCue = (l: unknown) => (beats: Beats) => {
	const text = (l as LessonLike).scenes[0].narration ?? '';
	return (phrase: string, end = false) => 20 + at(text, phrase, end) * Math.max(60, beats[0].dur - 65);
};
/** Frame of the answer inside this lesson's quiz picture. */
export const quizAnswer = (l: unknown, dur: number) => {
	const q = (l as LessonLike).scenes.find((s) => s.kind === 'quiz')!;
	const a = weight(spoken(q.narration ?? ''));
	const b = weight(spoken(q.reveal ?? ''));
	return quizReveal(dur, b / (a + b));
};

/* ---------------- small parts ---------------- */

export const Canvas: React.FC<{w?: number; h?: number; children: React.ReactNode}> = ({w = 1700, h = 640, children}) => (
	<div style={{position: 'relative', width: w, height: h, margin: '0 auto'}}>{children}</div>
);

export const At: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; s?: number; r?: number; z?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({x, y, w, h, o = 1, s = 1, r = 0, z, style, children}) =>
	o <= 0.001 ? null : (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: s !== 1 || r ? `scale(${s}) rotate(${r}deg)` : undefined, zIndex: z, boxSizing: 'border-box', ...style}}>{children}</div>
	);

export const Tag: React.FC<{children: React.ReactNode; bg?: string; color?: string; size?: number; border?: string; ff?: string}> = ({children, bg = 'white', color = colors.ink, size = 40, border, ff}) => (
	<span style={{display: 'inline-block', background: bg, color, fontSize: size, fontWeight: 800, padding: '8px 24px', borderRadius: 18, border: border ? `4px solid ${border}` : undefined, whiteSpace: 'nowrap', fontFamily: ff, lineHeight: 1.25}}>{children}</span>
);

export const Tick: React.FC<{ok: boolean; size?: number; s?: number}> = ({ok, size = 60, s = 1}) => (
	<svg width={size} height={size} viewBox="0 0 60 60" style={{transform: `scale(${s})`, display: 'block'}}>
		<circle cx={30} cy={30} r={29} fill={ok ? colors.good : colors.bad} />
		<path d={ok ? 'M16 31 L26 41 L45 20' : 'M19 19 L41 41 M41 19 L19 41'} stroke="white" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

/* ---------------- SQL ---------------- */

const KW = '#7B3FA0';
const STR = '#0F766E';
/** Colours one piece of SQL: words purple, 'text' teal, numbers blue. */
export const sqlSpans = (t: string): React.ReactNode[] =>
	(t.match(/'[^']*'?|\b[A-Z]{2,}\b|\b\d+(?:\.\d+)?\b|[A-Za-z_][A-Za-z_0-9]*|[^A-Za-z0-9_']+|./g) ?? []).map((w, i) => {
		const c = w[0] === "'" ? STR : /^[A-Z]{2,}$/.test(w) ? KW : /^\d/.test(w) ? BLUE : colors.ink;
		return <span key={i} style={{color: c, fontWeight: c === colors.ink ? 500 : 700}}>{w}</span>;
	});

export type SqlLine = {t: string; /** 0..1 typed */ p?: number; /** highlight 0..1 */ hl?: number; hlColor?: string; o?: number};
export const SqlEditor: React.FC<{x: number; y: number; w: number; h?: number; lines: SqlLine[]; fs?: number; f: number; o?: number; border?: string; /** frame the query is run */ run?: number}> = ({x, y, w, h, lines, fs = 44, f, o = 1, border, run}) => {
	const topic = useTopic();
	const cur = lines.findIndex((l) => (l.p ?? 1) < 1);
	const ran = run !== undefined ? interpolate(f, [run, run + 6, run + 22], [0, 1, 0], clamp) : 0;
	return (
		<At x={x} y={y} w={w} h={h ?? lines.length * fs * 1.36 + 36} o={o} style={{background: 'white', borderRadius: 18, border: `4px solid ${border ?? topic.accent}`, boxShadow: `0 0 0 ${ran * 12}px #F2B70566, 0 8px 0 ${topic.soft}`, padding: '14px 28px', fontFamily: mono, fontSize: fs, lineHeight: 1.36, whiteSpace: 'pre'}}>
			{lines.map((l, i) => {
				const n = Math.round((l.p ?? 1) * l.t.length);
				return (
					<div key={i} style={{height: fs * 1.36, opacity: l.o ?? 1}}>
						<span style={{background: l.hl ? `color-mix(in srgb, ${l.hlColor ?? YELLOW} ${l.hl * 100}%, transparent)` : undefined, borderRadius: 8, padding: '2px 6px', margin: '0 -6px'}}>{sqlSpans(l.t.slice(0, n))}</span>
						{i === cur && Math.floor(f / 8) % 2 === 0 ? <span style={{display: 'inline-block', width: 5, height: fs * 0.95, background: colors.ink, verticalAlign: 'middle', marginLeft: 3}} /> : null}
					</div>
				);
			})}
		</At>
	);
};
/** Typing progress 0..1 from frame a to b. */
export const type01 = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(a + 1, b)], [0, 1], clamp);

/* ---------------- DbTable ---------------- */

export type Col = {name: string; w: number; num?: boolean};
export type CellFx = {v?: React.ReactNode; bg?: string; color?: string; s?: number};
export type RowFx = {glow?: number; bad?: number; dim?: number; dx?: number; dy?: number; o?: number; bg?: string};
export const DbTable: React.FC<{
	x: number;
	y: number;
	cols: Col[];
	rows: (string | number)[][];
	rowH?: number;
	fs?: number;
	title?: string;
	o?: number;
	row?: (i: number) => RowFx;
	cell?: (i: number, j: number) => CellFx | undefined;
	head?: string;
}> = ({x, y, cols, rows, rowH = 56, fs = 36, title, o = 1, row, cell, head}) => {
	const topic = useTopic();
	const w = cols.reduce((n, c) => n + c.w, 0);
	const td = (c: Col): React.CSSProperties => ({width: c.w, padding: '0 14px', boxSizing: 'border-box', textAlign: c.num ? 'right' : 'left', overflow: 'hidden', whiteSpace: 'pre', flexShrink: 0});
	return (
		<At x={x} y={y} w={w} o={o}>
			{title ? <div style={{fontSize: 34, fontWeight: 800, color: topic.accent, marginBottom: 6, lineHeight: 1.2}}>{title}</div> : null}
			<div style={{display: 'flex', height: rowH, background: head ?? topic.accent, color: 'white', fontSize: fs - 2, fontWeight: 800, alignItems: 'center', borderRadius: '14px 14px 0 0'}}>
				{cols.map((c) => <div key={c.name} style={td(c)}>{c.name}</div>)}
			</div>
			{rows.map((r, i) => {
				const fx = row?.(i) ?? {};
				const g = fx.glow ?? 0;
				const b = fx.bad ?? 0;
				return (
					<div key={i} style={{display: 'flex', height: rowH, alignItems: 'center', fontSize: fs, fontWeight: 600, borderBottom: `2px solid ${colors.line}`, boxSizing: 'border-box', background: b ? `color-mix(in srgb, ${RED_SOFT} ${b * 100}%, white)` : g ? `color-mix(in srgb, #BFE5CD ${g * 100}%, white)` : fx.bg ?? 'white', opacity: (fx.o ?? 1) * (1 - 0.6 * (fx.dim ?? 0)), transform: `translate(${fx.dx ?? 0}px, ${fx.dy ?? 0}px)`}}>
						{cols.map((c, j) => {
							const cf = cell?.(i, j) ?? {};
							return (
								<div key={j} style={{...td(c), height: '100%', lineHeight: `${rowH - 2}px`, background: cf.bg, color: cf.color ?? (typeof r[j] === 'number' ? BLUE : BROWN), fontWeight: typeof r[j] === 'number' ? 800 : 600}}>
									<span style={{display: 'inline-block', transform: cf.s ? `scale(${cf.s})` : undefined}}>{cf.v ?? r[j]}</span>
								</div>
							);
						})}
					</div>
				);
			})}
		</At>
	);
};

/* ---------------- class data ---------------- */

export type Member = {no: string; name: string; village: string; phone: string; joined: string};
export const MEMBERS: Member[] = [
	{no: 'M001', name: 'Amina Okello', village: 'Riverside', phone: '0700000101', joined: '2024-01-15'},
	{no: 'M002', name: 'John Banda', village: 'Hillside', phone: '0700000102', joined: '2024-01-15'},
	{no: 'M003', name: 'Grace Mwangi', village: 'Valley', phone: '0700000103', joined: '2024-02-03'},
	{no: 'M004', name: 'Peter Phiri', village: 'Riverside', phone: '0700000104', joined: '2024-03-10'},
	{no: 'M005', name: 'Mary Achieng', village: 'Hillside', phone: '0700000105', joined: '2024-03-10'},
	{no: 'M006', name: 'Joseph Tembo', village: 'Valley', phone: '0700000106', joined: '2024-05-21'},
	{no: 'M007', name: 'Esther Njeri', village: 'Riverside', phone: '0700000107', joined: '2024-06-02'},
	{no: 'M008', name: 'Samuel Mensah', village: 'Hillside', phone: '0700000108', joined: '2024-08-19'},
];
export type Pay = {id: number; no: string; on: string; amt: number; method: 'cash' | 'mobile money'};
const P = (id: number, no: string, on: string, amt: number, cash: boolean): Pay => ({id, no, on, amt, method: cash ? 'cash' : 'mobile money'});
export const PAYS: Pay[] = [
	P(1, 'M001', '2026-01-10', 500, true),
	P(2, 'M002', '2026-01-12', 500, false),
	P(3, 'M003', '2026-01-15', 300, true),
	P(4, 'M004', '2026-02-05', 500, false),
	P(5, 'M001', '2026-02-10', 500, true),
	P(6, 'M005', '2026-02-20', 200, true),
	P(7, 'M002', '2026-03-08', 500, false),
	P(8, 'M006', '2026-03-15', 400, false),
	P(9, 'M007', '2026-04-02', 300, true),
	P(10, 'M001', '2026-04-11', 500, false),
	P(11, 'M003', '2026-05-06', 300, true),
	P(12, 'M004', '2026-06-18', 1000, false),
	P(13, 'M007', '2026-07-01', 300, false),
	P(14, 'M005', '2026-08-09', 200, true),
	P(15, 'M002', '2026-09-14', 500, true),
];

/* ---------------- name cards and matching ---------------- */

const NAMES = ['John', 'JOHN', 'john ', 'Joan', 'Mary', 'josephine', 'Peter'];
type Kind = 'same' | 'any' | 'one' | 'bad' | 'none';
/** Compare a word with a pattern letter by letter. ci = ignore capitals; like = % and _ are special. */
export const trace = (word: string, pat: string, like: boolean, ci: boolean): {ok: boolean; kinds: Kind[]} => {
	const kinds: Kind[] = [...word].map(() => 'none');
	for (let i = 0; i <= word.length; i++) {
		const p = pat[i];
		const w = word[i];
		if (like && p === '%') {
			for (let k = i; k < word.length; k++) kinds[k] = 'any';
			return {ok: true, kinds};
		}
		if (p === undefined && w === undefined) return {ok: true, kinds};
		if (w === undefined) return {ok: false, kinds};
		const same = p !== undefined && ((like && p === '_') || (ci ? p.toLowerCase() === w.toLowerCase() : p === w));
		kinds[i] = !same ? 'bad' : like && p === '_' ? 'one' : 'same';
		if (!same) return {ok: false, kinds};
	}
	return {ok: true, kinds};
};
const KBG: Record<Kind, string> = {same: '#BFE5CD', any: '#FFD98A', one: '#FFD98A', bad: '#F3B7AE', none: 'transparent'};

export const Letters: React.FC<{word: string; fs: number; bg?: (i: number) => string; spaceBg?: string; color?: string}> = ({word, fs, bg, spaceBg, color = colors.ink}) => (
	<span style={{fontFamily: mono, fontSize: fs, fontWeight: 700, whiteSpace: 'pre', display: 'inline-flex', lineHeight: 1.2, color}}>
		{[...word].map((c, i) => (
			<span key={i} style={{background: c === ' ' ? spaceBg ?? bg?.(i) ?? 'transparent' : bg?.(i), width: fs * 0.56, textAlign: 'center', borderRadius: 6, outline: c === ' ' ? `4px dashed ${BROWN}` : undefined, outlineOffset: -3}}>{c}</span>
		))}
	</span>
);

export const NameCard: React.FC<{x: number; y: number; w?: number; h?: number; fs?: number; word: string; ok?: number; dim?: number; bg?: (i: number) => string; spaceBg?: string; s?: number; o?: number; mark?: boolean; z?: number}> = ({x, y, w = 230, h = 120, fs = 44, word, ok = 0, dim = 0, bg, spaceBg, s = 1, o = 1, mark, z}) => {
	const topic = useTopic();
	return (
		<At x={x} y={y} w={w} h={h} s={s} o={o * (1 - dim * 0.5)} z={z} style={{background: ok ? `color-mix(in srgb, ${GREEN_SOFT} ${ok * 100}%, white)` : 'white', border: `5px solid ${ok > 0.5 ? colors.good : dim > 0.5 ? colors.line : topic.accent}`, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: ok > 0.5 ? '0 0 26px rgba(46,139,87,0.5)' : '0 6px 0 rgba(0,0,0,0.08)'}}>
			<Letters word={word} fs={fs} bg={bg} spaceBg={spaceBg} />
			{mark && ok > 0.05 ? <div style={{position: 'absolute', right: -20, top: -24}}><Tick ok size={50} s={ok} /></div> : null}
		</At>
	);
};

type Search = {pat: string; like: boolean; ci: boolean; /** frame each card is checked, by name order */ times: number[]};
/** The seven cards; each is checked at its own time and glows green or dims. */
const SevenCards: React.FC<{f: number; x: number; y: number; w: number; per?: number; fs?: number; h?: number; search?: Search; spaceBg?: string; reset?: number}> = ({f, x, y, w, per = 7, fs = 42, h = 120, search, spaceBg}) => {
	const gap = 14;
	const cw = (w - gap * (per - 1)) / per;
	return (
		<>
			{NAMES.map((n, i) => {
				const row = Math.floor(i / per);
				const inRow = Math.min(per, NAMES.length - row * per);
				const x0 = x + (w - inRow * cw - (inRow - 1) * gap) / 2;
				const t = search ? trace(n, search.pat, search.like, search.ci) : null;
				const p = search ? appear(f, search.times[i], 10) : 0;
				return (
					<NameCard key={i} x={x0 + (i % per) * (cw + gap)} y={y + row * (h + 26)} w={cw} h={h} fs={fs} word={n} ok={t?.ok ? p : 0} dim={t && !t.ok ? p : 0} mark
						bg={(k) => (t && p > 0.3 ? KBG[t.kinds[k]] : 'transparent')} spaceBg={spaceBg} s={t?.ok ? 1 + 0.05 * Math.sin(p * Math.PI) : 1} />
				);
			})}
		</>
	);
};
const spread = (a: number, b: number, n = 7) => Array.from({length: n}, (_, i) => a + ((b - a) * i) / (n - 1));

const Found: React.FC<{f: number; at: number; names: string[]; x: number; y: number; w: number}> = ({f, at: t, names, x, y, w}) => (
	<At x={x} y={y} w={w} o={appear(f, t, 12)} style={{display: 'flex', gap: 24, alignItems: 'center', justifyContent: 'center', fontSize: 46, fontWeight: 800}}>
		<span style={{color: colors.muted}}>Result:</span>
		{names.length ? names.map((n) => <span key={n} style={{color: colors.good, background: GREEN_SOFT, borderRadius: 14, padding: '6px 20px'}}><Letters word={n} fs={50} color={colors.good} /></span>) : <span style={{color: colors.bad, background: RED_SOFT, borderRadius: 14, padding: '10px 26px'}}>nothing · 0 rows</span>}
	</At>
);

/* ---------------- hook ---------------- */

const NameCardsHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = hookCue(lesson)(beats);
	const t = [c('John.'), c('JOHN in'), c('john in small')];
	const tSpace = c('hidden space');
	const tYou = c('To you');
	const tPc = c('To the computer');
	const three = ['John', 'JOHN', 'john '];
	const rest = ['Joan', 'Mary', 'josephine', 'Peter'];
	const out = appear(f, tYou - 10, 14);
	const apart = appear(f, tPc, 16);
	return (
		<Canvas w={760} h={460}>
			{three.map((n, i) => {
				const p = appear(f, t[i], 10);
				const flash = i === 2 && f > tSpace ? 0.5 + 0.5 * Math.sin((f - tSpace) / 5) : 0;
				return <NameCard key={n} x={i * 258} y={30} w={236} h={130} fs={62} word={n} s={pop(f, fps, 6 + i * 4) * (1 + 0.1 * Math.sin(p * Math.PI))} bg={() => (p > 0.5 ? YELLOW : 'transparent')} spaceBg={i === 2 && f > tSpace && !apart ? `color-mix(in srgb, #F3B7AE ${flash * 100}%, white)` : undefined} />;
			})}
			{rest.map((n, i) => <NameCard key={n} x={[0, 165, 330, 595][i]} y={210} w={[150, 150, 250, 165][i]} h={96} fs={48} word={n} s={pop(f, fps, 20 + i * 4)} o={1 - out} dim={0.6} />)}
			<svg width={760} height={460} style={{position: 'absolute', inset: 0, opacity: out * (1 - apart)}}>
				{[118, 376, 634].map((x) => <path key={x} d={`M${x} 172 L${x + (380 - x) * out} ${172 + 90 * out}`} stroke={colors.good} strokeWidth={7} strokeLinecap="round" />)}
			</svg>
			<At x={250} y={250} w={260} o={out * (1 - apart)} style={{fontSize: 150, textAlign: 'center', lineHeight: 1.15}}>👨🏾</At>
			{[246, 504].map((x) => <At key={x} x={x - 27} y={60} w={54} h={70} o={apart} z={5} style={{fontSize: 56, fontWeight: 800, color: 'white', background: colors.bad, borderRadius: 16, textAlign: 'center', lineHeight: '68px'}}>≠</At>)}
			<At x={250} y={210} w={260} o={apart} style={{fontSize: 140, textAlign: 'center', lineHeight: 1.15}}>💻</At>
			{three.map((n, i) => <At key={n} x={i * 258} y={380} w={236} o={appear(f, tPc + 14 + i * 9)} style={{textAlign: 'center'}}><Tag bg={RED_SOFT} color={colors.bad} size={38}>word {i + 1}</Tag></At>)}
		</Canvas>
	);
};

/* ---------------- beat 1: equals ---------------- */

const EqualsSearch: Visual = ({beat, beatFrame: f, beats}) => {
	const c = sceneCue(lesson, '4-05/EqualsSearch')(beats, beat);
	const tCap = c('Capitals count');
	const tSp = c('spaces count');
	const t1 = c('Name equals John');
	const t1f = c('finds only');
	const t2 = c('Name equals john');
	const t2f = c('finds nothing');
	const tWhy = c('because');
	const second = f >= t2 - 4;
	const s: Search = second
		? {pat: 'john', like: false, ci: false, times: spread(t2 + 26, t2f + 6)}
		: {pat: 'John', like: false, ci: false, times: spread(t1 + 18, t1f + 14)};
	const demo = 1 - appear(f, t1 - 10, 10);
	const flash = f > tWhy ? 0.35 + 0.65 * Math.abs(Math.sin((f - tWhy) / 8)) : 0;
	return (
		<Canvas>
			<SqlEditor x={70} y={10} w={1560} fs={52} f={f} run={second ? t2 + 24 : t1 + 16}
				lines={[{t: second ? "SELECT name FROM visitors WHERE name = 'john';" : "SELECT name FROM visitors WHERE name = 'John';", p: second ? 1 : type01(f, 6, tCap + 14), hl: second ? 1 - appear(f, t2 + 30, 20) : 0}]} />
			<SevenCards f={f} x={0} y={210} w={1700} search={s} spaceBg={flash ? `color-mix(in srgb, ${colors.bad} ${flash * 100}%, white)` : undefined} />
			<At x={250} y={430} w={560} o={appear(f, tCap) * demo} style={{textAlign: 'center', fontSize: 110, fontWeight: 800, fontFamily: mono}}>
				J <span style={{color: colors.bad}}>≠</span> j
			</At>
			<At x={850} y={430} w={640} o={appear(f, tSp) * demo} style={{display: 'flex', justifyContent: 'center', gap: 34, alignItems: 'center', height: 132}}>
				<Letters word="john" fs={96} />
				<span style={{color: colors.bad, fontSize: 96, fontWeight: 800}}>≠</span>
				<Letters word="john " fs={96} spaceBg="#F3B7AE" />
			</At>
			{!second ? <Found f={f} at={t1f + 22} names={['John']} x={0} y={430} w={1700} /> : <Found f={f} at={t2f + 12} names={[]} x={0} y={410} w={1700} />}
			<At x={0} y={525} w={1700} o={appear(f, tWhy)} style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30, fontSize: 46, fontWeight: 800}}>
				<Letters word="john" fs={72} bg={() => '#BFE5CD'} /> <span style={{color: colors.bad}}>≠</span> <Letters word="john " fs={72} bg={() => '#BFE5CD'} spaceBg={`color-mix(in srgb, ${colors.bad} ${flash * 100}%, white)`} />
				<span style={{color: colors.bad}}>a hidden space</span>
			</At>
		</Canvas>
	);
};

/* ---------------- beats 2 and 3: % and _ ---------------- */

const Big: React.FC<{ch: string; x: number; y: number; w?: number; bg?: string; border?: string; s?: number; o?: number; color?: string; dash?: boolean}> = ({ch, x, y, w = 110, bg = 'white', border = colors.line, s = 1, o = 1, color = colors.ink, dash}) => (
	<At x={x} y={y} w={w} h={120} s={s} o={o} style={{background: bg, border: `5px ${dash ? 'dashed' : 'solid'} ${border}`, borderRadius: 18, fontFamily: mono, fontWeight: 700, fontSize: 90, lineHeight: '106px', textAlign: 'center', color, overflow: 'hidden', whiteSpace: 'pre'}}>{ch}</At>
);

const Wildcards: Visual = ({beat, beatFrame: f, beats}) => {
	const c = sceneCue(lesson, '4-05/Wildcards')(beats, beat);
	const ORANGE = '#D98E04';
	if (beat === 0) {
		const tPct = c('The percent sign');
		const tAny = c('any letters,');
		const tNum = c('any number of them');
		const tNone = c('even none');
		const tSo = c('So J O');
		const tStart = c('starts with');
		const words = ['josephine', 'john ', 'jo'];
		const ts = [tAny, tNum, tNone];
		const X = 560;
		const CW = 100;
		return (
			<Canvas>
				<SqlEditor x={70} y={0} w={1560} fs={52} f={f} lines={[{t: "SELECT name FROM visitors WHERE name LIKE 'jo%';", p: type01(f, 4, tPct - 6), hl: appear(f, tSo) }]} />
				{words.map((w, i) => {
					const y = 165 + i * 160;
					const show = appear(f, tPct - 14 + i * 5);
					const g = kf(f, [[ts[i], 0], [ts[i] + 26, 1]]);
					const n = w.length - 2;
					const hit = appear(f, tStart + i * 7, 10);
					return (
						<React.Fragment key={w}>
							{[...w].map((ch, k) => <Big key={k} ch={ch} x={X + k * CW} y={y} w={CW - 6} o={show} border={k < 2 ? colors.good : colors.line} bg={k < 2 ? `color-mix(in srgb, #BFE5CD ${hit * 100}%, white)` : 'white'} dash={ch === ' '} />)}
							{/* the stretchy % box */}
							<At x={X + 2 * CW - 8} y={y - 10} w={Math.max(26, 26 + g * (n * CW - 16))} h={140} o={appear(f, tPct)} z={4} style={{border: `9px solid ${ORANGE}`, background: 'rgba(255,200,80,0.35)', borderRadius: 24}} />
							<At x={0} y={y + 26} w={510} o={g} style={{textAlign: 'right', fontSize: 46, fontWeight: 800, color: ORANGE}}>{n ? `% = ${n} letters` : '% = no letters'}</At>
							<At x={X + w.length * CW + 40} y={y + 30} o={hit}><Tick ok size={60} s={hit} /></At>
						</React.Fragment>
					);
				})}
			</Canvas>
		);
	}
	const tU = c('exactly one letter');
	const tPat = c('J, underscore');
	const tM = c('matches John');
	const tJ = c('J, one letter');
	const tOne = c('one letter, then');
	const tHN = c('then H N');
	const pat = [...'J_hn'];
	const word = [...'John'];
	const X = 590;
	const hit = [tJ, tOne, tHN, tHN + 10].map((t) => appear(f, t, 10));
	const drop = appear(f, tM, 14);
	const pulse = f > tU && f < tJ ? 1 + 0.06 * Math.sin((f - tU) / 5) : 1;
	return (
		<Canvas>
			<SqlEditor x={70} y={0} w={1560} fs={52} f={f} lines={[{t: "SELECT name FROM visitors WHERE name LIKE 'J_hn';", p: type01(f, 0, 40)}]} />
			<At x={250} y={200} w={300} style={{textAlign: 'right', fontSize: 46, fontWeight: 800, color: colors.muted}}>pattern</At>
			<At x={250} y={455} w={300} o={drop} style={{textAlign: 'right', fontSize: 46, fontWeight: 800, color: colors.muted}}>name</At>
			{pat.map((ch, i) => {
				const slot = i === 1;
				return <Big key={i} ch={ch} x={X + i * 140} y={170} w={124} s={slot ? pulse : 1} o={slot ? 1 : appear(f, tPat - 6 + (i ? i * 4 + 6 : 0))} dash={slot} border={slot ? ORANGE : hit[i] > 0.5 ? colors.good : colors.line} bg={slot ? 'rgba(255,200,80,0.45)' : `color-mix(in srgb, #BFE5CD ${hit[i] * 100}%, white)`} color={slot ? ORANGE : colors.ink} />;
			})}
			{word.map((ch, i) => <Big key={i} ch={ch} x={X + i * 140} y={425 - (1 - drop) * 40} w={124} o={drop} border={hit[i] > 0.5 ? (i === 1 ? ORANGE : colors.good) : colors.line} bg={`color-mix(in srgb, ${i === 1 ? '#FFD98A' : '#BFE5CD'} ${hit[i] * 100}%, white)`} />)}
			<svg width={1700} height={640} style={{position: 'absolute', inset: 0}}>
				{hit.map((h, i) => <line key={i} x1={X + i * 140 + 62} y1={300} x2={X + i * 140 + 62} y2={300 + 118 * h} stroke={i === 1 ? ORANGE : colors.good} strokeWidth={9} strokeLinecap="round" opacity={h} />)}
			</svg>
			<At x={1190} y={205} o={appear(f, tU)}><Tag border={ORANGE} color={ORANGE} size={42}>_ = one letter</Tag></At>
			<At x={1200} y={440} o={appear(f, tHN + 18)}><Tick ok size={90} s={pop(f, 30, tHN + 18)} /></At>
		</Canvas>
	);
};

/* ---------------- beats 4 and 5: SQLite and PostgreSQL ---------------- */

const DbHead: React.FC<{x: number; y: number; name: string; sub: string; color: string; o?: number}> = ({x, y, name, sub, color, o}) => (
	<At x={x} y={y} o={o} style={{display: 'flex', gap: 20, alignItems: 'center'}}>
		<DbIcon size={70} color={color} />
		<span style={{fontSize: 52, fontWeight: 800, color}}>{name}</span>
		<span style={{fontSize: 36, fontWeight: 600, color: colors.muted}}>{sub}</span>
	</At>
);
const LITE = '#2F7F79';
const PG = '#34618F';

const TwoDatabases: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = sceneCue(lesson, '4-05/TwoDatabases')(beats, beat);
	if (beat === 0) {
		const tLite = c('In SQLite');
		const tIgn = c('ignores capitals');
		const tSo = c('So LIKE');
		const at = [c('John, JOHN'), c('JOHN, john'), c('john with'), c('Joan and'), c('josephine') - 24, c('josephine'), c('josephine') + 10];
		return (
			<Canvas>
				<DbHead x={0} y={0} name="SQLite" sub="the database in DB Browser" color={LITE} o={appear(f, Math.min(tLite, 40))} />
				<SqlEditor x={70} y={110} w={1560} fs={52} f={f} border={LITE} run={tSo + 20} lines={[{t: "SELECT name FROM visitors WHERE name LIKE 'jo%';", p: type01(f, 10, tIgn - 4), hl: appear(f, tSo) * (1 - appear(f, tSo + 40))}]} />
				<SevenCards f={f} x={0} y={285} w={1700} h={130} search={{pat: 'jo%', like: true, ci: true, times: at}} />
				<At x={0} y={480} w={1700} o={appear(f, tIgn)} style={{display: 'flex', gap: 80, justifyContent: 'center', fontFamily: mono, fontSize: 92, fontWeight: 700}}>
					{[['J', 'j'], ['O', 'o'], ['A', 'a'], ['Z', 'z']].map(([a, b], i) => <span key={a} style={{transform: `scale(${pop(f, fps, tIgn + i * 7)})`}}>{a} <span style={{color: colors.good}}>=</span> {b}</span>)}
				</At>
			</Canvas>
		);
	}
	const tChk = c('LIKE checks');
	const tSame = c('The same search');
	const tJ = c('john with');
	const tJo = c('josephine');
	const tUse = c('To ignore');
	const tI = c('eye like');
	const tFor = c('I for insensitive');
	const tBut = c('But SQLite');
	const tErr = c('It gives an error');
	const right2 = f >= tI - 4;
	const left2 = f >= tBut;
	const W = 830;
	const colIn = appear(f, 0, 14);
	const j = spread(tSame + 12, tJ);
	const rTimes = right2 ? spread(tI + 18, tI + 50) : [j[0], j[1], tJ, tJ + 14, tJ + 20, tJo, tJo + 8];
	return (
		<Canvas>
			<At x={W + 18} y={0} w={4} h={630} style={{background: colors.line, borderRadius: 2}} />
			<At x={0} y={0} w={W} h={640} o={left2 ? 1 : 0.5}>
				<DbHead x={0} y={0} name="SQLite" sub="" color={LITE} />
				<SqlEditor x={0} y={95} w={W} fs={50} f={f} border={LITE} run={left2 ? tErr - 10 : undefined} lines={[{t: left2 ? "WHERE name ILIKE 'jo%';" : "WHERE name LIKE 'jo%';", p: left2 ? type01(f, tBut, tBut + 34) : 1}]} />
				<SevenCards f={f} x={0} y={240} w={W - 14} per={4} fs={36} h={105} search={left2 ? undefined : {pat: 'jo%', like: true, ci: true, times: spread(-20, -10)}} />
				<At x={0} y={515} w={W} h={96} o={appear(f, tErr, 8)} s={0.9 + 0.1 * pop(f, fps, tErr)} style={{background: RED_SOFT, border: `5px solid ${colors.bad}`, borderRadius: 18, display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px'}}>
					<Tick ok={false} size={54} />
					<span style={{fontFamily: mono, fontSize: 44, fontWeight: 700, color: colors.bad}}>near "ILIKE": syntax error</span>
				</At>
			</At>
			<At x={870} y={0} w={W} h={640} o={colIn}>
				<DbHead x={0} y={0} name="PostgreSQL" sub="big, shared" color={PG} />
				<SqlEditor x={0} y={95} w={W} fs={50} f={f} border={PG} run={right2 ? tI + 16 : tSame + 10} lines={[{t: right2 ? "WHERE name ILIKE 'jo%';" : "WHERE name LIKE 'jo%';", hl: right2 ? 1 - appear(f, tI + 20, 20) : 0}]} />
				<SevenCards f={f} x={0} y={240} w={W - 14} per={4} fs={36} h={105} search={{pat: 'jo%', like: true, ci: right2, times: rTimes}} />
				<At x={0} y={520} w={W} o={appear(f, tChk) * (1 - appear(f, tUse - 6, 8))} style={{textAlign: 'center', fontSize: 62, fontWeight: 800}}>
					<span style={{fontFamily: mono}}>J <span style={{color: colors.bad}}>≠</span> j</span> <span style={{fontSize: 44, color: colors.bad}}>capitals count</span>
				</At>
				<At x={0} y={520} w={W} o={appear(f, tFor)} style={{textAlign: 'center', fontSize: 50, fontWeight: 800}}>
					<span style={{color: 'white', background: PG, borderRadius: 12, padding: '4px 18px', fontFamily: mono}}>I</span> = insensitive: <span style={{fontFamily: mono}}>J <span style={{color: colors.good}}>=</span> j</span>
				</At>
			</At>
		</Canvas>
	);
};

/* ---------------- beat 6: TRIM and LOWER ---------------- */

const TrimLower: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const {fps} = useVideoConfig();
	const c = sceneCue(lesson, '4-05/TrimLower')(beats, beat);
	const tT = c('TRIM cuts');
	const tL = c('LOWER makes');
	const tC = c('Then compare');
	const tAll = c('LOWER of TRIM');
	const tF = c('finds all three');
	const tTest = c('Test with');
	const words = ['John', 'JOHN', 'john '];
	const station = (x: number, name: string, emoji: React.ReactNode, t: number) => {
		const on = f > t - 8 && f < t + 60;
		return (
			<At x={x} y={150} w={250} h={360} s={on ? 1.04 : 1} style={{background: on ? topic.soft : 'white', border: `6px solid ${topic.accent}`, borderRadius: 28, textAlign: 'center', paddingTop: 18, opacity: 0.96}} z={6}>
				<div style={{fontFamily: mono, fontWeight: 700, fontSize: 58, color: '#7B3FA0'}}>{name}</div>
				<div style={{height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{emoji}</div>
			</At>
		);
	};
	const snip = f > tT - 6 && f < tT + 70 ? 12 * Math.sin((f - tT) / 3) : 0;
	const press = f > tL - 6 && f < tL + 70 ? 18 * Math.abs(Math.sin((f - tL) / 6)) : 0;
	return (
		<Canvas>
			<SqlEditor x={270} y={0} w={1160} fs={56} f={f} run={tAll + 50} lines={[{t: "WHERE LOWER(TRIM(name)) = 'john';", p: type01(f, 6, tT - 6), hl: appear(f, tAll) * (1 - appear(f, tF))}]} />
			{station(330, 'TRIM', <span style={{fontSize: 120, transform: `rotate(${snip}deg)`}}>✂️</span>, tT)}
			{station(850, 'LOWER', <div style={{fontFamily: mono, fontWeight: 700, fontSize: 86, lineHeight: 1}}>A<span style={{display: 'inline-block', color: topic.accent, transform: `translateY(${press}px)`, margin: '0 10px'}}>↓</span>a</div>, tL)}
			{words.map((w, i) => {
				const d = i * 12;
				const p1 = kf(f, [[tT + d, 0], [tT + 34 + d, 1]]);
				const p2 = kf(f, [[tL + d, 0], [tL + 36 + d, 1]]);
				const x = p2 > 0 ? kf(p2, [[0, 600], [1, 1120]]) : kf(p1, [[0, 40], [1, 600]]);
				const word = p2 > 0.5 ? w.trim().toLowerCase() : p1 > 0.5 ? w.trim() : w;
				const ok = appear(f, Math.max(tC + 10 + d, tL + 50 + d), 10);
				const y = 162 + i * 118;
				return (
					<React.Fragment key={w}>
						<NameCard x={x} y={y} w={230} h={104} fs={60} word={word} ok={ok} z={p1 > 0.15 && p1 < 0.85 ? 1 : p2 > 0.15 && p2 < 0.85 ? 1 : 7} />
						{i === 2 ? <At x={440 + p1 * 40} y={y + 40 + kf(f, [[tT + d + 18, 0], [tT + d + 46, 200]])} w={34} h={60} o={p1 > 0.5 ? 1 - appear(f, tT + d + 50) : 0} z={8} r={60} style={{border: `5px dashed ${colors.bad}`, borderRadius: 8, background: RED_SOFT}} /> : null}
						<At x={1366} y={y + 14} o={appear(f, tC + d)} style={{fontFamily: mono, fontSize: 56, fontWeight: 700, whiteSpace: 'pre'}}>= {sqlSpans("'john'")}</At>
						<At x={1634} y={y + 20} o={ok}><Tick ok size={64} s={ok} /></At>
					</React.Fragment>
				);
			})}
			<At x={0} y={545} w={1700} o={appear(f, tF) * (1 - appear(f, tTest - 14, 10))} style={{textAlign: 'center'}}><Tag bg={GREEN_SOFT} color={colors.good} border={colors.good} size={48}>all 3 Johns found</Tag></At>
			<At x={0} y={540} w={1700} o={appear(f, tTest)} style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 36, fontSize: 52, fontWeight: 800}}>
				<span>Always test with</span>
				{['John', 'john'].map((w, i) => <span key={w} style={{background: YELLOW, borderRadius: 14, padding: '6px 24px', transform: `scale(${pop(f, fps, tTest + i * 14)})`}}><Letters word={w} fs={60} /></span>)}
			</At>
		</Canvas>
	);
};

/* ---------------- try and quiz ---------------- */

const TryCards: Visual = ({beatFrame: f}) => (
	<Canvas w={1000} h={290}><SevenCards f={f} x={0} y={10} w={980} per={4} fs={42} h={110} /></Canvas>
);

const TryAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const c = sceneCue(lesson, '4-05/TryAnswer')(beats, beat);
	const tNot = c('Not john');
	const tFive = c('five letters');
	const flash = f > tNot ? 0.35 + 0.65 * Math.abs(Math.sin((f - tNot) / 8)) : 0;
	return (
		<Canvas>
			<SqlEditor x={70} y={0} w={1560} fs={52} f={f} run={4} lines={[{t: "SELECT name FROM visitors WHERE name LIKE 'J_hn';"}]} />
			<SevenCards f={f} x={0} y={180} w={1700} h={130} spaceBg={flash ? `color-mix(in srgb, ${colors.bad} ${flash * 100}%, white)` : undefined} search={{pat: 'J_hn', like: true, ci: true, times: [c('John and'), c('JOHN'), tNot, tNot + 5, tNot + 10, tNot + 15, tNot + 20]}} />
			<At x={0} y={390} w={1700} o={appear(f, tNot)} style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 60}}>
				<div>
					{[...'john '].map((ch, i) => <Big key={i} ch={ch} x={470 + i * 120} y={0} w={106} dash={i === 4} border={i === 4 ? colors.bad : i === 1 ? '#D98E04' : colors.good} bg={i === 4 ? RED_SOFT : i === 1 ? '#FFD98A' : '#BFE5CD'} />)}
					{[1, 2, 3, 4, 5].map((n, i) => <At key={n} x={470 + i * 120} y={130} w={106} o={appear(f, tFive - 30 + i * 8)} style={{textAlign: 'center', fontSize: 52, fontWeight: 800, color: i === 4 ? colors.bad : BLUE}}>{n}</At>)}
					<At x={1110} y={28} o={appear(f, tFive)} style={{fontSize: 46, fontWeight: 800, color: colors.bad, whiteSpace: 'nowrap'}}>5 letters, not 4</At>
				</div>
			</At>
		</Canvas>
	);
};

const QuizGrace: Visual = ({beatFrame: f, beats}) => {
	const t = quizAnswer(lesson, beats[0].dur) + 12;
	const r = appear(f, t);
	const pat = [...'grace%'];
	const name = [...'Grace Mwangi'];
	const CW = 78;
	const X = 440;
	const box = (ch: string, i: number, y: number, hot: boolean, any = false) => (
		<At key={`${y}-${i}`} x={X + i * CW} y={y} w={(any ? CW * 7 : CW) - 6} h={92} style={{fontFamily: mono, fontSize: 66, fontWeight: 700, textAlign: 'center', lineHeight: '84px', borderRadius: 12, border: `4px solid ${hot && r ? colors.bad : any ? '#D98E04' : colors.line}`, background: hot ? `color-mix(in srgb, #F3B7AE ${r * 100}%, white)` : any ? '#FFF1CC' : 'white', color: any ? '#B87700' : colors.ink}}>{ch}</At>
	);
	return (
		<Canvas w={1700} h={240}>
			<At x={0} y={24} w={410} style={{textAlign: 'right', fontSize: 42, fontWeight: 800, color: colors.muted}}>pattern</At>
			<At x={0} y={144} w={410} style={{textAlign: 'right', fontSize: 42, fontWeight: 800, color: colors.muted}}>name</At>
			{pat.map((ch, i) => box(ch, i, 6, i === 0, ch === '%'))}
			{name.map((ch, i) => box(ch, i, 126, i === 0))}
			<At x={X + 12 * CW + 20} y={70} o={r}><Tag bg={RED_SOFT} color={colors.bad} size={46} ff={mono}>g ≠ G</Tag></At>
		</Canvas>
	);
};

export const visuals = {NameCardsHook, EqualsSearch, Wildcards, TwoDatabases, TrimLower, TryCards, TryAnswer, QuizGrace};
