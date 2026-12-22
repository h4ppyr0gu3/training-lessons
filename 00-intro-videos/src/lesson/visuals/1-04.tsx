import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, font, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Keycap, LED_ON, Stage, clamp, cueAt, hold, tap} from './1-01';

/* ================================================================== */
/* KeysDemo: a keyboard + a page of text. Typing is simulated from a   */
/* list of key events, so the text, the caret and the pressed keys     */
/* always agree. props.modes[beat]:                                    */
/*   space | cursor | erase | shift | symbol | caps                    */
/* ================================================================== */

type K = {id: string; l: string; w?: number; top?: string; led?: boolean};

const SYM = '!@#$%^&*()';
const ROWS: K[][] = [
	[
		{id: '`', l: '`'},
		...'1234567890'.split('').map((d, i) => ({id: d, l: d, top: SYM[i]})),
		{id: '-', l: '-'},
		{id: '=', l: '='},
		{id: 'bs', l: '⌫ Backspace', w: 2},
	],
	[{id: 'tab', l: 'Tab', w: 1.5}, ...'qwertyuiop'.split('').map((c) => ({id: c, l: c.toUpperCase()})), {id: '[', l: '['}, {id: ']', l: ']'}, {id: 'del', l: 'Delete', w: 1.5}],
	[{id: 'caps', l: 'Caps Lock', w: 1.75, led: true}, ...'asdfghjkl'.split('').map((c) => ({id: c, l: c.toUpperCase()})), {id: ';', l: ';'}, {id: "'", l: "'"}, {id: 'enter', l: 'Enter ↵', w: 2.25}],
	[{id: 'shift', l: 'Shift ⇧', w: 2.25}, ...'zxcvbnm'.split('').map((c) => ({id: c, l: c.toUpperCase()})), {id: ',', l: ','}, {id: '.', l: '.'}, {id: '/', l: '/'}, {id: 'shift', l: 'Shift ⇧', w: 2.75}],
	[{id: 'gap', l: '', w: 4}, {id: 'space', l: 'Space', w: 7}],
];
const LETTERS = 'qwertyuiopasdfghjklzxcvbnm';
const DIGITS = '1234567890';

const U = 80;

/** One typing event at frame t: a character, or BS / DEL / ENTER / CARET (move caret to line,col). */
type Ev = {t: number; k: string; to?: [number, number]};

const keyOf = (k: string) => {
	if (k === ' ') return 'space';
	if (k === 'BS') return 'bs';
	if (k === 'DEL') return 'del';
	if (k === 'ENTER') return 'enter';
	if (k === '@') return '2';
	return k.toLowerCase();
};

const simulate = (start: string[], caret: [number, number], evs: Ev[], f: number) => {
	const lines = [...start];
	let [cl, cc] = caret;
	let last: Ev | null = null;
	for (const e of evs) {
		if (e.t > f) break;
		last = e;
		const s = lines[cl] ?? '';
		if (e.k === 'BS') {
			if (cc > 0) {
				lines[cl] = s.slice(0, cc - 1) + s.slice(cc);
				cc--;
			}
		} else if (e.k === 'DEL') {
			lines[cl] = s.slice(0, cc) + s.slice(cc + 1);
		} else if (e.k === 'ENTER') {
			lines[cl] = s.slice(0, cc);
			lines.splice(cl + 1, 0, s.slice(cc));
			cl++;
			cc = 0;
		} else if (e.k === 'CARET') {
			[cl, cc] = e.to!;
		} else {
			lines[cl] = s.slice(0, cc) + e.k + s.slice(cc);
			cc += e.k.length;
		}
	}
	return {lines, cl, cc, last};
};

/** Events that type `s` evenly between frames t0 and t1. */
const typeOut = (s: string, t0: number, t1: number): Ev[] =>
	s.split('').map((k, i) => ({t: t0 + ((t1 - t0) * i) / Math.max(1, s.length - 1), k}));

const Keyboard: React.FC<{
	f: number;
	evs: Ev[];
	glow: (id: string) => number;
	held: (id: string) => number;
	caps: number;
	dimAll?: boolean;
}> = ({f, evs, glow, held, caps, dimAll}) => {
	const down = (id: string) => {
		let d = held(id);
		for (const e of evs) if (e.k !== 'CARET' && keyOf(e.k) === id) d = Math.max(d, tap(f, e.t, 6));
		return d;
	};
	return (
		<div
			style={{
				position: 'absolute',
				left: 850 - (15 * U) / 2 - 18,
				top: 214,
				padding: 14,
				borderRadius: 26,
				background: '#E9E2D3',
				opacity: dimAll ? 0.45 : 1,
			}}
		>
			{ROWS.map((row, ri) => (
				<div key={ri} style={{display: 'flex', height: U}}>
					{row.map((k, i) =>
						k.id === 'gap' ? (
							<div key={i} style={{width: (k.w ?? 1) * U}} />
						) : (
							<div key={i} style={{width: (k.w ?? 1) * U, padding: 3}}>
								<Keycap
									label={k.l}
									w={(k.w ?? 1) * U - 6}
									h={U - 12}
									size={k.l.length > 2 ? 25 : 36}
									top={k.top}
									led={k.led ? caps : null}
									down={down(k.id)}
									glow={Math.max(glow(k.id), down(k.id))}
								/>
							</div>
						),
					)}
				</div>
			))}
		</div>
	);
};

/** The page with lines of text and a blinking caret. */
const Page: React.FC<{lines: string[]; cl: number; cc: number; f: number; size?: number; caretGlow?: number; eaten?: {line: number; col: number; a: number} | null}> = ({
	lines,
	cl,
	cc,
	f,
	size = 64,
	caretGlow = 0,
	eaten = null,
}) => {
	const topic = useTopic();
	const blink = Math.floor(f / 12) % 2 === 0 ? 1 : 0.15;
	return (
		<div
			style={{
				position: 'absolute',
				left: 60,
				top: 0,
				width: 1060,
				height: 196,
				background: 'white',
				borderRadius: 18,
				boxShadow: '0 10px 0 #E4DCCB',
				padding: '8px 40px',
				fontFamily: font,
				fontSize: size,
				lineHeight: 1.3,
				color: colors.ink,
				overflow: 'hidden',
			}}
		>
			<div style={{position: 'absolute', top: 10, right: 20, fontSize: 26, fontWeight: 800, color: colors.muted}}>📝 Writer</div>
			{lines.map((l, i) => (
				<div key={i} style={{whiteSpace: 'pre', height: size * 1.3}}>
					{l.split('').map((ch, j) => (
						<span key={j} style={{background: eaten && eaten.line === i && eaten.col === j ? `rgba(192,57,43,${0.3 * eaten.a})` : 'transparent'}}>
							{ch}
						</span>
					))}
				</div>
			))}
			{/* caret: measured with an invisible copy of the text before it */}
			<div style={{position: 'absolute', left: 40, top: 8 + cl * size * 1.3, whiteSpace: 'pre', fontSize: size, lineHeight: 1.3, fontFamily: font}}>
				<span style={{visibility: 'hidden'}}>{(lines[cl] ?? '').slice(0, cc)}</span>
				<span
					style={{
						display: 'inline-block',
						width: 6,
						height: size * 1.05,
						verticalAlign: 'middle',
						marginLeft: -2,
						background: topic.accent,
						opacity: blink,
						boxShadow: caretGlow ? `0 0 0 ${10 * caretGlow}px ${topic.soft}` : 'none',
					}}
				/>
			</div>
		</div>
	);
};

const Side: React.FC<{children: React.ReactNode}> = ({children}) => (
	<div style={{position: 'absolute', left: 1160, top: 0, width: 540, height: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
		{children}
	</div>
);

const Big: React.FC<{a: number; children: React.ReactNode; color?: string; size?: number}> = ({a, children, color, size = 48}) => (
	<div style={{fontSize: size, fontWeight: 800, color: color ?? colors.ink, opacity: a, transform: `translateY(${(1 - a) * 12}px)`, lineHeight: 1.25}}>{children}</div>
);

export const KeysDemo: Visual = ({beat, beatFrame: f, beats, modes = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const mode = (modes as string[])[beat] ?? 'space';
	const at = cueAt(beats, beat);

	let start: string[] = [''];
	let caret: [number, number] = [0, 0];
	let evs: Ev[] = [];
	let glow: (id: string) => number = () => 0;
	let held: (id: string) => number = () => 0;
	let caps = 0;
	let side: React.ReactNode = null;
	let dimAll = false;
	let caretGlow = 0;
	let eaten: {line: number; col: number; a: number} | null = null;
	let extra: React.ReactNode = null;
	let size = 64;

	if (mode === 'space') {
		const gL = appear(f, at(0), 8) * (1 - appear(f, at(0.2), 8));
		const gN = appear(f, at(0.2), 8) * (1 - appear(f, at(0.42), 8));
		const gS = appear(f, at(0.42), 8) * (1 - appear(f, at(0.86), 8));
		glow = (id) => (LETTERS.includes(id) && id.length === 1 ? gL : DIGITS.includes(id) && id.length === 1 ? gN : id === 'space' ? gS : id === 'enter' ? appear(f, at(0.86), 6) : 0);
		evs = [...typeOut('goat cow', at(0.5), at(0.8)), {t: at(0.92), k: 'ENTER'}];
		const which = f < at(0.2) ? 'Letters: in the middle' : f < at(0.42) ? 'Numbers: the top row' : f < at(0.86) ? 'Space = a gap' : 'Enter = new line ↵';
		side = (
			<Side>
				<Big a={appear(f, at(0), 8)}>{which}</Big>
			</Side>
		);
	} else if (mode === 'cursor') {
		start = ['goat cow', ''];
		caret = [0, 8];
		dimAll = true;
		caretGlow = appear(f, at(0.05), 10) * (0.6 + 0.4 * Math.sin(f / 5));
		const blink = Math.floor(f / 12) % 2 === 0 ? 1 : 0.15;
		const fing = appear(f, at(0.62), 10);
		side = (
			<Side>
				<div style={{position: 'relative', fontSize: 120, fontWeight: 700, lineHeight: 1, transform: `scale(${pop(f, fps, at(0.05))})`}}>
					cow<span style={{display: 'inline-block', width: 12, height: 120, background: topic.accent, verticalAlign: 'middle', opacity: blink, marginLeft: 6}} />
					<span style={{position: 'absolute', left: 230, top: 110, fontSize: 90, opacity: fing, transform: `translateY(${(1 - fing) * 30}px)`}}>☝🏾</span>
				</div>
				<Big a={appear(f, at(0.3), 8)} size={40}>
					next letter goes here
				</Big>
			</Side>
		);
	} else if (mode === 'erase') {
		start = ['goatss', 'cows'];
		caret = [0, 6];
		const bsT = at(0.3);
		const moveT = at(0.68);
		const delT = at(0.84);
		evs = [
			{t: bsT, k: 'BS'},
			{t: moveT, k: 'CARET', to: [1, 0]},
			{t: delT, k: 'DEL'},
		];
		eaten = f < bsT ? {line: 0, col: 5, a: appear(f, at(0.1), 8)} : f < delT && f > moveT ? {line: 1, col: 0, a: appear(f, moveT, 8)} : null;
		// goat walks backwards along line one, eating the last s
		const goatX = interpolate(f, [at(0.05), bsT], [270, 236], clamp);
		const munch = Math.abs(Math.sin((f - bsT) / 2)) * interpolate(f, [bsT, bsT + 20], [1, 0], clamp);
		const gA = 1 - appear(f, moveT, 8);
		extra = (
			<div style={{position: 'absolute', left: 60 + goatX, top: 4, fontSize: 76, opacity: gA, transform: `translateY(${-munch * 14}px) scaleX(-1)`}}>🐐</div>
		);
		const showBs = f < moveT;
		side = (
			<Side>
				<Big a={appear(f, at(0.05), 8)} color={showBs ? topic.accent : BLUE}>
					{showBs ? '⌫ Backspace' : 'Delete'}
				</Big>
				<Big a={appear(f, at(0.05), 8)} size={44}>
					{showBs ? '← eats the left' : 'eats the right →'}
				</Big>
			</Side>
		);
	} else if (mode === 'shift') {
		const sh0 = at(0.22);
		const aT = at(0.36);
		const sh1 = at(0.5);
		held = (id) => (id === 'shift' ? hold(f, sh0, sh1) : 0);
		evs = [{t: aT, k: 'A'}, ...typeOut('mina', at(0.74), at(0.9))];
		const grow = pop(f, fps, aT);
		side = (
			<Side>
				<div style={{display: 'flex', alignItems: 'center', gap: 30, fontSize: 120, fontWeight: 800}}>
					<span style={{opacity: appear(f, aT - 6, 6)}}>a</span>
					<span style={{fontSize: 70, color: topic.accent, opacity: appear(f, aT, 6)}}>→</span>
					<span style={{transform: `scale(${grow})`, display: 'inline-block', color: topic.accent}}>A</span>
				</div>
				<div style={{display: 'flex', gap: 22, fontSize: 38, fontWeight: 800}}>
					<span style={{opacity: appear(f, sh0, 6)}}>hold ⇧</span>
					<span style={{opacity: appear(f, aT, 6)}}>tap a</span>
					<span style={{opacity: appear(f, sh1, 6), color: colors.good}}>let go</span>
				</div>
			</Side>
		);
	} else if (mode === 'symbol') {
		start = ['Amina', ''];
		caret = [1, 0];
		const atT = at(0.5);
		held = (id) => (id === 'shift' ? hold(f, atT - 10, atT + 8) : 0);
		glow = (id) => (id === '2' ? appear(f, at(0.05), 8) : 0);
		evs = [...typeOut('amina', at(0.3), at(0.44)), {t: atT, k: '@'}, ...typeOut('example.com', at(0.6), at(0.85))];
		size = 60;
		side = (
			<Side>
				<div style={{display: 'flex', alignItems: 'center', gap: 20}}>
					<Keycap label="Shift ⇧" w={170} h={100} size={32} down={hold(f, atT - 10, atT + 8)} glow={hold(f, atT - 10, atT + 8)} />
					<span style={{fontSize: 50, fontWeight: 800}}>+</span>
					<Keycap label="2" top="@" w={110} h={110} size={50} down={tap(f, atT, 6)} glow={appear(f, at(0.05), 8)} />
					<span style={{fontSize: 50, fontWeight: 800}}>=</span>
					<span style={{fontSize: 90, fontWeight: 800, color: BLUE, opacity: appear(f, atT, 6)}}>@</span>
				</div>
				<div style={{fontSize: 34, fontWeight: 700, color: colors.muted, marginTop: 18, opacity: appear(f, at(0.88), 8)}}>Check your keyboard</div>
			</Side>
		);
	} else if (mode === 'caps') {
		const on = at(0.12);
		const off = at(0.62);
		caps = f >= on && f < off ? 1 : 0;
		evs = [{t: on, k: 'CAPS'}, ...typeOut('MARKET', at(0.24), at(0.4)), {t: off, k: 'CAPS'}, ...typeOut(' day', at(0.68), at(0.8))].filter((e) => e.k !== 'CAPS');
		held = (id) => (id === 'caps' ? Math.max(tap(f, on, 8), tap(f, off, 8)) : 0);
		glow = (id) => (id === 'caps' ? appear(f, on - 10, 6) : 0);
		const closed = interpolate(f, [on, on + 14, off, off + 14], [0, 1, 1, 0], clamp);
		const ledPulse = caps ? appear(f, at(0.44), 8) : 0;
		side = (
			<Side>
				<div style={{position: 'relative', width: 360, height: 150}}>
					{/* posts */}
					<div style={{position: 'absolute', left: 0, top: 0, width: 16, height: 150, background: '#8B6B33', borderRadius: 4}} />
					<div style={{position: 'absolute', right: 0, top: 0, width: 16, height: 150, background: '#8B6B33', borderRadius: 4}} />
					{[0, 1].map((s) => (
						<div
							key={s}
							style={{
								position: 'absolute',
								left: s === 0 ? 16 : 180,
								top: 20,
								width: 164,
								height: 110,
								transformOrigin: s === 0 ? 'left center' : 'right center',
								transform: `scaleX(${0.15 + 0.85 * closed})`,
								display: 'flex',
								justifyContent: 'space-between',
								border: '8px solid #B88A4A',
								borderLeftWidth: 8,
								boxSizing: 'border-box',
							}}
						>
							{[0, 1, 2].map((b) => (
								<div key={b} style={{width: 10, background: '#B88A4A'}} />
							))}
						</div>
					))}
					<div style={{position: 'absolute', left: 150, top: 40, fontSize: 60}}>{closed > 0.5 ? '🔒' : '🔓'}</div>
				</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, fontSize: 40, fontWeight: 800}}>
					<span style={{width: 26, height: 26, borderRadius: 13, background: caps ? LED_ON : '#C9C2B4', boxShadow: caps ? `0 0 ${12 + 12 * ledPulse}px ${LED_ON}` : 'none'}} />
					{f > off + 6 && f > at(0.86) ? (
						<span style={{color: colors.good}}>Always open it ✓</span>
					) : caps ? (
						<span>light ON: ALL CAPITALS</span>
					) : f > off ? (
						<span style={{color: colors.good}}>gate open: small letters</span>
					) : (
						<span style={{color: colors.muted}}>light off</span>
					)}
				</div>
			</Side>
		);
	}

	const {lines, cl, cc} = simulate(start, caret, evs, f);
	return (
		<Stage>
			<Page lines={lines} cl={cl} cc={cc} f={f} size={size} caretGlow={caretGlow} eaten={eaten} />
			{extra}
			{side}
			<Keyboard f={f} evs={evs} glow={glow} held={held} caps={caps} dimAll={dimAll} />
		</Stage>
	);
};

export const visuals = {KeysDemo};
