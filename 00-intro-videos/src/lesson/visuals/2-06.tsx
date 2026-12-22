import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Btn, Cursor, Dialog, Field, Keycap, Ripple, UI} from './1-13';
import {
	BasketArt,
	Blocks,
	Bubble,
	Monitor,
	PaintedBasket,
	Program,
	Rail,
	RunButtons,
	S,
	Spr,
	SpriteList,
	StageView,
	TinJar,
	clamp,
	cueClock,
	cursorAt,
	buildState,
	inOut,
	layoutScripts,
	lerp,
	quizReveal,
	railY,
	withId,
	type Block,
	type Cat,
	type Script,
	type SpriteTile,
	type Step,
} from './2-05';
import lessonJson from '../../lessons/2-06.json';

/* ------------------------------------------------------------------ */
/* The game itself, run step by step exactly like the blocks:           */
/* go to (random, 140) · change y by -speed until touching · if basket  */
/* then score + 1. The basket moves 20 for each key press.              */
/* ------------------------------------------------------------------ */

const TOP = 140;
const FLOOR = -160;
const CATCH_Y = -110;
export const BASKET_Y = -140;

export type GameFrame = {mx: number; my: number; bx: number; score: number; key: -1 | 0 | 1; popAge: number; drop: number; miss: boolean};

/**
 * Play the game for `frames` frames. drops = [x, catch?][] (repeats).
 * Each loop step takes `every` frames (1 = real speed).
 */
export const playGame = (frames: number, drops: [number, boolean][], speed = 5, every = 1, startX = 0): GameFrame[] => {
	const out: GameFrame[] = [];
	let d = 0;
	let my = TOP;
	let bx = startX;
	let score = 0;
	let popAge = 99;
	for (let i = 0; i <= frames; i++) {
		const [mx, want] = drops[d % drops.length];
		// to miss on purpose, stand well away from the mango
		const goal = want ? Math.round(mx / 20) * 20 : mx > 0 ? -80 : 80;
		let key: -1 | 0 | 1 = 0;
		if (Math.abs(goal - bx) >= 20) {
			key = goal > bx ? 1 : -1;
			if (i % 3 === 0) bx += key * 20;
		}
		if (i % every === 0 && i > 0) my -= speed;
		popAge++;
		const hit = my <= CATCH_Y && my > CATCH_Y - 26 && Math.abs(mx - bx) < 46;
		const ground = my <= FLOOR;
		if (hit) {
			score++;
			popAge = 0;
		}
		out.push({mx, my, bx, score, key, popAge, drop: d, miss: ground && !hit});
		if (hit || ground) {
			d++;
			my = TOP;
		}
	}
	return out;
};

const Mango: React.FC<{x: number; y: number; size?: number; rotten?: boolean; glow?: string}> = ({x, y, size = 40, rotten, glow}) => (
	<Spr x={x} y={y} size={size} glow={glow}>
		<span style={{filter: rotten ? 'sepia(1) saturate(1.8) brightness(0.62)' : undefined}}>🥭</span>
	</Spr>
);

/** "pop" and +1 where the mango was caught. */
const PopMark: React.FC<{x: number; age: number; text?: string; colour?: string}> = ({x, age, text = '+1', colour = colors.good}) =>
	age < 24 ? (
		<Spr x={x} y={-92 + age * 1.6} size={48} opacity={interpolate(age, [0, 4, 16, 24], [0, 1, 1, 0], clamp)}>
			<span style={{fontWeight: 800, color: colour, whiteSpace: 'nowrap', WebkitTextStroke: '6px white', paintOrder: 'stroke fill'}}>{text}</span>
		</Spr>
	) : null;

/** Hook: the finished game, being played. */
export const GamePlay: Visual = ({beatFrame: f, beats}) => {
	const g = playGame(beats[0].dur, [[-120, true], [90, true], [-30, true], [160, false], [40, true], [-170, true], [110, true]])[Math.max(0, Math.floor(f))];
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<StageView x={40} y={0} w={600} outdoor>
				<Spr x={-150} y={95} size={190} emoji="🌳" />
				<Spr x={150} y={95} size={190} emoji="🌳" />
				<Spr x={0} y={105} size={190} emoji="🌳" />
				<Monitor name="score" value={g.score} hot={Math.max(0, 1 - g.popAge / 12)} />
				<PaintedBasket x={g.bx} y={BASKET_Y} scale={1 + Math.max(0, 1 - g.popAge / 10) * 0.12} />
				<Mango x={g.mx} y={g.my} size={46} />
				<PopMark x={g.bx} age={g.popAge} text="pop! +1" />
			</StageView>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* IdeaPanel: the five ideas, lit as they appear in the code            */
/* ------------------------------------------------------------------ */

export const IDEAS = [
	{id: 'event', icon: '👆🏾', bg: '#FFD02E'},
	{id: 'loop', icon: '🔁', bg: '#FFAB19'},
	{id: 'decision', icon: '❓', bg: '#7CCBE8'},
	{id: 'variable', icon: '🥫', bg: '#FF9A5C'},
	{id: 'random', icon: '🎲', bg: '#7BD083'},
] as const;
export type Idea = (typeof IDEAS)[number]['id'];

export const IdeaPanel: React.FC<{x: number; y: number; w: number; h: number; f: number; at: Partial<Record<Idea, number>>; hot?: Idea | null}> = ({x, y, w, h, f, at, hot}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const step = (h - 62) / 5;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: 'white', borderRadius: 20, border: `4px solid ${topic.accent}`, boxSizing: 'border-box', fontFamily: UI}}>
			<div style={{textAlign: 'center', fontSize: 36, fontWeight: 800, color: topic.accent, height: 54, lineHeight: '54px'}}>Ideas</div>
			{IDEAS.map((d, i) => {
				const t = at[d.id];
				const on = t !== undefined && f >= t;
				const s = on ? pop(f, fps, t!) : 0;
				const big = hot === d.id || (on && f - t! < 26 && t! > 0);
				return (
					<div key={d.id} style={{position: 'absolute', left: 12, right: 12, top: 56 + i * step, height: step - 12, borderRadius: 18, border: '3px dashed #CBD3E6', boxSizing: 'border-box'}}>
						{on ? (
							<div style={{position: 'absolute', inset: -3, borderRadius: 18, background: d.bg, color: '#2B1C00', display: 'flex', alignItems: 'center', gap: 6, paddingLeft: 8, fontSize: 33, fontWeight: 800, transform: `scale(${Math.max(0.01, s) * (big ? 1.06 : 1)})`, boxShadow: big ? '0 0 0 7px #FFF04D' : undefined}}>
								<span style={{fontSize: 30}}>{d.icon}</span>
								{d.id}
							</div>
						) : null}
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* A lighter editor: categories, code of one sprite, stage, side panel  */
/* ------------------------------------------------------------------ */

/** Sizes of the panel: `code` = right edge of the code area, `stage` = stage width. */
export const panelGeo = (code: number, stage: number) => {
	const SX = code + 18;
	const LY = 62 + stage * 0.75 + 16;
	return {W: 1700, H: 640, RAIL: 118, CX: 118, CW: code - 118, SX, SY: 62, SW: stage, flag: {x: SX + 26, y: 32}, stop: {x: SX + 84, y: 32}, LY, LH: 124, PX: SX + stage + 16};
};
export type PanelGeo = ReturnType<typeof panelGeo>;
/** Wide code area, for the long `repeat until` block. */
const PN = panelGeo(1046, 394);

export const CodePanel: React.FC<{cat?: Cat | null; g: PanelGeo; owner: React.ReactNode; run?: boolean; stopHot?: boolean; children?: React.ReactNode}> = ({cat, g: PN, owner, run, stopHot, children}) => (
	<div style={{position: 'absolute', left: 0, top: 0, width: PN.W, height: PN.H, fontFamily: UI}}>
		<div style={{position: 'absolute', left: 0, top: 0, width: PN.CX + PN.CW, height: PN.H, borderRadius: 20, overflow: 'hidden', border: '4px solid #B7C2DE', boxSizing: 'border-box', background: 'white', backgroundImage: 'radial-gradient(#D5DBEA 2px, transparent 2.4px)', backgroundSize: '34px 34px'}}>
			<Rail active={cat ?? null} h={PN.H - 8} top={0} w={PN.RAIL - 4} />
			<div style={{position: 'absolute', right: 0, top: 0, background: '#8B5CE6', color: 'white', fontSize: 34, fontWeight: 800, padding: '6px 24px', borderRadius: '0 0 0 18px'}}>{owner}</div>
		</div>
		<RunButtons {...PN.flag} run={run} stopHot={stopHot} size={46} />
		{children}
	</div>
);
/** Where a category dot is in this panel: new blocks fly out from here. */
export const railAt = (cat: Cat) => ({x: 60, y: railY(cat, 632, 0)});
/** One drag from the category list: [when it starts, how long, category, program after it]. */
export const pull = (at: number, len: number, cat: Cat, scripts: Script[], fs?: number): Step => ({at, len, scripts, from: {x: 70, y: railAt(cat).y - 20}, fromScale: 0.35, fs});

const TILES: SpriteTile[] = [
	{name: 'Basket', art: <BasketArt w={92} />},
	{name: 'Mango', art: '🥭'},
];

/* ---------- the Mango program, part by part ---------- */

type Built = {set?: boolean; forever?: boolean; rnd?: boolean; until?: boolean; or?: boolean; edge?: boolean; bask?: boolean; dy?: number | null; iff?: boolean; cond?: boolean; point?: boolean; sound?: boolean};
const id = withId;
export const mangoProgram = (p: Built): Block[] => {
	const loop: Block[] = [id('goto', S.goTo(p.rnd ? id('rnd', S.random(-200, 200)) : 0, 140))];
	if (p.until) {
		const cond = p.or ? id('or', S.or(p.edge ? id('tEdge', S.touching('edge')) : '', p.bask ? id('tBask', S.touching('Basket')) : '')) : '';
		loop.push(id('until', S.repeatUntil(cond, p.dy ? [id('dy', S.changeY(p.dy))] : [])));
	}
	if (p.iff) {
		const body: Block[] = [];
		if (p.point) body.push(id('point', S.changeVar('score', 1)));
		if (p.sound) body.push(id('pop', S.startSound('pop')));
		loop.push(id('if', S.if_(p.cond ? id('tIf', S.touching('Basket')) : '', body)));
	}
	const out: Block[] = [id('flag', S.whenFlag())];
	if (p.set) out.push(id('set0', S.setVar('score', 0)));
	return p.forever ? [...out, id('forever', S.forever(loop))] : [...out, ...loop];
};
const FULL: Built = {set: true, forever: true, rnd: true, until: true, or: true, edge: true, bask: true, dy: -5, iff: true, cond: true, point: true, sound: true};

/** Beats: sprites and tin · basket keys · falling · catch · forever. */
export const MangoBuild: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const D = beats[beat].dur;
	const cue = cueClock(lessonJson, '2-06/MangoBuild', beat, D);
	const X = PN.CX + 22;
	const one = (blocks: Block[], y = 40): Script[] => [{x: X, y, blocks}];

	let steps: Step[] = [];
	let clicks: {at: number; x: number; y: number}[] = [];
	let fs = 32;
	let selected = 1;
	let tiles = TILES;
	let at: Partial<Record<Idea, number>> = {};
	let hot: Idea | null = null;
	let run = false;
	let stopHot = false;
	let score: number | string = 0;
	let scoreAge = 99;
	let showMon = true;
	let cat: Cat | null = null;
	const glow: Record<string, number> = {};
	const stage: React.ReactNode[] = [];
	const extra: React.ReactNode[] = [];
	const tin = {x: PN.SX + 134, y: PN.LY + PN.LH + 10, w: 126};
	let tinS = 1;
	const mangoRow = {at: 0, x: PN.SX + 220, y: PN.LY + 60};

	if (beat === 0) {
		selected = 0;
		const tB = cue('a wide brown', 0.17);
		const tM = cue('a small mango', 0.34);
		const tK = cue('keep the mango', 0.42);
		const tV = cue('then we make', 0.53);
		const tN = cue('called score', 0.68);
		const tT = cue('it is a tin', 0.78);
		const canvas = f < tV - 4;
		const b = inOut(f, tB, tM - 10);
		const m = inOut(f, tM, tK - 2);
		tiles = [
			{...TILES[0], s: pop(f, fps, tM - 12)},
			{...TILES[1], s: pop(f, fps, tK)},
		].filter((_, i) => f >= (i ? tK : tM - 12));
		selected = f >= tK ? 1 : 0;
		if (f >= tM - 12) stage.push(<PaintedBasket key="b" x={0} y={-60} scale={pop(f, fps, tM - 12)} />);
		if (f >= tK) stage.push(<Spr key="m" x={0} y={50} size={40} emoji="🥭" scale={pop(f, fps, tK)} />);
		showMon = f >= tT;
		if (canvas) {
			const isM = f >= tM - 6;
			const px = isM ? 440 + m * 140 : 260 + b * 500;
			extra.push(
				<div key="canvas" style={{position: 'absolute', left: 180, top: 90, width: 800, height: 480, background: 'white', border: '5px solid #8B5CE6', borderRadius: 18, opacity: appear(f, 4, 10)}}>
					<div style={{position: 'absolute', left: 24, top: 14, fontSize: 44, fontWeight: 800, color: '#6A3FC0'}}>Paint: {isM ? 'Mango' : 'Basket'}</div>
				</div>,
			);
			if (!isM)
				extra.push(
					<div key="bask" style={{position: 'absolute', left: 280, top: 240, width: 480 * b, height: 240, overflow: 'hidden'}}>
						<BasketArt w={460} />
					</div>,
				);
			else {
				const shrink = f > tK ? spring({frame: f - tK, fps, config: {damping: 13}}) : 0;
				const size = lerp(230, 100, shrink);
				extra.push(
					<div key="mang" style={{position: 'absolute', left: 510 - size / 2, top: 330 - size / 2, width: size * 1.25 * m, height: size * 1.3, overflow: 'hidden', fontSize: size * 0.9, lineHeight: 1.2, whiteSpace: 'nowrap'}}>🥭</div>,
				);
				if (f > tK) extra.push(<div key="small" style={{position: 'absolute', left: 600, top: 300, fontSize: 60, fontWeight: 800, color: colors.good, transform: `scale(${pop(f, fps, tK + 4)})`, transformOrigin: '0 50%'}}>← small ✓</div>);
			}
			if ((isM && m < 1) || (!isM && b < 1 && f > tB - 10)) extra.push(<div key="brush" style={{position: 'absolute', left: px, top: 250 + Math.sin(f / 3) * 34, fontSize: 110, transform: 'scaleX(-1)'}}>🖌️</div>);
		} else {
			cat = 'variables';
			const word = 'score'.slice(0, Math.round(interpolate(f, [tN - 2, tN + 18], [0, 5], clamp)));
			const s = f < tT - 2 ? appear(f, tV + 14, 10) : 1 - appear(f, tT - 2, 8);
			extra.push(
				<div key="make" style={{position: 'absolute', left: 170, top: 90, background: '#E4E8F2', border: '4px solid #B7C2DE', borderRadius: 14, padding: '10px 28px', fontSize: 42, fontWeight: 700, transform: `scale(${pop(f, fps, tV)})`}}>Make a Variable</div>,
			);
			if (s > 0.01)
				extra.push(
					<Dialog key="dlg" x={230} y={210} w={600} h={330} title="New Variable" opacity={s} scale={0.92 + 0.08 * s}>
						<div style={{position: 'absolute', left: 34, top: 26, fontSize: 38, fontWeight: 700}}>Name:</div>
						<div style={{position: 'absolute', left: 34, top: 84, transform: 'scale(1.7)', transformOrigin: '0 0'}}>
							<Field value={word} w={312} caret={Math.floor(f / 8) % 2 === 0} />
						</div>
						<div style={{position: 'absolute', right: 34, bottom: 22}}>
							<Btn label="OK" primary w={150} hot={f > tN + 22 ? 1 : 0} />
						</div>
					</Dialog>,
				);
			clicks = [{at: tV - 4, ...railAt('variables')}, {at: tV + 12, x: 360, y: 130}, {at: tN + 26, x: 725, y: 495}];
			at = {variable: tN + 10};
			// the tin appears large, then goes to its shelf
			const g = inOut(f, tT + 44, tT + 66);
			tinS = 0;
			if (f >= tT)
				extra.push(<TinJar key="tin" x={lerp(350, tin.x, g)} y={lerp(210, tin.y, g)} w={lerp(300, tin.w, g)} label="score" value={0} s={pop(f, fps, tT)} vs={pop(f, fps, tT + 14)} />);
		}
		if (canvas) tinS = 0;
	}

	if (beat === 1) {
		selected = 0;
		at = {variable: -99, event: cue('is an event', 0.78)};
		const flagS: Script = {x: X, y: 26, blocks: [id('bf', S.whenFlag()), id('bgo', S.goTo(0, -140))]};
		const key = (d: 'right' | 'left', n: number | null): Script => ({x: X, y: d === 'right' ? 222 : 418, blocks: [id(`k${d}`, S.whenKey(`${d} arrow`)), ...(n === null ? [] : [id(`x${d}`, S.changeX(n))])]});
		const r1 = cue('when the right', 0.1);
		const r2 = cue('change x by twenty', 0.26);
		const l1 = cue('when the left', 0.4);
		const l2 = cue('change x by minus', 0.55);
		fs = 40;
		steps = [
			{at: 8, len: 1, scripts: [flagS]},
			pull(r1, 26, 'events', [flagS, key('right', null)]),
			pull(r2, 22, 'motion', [flagS, key('right', 20)]),
			pull(l1, 26, 'events', [flagS, key('right', 20), key('left', null)]),
			pull(l2, 24, 'motion', [flagS, key('right', 20), key('left', -20)]),
		];
		clicks = [{at: 2, x: PN.SX + 80, y: PN.LY + 60}];
		// key presses: [frame, direction]
		const press: [number, 1 | -1][] = [];
		for (let i = 0; i < 3; i++) press.push([r2 + 28 + i * 11, 1]);
		for (let i = 0; i < 4; i++) press.push([l2 + 28 + i * 11, -1]);
		const t0 = cue('the blocks under', 0.83);
		for (let i = 0; i < 4; i++) press.push([t0 + 4 + i * 11, 1]);
		for (let i = 0; i < 4; i++) press.push([t0 + 52 + i * 9, -1]);
		const down = (d: 1 | -1) => (press.some(([t, k]) => k === d && f >= t && f < t + 6) ? 1 : 0);
		const bx = press.reduce((n, [t, k]) => n + (f >= t ? 20 * k : 0), 0);
		if (down(1)) Object.assign(glow, {kright: 1, xright: 1});
		if (down(-1)) Object.assign(glow, {kleft: 1, xleft: 1});
		stage.push(<Spr key="m" x={0} y={50} size={40} emoji="🥭" />, <PaintedBasket key="b" x={bx} y={lerp(-60, BASKET_Y, inOut(f, 10, 22))} />);
		stage.push(
			<div key="keys" style={{position: 'absolute', right: 18, top: 14, display: 'flex', gap: 12, transform: `scale(${pop(f, fps, r1)})`}}>
				{([-1, 1] as const).map((d) => (
					<div key={d} style={{borderRadius: 14, boxShadow: down(d) ? '0 0 0 9px #FFD83D' : 'none'}}>
						<Keycap label={d < 0 ? '←' : '→'} size={66} down={down(d)} />
					</div>
				))}
			</div>,
		);
		if (f > t0) hot = 'event';
	}

	if (beat === 2) {
		at = {variable: -99, event: -99, random: cue('that is a random', 0.48), loop: cue('then repeat', 0.6) + 14};
		const g0 = cue('go to x', 0.07);
		const r0 = cue('pick random', 0.12);
		const y1 = cue('that is a random', 0.48);
		const u0 = cue('then repeat', 0.6);
		const e0 = cue('touching edge', 0.68);
		const b0 = cue('or touching', 0.74);
		const c0 = cue('change y by', 0.82);
		const fall = c0 + 24;
		const P: Built = {rnd: true};
		steps = [
			{at: -99, scripts: one([id('flag', S.whenFlag())]), fs: 38},
			pull(g0, 18, 'motion', one(mangoProgram({}))),
			pull(r0, 26, 'operators', one(mangoProgram(P))),
			{...pull(u0, 20, 'control', one(mangoProgram({...P, until: true}))), fs: 28},
			pull(u0 + 21, Math.max(8, e0 - u0 - 23), 'operators', one(mangoProgram({...P, until: true, or: true}))),
			pull(e0, 14, 'sensing', one(mangoProgram({...P, until: true, or: true, edge: true}))),
			pull(b0 + 2, 18, 'sensing', one(mangoProgram({...P, until: true, or: true, edge: true, bask: true}))),
			pull(c0, 22, 'motion', one(mangoProgram({...P, until: true, or: true, edge: true, bask: true, dy: -5}))),
		];
		clicks = [{...mangoRow, at: 4}];
		if (f < 4) selected = 0;
		// the mango jumps between random places at the top, then falls
		const xs = [-155, 60, -40, 185, -100, 128];
		const k = Math.min(xs.length - 1, Math.floor((f - y1) / 11));
		let mx = 0;
		let my = 50;
		if (f >= y1) {
			mx = xs[k];
			my = TOP;
			if (f < y1 + 66) {
				glow.rnd = 1;
				xs.slice(0, k).forEach((x, i) => stage.push(<Spr key={`g${i}`} x={x} y={TOP} size={40} emoji="🥭" opacity={0.25} />));
				stage.push(
					<Spr key="rx" x={mx} y={TOP - 46} size={34}>
						<span style={{fontWeight: 800, color: BLUE, whiteSpace: 'nowrap'}}>x: {mx}</span>
					</Spr>,
				);
			}
		} else if (f >= g0 + 18) {
			my = lerp(50, TOP, inOut(f, g0 + 18, g0 + 30));
		}
		if (f >= fall) {
			const n = Math.min(60, Math.floor((f - fall) / 1.35));
			my = TOP - 5 * n;
			for (let j = 2; j <= n; j += 7) stage.push(<Spr key={`t${j}`} x={mx} y={TOP - 5 * j} size={40} emoji="🥭" opacity={0.16} />);
			if (n < 60) {
				glow.dy = n % 2 ? 1 : 0.3;
				glow.until = 0.5;
			} else glow.tEdge = 1;
			run = true;
			hot = 'loop';
		}
		stage.push(<PaintedBasket key="b" x={-60} y={BASKET_Y} />, <Mango key="m" x={mx} y={my} />);
	}

	if (beat === 3) {
		at = {variable: -99, event: -99, random: -99, loop: -99, decision: cue('if touching', 0.15)};
		const P: Built = {rnd: true, until: true, or: true, edge: true, bask: true, dy: -5};
		const i0 = cue('under the loop', 0);
		const t0 = cue('if touching', 0.14);
		const s0 = cue('change score', 0.32);
		const p0 = cue('start sound', 0.5);
		const no = cue('if it was not', 0.66);
		fs = 28;
		steps = [
			{at: -99, scripts: one(mangoProgram(P))},
			pull(i0, 22, 'control', one(mangoProgram({...P, iff: true}))),
			pull(t0 + 2, 24, 'sensing', one(mangoProgram({...P, iff: true, cond: true}))),
			pull(s0, 24, 'variables', one(mangoProgram({...P, iff: true, cond: true, point: true}))),
			pull(p0, 18, 'sound', one(mangoProgram({...P, iff: true, cond: true, point: true, sound: true}))),
		];
		clicks = [{at: -5, x: 700, y: 560}];
		// a catch as soon as the program is complete, then a miss
		const f1 = Math.max(p0 - 26, no - 62);
		const catchAt = f1 + 51;
		const f2 = Math.max(no + 6, catchAt + 8);
		let my = TOP;
		let mx = -60;
		if (f >= f1 && f < catchAt) my = TOP - 5 * Math.floor(f - f1);
		if (f >= catchAt) {
			mx = 120;
			if (f >= f2) my = Math.max(FLOOR, TOP - 5 * Math.floor(f - f2));
			score = 1;
			scoreAge = f - catchAt;
		}
		if (f >= catchAt && f < catchAt + 18) Object.assign(glow, {tIf: 1, point: 1, pop: 1});
		run = f >= f1;
		stage.push(<PaintedBasket key="b" x={-60} y={BASKET_Y} scale={1 + Math.max(0, 1 - scoreAge / 10) * 0.12} />, <Mango key="m" x={mx} y={my} />, <PopMark key="p" x={-60} age={scoreAge} text="pop! +1" />);
		if (f >= f2 && my <= FLOOR) {
			glow.tIf = 1;
			stage.push(
				<Spr key="miss" x={120} y={-104} size={40}>
					<span style={{fontWeight: 800, color: colors.bad, whiteSpace: 'nowrap', transform: `scale(${pop(f, fps, f2 + 60)})`}}>no point</span>
				</Spr>,
			);
		}
	}

	if (beat === 4) {
		at = {variable: -99, event: -99, random: -99, loop: -99, decision: -99};
		const o = cue('inside forever', 0.12);
		const z = cue('set score to zero', 0.25);
		const go = cue('now a new mango', 0.45);
		const stop = cue('you press the red', 0.82) + 14;
		steps = [
			{at: -99, scripts: one(mangoProgram({...FULL, set: false, forever: false})), fs: 28},
			{...pull(o - 10, 34, 'control', one(mangoProgram({...FULL, set: false}), 14)), fs: 28},
			pull(z, 28, 'variables', one(mangoProgram(FULL), 14)),
		];
		clicks = [{at: 1, x: 600, y: 560}, {at: go - 4, x: PN.flag.x, y: PN.flag.y + 6}, {at: stop, x: PN.stop.x, y: PN.stop.y + 8}];
		const n = Math.max(0, Math.floor(Math.min(f, stop) - go));
		const g = playGame(n, [[-150, true], [70, true], [-20, true], [170, true]], 8)[n];
		score = f < go ? 1 : g.score;
		scoreAge = f < go ? 99 : g.popAge + Math.max(0, f - stop);
		run = f >= go - 4 && f < stop;
		stopHot = f >= stop;
		stage.push(
			<PaintedBasket key="b" x={f < go ? -60 : g.bx} y={BASKET_Y} />,
			<Mango key="m" x={f < go ? 120 : g.mx} y={f < go ? FLOOR : g.my} />,
			<PopMark key="p" x={g.bx} age={scoreAge} />,
		);
		if (run) {
			if (f < go + 14) Object.assign(glow, {flag: 1, set0: 1});
			glow.forever = 0.6;
			if (g.popAge < 9) Object.assign(glow, {tIf: 1, point: 1, pop: 1});
			else glow.dy = Math.floor(f / 3) % 2 ? 0.8 : 0;
		}
	}

	const st = buildState(f, steps, fs);
	const showCursor = clicks.length > 0;
	const cur = cursorAt(f, steps, fs, clicks);
	const owner = beat === 0 ? (cat === 'variables' ? 'Variables' : 'Paint') : selected === 0 ? '🧺 Basket' : '🥭 Mango';
	return (
		<CodePanel g={PN} cat={st.cat ?? cat} owner={owner} run={run} stopHot={stopHot}>
			<StageView x={PN.SX} y={PN.SY} w={PN.SW} outdoor>
				{showMon ? <Monitor name="score" value={score} hot={Math.max(0, 1 - scoreAge / 14)} /> : null}
				{stage}
			</StageView>
			<SpriteList x={PN.SX} y={PN.LY} w={PN.SW} h={PN.LH} tiles={tiles} selected={selected} />
			{tinS > 0 ? <TinJar {...tin} label="score" value={score} vs={1 + Math.max(0, 1 - scoreAge / 14) * 0.6} glow={scoreAge < 20 ? 1 : 0} /> : null}
			<IdeaPanel x={PN.PX} y={0} w={PN.W - PN.PX} h={PN.H} f={f} at={at} hot={hot} />
			<Blocks f={f} steps={steps} fs={fs} glow={glow} />
			{extra}
			{clicks.filter((c) => c.at > 0).map((c, i) => (
				<Ripple key={i} x={c.x} y={c.y} f={f} at={c.at} />
			))}
			{showCursor ? <Cursor x={cur.x} y={cur.y} size={50} kind="hand" /> : null}
		</CodePanel>
	);
};

/* ------------------------------------------------------------------ */
/* Challenges: three cards, each a small moving picture                 */
/* ------------------------------------------------------------------ */

export const Challenges: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '2-06/Challenges', beat, beats[beat].dur);
	const t = [4, cue('add a rotten', 0.3), cue('or say you win', 0.68)];
	const cards: {title: string; stage: React.ReactNode; block: Block}[] = [];

	const a = Math.max(0, Math.floor(f - t[0] - 14));
	const g = playGame(a, [[-90, true], [110, true], [0, true], [-140, true]], 14)[a];
	cards.push({
		title: 'Faster mangoes',
		block: S.changeY('?'),
		stage: (
			<>
				{[1, 2, 3].map((i) => (
					<Mango key={i} x={g.mx} y={Math.min(TOP, g.my + i * 20)} size={56 - i * 8} />
				))}
				<Mango x={g.mx} y={g.my} size={56} />
				<PaintedBasket x={g.bx} y={BASKET_Y} />
				<PopMark x={g.bx} age={g.popAge} />
			</>
		),
	});

	const b = Math.max(0, Math.floor(f - t[1] - 14));
	const by = TOP - 6 * (b % 74);
	const hit = b % 74 > 42;
	const nHit = Math.floor((b + 31) / 74);
	cards.push({
		title: 'Rotten mango',
		block: S.changeVar('score', -1),
		stage: (
			<>
				<Monitor name="score" value={Math.max(0, 5 - nHit)} hot={hit ? Math.max(0, 1 - ((b % 74) - 42) / 12) : 0} />
				{hit ? null : <Mango x={30} y={by} size={56} rotten />}
				<PaintedBasket x={30} y={BASKET_Y} />
				<PopMark x={30} age={hit ? (b % 74) - 43 : 99} text="-1" colour={colors.bad} />
			</>
		),
	});

	const w = f - t[2];
	const won = w > 36;
	cards.push({
		title: 'Win at 10',
		block: S.sayFor('You win!', 2),
		stage: (
			<>
				<Monitor name="score" value={won ? 10 : 9} hot={won ? Math.max(0, 1 - (w - 36) / 14) : 0} />
				{won ? null : <Mango x={-20} y={Math.max(-110, TOP - 8 * Math.max(0, w - 6))} size={56} />}
				<PaintedBasket x={-20} y={BASKET_Y} />
				{won ? <Spr x={90} y={10} size={150} emoji="🏆" scale={pop(f, fps, t[2] + 38)} rot={Math.sin(f / 6) * 6} /> : null}
				{won ? <Bubble x={-30} y={-104} text="You win!" s={pop(f, fps, t[2] + 40)} fs={40} /> : null}
			</>
		),
	});

	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{cards.map((c, i) => {
				const s = f < t[i] ? 0 : pop(f, fps, t[i]);
				const geo = layoutScripts([{x: 0, y: 0, blocks: [c.block]}], 31);
				return (
					<div key={i} style={{position: 'absolute', left: i * 575, top: (1 - s) * 90, width: 550, height: 610, borderRadius: 30, background: 'white', border: `6px solid ${topic.accent}`, boxSizing: 'border-box', opacity: Math.min(1, s), boxShadow: `0 14px 0 ${topic.soft}`}}>
						<div style={{fontSize: 52, fontWeight: 800, textAlign: 'center', padding: '12px 0 10px'}}>{c.title}</div>
						<StageView x={29} y={88} w={480} outdoor>
							{c.stage}
						</StageView>
						<div style={{position: 'absolute', left: (538 - geo[0].w) / 2, top: 482}}>
							<Program scripts={[{x: 0, y: 0, blocks: [c.block]}]} fs={31} />
						</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Try it, answer, quiz                                                 */
/* ------------------------------------------------------------------ */

const untilOnly = (dy: number): Script[] => [
	{x: 0, y: 4, blocks: [id('until', S.repeatUntil(id('or', S.or(id('tEdge', S.touching('edge')), id('tBask', S.touching('Basket')))), [id('dy', S.changeY(dy))]))]},
];

/** The place to look: inside repeat until, the number -5. */
export const TryHint: Visual = ({beatFrame: f}) => {
	const fs = 31;
	const geos = layoutScripts(untilOnly(-5), fs);
	const g = geos.find((k) => k.id === 'dy')!;
	const h = g.parts[1];
	const p = 1 + Math.sin(f / 6) * 0.07;
	return (
		<div style={{position: 'relative', height: 300, top: 40}}>
			<Program scripts={untilOnly(-5)} fs={fs} glow={{dy: 0.5 + 0.5 * Math.abs(Math.sin(f / 10))}} />
			<div style={{position: 'absolute', left: g.x + h.x - 14, top: g.y + g.row / 2 - 34, width: h.w + 28, height: 68, borderRadius: 42, border: '8px solid #D94F2B', boxSizing: 'border-box', transform: `scale(${p})`}} />
			<div style={{position: 'absolute', left: g.x + g.w + 40, top: g.y + 2, fontSize: 42, fontWeight: 800, color: '#B83C1B'}}>← change this number</div>
		</div>
	);
};

/** -5 and -10 side by side: same start, one lands in half the time. */
export const FasterRace: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const D = beats[beat].dur;
	const cue = cueClock(lessonJson, '2-06/FasterRace', beat, D);
	const ch = cue('minus ten', 0.3);
	const go = Math.min(cue('each step', 0.45) + 6, D - 150);
	const n = Math.max(0, Math.floor((f - go) / 1.6));
	const fs = 46;
	const dy = f >= ch ? -10 : -5;
	const lane = (speed: number, x: number) => {
		const total = Math.ceil((TOP - CATCH_Y) / speed);
		const k = Math.min(n, total);
		const y = TOP - speed * k;
		const done = n >= total;
		return (
			<React.Fragment key={speed}>
				<StageView x={x} y={78} w={500} outdoor>
					{Array.from({length: Math.floor(k / 2)}).map((_, i) => (
						<Spr key={i} x={0} y={TOP - speed * i * 2} size={54} emoji="🥭" opacity={0.18} />
					))}
					<PaintedBasket x={0} y={BASKET_Y} glow={done ? '#FFD83D' : undefined} />
					<Mango x={0} y={Math.max(CATCH_Y, y)} size={54} />
				</StageView>
				<div style={{position: 'absolute', left: x, width: 500, top: 0, textAlign: 'center', fontSize: 50, fontWeight: 800, color: BLUE}}>change y by ({-speed})</div>
				<div style={{position: 'absolute', left: x, width: 500, top: 474, textAlign: 'center', fontSize: 58, fontWeight: 800, color: done ? colors.good : colors.ink}}>
					{k} steps{done ? ' ✓' : ''}
				</div>
			</React.Fragment>
		);
	};
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 20, top: 180}}>
				<Program scripts={[{x: 0, y: 0, blocks: [id('dy', S.changeY(dy))]}]} fs={fs} glow={{dy: f >= ch ? Math.max(0, 1 - (f - ch) / 30) : 0}} />
				<div style={{position: 'absolute', top: 130, width: 480, fontSize: 48, fontWeight: 700, lineHeight: 1.25, opacity: appear(f, cue('each step', 0.45))}}>
					Bigger steps down,
					<br />
					fewer steps.
				</div>
				<div style={{position: 'absolute', top: 280, fontSize: 72, fontWeight: 800, color: colors.good, transform: `scale(${pop(f, fps, cue('twice as fast', 0.88))})`, transformOrigin: '0 50%', whiteSpace: 'nowrap'}}>2 × as fast</div>
			</div>
			{lane(5, 600)}
			{lane(10, 1160)}
		</div>
	);
};

/** After the answer: repeat until reaches the basket, repeat 10 stops in the air. */
export const UntilQuiz: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(lessonJson, beats[0].dur);
	const n = Math.max(0, Math.floor((f - r - 8) / 1.5));
	const all = Math.ceil((TOP - CATCH_Y) / 5);
	const side = (until: boolean, x: number) => {
		const k = Math.min(n, until ? all : 10);
		const done = f > r && k === (until ? all : 10);
		const block = until ? S.repeatUntil(S.touching('Basket'), [S.changeY(-5)]) : S.repeat(10, [S.changeY(-5)]);
		return (
			<div style={{position: 'absolute', left: x, top: 0}}>
				<Program scripts={[{x: 0, y: 24, blocks: [block]}]} fs={29} />
				<div style={{position: 'absolute', left: 0, top: 174, fontSize: 42, fontWeight: 800, color: done ? (until ? colors.good : colors.bad) : BLUE, whiteSpace: 'nowrap', opacity: f > r ? 1 : 0}}>
					{k} steps{done ? (until ? ' ✓' : ' ✗') : ''}
				</div>
				<StageView x={until ? 566 : 320} y={0} w={320} outdoor>
					<PaintedBasket x={0} y={BASKET_Y} scale={until && done ? 1 + 0.1 * Math.max(0, 1 - Math.abs(f - r - 90) / 10) : 1} />
					<Mango x={0} y={TOP - 5 * k} size={58} />
					{f < r ? (
						<Spr x={70} y={20} size={100} scale={pop(f, fps, 20)}>
							<span style={{fontWeight: 800, color: BLUE}}>?</span>
						</Spr>
					) : null}
				</StageView>
			</div>
		);
	};
	return (
		<div style={{position: 'relative', height: 240}}>
			{side(true, 0)}
			{side(false, 990)}
		</div>
	);
};

export const visuals = {GamePlay, MangoBuild, Challenges, TryHint, FasterRace, UntilQuiz};
