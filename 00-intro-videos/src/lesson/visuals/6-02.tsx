import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {HAND} from './3-01';
import {Abs, Arrow, Phone, Tag, Tap, cueClock, ease, hookCue, lerp} from './6-01';
import {measure} from './1-13';
import lessonJson from '../../lessons/6-02.json';

/* ================================================================== */
/* PAPER PROTOTYPE KIT (exported)                                       */
/*  <PaperSheet>  white paper · <Pen> pencil lines that draw themselves  */
/*  <PText>  handwriting · <Pencil>, <Eraser>, <Sticky>                  */
/*  <GreetingSketch p={{...}}/>  the greeting app in pencil              */
/*  <GreetingClean/>             the same parts as a real phone screen   */
/* ================================================================== */

export const LEAD = '#4B4F55';

export const PaperSheet: React.FC<{x: number; y: number; w: number; h: number; rot?: number; z?: number; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, z, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#FFFEFA', borderRadius: 8, boxShadow: '0 8px 22px rgba(60,40,10,0.22)', transform: `rotate(${rot}deg)`, zIndex: z}}>{children}</div>
);

/** A pencil line: any SVG path, drawn as p goes 0..1. */
export const Pen: React.FC<{d: string; p?: number; w?: number; color?: string; fill?: string; o?: number; dash?: boolean}> = ({d, p = 1, w = 5, color = LEAD, fill = 'none', o = 1, dash}) =>
	p <= 0 || o <= 0 ? null : (
		<svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: o}}>
			{dash ? (
				<path d={d} fill={fill} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray="14 14" />
			) : (
				<>
					<path d={d} fill={p >= 1 ? fill : 'none'} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - p} />
					<path d={d} fill="none" stroke={color} strokeWidth={w * 0.4} opacity={0.5} strokeLinecap="round" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - p} transform="translate(2.5,-2)" />
				</>
			)}
		</svg>
	);

/** Slightly uneven rounded rectangle, as a hand would draw it. */
export const roundRect = (x: number, y: number, w: number, h: number, r: number) =>
	`M${x + r},${y + 2} Q${x + w / 2},${y - 3} ${x + w - r},${y + 1} Q${x + w},${y} ${x + w - 1},${y + r} Q${x + w + 3},${y + h / 2} ${x + w},${y + h - r} Q${x + w},${y + h} ${x + w - r},${y + h - 1} Q${x + w / 2},${y + h + 3} ${x + r},${y + h} Q${x},${y + h} ${x + 1},${y + h - r} Q${x - 3},${y + h / 2} ${x},${y + r} Q${x},${y} ${x + r},${y + 2}`;

/** Where the pencil tip is on the edge of a box at p. */
const onRect = (x: number, y: number, w: number, h: number, p: number) => {
	const L = 2 * (w + h) * p;
	if (L < w) return {x: x + L, y};
	if (L < w + h) return {x: x + w, y: y + L - w};
	if (L < 2 * w + h) return {x: x + w - (L - w - h), y: y + h};
	return {x, y: y + h - (L - 2 * w - h)};
};

/** Handwriting revealed from the left. */
export const PText: React.FC<{x: number; y: number; text: string; p?: number; size?: number; color?: string; center?: number; bold?: boolean; o?: number}> = ({x, y, text, p = 1, size = 50, color = LEAD, center, o = 1}) =>
	p <= 0 || o <= 0 ? null : (
		<div style={{position: 'absolute', left: x, top: y, width: center, textAlign: center ? 'center' : undefined, fontFamily: `${HAND}, "Noto Color Emoji"`, fontWeight: 700, fontSize: size, lineHeight: 1.15, color, whiteSpace: 'pre', opacity: o, clipPath: `inset(-20% ${(1 - p) * 100}% -20% -5%)`}}>{text}</div>
	);

/** Pencil whose point is at (x, y). */
export const Pencil: React.FC<{x: number; y: number; o?: number; s?: number}> = ({x, y, o = 1, s = 1}) =>
	o <= 0.01 ? null : (
		<svg width={1} height={1} style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o, zIndex: 45, filter: 'drop-shadow(5px 7px 4px rgba(0,0,0,0.25))'}}>
			<g transform={`scale(${s}) rotate(38)`}>
				<path d="M0,0 L-13,-34 H13 Z" fill="#EBC79A" />
				<path d="M0,0 L-5,-13 H5 Z" fill="#33363A" />
				<path d="M-13,-34 H13 V-150 H-13 Z" fill="#F2B705" />
				<path d="M-4.5,-34 H4.5 V-150 H-4.5 Z" fill="#FFD85A" />
				<path d="M-13,-150 H13 V-164 H-13 Z" fill="#B9C0C6" />
				<path d="M-13,-164 V-178 Q-13,-186 0,-186 Q13,-186 13,-178 V-164 Z" fill="#E88B8B" />
			</g>
		</svg>
	);

export const Eraser: React.FC<{x: number; y: number; o?: number; w?: number}> = ({x, y, o = 1, w = 120}) =>
	o <= 0.01 ? null : (
		<div style={{position: 'absolute', left: x - w / 2, top: y - w * 0.27, width: w, height: w * 0.54, borderRadius: 12, background: 'linear-gradient(90deg,#F08C8C 58%,#4A78B8 58%)', border: '3px solid #B75C5C', boxSizing: 'border-box', transform: 'rotate(-18deg)', opacity: o, zIndex: 46, boxShadow: '4px 8px 8px rgba(0,0,0,0.25)'}} />
	);

/** Yellow sticky note, slapped on with a small bounce (s 0..1). */
export const Sticky: React.FC<{x: number; y: number; text: string; s: number; w?: number; h?: number; size?: number}> = ({x, y, text, s, w = 230, h = 150, size = 58}) =>
	s <= 0.01 ? null : (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#FFE66B', transform: `rotate(-5deg) scale(${1.7 - 0.7 * s})`, opacity: Math.min(1, s * 1.5), boxShadow: '5px 10px 14px rgba(0,0,0,0.26)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HAND, fontWeight: 700, fontSize: size, color: '#5A4500', zIndex: 20}}>{text}</div>
	);

/* ---------- the greeting app, in pencil and clean ---------------------- */

export const GW = 370;
export const GH = 610;
/** Places of the four parts inside the 370 x 610 phone. */
export const GP = {
	label: {x: 34, y: 62, w: 302, h: 66},
	box: {x: 34, y: 152, w: 302, h: 74},
	button: {x: 34, y: 258, w: 302, h: 112},
	answer: {x: 34, y: 470, w: 302, h: 84},
};
type SketchP = {phone?: number; label?: number; box?: number; hint?: number; button?: number; btnText?: number; answer?: number; arrow?: number; name?: number; hello?: number};
type SketchO = {phone?: number; label?: number; box?: number; button?: number; answer?: number; arrow?: number};

export const GreetingSketch: React.FC<{x: number; y: number; p: SketchP; o?: SketchO; arrowHot?: number; empty?: boolean}> = ({x, y, p, o = {}, arrowHot = 0, empty}) => {
	const topic = useTopic();
	const {label: L, box: B, button: N, answer: A} = GP;
	const ay1 = N.y + N.h / 2;
	const ay2 = A.y + A.h / 2;
	const ap = p.arrow ?? 0;
	const col = arrowHot > 0 ? topic.accent : LEAD;
	return (
		<div style={{position: 'absolute', left: x, top: y, zIndex: 6}}>
			<Pen d={roundRect(4, 4, GW - 8, GH - 8, 46)} p={p.phone ?? 0} w={7} o={o.phone ?? 1} />
			<Pen d={`M${GW / 2 - 34},28 h68`} p={((p.phone ?? 0) - 0.8) * 5} o={o.phone ?? 1} />
			<PText x={L.x} y={L.y} center={L.w} text="Welcome!" size={62} p={p.label ?? 0} o={o.label ?? 1} />
			<Pen d={roundRect(B.x, B.y, B.w, B.h, 8)} p={p.box ?? 0} o={o.box ?? 1} />
			<PText x={B.x + 18} y={B.y + 12} text="Type your name" size={42} color="#9A9DA2" p={p.hint ?? 0} o={(o.box ?? 1) * ((p.name ?? 0) > 0 ? 0 : 1)} />
			<PText x={B.x + 18} y={B.y + 9} text="Amina" size={48} p={p.name ?? 0} o={o.box ?? 1} />
			<Pen d={roundRect(N.x, N.y, N.w, N.h, 34)} p={p.button ?? 0} w={7} o={o.button ?? 1} fill="#F1EFEA" />
			<PText x={N.x} y={N.y + 26} center={N.w} text="SAY HELLO" size={48} p={p.btnText ?? 0} o={o.button ?? 1} />
			<Pen d={roundRect(A.x, A.y, A.w, A.h, 8)} p={p.answer ?? 0} w={4} dash o={(o.answer ?? 1) * Math.min(1, (p.answer ?? 0) * 2)} />
			<PText x={A.x} y={A.y + 16} center={A.w} text="Hello, Amina!" size={46} color="#27408B" p={p.hello ?? 0} o={o.answer ?? 1} />
			{empty ? <PText x={A.x} y={A.y + 18} center={A.w} text="(empty)" size={42} color="#9A9DA2" /> : null}
			<Pen d={`M${N.x - 6},${ay1} C${N.x - 130},${ay1 + 10} ${N.x - 130},${ay2 - 10} ${A.x - 14},${ay2}`} p={ap} w={8 + arrowHot * 4} color={col} o={o.arrow ?? 1} />
			<Pen d={`M${A.x - 40},${ay2 - 26} L${A.x - 12},${ay2} L${A.x - 42},${ay2 + 22}`} p={(ap - 0.9) * 10} w={8 + arrowHot * 4} color={col} o={o.arrow ?? 1} />
		</div>
	);
};

/** The clean version; o.* fades each part in (same places as the pencil). */
export const GreetingClean: React.FC<{x: number; y: number; o?: SketchO; name?: string; hello?: string}> = ({x, y, o = {}, name = 'Amina', hello = 'Hello, Amina!'}) => {
	const topic = useTopic();
	const at = (r: {x: number; y: number; w: number; h: number}, k = 1, st: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', left: x + r.x, top: y + r.y, width: r.w, height: r.h, boxSizing: 'border-box', opacity: k, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 800, zIndex: 7, whiteSpace: 'nowrap', ...st});
	return (
		<>
			<Phone x={x} y={y} w={GW} h={GH} o={o.phone ?? 1} />
			<div style={at(GP.label, o.label, {fontSize: 48, color: topic.accent})}>Welcome!</div>
			<div style={at(GP.box, o.box, {justifyContent: 'flex-start', padding: '0 18px', border: '3px solid #B9B2A3', borderRadius: 12, background: 'white', fontWeight: 600})}>{name || <span style={{color: '#9A9486', fontSize: 33}}>Type your name</span>}</div>
			<div style={at(GP.button, o.button, {background: topic.accent, color: 'white', borderRadius: 26, fontSize: 42})}>SAY HELLO</div>
			<div style={at(GP.answer, o.answer, {color: BLUE_TXT, fontSize: 42})}>{hello}</div>
		</>
	);
};
const BLUE_TXT = '#1F5FA8';

/* ---------- 1. the house plan ------------------------------------------ */

const HousePlan: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lessonJson, beats[0].dur);
	const tDraw = cue('First he draws');
	const tDoor = cue('If the door');
	const tRub = cue('he rubs it');
	const tCheap = cue('That is cheap');
	const tWall = cue('Breaking a wall');
	const tExp = cue('expensive');
	const bricks = 1 - ease(f, tDraw - 12, tDraw);
	const draw = ease(f, tDraw, tDraw + 26);
	const bad = ease(f, tDraw + 24, tDoor + 6);
	const rub = ease(f, tRub, tRub + 26);
	const good = ease(f, tCheap - 6, tCheap + 16);
	const pos = f < tRub ? (draw < 1 ? onRect(170, 190, 360, 210, draw) : onRect(200, 160, 74, 120, bad)) : onRect(310, 262, 90, 138, good);
	const hit = f > tWall ? Math.abs(Math.sin((f - tWall) / 5)) : 0;
	return (
		<div style={{position: 'relative', width: 1700, height: 460}}>
			<PaperSheet x={60} y={4} w={700} h={446} rot={-1}>
				<Pen d="M170,190 V400 H530 V190" p={draw} w={7} />
				<Pen d="M130,200 L350,50 L570,200 Z" p={draw} w={7} />
				<Pen d={roundRect(440, 250, 60, 60, 4)} p={ease(f, tDraw + 16, tDraw + 34)} />
				<Pen d={roundRect(200, 160, 74, 120, 4)} p={bad} w={6} o={1 - rub} fill="#EAD9C4" />
				<Pen d="M237,220 m-100,0 a100,86 0 1 0 200,0 a100,86 0 1 0 -200,0" p={ease(f, tDoor + 6, tDoor + 24)} o={1 - rub} color={colors.bad} w={7} />
				<Pen d={roundRect(310, 262, 90, 138, 4)} p={good} w={6} fill="#EAD9C4" />
				<Pencil {...pos} o={f > tDraw - 2 && (f < tDoor + 10 || (f > tCheap - 8 && f < tWall)) ? 1 : 0} />
				<Eraser x={237 + Math.sin(f / 2.2) * 50} y={lerp(170, 270, rub)} o={appear(f, tRub - 8, 6) * (1 - appear(f, tRub + 28, 8))} />
				<Tag x={600} y={400} text="✓ cheap" s={f < tCheap ? 0 : pop(f, fps, tCheap)} color={colors.good} mid size={48} />
			</PaperSheet>
			<Abs x={860} y={60} o={bricks} style={{fontSize: 190, lineHeight: 1, letterSpacing: 10}}>🧱🧱🧱</Abs>
			<Abs x={1080} y={30} o={bricks * appear(f, cue('with bricks'), 8)} style={{fontSize: 210, fontWeight: 900, color: colors.bad, lineHeight: 1}}>✗</Abs>
			{f > tWall - 14 ? (
				<Abs x={840} y={20} w={560} h={420} o={appear(f, tWall - 12, 12)}>
					{Array.from({length: 7}).map((_, r) =>
						[0, 1, 2, 3].map((c) => {
							const gone = f > tWall + 26 && ((r === 2 && c === 1) || (r === 3 && c > 0 && c < 3) || (r === 4 && c === 1));
							const fall = gone ? f - tWall - 26 : 0;
							return <div key={`${r}${c}`} style={{position: 'absolute', left: c * 128 + (r % 2 ? 34 : 0), top: r * 58 + fall * fall * 0.6, width: 122, height: 52, borderRadius: 6, background: ['#B5532F', '#C4633C', '#A94A28'][(r * 5 + c * 2) % 3], opacity: gone ? Math.max(0, 1 - fall / 24) : 1, transform: `rotate(${fall * 2}deg)`}} />;
						}),
					)}
					<div style={{position: 'absolute', left: 280, top: 70, fontSize: 190, lineHeight: 1, transformOrigin: '80% 90%', transform: `rotate(${-10 - hit * 40}deg)`}}>🔨</div>
				</Abs>
			) : null}
			<Tag x={1560} y={170} text="✗" s={f < tExp ? 0 : pop(f, fps, tExp)} color={colors.bad} mid size={110} />
			<Tag x={1560} y={320} text="expensive" s={f < tExp ? 0 : pop(f, fps, tExp + 4)} color={colors.bad} mid size={48} />
		</div>
	);
};

/* ---------- 2. drawing the greeting app -------------------------------- */

const SX = 330;
const SY = 10;
const RX = 790;

const DrawGreeting: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '6-02/DrawGreeting', beat, beats);
	const done = (b: number) => (beat > b ? 1 : 0);
	const p: SketchP = {phone: 1, label: done(1), box: done(2), hint: done(2), button: done(3), btnText: done(3)};
	let pen: {x: number; y: number} | null = null;
	const extra: React.ReactNode[] = [];
	const rows: [number, string, string, number][] = [
		[1, 'Label', 'words to read', GP.label.y + 33],
		[2, 'TextBox', 'type in it', GP.box.y + 37],
		[3, 'Button', 'press it', GP.button.y + 56],
	];
	let tagAt = 0;
	const meanAt = beat === 1 ? cue('words to read') : beat === 2 ? cue('to type in') : beat === 3 ? cue('something to press') : 0;
	let hot = 0;
	if (beat === 0) {
		const a = ease(f, 8, cue('We call it') + 10);
		p.phone = a;
		if (a < 1) pen = onRect(0, 0, GW, GH, a);
		const tP = cue('paper prototype');
		const tM = cue('Prototype means');
		const tC = cue('Paper is cheap');
		const tR = cue('A pencil can');
		const scr = ease(f, tC - 6, tR - 6);
		const rub = ease(f, tR + 14, tR + 44);
		const zig = 'M80,300 L280,240 L100,380 L290,330 L120,450 L280,420';
		extra.push(
			<div key="z" style={{position: 'absolute', left: SX, top: SY, zIndex: 7}}><Pen d={zig} p={scr} o={1 - rub} w={6} /></div>,
			<Pencil key="p2" x={SX + lerp(80, 280, scr)} y={SY + lerp(300, 420, scr)} o={f > tC - 8 && f < tR ? 1 : 0} />,
			<Eraser key="e" x={SX + 185 + Math.sin(f / 2.2) * 90} y={SY + lerp(260, 430, rub)} o={appear(f, tR + 4, 8) * (1 - appear(f, tR + 48, 8))} w={150} />,
			<Tag key="t1" x={RX + 90} y={130} text="Paper prototype" s={f < tP ? 0 : pop(f, fps, tP)} size={68} />,
			<Abs key="t2" x={RX + 90} y={200} o={appear(f, tM, 10)} style={{fontSize: 56, fontWeight: 700}}>prototype = first try</Abs>,
			<Abs key="t3" x={RX + 90} y={330} o={appear(f, tC, 10)} style={{fontSize: 56, fontWeight: 700, color: colors.good}}>✓ paper is cheap</Abs>,
			<Abs key="t4" x={RX + 90} y={420} o={appear(f, tR, 10)} style={{fontSize: 56, fontWeight: 700, color: colors.good}}>✓ pencil rubs out</Abs>,
		);
	}
	if (beat === 1) {
		const t = cue('Welcome');
		p.label = ease(f, t - 6, t + 26);
		tagAt = cue('called a Label');
		const w = measure('Welcome!', 62, HAND, 700);
		if (p.label < 1) pen = {x: GP.label.x + GP.label.w / 2 - w / 2 + w * p.label, y: GP.label.y + 50};
	}
	if (beat === 2) {
		const t = cue('Type your name');
		p.box = ease(f, 8, t - 6);
		p.hint = ease(f, t, t + 26);
		tagAt = cue('Text Box');
		if (p.box < 1) pen = onRect(GP.box.x, GP.box.y, GP.box.w, GP.box.h, p.box);
		else if (p.hint < 1) pen = {x: GP.box.x + 18 + 250 * p.hint, y: GP.box.y + 50};
	}
	if (beat === 3) {
		const t = cue('Say hello');
		p.button = ease(f, 8, t - 6);
		p.btnText = ease(f, t, t + 24);
		tagAt = cue('Button');
		if (p.button < 1) pen = onRect(GP.button.x, GP.button.y, GP.button.w, GP.button.h, p.button);
		else if (p.btnText < 1) pen = {x: GP.button.x + 26 + 250 * p.btnText, y: GP.button.y + 68};
		const tt = cue('as big as');
		const k = ease(f, tt - 6, tt + 14);
		extra.push(
			<Abs key="th" x={SX + GP.button.x + 104 + (1 - k) * 170} y={SY + GP.button.y + 4 + (1 - k) * 150} o={k} z={30}>
				<svg width={100} height={330} viewBox="0 0 100 330" style={{overflow: 'visible'}}>
					<path d="M6,330 V54 Q6,0 50,0 Q94,0 94,54 V330" fill="rgba(141,85,54,0.42)" stroke="#6B3F27" strokeWidth={6} strokeDasharray="16 10" />
					<path d="M26,66 V38 Q26,14 50,14 Q74,14 74,38 V66 Q50,82 26,66 Z" fill="rgba(255,226,206,0.85)" stroke="#6B3F27" strokeWidth={4} />
				</svg>
			</Abs>,
			<Abs key="tl" x={RX} y={480} o={appear(f, tt, 10)} style={{fontSize: 50, fontWeight: 700}}>big, like your thumb</Abs>,
		);
	}
	if (beat === 4) {
		const tA = cue('draw an arrow');
		const tW = cue('When I press');
		const tS = cue('the phone says');
		const tH = cue('Hello, Amina');
		const tE = cue('Every button');
		p.name = ease(f, 2, 16);
		p.answer = ease(f, 6, 20);
		p.arrow = ease(f, tA, tW + 4);
		p.hello = ease(f, tH - 8, tH + 18);
		hot = f > tE ? 0.6 + 0.4 * Math.sin((f - tE) / 5) : 0;
		if (p.arrow > 0 && p.arrow < 1) {
			const a = p.arrow;
			const u = 1 - a;
			const {button: N, answer: A} = GP;
			const y1 = N.y + N.h / 2;
			const y2 = A.y + A.h / 2;
			pen = {x: u ** 3 * (N.x - 6) + 3 * u * a * (N.x - 130) + a ** 3 * (A.x - 14), y: u ** 3 * y1 + 3 * u * u * a * (y1 + 10) + 3 * u * a * a * (y2 - 10) + a ** 3 * y2};
		}
		const s = f < tH ? 0 : pop(f, fps, tH);
		extra.push(
			f > tW + 2 && f < tE ? <Tap key="tap" x={SX + 185} y={SY + GP.button.y + 66} f={f} at={tW + 24} o={appear(f, tW + 2, 10) * (1 - appear(f, tS + 10, 10))} size={120} /> : null,
			<Abs key="b" x={RX + 20} y={455} s={s} origin="left center" style={{background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 40, padding: '20px 40px', fontSize: 60, fontWeight: 800, whiteSpace: 'nowrap'}}>
				🔊 Hello, Amina!
				<svg width={50} height={40} style={{position: 'absolute', left: -42, top: 34}}><path d="M46,4 L4,22 L46,36" fill="white" stroke={topic.accent} strokeWidth={6} strokeLinejoin="round" /></svg>
			</Abs>,
		);
	}
	return (
		<>
			<PaperSheet x={170} y={-6} w={600} h={644} />
			<GreetingSketch x={SX} y={SY} p={p} arrowHot={Math.max(0, hot)} />
			{pen ? <Pencil x={SX + pen.x} y={SY + pen.y} /> : null}
			{beat > 0 ? rows.map(([b, name, means, y]) => {
				const s = beat > b ? 1 : beat === b && f >= tagAt ? pop(f, fps, tagAt) : 0;
				const m = beat > b ? 1 : beat === b ? appear(f, meanAt, 10) : 0;
				return m <= 0 ? null : (
					<React.Fragment key={name}>
						<Arrow x1={RX + 8} y1={SY + y} x2={SX + GW - 14} y2={SY + y} p={m} w={7} color={colors.muted} />
						<Tag x={RX + 20} y={SY + y} text={name} s={s} size={52} />
						<Abs x={RX + 320} y={SY + y - 34} o={m} style={{fontSize: 50, fontWeight: 700, whiteSpace: 'nowrap'}}>{means}</Abs>
					</React.Fragment>
				);
			}) : null}
			{extra}
		</>
	);
};

/* ---------- 3. more parts ---------------------------------------------- */

const HerdSketch: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-02/HerdSketch', beat, beats);
	const tS = cue('A Spinner');
	const g = [cue('Goat'), cue('Cow'), cue('Sheep')];
	const tL = cue('A List View');
	const tN = cue('A Notifier');
	const tK = cue('use a sticky');
	const X = 330;
	const pick = f > tL - 6 ? 0 : 1;
	const open = appear(f, g[0] - 6, 10) * pick;
	const lines = ['Goat    A12', 'Cow     B03', 'Sheep  C07', 'Goat    A15'];
	const tags: [number, string, string, number][] = [
		[tS + 10, 'Spinner', 'choose one', 160],
		[tL + 6, 'ListView', 'many lines', 350],
		[tN + 6, 'Notifier', 'a pop-up', 540],
	];
	return (
		<>
			<PaperSheet x={170} y={-6} w={600} h={644} />
			<div style={{position: 'absolute', left: X, top: 10}}>
				<Pen d={roundRect(4, 4, GW - 8, GH - 8, 46)} p={ease(f, 0, 26)} w={7} />
				<PText x={34} y={38} center={302} text="Herd book" size={56} p={ease(f, 14, 34)} />
				<Pen d={roundRect(34, 114, 302, 70, 8)} p={ease(f, tS - 4, tS + 18)} />
				<PText x={54} y={122} text="Goat" size={48} p={ease(f, tS + 14, tS + 26)} />
				<Pen d="M286,138 H318 L302,162 Z" p={ease(f, tS + 18, tS + 28)} fill={LEAD} />
				{lines.map((l, i) => {
					const at = tL + i * 9;
					return (
						<React.Fragment key={i}>
							<PText x={44} y={222 + i * 62} text={l} size={44} p={ease(f, at, at + 14)} />
							<Pen d={`M36,${276 + i * 62} h298`} w={3} p={ease(f, at + 4, at + 16)} />
						</React.Fragment>
					);
				})}
				{open > 0 ? (
					<div style={{position: 'absolute', left: 34, top: 188, width: 302, height: 212, background: '#FFFEFA', opacity: open}}>
						<Pen d={roundRect(0, 0, 302, 212, 6)} />
						{['Goat', 'Cow', 'Sheep'].map((a, i) => (
							<React.Fragment key={a}>
								<div style={{position: 'absolute', left: 8, top: 8 + i * 66, width: 286, height: 64, background: '#FFE27A', opacity: f >= g[i] && f < (g[i + 1] ?? 1e9) ? 0.9 : 0}} />
								<PText x={22} y={12 + i * 66} text={a} size={46} p={ease(f, g[i] - 4, g[i] + 8)} />
							</React.Fragment>
						))}
					</div>
				) : null}
				<Pen d={roundRect(66, 486, 240, 80, 24)} p={ease(f, tN - 22, tN - 6)} w={4} />
				<PText x={66} y={498} center={240} text="SAVE" size={44} p={ease(f, tN - 12, tN - 2)} />
			</div>
			<Sticky x={X + 82} y={456} text="Saved!" s={f < tN + 14 ? 0 : pop(f, fps, tN + 14)} />
			{tags.map(([at, n, m, y]) => {
				const s = f < at ? 0 : pop(f, fps, at);
				return (
					<React.Fragment key={n}>
						<Arrow x1={RX + 8} y1={y} x2={X + GW - 16} y2={y} p={Math.min(1, s)} w={7} color={colors.muted} />
						<Tag x={RX + 20} y={y} text={n} s={s} size={52} />
						<Abs x={RX + 330} y={y - 34} o={Math.min(1, s)} style={{fontSize: 50, fontWeight: 700, whiteSpace: 'nowrap'}}>{m}</Abs>
					</React.Fragment>
				);
			})}
			<Abs x={RX + 330} y={572} o={appear(f, tK, 10)} style={{fontSize: 44, fontWeight: 700, color: colors.muted, whiteSpace: 'nowrap'}}>on paper: a sticky note</Abs>
		</>
	);
};

/* ---------- 4. paper becomes a phone ----------------------------------- */

const PaperToPhone: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '6-02/PaperToPhone', beat, beats);
	const tC = cue('you will find');
	const tM = cue('and your drawing') - 6;
	const m = (i: number) => ease(f, tM + i * 9, tM + 18 + i * 9);
	const k = {phone: m(0), label: m(1), box: m(2), button: m(3), answer: m(4), arrow: m(4)};
	const inv = Object.fromEntries(Object.entries(k).map(([n, v]) => [n, 1 - v])) as SketchO;
	const rows: [string, number, string][] = [['Label', GP.label.y + 33, 'Aa'], ['TextBox', GP.box.y + 37, '▭'], ['Button', GP.button.y + 56, '▬']];
	const pc = f < tC ? 0 : pop(f, fps, tC);
	const X = 230;
	return (
		<>
			<Abs x={0} y={0} o={1 - k.phone}><PaperSheet x={X - 160} y={-6} w={590} h={644} /></Abs>
			<GreetingSketch x={X} y={SY} p={{phone: 1, label: 1, box: 1, name: 1, button: 1, btnText: 1, answer: 1, arrow: 1, hello: 1}} o={inv} />
			<GreetingClean x={X} y={SY} o={k} />
			{rows.map(([n, y], i) => {
				const at = 10 + i * 10;
				return (
					<React.Fragment key={n}>
						<Arrow x1={X + GW + 52} y1={SY + y} x2={X + GW - 14} y2={SY + y} w={7} color={colors.muted} p={appear(f, at, 8)} />
						<Tag x={X + GW + 64} y={SY + y} text={n} s={f < at ? 0 : pop(f, fps, at)} size={52} />
					</React.Fragment>
				);
			})}
			<Abs x={1070} y={30} w={600} h={560} s={pc}>
				<div style={{height: 440, borderRadius: 24, background: '#26302B', padding: 18, boxSizing: 'border-box'}}>
					<div style={{height: '100%', borderRadius: 10, background: 'white', overflow: 'hidden'}}>
						<div style={{background: '#EDF1E4', fontSize: 34, fontWeight: 800, padding: '12px 24px', borderBottom: `3px solid ${colors.line}`}}>App Inventor</div>
						{rows.map(([n], i) => {
							const at = tC + 16 + i * 12;
							return (
								<div key={n} style={{margin: '14px 24px 0', height: 82, borderRadius: 14, border: `4px solid ${f > at ? topic.accent : colors.line}`, background: f > at ? topic.soft : 'white', fontSize: 40, fontWeight: 800, display: 'flex', alignItems: 'center', padding: '0 24px', justifyContent: 'space-between'}}>
									{n}<span style={{color: colors.good, opacity: appear(f, at, 8)}}>✓ same name</span>
								</div>
							);
						})}
					</div>
				</div>
				<div style={{height: 34, margin: '0 -40px', background: '#8D958F', borderRadius: '0 0 26px 26px'}} />
			</Abs>
		</>
	);
};

/* ---------- 5. testing with a partner ---------------------------------- */

const Person: React.FC<{x: number; face: string; name: React.ReactNode; hot: number}> = ({x, face, name, hot}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: x, top: 60, width: 360, textAlign: 'center'}}>
			<div style={{width: 220, height: 220, borderRadius: 110, margin: '0 auto', background: hot > 0 ? topic.soft : 'white', border: `7px solid ${hot > 0 ? topic.accent : colors.line}`, boxSizing: 'border-box', fontSize: 140, lineHeight: '200px'}}>{face}</div>
			<div style={{fontSize: 48, fontWeight: 800, marginTop: 14, lineHeight: 1.2}}>{name}</div>
		</div>
	);
};

const PartnerTest: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-02/PartnerTest', beat, beats);
	const tU = cue('The user presses');
	const tP = cue('One person is');
	const tQ = cue('does not talk');
	const tN = cue('It only puts');
	const tW = cue('gets stuck');
	const tC = cue('then change');
	const X = 665;
	const slide = ease(f, tN, tN + 32);
	const rub = ease(f, tC + 4, tC + 18);
	const re = ease(f, tC + 20, tC + 38);
	const x2 = lerp(1350, X, slide);
	return (
		<>
			<Person x={120} face="👩🏾" name="User" hot={f > tU && f < tP ? 1 : 0} />
			<Abs x={0} y={0} o={appear(f, tP - 6, 10)}><Person x={1230} face="🧑🏿" name={<>is the phone 📱</>} hot={f > tP && f < tW ? 1 : 0} /></Abs>
			<Tag x={1410} y={440} text="🤐 no talking" mid s={f < tQ || (f > tN - 6 && f < tN + 34) ? 0 : pop(f, fps, f > tN ? tN + 34 : tQ)} color={colors.muted} size={46} />
			<PaperSheet x={X - 24} y={0} w={GW + 48} h={632} />
			<GreetingSketch x={X} y={SY} p={{phone: 1, label: 1, box: 1, name: 1, button: 1, btnText: 1, answer: 1}} empty />
			{f > tN - 2 ? (
				<div style={{position: 'absolute', left: x2, top: 0, zIndex: 15}}>
					<PaperSheet x={-24} y={0} w={GW + 48} h={632}>
						<div style={{position: 'absolute', left: 24, top: SY}}>
							<Pen d={roundRect(4, 4, GW - 8, GH - 8, 46)} w={7} />
							<PText x={34} y={180} center={302} text="Hello, Amina!" size={58} color="#27408B" />
							<PText x={210} y={530} text="back" size={34} o={1 - rub} />
							<Pen d={roundRect(44, 420, 282, 120, 32)} p={re} w={7} fill="#F1EFEA" />
							<PText x={44} y={448} center={282} text="GO BACK" size={50} p={ease(f, tC + 34, tC + 46)} />
						</div>
					</PaperSheet>
				</div>
			) : null}
			{f > tN - 16 ? <Abs x={x2 + GW - 10} y={250} o={appear(f, tN - 14, 10) * (1 - appear(f, tN + 46, 12))} z={41} style={{fontSize: 150, lineHeight: 1, transform: 'rotate(-80deg)'}}>✋🏿</Abs> : null}
			{f > tU - 6 && f < tN + 20 ? <Tap x={X + 185} y={SY + GP.button.y + 62} f={f} at={tU + 26} o={appear(f, tU - 4, 12) * (1 - appear(f, tN - 6, 10))} size={130} /> : null}
			<Sticky x={300} y={440} w={330} h={130} size={48} text="Got stuck here" s={f < tW ? 0 : pop(f, fps, tW)} />
			<div style={{position: 'absolute', left: 0, top: 0, zIndex: 36}}><Arrow x1={640} y1={530} x2={X + 200} y2={SY + 550} p={ease(f, tW + 6, tW + 18) * (f < tC + 12 ? 1 : 0)} color={colors.bad} w={9} /></div>
			<Eraser x={X + 242 + Math.sin(f / 2) * 30} y={SY + 550} o={appear(f, tC - 6, 6) * (1 - appear(f, tC + 20, 6))} />
			<Pencil x={X + onRect(44, 420, 282, 120, re).x} y={SY + onRect(44, 420, 282, 120, re).y} o={re > 0 && re < 1 ? 1 : 0} />
			<Tag x={X + 340} y={SY + 480} text="✓" s={f < tC + 48 ? 0 : pop(f, fps, tC + 48)} color={colors.good} size={56} />
		</>
	);
};

/* ---------- 6. try it: ghost outlines ---------------------------------- */

const TryGhost: Visual = ({beatFrame: f}) => {
	const items = [
		{n: 'Label', t: 'Welcome!', x: 0, r: 8},
		{n: 'TextBox', t: 'Type your name', x: 260, r: 4},
		{n: 'Button', t: 'SAY HELLO', x: 520, r: 34},
		{n: 'Label', t: '(empty)', x: 780, r: 8},
	];
	return (
		<div style={{position: 'relative', height: 300}}>
			{items.map((it, i) => {
				const o = appear(f, 24 + i * 14, 14);
				return (
					<Abs key={i} x={it.x} y={0} o={o} w={230}>
						<div style={{height: 110, position: 'relative'}}>
							<Pen d={roundRect(4, 6, 218, 98, it.r)} dash={i !== 2} w={i === 2 ? 6 : 4} color="#8E939A" />
							<PText x={4} y={32} center={218} text={it.t} size={[40, 34, 36, 40][i]} color="#8E939A" />
						</div>
						<div style={{textAlign: 'center', fontSize: 40, fontWeight: 800, marginTop: 8}}>{it.n}</div>
					</Abs>
				);
			})}
			<Pen d="M640,176 C660,276 880,276 892,184" p={ease(f, 90, 120)} w={9} color="#C86B1A" />
			<Pen d="M868,206 L893,180 L912,212" p={ease(f, 118, 126)} w={9} color="#C86B1A" />
		</div>
	);
};

export const visuals: Record<string, Visual> = {HousePlan, DrawGreeting, HerdSketch, PaperToPhone, PartnerTest, TryGhost};
