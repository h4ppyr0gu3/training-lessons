import React from 'react';
import {interpolate, random, useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-09.json';
import {appear, colors, font, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, KeyCombo, Mark, kf} from './1-13';
import {DbIcon} from './3-15';

/*
 * Lesson 4.9 "Rules that protect data", plus the shared database toolkit used
 * by 4.9-4.12 (and free for any later lesson to import):
 *
 *   cuesFor        frame at which a phrase of the narration is spoken; works for
 *                  hook, show, try and quiz pictures; phrases are the SPOKEN words
 *   Table, geom    a database table (name tab, headings with key badges, rows);
 *                  geom gives the pixel box of any cell, so things can fly to it
 *   fit            column widths that fit the text
 *   Strings        coloured strings drawn between points (links between tables)
 *   Slip           a paper slip with labelled values
 *   Stamp          a rubber stamp that lands with a bang
 *   GateStage      the clerk at the gate: rule board, slip, barrier, speech bubble
 */

/* ------------------------------------------------------------------ */
/* toolkit                                                             */
/* ------------------------------------------------------------------ */

type Beats = {from: number; dur: number}[];
type AnyScene = {
	kind: string;
	visual?: string;
	picture?: {visual: string};
	narration?: string;
	reveal?: string;
	seconds?: number;
	beats?: {narration: string}[];
};
const spoken = (t: string) => t.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1');
const weight = (s: string) => [...s].reduce((n, ch) => n + 1 + ('.?!:'.includes(ch) ? 6 : ch === ',' ? 3 : 0), 0);

export const cuesFor = (l: unknown, visual: string) => {
	const scene = (l as {scenes: AnyScene[]}).scenes.find((s) => s.visual === visual || s.picture?.visual === visual);
	return (beats: Beats, beat = 0) => {
		const D = beats[beat].dur;
		let text = spoken(scene?.narration ?? '');
		let from = 6;
		let len = D - 18;
		if (scene?.kind === 'show') text = spoken(scene.beats?.[beat]?.narration ?? '');
		else if (scene?.kind === 'hook') [from, len] = [20, D - 65];
		else if (scene?.kind === 'try') [from, len] = [15, D - 50 - (scene.seconds ?? 10) * 30];
		else if (scene?.kind === 'quiz') {
			const q = weight(text);
			const r = weight(spoken(scene.reveal ?? ''));
			[from, len] = [15, ((D - 81 - (scene.seconds ?? 5) * 30) * q) / (q + r)];
		}
		return (phrase: string, end = false) => {
			const i = text.indexOf(phrase);
			if (i < 0) {
				console.error(`CUE MISS "${phrase}" in ${visual} beat ${beat}`);
				return from + len / 2;
			}
			return from + (weight(text.slice(0, i + (end ? phrase.length : 0))) / weight(text)) * Math.max(40, len);
		};
	};
};
/** Frame at which a quiz picture shows the answer. */
export const quizReveal = (l: unknown, visual: string, beats: Beats) => {
	const scene = (l as {scenes: AnyScene[]}).scenes.find((s) => s.picture?.visual === visual);
	const r = weight(spoken(scene?.reveal ?? ''));
	const q = weight(spoken(scene?.narration ?? ''));
	const D = beats[0].dur;
	const cd = (scene?.seconds ?? 5) * 30;
	return 31 + ((D - 81 - cd) * q) / (q + r) + cd;
};

export const Stage: React.FC<{children?: React.ReactNode; w?: number; h?: number}> = ({children, w = 1700, h = 650}) => (
	<div style={{position: 'relative', width: w, height: h}}>{children}</div>
);

export type Col = {k: string; w: number; key?: boolean; num?: boolean};
export type TableSpec = {x: number; y: number; name?: string; cols: Col[]; fs?: number; rowH?: number};

/** Width of one letter of the mono font, as a share of the font size. */
export const MONO_W = 0.56;
/** Column widths that fit the headings and values, with the same gap everywhere. */
export const fit = (cols: Omit<Col, 'w'>[], rows: string[][], fs: number, pad = 22): Col[] =>
	cols.map((c, i) => ({...c, w: Math.ceil(Math.max(c.k.length, ...rows.map((r) => r[i].length)) * fs * MONO_W + pad)}));

export const geom = (t: TableSpec) => {
	const rowH = t.rowH ?? 46;
	const top = t.y + (t.name ? rowH + 4 : 0);
	const colX = (c: number) => t.x + t.cols.slice(0, c).reduce((n, k) => n + k.w, 0);
	const w = t.cols.reduce((n, k) => n + k.w, 0);
	return {
		rowH,
		w,
		top,
		right: t.x + w,
		colX,
		/** top of row r (0 = first data row) */
		rowY: (r: number) => top + rowH * (r + 1),
		/** centre of row r */
		midY: (r: number) => top + rowH * (r + 1.5),
		bottom: (rows: number) => top + rowH * (rows + 1),
		col: (k: string) => t.cols.findIndex((c) => c.k === k),
	};
};

export const Table: React.FC<
	TableSpec & {
		rows: React.ReactNode[][];
		color?: string;
		o?: number;
		s?: number;
		dx?: number;
		dy?: number;
		z?: number;
		row?: (r: number) => React.CSSProperties;
		cell?: (r: number, c: number) => React.CSSProperties;
		head?: (c: number) => React.CSSProperties;
	}
> = ({rows, color, o = 1, s = 1, dx = 0, dy = 0, z, row, cell, head, ...t}) => {
	const topic = useTopic();
	const g = geom(t);
	const fs = t.fs ?? 32;
	const col = color ?? topic.accent;
	return (
		<div style={{position: 'absolute', left: t.x + dx, top: t.y + dy, width: g.w, opacity: o, transform: `scale(${s})`, zIndex: z}}>
			{t.name ? (
				<div style={{height: g.rowH + 4}}>
					<span style={{display: 'inline-block', height: g.rowH + 4, lineHeight: `${g.rowH + 2}px`, background: col, color: 'white', borderRadius: '12px 12px 0 0', padding: '0 20px', fontFamily: mono, fontWeight: 700, fontSize: fs + 2}}>{t.name}</span>
				</div>
			) : null}
			<div style={{border: `3px solid ${col}`, margin: -3, background: 'white', borderRadius: t.name ? '0 10px 10px 10px' : 10, overflow: 'hidden', boxShadow: '0 8px 0 rgba(0,0,0,0.07)'}}>
				<div style={{display: 'flex', height: g.rowH, background: topic.soft}}>
					{t.cols.map((c, i) => (
						<div key={c.k} style={{width: c.w, boxSizing: 'border-box', padding: '0 0 0 11px', fontFamily: mono, fontWeight: 700, fontSize: fs, lineHeight: `${g.rowH}px`, whiteSpace: 'pre', background: c.key ? '#F6DC8B' : undefined, color: colors.ink, ...(head?.(i) ?? {})}}>
							{c.k}
						</div>
					))}
				</div>
				{rows.map((r, ri) => (
					<div key={ri} style={{display: 'flex', height: g.rowH, borderTop: `1px solid ${colors.line}`, boxSizing: 'border-box', ...(row?.(ri) ?? {})}}>
						{r.map((v, ci) => (
							<div key={ci} style={{width: t.cols[ci].w, boxSizing: 'border-box', padding: '0 0 0 11px', fontFamily: mono, fontWeight: t.cols[ci].key ? 700 : 500, fontSize: fs, lineHeight: `${g.rowH - 1}px`, whiteSpace: 'pre', color: t.cols[ci].num ? BLUE : colors.ink, ...(cell?.(ri, ci) ?? {})}}>
								{v}
							</div>
						))}
					</div>
				))}
			</div>
		</div>
	);
};

export type Str = {x1: number; y1: number; x2: number; y2: number; /** 0..1 drawn */ p: number; color?: string; w?: number; o?: number; dash?: boolean};
/** Strings that run from left to right with a soft bend and a knot at each end. */
export const Strings: React.FC<{list: Str[]; w?: number; h?: number; z?: number}> = ({list, w = 1700, h = 650, z = 20}) => (
	<svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: z}}>
		{list.map((s, i) => {
			if (s.p <= 0.01) return null;
			const bend = Math.max(30, Math.abs(s.x2 - s.x1) * 0.5) * Math.sign(s.x2 - s.x1 || 1);
			const col = s.color ?? '#C98A1B';
			return (
				<g key={i} opacity={s.o ?? 1}>
					<path d={`M${s.x1} ${s.y1} C${s.x1 + bend} ${s.y1} ${s.x2 - bend} ${s.y2} ${s.x2} ${s.y2}`} fill="none" stroke={col} strokeWidth={s.w ?? 5} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - Math.min(1, s.p)} />
					<circle cx={s.x1} cy={s.y1} r={(s.w ?? 5) + 2} fill={col} />
					{s.p > 0.97 ? <circle cx={s.x2} cy={s.y2} r={(s.w ?? 5) + 2} fill={col} /> : null}
				</g>
			);
		})}
	</svg>
);

export type SlipRow = {k: string; v: React.ReactNode; bad?: boolean; good?: boolean};
export const Slip: React.FC<{x: number; y: number; w?: number; title?: string; rows: SlipRow[]; rot?: number; o?: number; s?: number; fs?: number; z?: number; labelW?: number}> = ({x, y, w = 490, title, rows, rot = 0, o = 1, s = 1, fs = 38, z = 10, labelW = 170}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, background: '#FFFDF3', border: '3px solid #C9B98F', borderRadius: 14, boxSizing: 'border-box', padding: '12px 20px 16px', transform: `rotate(${rot}deg) scale(${s})`, opacity: o, zIndex: z, boxShadow: '0 10px 0 rgba(0,0,0,0.08)'}}>
		{title ? <div style={{fontSize: fs * 0.8, fontWeight: 800, color: colors.muted, borderBottom: `3px dashed ${colors.line}`, paddingBottom: 6, marginBottom: 8}}>{title}</div> : null}
		{rows.map((r) => (
			<div key={r.k} style={{display: 'flex', alignItems: 'center', height: fs * 1.55}}>
				<div style={{width: labelW, flexShrink: 0, fontFamily: mono, fontSize: fs * 0.78, color: colors.muted}}>{r.k}</div>
				<div style={{fontFamily: mono, fontSize: fs, fontWeight: 700, whiteSpace: 'nowrap', padding: '0 10px', borderRadius: 10, color: r.bad ? colors.bad : r.good ? colors.good : colors.ink, background: r.bad ? '#FBE0DC' : r.good ? '#E3F3EA' : undefined, boxShadow: r.bad ? `0 0 0 3px ${colors.bad}` : undefined}}>{r.v}</div>
			</div>
		))}
	</div>
);

export const Stamp: React.FC<{x: number; y: number; f: number; at: number; text: string; size?: number; color?: string; rot?: number; z?: number}> = ({x, y, f, at, text, size = 90, color = colors.bad, rot = -12, z = 40}) => {
	if (f < at) return null;
	const p = kf(f, [[at, 0], [at + 7, 1]]);
	return (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${interpolate(p, [0, 1], [2.2, 1])})`, opacity: p, border: `${Math.max(5, size * 0.09)}px solid ${color}`, color, background: 'rgba(255,255,255,0.88)', borderRadius: size * 0.2, padding: `${size * 0.06}px ${size * 0.3}px`, fontSize: size, fontWeight: 900, letterSpacing: 2, whiteSpace: 'nowrap', zIndex: z}}>{text}</div>
	);
};

/** Two posts and a striped barrier; lift 0 = shut, 1 = open. */
export const Barrier: React.FC<{x: number; y: number; w?: number; lift?: number; shake?: number; h?: number}> = ({x, y, w = 230, lift = 0, shake = 0, h = 150}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: 14}}>
		<div style={{position: 'absolute', left: 0, top: 0, width: 28, height: h, background: '#7A4A21', borderRadius: '8px 8px 0 0'}} />
		<div style={{position: 'absolute', right: 0, top: 0, width: 28, height: h, background: '#7A4A21', borderRadius: '8px 8px 0 0'}} />
		<div style={{position: 'absolute', left: 6, top: 28, width: w - 12, height: 30, borderRadius: 15, transformOrigin: '10px 50%', transform: `rotate(${-68 * lift + shake}deg)`, background: 'repeating-linear-gradient(115deg, #C0392B 0 26px, white 26px 52px)', border: '3px solid #7A4A21', boxSizing: 'border-box'}} />
	</div>
);

export const Bubble: React.FC<{x: number; y: number; w: number; h: number; tail: number; s: number; tone?: 'bad' | 'good'; children: React.ReactNode}> = ({x, y, w, h, tail, s, tone = 'bad', children}) => {
	const c = tone === 'bad' ? colors.bad : colors.good;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${s})`, transformOrigin: `${tail}px 0`, zIndex: 30, opacity: s > 0.02 ? 1 : 0}}>
			<svg width={60} height={40} style={{position: 'absolute', left: tail - 30, top: -34}}>
				<path d="M4 40 L30 4 L56 40 Z" fill="white" stroke={c} strokeWidth={5} />
			</svg>
			<div style={{position: 'absolute', inset: 0, background: 'white', border: `5px solid ${c}`, borderRadius: 26, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
				<div style={{position: 'absolute', left: tail - 32, top: -7, width: 54, height: 10, background: 'white'}} />
				{children}
			</div>
		</div>
	);
};

/** The rule, as written in CREATE TABLE, on a board above the gate. */
export const RuleBoard: React.FC<{f: number; at?: number; children: React.ReactNode}> = ({f, at = 0, children}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center', transform: `scale(${pop(f, fps, at)})`, zIndex: 16}}>
			<span style={{display: 'inline-block', background: '#1E2420', color: '#E8EDE9', borderRadius: 16, padding: '10px 30px 12px', fontFamily: mono, fontSize: 40, fontWeight: 700, border: `4px solid ${topic.accent}`, whiteSpace: 'pre'}}>{children}</span>
		</div>
	);
};
export const Kw: React.FC<{children: React.ReactNode; hot?: boolean}> = ({children, hot}) => <span style={{color: '#FFD479', background: hot ? 'rgba(255,212,121,0.22)' : undefined, borderRadius: 8}}>{children}</span>;

/* ------------------------------------------------------------------ */
/* data                                                                */
/* ------------------------------------------------------------------ */

export const MEMBERS8 = [
	['M001', 'Amina Okello', 'Riverside'],
	['M002', 'John Banda', 'Hillside'],
	['M003', 'Grace Mwangi', 'Valley'],
	['M004', 'Peter Phiri', 'Riverside'],
	['M005', 'Mary Achieng', 'Hillside'],
	['M006', 'Joseph Tembo', 'Valley'],
	['M007', 'Esther Njeri', 'Riverside'],
	['M008', 'Samuel Mensah', 'Hillside'],
];
const memSpec: TableSpec = {x: 1078, y: 92, name: 'members', fs: 32, rowH: 43, cols: [{k: 'member_no', w: 184, key: true}, {k: 'full_name', w: 244}, {k: 'village', w: 186}]};
const payRows = [
	['M004', '1000', 'mobile money'],
	['M007', '300', 'mobile money'],
	['M005', '200', 'cash'],
	['M002', '500', 'cash'],
];
const paySpec: TableSpec = {x: 1080, y: 92, name: 'contributions', fs: 34, rowH: 54, cols: [{k: 'member_no', w: 200}, {k: 'amount', w: 150, num: true}, {k: 'method', w: 246}]};

/* ------------------------------------------------------------------ */
/* hook                                                                */
/* ------------------------------------------------------------------ */

const hookCue = cuesFor(lesson, '4-09/StampNo');
const StampNo: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = hookCue(beats);
	const tNo = c('no name');
	const tFifty = c('minus fifty');
	const tDb = c('A database');
	const slip = (inAt: number, no: number, rows: SlipRow[], restX: number, restY: number, rot: number) => {
		const a = kf(f, [[inAt, 0], [inAt + 22, 1]]);
		const b = kf(f, [[no + 16, 0], [no + 36, 1]]);
		const x = interpolate(a, [0, 1], [-420, 70]) + (restX - 70) * b;
		const y = 50 + (restY - 50) * b;
		return (
			<div style={{position: 'absolute', left: x, top: y, width: 350, transform: `rotate(${rot * b}deg)`, zIndex: b > 0.4 ? 5 : 12}}>
				<Slip x={0} y={0} w={350} title="Payment slip" fs={34} labelW={118} rows={rows} />
				<Stamp x={275} y={34} f={f} at={no + 4} text="NO" size={82} />
			</div>
		);
	};
	return (
		<Stage w={760} h={460}>
			<div style={{position: 'absolute', left: 500, top: 60, fontSize: 210, lineHeight: 1, transform: `scale(${pop(f, fps, 2)}) rotate(${Math.sin(f / 14) * 2}deg)`}}>👩🏾‍💼</div>
			<Barrier x={440} y={300} w={310} h={150} shake={f > tNo && f < tNo + 20 ? Math.sin(f) * 3 : f > tFifty && f < tFifty + 20 ? Math.sin(f) * 3 : 0} />
			{f < tFifty + 60 ? slip(6, tNo, [{k: 'Name', v: f > tNo ? '?' : ' ', bad: f > tNo}, {k: 'Amount', v: '500'}], 0, 210, -5) : slip(6, tNo, [{k: 'Name', v: '?', bad: true}, {k: 'Amount', v: '500'}], 0, 210, -5)}
			{f > tNo + 30 ? slip(tNo + 30, tFifty, [{k: 'Name', v: 'John'}, {k: 'Amount', v: '−50', bad: f > tFifty}], 60, 0, 4) : null}
			<div style={{position: 'absolute', left: 545, top: 350, transform: `scale(${pop(f, fps, tDb)})`, zIndex: 20}}>
				<DbIcon size={110} color={topic.accent} />
			</div>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* SignOrGate                                                          */
/* ------------------------------------------------------------------ */

const signCue = cuesFor(lesson, '4-09/SignOrGate');
const SignOrGate: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = signCue(beats, beat);
	const tSign = c('a sign on the door');
	const tPaste = c('paste around');
	const tDel = c('or delete it');
	const tDb = c('In a database');
	const tPart = c('part of the table');
	const tNo = c('Nobody');
	const fly = kf(f, [[tPaste - 6, 0], [tPaste + 26, 1]]);
	const fall = kf(f, [[tDel, 0], [tDel + 28, 1]]);
	const cellW = 250;
	const grid = [['Amount', 'Method'], ['500', 'cash'], ['300', 'cash'], ['', 'cash']];
	const hit = kf(f, [[tNo - 22, 0], [tNo, 1]]);
	const back = kf(f, [[tNo + 2, 0], [tNo + 22, 1]]);
	return (
		<Stage>
			{/* spreadsheet */}
			<div style={{position: 'absolute', left: 0, top: 0, width: 800, height: 645, background: 'white', borderRadius: 26, border: `5px solid ${f > tDel ? colors.bad : '#1B7F79'}`, boxSizing: 'border-box', overflow: 'hidden', transform: `scale(${pop(f, fps, 0)})`}}>
				<div style={{background: '#1B7F79', color: 'white', fontSize: 38, fontWeight: 800, padding: '10px 28px'}}>Spreadsheet</div>
				{grid.map((r, ri) =>
					r.map((v, ci) => (
						<div key={`${ri}${ci}`} style={{position: 'absolute', left: 50 + ci * cellW, top: 300 + ri * 74, width: cellW, height: 74, border: `2px solid ${colors.line}`, boxSizing: 'border-box', background: ri === 0 ? '#D3EEEB' : ri === 3 && ci === 0 && fly > 0.97 ? '#FBE0DC' : 'white', fontSize: 40, fontWeight: ri === 0 ? 800 : 600, lineHeight: '70px', paddingLeft: 18, color: ci === 0 && ri > 0 ? BLUE : colors.ink}}>
							{v}
							{ri === 3 && ci === 1 ? <span style={{position: 'absolute', right: 0, top: 0, width: 54, height: 70, background: '#ECE8E0', textAlign: 'center', fontSize: 28}}>▼</span> : null}
						</div>
					)),
				)}
				{/* the sign */}
				<div style={{position: 'absolute', left: 60, top: 92 + fall * 640, width: 470, background: '#FFF6D6', border: '5px solid #B8860B', borderRadius: 16, padding: '14px 20px', boxSizing: 'border-box', transform: `scale(${pop(f, fps, tSign - 10)}) rotate(${-2 + fall * 40}deg)`, zIndex: 6}}>
					<div style={{fontSize: 42, fontWeight: 900, color: '#8A6508'}}>🪧 Please!</div>
					<div style={{fontSize: 37, fontWeight: 700}}>Only amounts above 0</div>
				</div>
				{fly > 0 ? <div style={{position: 'absolute', left: interpolate(fly, [0, 0.55, 1], [640, 590, 68]), top: interpolate(fly, [0, 0.55, 1], [140, 400, 534]), fontSize: 44, fontWeight: 900, color: colors.bad, zIndex: 8}}>−50</div> : null}
				<KeyCombo keys={['Ctrl', 'V']} f={f} at={tPaste - 4} hold={44} x={560} y={190} size={38} />
				<div style={{position: 'absolute', left: 575, top: 510, width: 200, fontSize: 38, fontWeight: 800, color: colors.bad, lineHeight: 1.1, opacity: appear(f, tPaste + 28)}}>It got in!</div>
			</div>
			{/* database */}
			<div style={{position: 'absolute', left: 860, top: 0, width: 840, height: 645, background: 'white', borderRadius: 26, border: `5px solid ${topic.accent}`, boxSizing: 'border-box', overflow: 'hidden', transform: `scale(${pop(f, fps, tDb - 4)})`}}>
				<div style={{background: topic.accent, color: 'white', fontSize: 38, fontWeight: 800, padding: '10px 28px'}}>Database</div>
				<Slip x={interpolate(hit, [0, 1], [-330, 20]) - back * 6} y={250} w={270} rows={[{k: 'amount', v: '−50', bad: f > tNo}]} fs={40} labelW={118} rot={-back * 9} />
				<div style={{position: 'absolute', left: 322, top: 208, fontSize: 118, lineHeight: 1, transform: `scale(${pop(f, fps, tDb + 12)})`}}>👩🏾‍💼</div>
				<Barrier x={296} y={350} w={180} h={130} shake={f > tNo && f < tNo + 16 ? Math.sin(f * 1.3) * 5 : 0} />
				<Table x={500} y={170} name="contributions" fs={32} rowH={56} cols={[{k: 'amount', w: 130, num: true}, {k: 'method', w: 170}]} rows={[['500', 'cash'], ['300', 'cash'], ['200', 'cash']]} />
				<div style={{position: 'absolute', left: 30, right: 30, bottom: 34, height: 84, lineHeight: '84px', textAlign: 'center', borderRadius: 18, background: '#1E2420', color: '#E8EDE9', fontFamily: mono, fontSize: 40, fontWeight: 700, whiteSpace: 'pre', transform: `scale(${pop(f, fps, tPart - 8)})`}}>
					amount INTEGER <Kw>CHECK (amount &gt; 0)</Kw>
				</div>
				<div style={{position: 'absolute', left: 24, top: 96, fontSize: 42, fontWeight: 800, color: colors.bad, opacity: appear(f, tNo + 4)}}>Refused. Every time.</div>
				<Mark x={250} y={236} ok={false} s={f > tNo ? pop(f, fps, tNo) : 0} size={80} />
			</div>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* RuleGate                                                            */
/* ------------------------------------------------------------------ */

const SLIP_X = 195;
/** x and turn of a slip that walks up, is refused, and bounces back. */
const walker = (f: number, start: number, arrive: number, refused: number) => {
	const a = kf(f, [[start, 0], [arrive, 1]]);
	const b = kf(f, [[refused, 0], [refused + 9, 1]]);
	const walking = a > 0.01 && a < 0.99;
	return {x: interpolate(a, [0, 1], [-560, SLIP_X]) - b * 165, y: 150 - (walking ? Math.abs(Math.sin(f / 4)) * 12 : 0), rot: -b * 6};
};

/** The gate and its clerk. refusedAt makes the barrier shake. */
const Gate: React.FC<{f: number; refusedAt?: number; lift?: number; happy?: boolean}> = ({f, refusedAt = 1e9, lift = 0}) => (
	<>
		<div style={{position: 'absolute', left: 752, top: 118, fontSize: 170, lineHeight: 1, zIndex: 12, transform: `rotate(${f > refusedAt && f < refusedAt + 24 ? Math.sin((f - refusedAt) / 2) * 5 : 0}deg)`}}>👩🏾‍💼</div>
		<Barrier x={715} y={290} w={250} h={150} lift={lift} shake={f > refusedAt && f < refusedAt + 18 ? Math.sin(f * 1.3) * 5 : 0} />
	</>
);

const Err: React.FC<{f: number; at: number; say: string; what: React.ReactNode; code: React.ReactNode}> = ({f, at, say, code}) => {
	const {fps} = useVideoConfig();
	return (
		<Bubble x={30} y={490} w={1640} h={152} tail={810} s={f > at ? pop(f, fps, at) : 0}>
			<div style={{fontFamily: mono, fontSize: 46, fontWeight: 700, color: colors.bad, whiteSpace: 'pre'}}>{code}</div>
			<div style={{fontSize: 38, fontWeight: 700, color: colors.ink}}>{say}</div>
		</Bubble>
	);
};

const gateCue = cuesFor(lesson, '4-09/RuleGate');

const G1: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = gateCue(beats, beat);
	const tWalk = c('A new member');
	const tNo = c('Refused');
	const tMsg = c('The message');
	const w = walker(f, tWalk, tNo - 4, tNo);
	return (
		<Stage>
			<RuleBoard f={f} at={2}>full_name TEXT <Kw hot>NOT NULL</Kw></RuleBoard>
			<Table {...memSpec} rows={MEMBERS8.slice(0, 6)} o={appear(f, 0)} head={(i) => (i === 1 ? {background: '#FFD479'} : {})} cell={(r, i) => (i === 1 ? {background: `rgba(255,212,121,${0.45 * appear(f, 20 + r * 8)})`} : {})} />
			<Gate f={f} refusedAt={tNo} />
			<Slip x={w.x} y={w.y} rot={w.rot} title="New member" rows={[{k: 'member_no', v: 'M009'}, {k: 'full_name', v: '(no name)', bad: f > tNo}, {k: 'village', v: 'Valley'}]} />
			<Mark x={w.x + 470} y={w.y + 6} ok={false} s={f > tNo ? pop(f, fps, tNo) : 0} size={100} />
			<Err f={f} at={tMsg} what="" code="NOT NULL constraint failed: members.full_name" say="No name was written." />
		</Stage>
	);
};

const G2: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = gateCue(beats, beat);
	const tPk = c('The primary key');
	const tWalk = c('A second');
	const tNo = c('Refused');
	const w = walker(f, tWalk - 4, tNo - 6, tNo);
	return (
		<Stage>
			{f < tPk ? <RuleBoard f={f} at={2}><Kw hot>UNIQUE</Kw></RuleBoard> : <RuleBoard f={f} at={tPk}>member_no TEXT <Kw hot>PRIMARY KEY</Kw></RuleBoard>}
			<Table
				{...memSpec}
				rows={MEMBERS8.slice(0, 6)}
				cell={(r, i) => {
					const seen = f > 14 + r * 9;
					if (i === 0 && r === 0 && f > tNo) return {background: colors.bad, color: 'white'};
					return i === 0 && seen ? {background: '#E3F3EA'} : {};
				}}
			/>
			<Gate f={f} refusedAt={tNo} />
			<Slip x={w.x} y={w.y} rot={w.rot} title="New member" rows={[{k: 'member_no', v: 'M001', bad: f > tNo}, {k: 'full_name', v: 'Someone Else'}]} labelW={170} />
			<Strings list={[{x1: w.x + 280, y1: w.y + 90, x2: 1076, y2: geom(memSpec).midY(0), p: f > tNo ? kf(f, [[tNo + 8, 0], [tNo + 24, 1]]) : 0, color: colors.bad}]} />
			<Mark x={w.x + 470} y={w.y + 6} ok={false} s={f > tNo ? pop(f, fps, tNo) : 0} size={100} />
			<Err f={f} at={tNo + 14} what="" code="UNIQUE constraint failed: members.member_no" say="M001 is already used. Only one M001." />
		</Stage>
	);
};

const SheetMess: React.FC<{f: number; at: number}> = ({f, at}) => {
	const {fps} = useVideoConfig();
	const rows = [['500', 'cash'], ['500', 'Cash'], ['300', 'cash']];
	return (
		<div style={{position: 'absolute', left: 1010, top: 86, width: 690, height: 390, background: 'white', border: '5px solid #1B7F79', borderRadius: 22, boxSizing: 'border-box', overflow: 'hidden', zIndex: 18, transform: `scale(${pop(f, fps, at)})`}}>
			<div style={{background: '#1B7F79', color: 'white', fontSize: 34, fontWeight: 800, padding: '6px 24px'}}>In the spreadsheet</div>
			{rows.map((r, i) => (
				<div key={i} style={{display: 'flex', margin: '0 24px', height: 58, borderBottom: `2px solid ${colors.line}`, fontSize: 38, fontWeight: 700, lineHeight: '58px', background: i === 1 ? '#FBE0DC' : undefined, opacity: appear(f, at + 6 + i * 9)}}>
					<div style={{width: 200, paddingLeft: 16, color: BLUE}}>{r[0]}</div>
					<div>{i === 1 ? <span><b style={{color: colors.bad}}>C</b>ash</span> : r[1]}</div>
				</div>
			))}
			<div style={{padding: '14px 24px', fontSize: 38, fontWeight: 800, lineHeight: 1.3, opacity: appear(f, at + 60)}}>
				“cash” total: <span style={{color: BLUE}}>800</span> <span style={{color: colors.bad}}>✗</span>
				<div style={{color: colors.bad}}>The true total is 1300.</div>
			</div>
		</div>
	);
};

const G3: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = gateCue(beats, beat);
	const tAmt = c('Amount must');
	const tNo = c('is refused');
	const tM = c('Method must');
	const tCash = c('So Cash');
	const tNo2 = c('is refused too');
	const tSheet = c('In the spreadsheet');
	const one = f < tM;
	const w = one ? walker(f, tAmt - 20, tNo - 12, tNo) : walker(f, tCash - 26, tNo2 - 10, tNo2);
	const no = one ? tNo : tNo2;
	const slide = one ? 0 : kf(f, [[tM, 0], [tM + 10, 1]]);
	return (
		<Stage>
			{one ? (
				<RuleBoard f={f} at={2}>amount INTEGER <Kw hot>CHECK (amount &gt; 0)</Kw></RuleBoard>
			) : (
				<RuleBoard f={f} at={tM}>method TEXT <Kw hot>CHECK (method IN ('cash', 'mobile money'))</Kw></RuleBoard>
			)}
			<Table {...paySpec} rows={payRows} o={appear(f, 0)} head={(i) => (i === (one ? 1 : 2) ? {background: '#FFD479'} : {})} cell={(r, i) => (i === (one ? 1 : 2) ? {background: `rgba(255,212,121,${one ? 0.45 : 0.45 * slide})`} : {})} />
			<Gate f={f} refusedAt={no} />
			<Slip
				x={w.x}
				y={w.y}
				rot={w.rot}
				title="New payment"
				rows={[
					{k: 'member_no', v: 'M001'},
					{k: 'amount', v: one ? '−50' : '500', bad: one && f > no},
					{k: 'method', v: one ? 'cash' : <span><span style={{color: f > tCash ? colors.bad : undefined, textShadow: f > tCash ? '0 0 16px #FF8A80' : undefined, display: 'inline-block', transform: `scale(${f > tCash ? 1.25 + 0.1 * Math.sin(f / 5) : 1})`}}>C</span><span style={{marginLeft: 5}}>ash</span></span>, bad: !one && f > no},
				]}
			/>
			<Mark x={w.x + 470} y={w.y + 6} ok={false} s={f > no ? pop(f, fps, no) : 0} size={100} />
			{one ? (
				<Err f={f} at={tNo + 6} what="" code="CHECK constraint failed: amount > 0" say="−50 is not bigger than 0." />
			) : (
				<Err f={f} at={tNo2 + 6} what="" code="CHECK constraint failed: method IN ('cash', 'mobile money')" say="“Cash” is not exactly “cash”." />
			)}
			{f > tSheet - 6 ? <SheetMess f={f} at={tSheet - 6} /> : null}
		</Stage>
	);
};

const mem8: TableSpec = {...memSpec, rowH: 38, fs: 30, y: 88};
const G4: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = gateCue(beats, beat);
	const tWalk = c('A payment');
	const tNone = c('No such');
	const tNo = c('Refused');
	const w = walker(f, tWalk - 26, tWalk + 16, tNo);
	const scan = kf(f, [[tWalk + 14, -1], [tNone + 6, 8]]);
	const g = geom(mem8);
	return (
		<Stage>
			<RuleBoard f={f} at={2}>member_no TEXT NOT NULL <Kw hot>REFERENCES members(member_no)</Kw></RuleBoard>
			<Table {...mem8} rows={MEMBERS8} o={appear(f, 0)} row={(r) => (Math.round(scan) === r ? {background: '#FFE9A8'} : {})} />
			<div style={{position: 'absolute', left: mem8.x - 70, top: g.midY(Math.max(0, Math.min(7, scan))) - 36, fontSize: 56, zIndex: 22, opacity: f > tWalk + 14 && f < tNo + 10 ? 1 : 0}}>🔍</div>
			<Gate f={f} refusedAt={tNo} />
			<Slip x={w.x} y={w.y} rot={w.rot} title="New payment" rows={[{k: 'member_no', v: 'M099', bad: f > tNone}, {k: 'amount', v: '500'}, {k: 'method', v: 'mobile money'}]} labelW={176} />
			<Stamp x={1390} y={270} f={f} at={tNone + 8} text="no M099 here" size={56} rot={-6} />
			<Mark x={w.x + 470} y={w.y + 6} ok={false} s={f > tNo ? pop(f, fps, tNo) : 0} size={100} />
			<Err f={f} at={tNo + 8} what="" code="FOREIGN KEY constraint failed" say="There is no member M099 to link to." />
		</Stage>
	);
};

const G5: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = gateCue(beats, beat);
	const tRead = c('Read it aloud');
	const tWhich = c('which rule');
	const tFix = c('Fix the value');
	const tGood = c('A good row');
	const tPass = c('by mobile') + 16;
	const up = kf(f, [[tFix + 34, 0], [tGood + 26, 1]]);
	const through = kf(f, [[tPass - 34, 0], [tPass, 1]]);
	const lift = kf(f, [[tPass - 48, 0], [tPass - 30, 1]]);
	const landed = f > tPass;
	const fixed = f > tFix + 14;
	const swap = f > tGood;
	const x = 60 + (SLIP_X - 60) * up + through * 880;
	const isM8 = fixed && !swap;
	return (
		<Stage>
			<RuleBoard f={100}>member_no TEXT NOT NULL <Kw>REFERENCES members(member_no)</Kw></RuleBoard>
			{swap ? (
				<Table {...paySpec} rows={[...payRows, ['M008', '500', 'mobile money']]} o={appear(f, tGood)} row={(r) => (r === 4 ? {opacity: landed ? 1 : 0, background: '#CDEBD8'} : {})} />
			) : (
				<Table {...mem8} rows={MEMBERS8} row={(r) => (r === 7 && isM8 ? {background: '#CDEBD8'} : {})} />
			)}
			<Gate f={f} lift={lift * (1 - kf(f, [[tPass + 8, 0], [tPass + 26, 1]]))} />
			<Slip
				x={x}
				y={150}
				rot={-6 * (1 - kf(f, [[tFix, 0], [tFix + 14, 1]]))}
				o={1 - kf(f, [[tPass - 6, 0], [tPass + 6, 1]])}
				s={1 - 0.35 * through}
				z={through > 0 ? 13 : 24}
				title="New payment"
				labelW={176}
				rows={[
					{k: 'member_no', v: fixed ? 'M008' : f > tFix ? 'M099'.slice(0, Math.max(2, 4 - Math.floor((f - tFix) / 5))) + '|' : 'M099', bad: !fixed, good: fixed},
					{k: 'amount', v: '500'},
					{k: 'method', v: 'mobile money'},
				]}
			/>
			{f < tFix ? <Mark x={530} y={156} ok={false} size={100} /> : null}
			{f < tGood ? (
				<Bubble x={30} y={490} w={1640} h={152} tail={810} s={1}>
					<div style={{display: 'flex', alignItems: 'center', gap: 34}}>
						<span style={{fontSize: 80, opacity: appear(f, tRead), width: 90}}>🗣️</span>
						<span style={{fontFamily: mono, fontSize: 54, fontWeight: 700, color: colors.bad, whiteSpace: 'pre'}}>
							<span style={{background: f > tWhich ? '#FFD479' : undefined, color: f > tWhich ? colors.ink : undefined, borderRadius: 12, padding: '4px 14px'}}>FOREIGN KEY</span> constraint failed
						</span>
						<span style={{fontSize: 42, fontWeight: 800, opacity: appear(f, tWhich + 6)}}>← this rule said no</span>
					</div>
				</Bubble>
			) : (
				<Bubble x={430} y={490} w={820} h={130} tail={410} tone="good" s={landed ? pop(f, fps, tPass) : 0}>
					<div style={{fontFamily: mono, fontSize: 56, fontWeight: 700, color: colors.good}}>1 row affected</div>
				</Bubble>
			)}
			{landed ? <Mark x={1034} y={geom(paySpec).midY(4)} ok s={pop(f, fps, tPass)} size={76} /> : null}
		</Stage>
	);
};

const RuleGate: Visual = (p) => {
	const V = [G1, G2, G3, G4, G5][p.beat];
	return <V {...p} />;
};

/* ------------------------------------------------------------------ */
/* try, answer, quiz                                                   */
/* ------------------------------------------------------------------ */

const ZeroWaits: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const a = kf(f, [[26, 0], [60, 1]]);
	return (
		<Stage w={1000} h={300}>
			<Slip x={-60 + a * 90} y={10 - (a > 0 && a < 1 ? Math.abs(Math.sin(f / 4)) * 10 : 0)} w={420} o={appear(f, 26)} title="New payment" labelW={176} rows={[{k: 'member_no', v: 'M001'}, {k: 'amount', v: '0'}, {k: 'method', v: 'cash'}]} />
			<div style={{position: 'absolute', left: 520, top: 0, fontSize: 140, lineHeight: 1}}>👩🏾‍💼</div>
			<Barrier x={480} y={150} w={220} h={130} />
			<div style={{position: 'absolute', left: 760, top: 40, fontSize: 190, lineHeight: 1, fontWeight: 900, color: colors.bad, transform: `scale(${pop(f, fps, 60) * (1 + 0.05 * Math.sin(f / 10))})`, fontFamily: font}}>?</div>
		</Stage>
	);
};

const zeroCue = cuesFor(lesson, '4-09/ZeroAnswer');
const ZeroAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = zeroCue(beats, beat);
	const tNo = c('rule.');
	const tZ = c('Zero is');
	const w = walker(f, -30, 4, tNo);
	return (
		<Stage>
			<RuleBoard f={f} at={0}>amount INTEGER <Kw hot>CHECK (amount &gt; 0)</Kw></RuleBoard>
			<Table {...paySpec} rows={payRows} />
			<Gate f={f} refusedAt={tNo} />
			<Slip x={w.x} y={w.y} rot={w.rot} title="New payment" rows={[{k: 'member_no', v: 'M001'}, {k: 'amount', v: '0', bad: f > tNo}, {k: 'method', v: 'cash'}]} />
			<Mark x={w.x + 470} y={w.y + 6} ok={false} s={f > tNo ? pop(f, fps, tNo) : 0} size={100} />
			<Err f={f} at={tZ - 6} what="" code="CHECK constraint failed: amount > 0" say="0 > 0 is not true." />
		</Stage>
	);
};

const CapitalC: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const show = quizReveal(lesson, '4-09/CapitalC', beats);
	const done = f > show;
	return (
		<Stage w={1000} h={240}>
			<Slip x={20} y={4} w={430} title="New payment" labelW={176} rows={[{k: 'amount', v: '500'}, {k: 'method', v: <span><span style={{color: colors.bad}}>C</span>ash</span>, bad: done}]} />
			<div style={{position: 'absolute', left: 560, top: 0, fontSize: 110, lineHeight: 1}}>👩🏾‍💼</div>
			<Barrier x={520} y={112} w={200} h={120} shake={done && f < show + 16 ? Math.sin(f * 1.3) * 5 : 0} />
			<Mark x={440} y={30} ok={false} s={done ? pop(f, fps, show) : 0} size={84} />
			{done ? (
				<div style={{position: 'absolute', left: 780, top: 66, width: 800, fontFamily: mono, fontSize: 38, fontWeight: 700, color: colors.bad, lineHeight: 1.3, opacity: appear(f, show + 6)}}>
					CHECK constraint failed:<br />method IN ('cash', 'mobile money')
				</div>
			) : null}
		</Stage>
	);
};

/** Small seeded scatter for crumbling things. */
export const scatter = (seed: string, spread = 1) => random(seed) * 2 * spread - spread;

export const visuals = {StampNo, SignOrGate, RuleGate, ZeroWaits, ZeroAnswer, CapitalC};
