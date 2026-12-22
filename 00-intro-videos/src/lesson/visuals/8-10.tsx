import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {colors, pop} from '../../theme';
import type {Visual} from '../registry';
import {MouseShape} from './1-01';
import {Cursor, CursorShape, Keycap, Mark, Ripple, glide, measure} from './1-13';
import type {CursorKind} from './1-13';
import {BLUE, CHROME, COOP_CSS, CodePane, HtmlPage, Tag, between, clamp, makeCues, measurePage, quizReveal, typed} from './8-03';
import type {CodeState, PageOpts, Rect} from './8-03';
import {COOP6_CSS, COOP6_HTML, COOP6_JS, EGGS_HTML, FOCUS_RULE, PURPLE, Stage, rule6, siteView, speechCue} from './8-09';
import lesson from '../../lessons/8-10.json';

/*
 * Lesson 8.10 "Hover, focus, active, disabled". Every state is the co-op's own
 * CSS on a real button, link or tick box. Reusable:
 *   StateTile   one control in one state (normal, hover, focus, active,
 *               visited, disabled, checked) with its cursor and a label
 *   TabKey      a big Tab key that presses at the given frames
 *   Caret       the blinking line inside a text box on a siteView
 */

const SHORT = '…/farm-site/index.html';

/* ---------------- one control in one state ---------------- */

export type StateKind = 'normal' | 'hover' | 'focus' | 'active' | 'visited' | 'disabled' | 'checked';
const SUB: Record<StateKind, string> = {
	normal: 'nothing yet',
	hover: 'mouse resting',
	focus: 'keyboard is here',
	active: 'being pressed',
	visited: 'already opened',
	disabled: 'not now',
	checked: 'ticked',
};
const MID = 'body{margin:0;display:grid;place-items:center} button,p{margin:0;white-space:nowrap}';

export const StateTile: React.FC<{kind: StateKind; f: number; w?: number; h?: number; s?: number; label?: string; sub?: string; hot?: number; bare?: boolean}> = ({kind, f, w = 310, h = 200, s = 2.1, label = kind, sub = SUB[kind], hot = 0, bare}) => {
	const cyc = ((f % 60) + 60) % 60;
	const down = kind === 'active' && cyc > 14 && cyc < 44;
	const html = kind === 'visited' ? '<a href="eggs.html">Eggs</a>' : kind === 'checked' ? '<p class="tick-row"><input type="checkbox" class="tick"><label>Deliver</label></p>' : `<button${kind === 'disabled' ? ' disabled' : ''}>Calculate</button>`;
	const sel = kind === 'visited' ? 'a' : 'button';
	const st = kind === 'hover' ? 'hover' : kind === 'focus' ? 'focus-visible' : kind === 'active' ? (down ? 'hover active' : 'hover') : kind === 'visited' ? 'visited' : '';
	const cur: CursorKind | null = kind === 'hover' || kind === 'active' ? 'hand' : kind === 'disabled' ? 'notallowed' : null;
	const cx = w / 2 + 34;
	const cy = h / 2 + 14;
	return (
		<div style={{width: w, textAlign: 'center'}}>
			<div style={{position: 'relative', width: w, height: h, borderRadius: 24, border: `6px solid ${hot > 0.5 ? PURPLE : '#D9CFBC'}`, boxSizing: 'border-box', background: '#fdf8ec', boxShadow: hot > 0.5 ? '0 12px 0 #EBDDF3' : 'none'}}>
				<div style={{borderRadius: 18, overflow: 'hidden'}}>
					<HtmlPage html={html} css={COOP6_CSS} extraCss={MID} states={st ? {[sel]: st} : undefined} values={kind === 'checked' ? {'.tick': true} : undefined} width={Math.floor((w - 12) / s)} scale={s} height={h - 12} />
				</div>
				{cur ? (
					<>
						{kind === 'active' ? <Ripple x={cx} y={cy} f={cyc} at={14} /> : null}
						<Cursor x={cx} y={cy + (down ? 4 : 0)} kind={cur} size={70} />
					</>
				) : null}
				{kind === 'focus' ? (
					<div style={{position: 'absolute', right: 6, bottom: 12, transform: 'scale(0.62)', transformOrigin: '100% 100%'}}>
						<Keycap label="Tab" size={46} />
					</div>
				) : null}
			</div>
			{bare ? null : (
				<>
					<div style={{fontSize: 46, fontWeight: 800, marginTop: 14, color: hot > 0.5 ? PURPLE : colors.ink}}>{label}</div>
					<div style={{fontSize: 34, color: colors.muted, whiteSpace: 'nowrap'}}>{sub}</div>
				</>
			)}
		</div>
	);
};

/** A big Tab key; presses once at every frame in `at`. */
export const TabKey: React.FC<{x: number; y: number; f: number; at: number[]; label?: string; size?: number; o?: number}> = ({x, y, f, at, label = 'Tab', size = 80, o = 1}) => {
	const down = Math.max(0, ...at.map((a) => interpolate(f, [a - 6, a - 1, a + 4, a + 9], [0, 1, 1, 0], clamp)));
	return (
		<div style={{position: 'absolute', left: x, top: y, opacity: o}}>
			<Keycap label={label} size={size} down={down} />
		</div>
	);
};

/** The blinking line in a text box: `r` is the box on the stage, `s` the page zoom. */
export const Caret: React.FC<{r: Rect; text: string; s: number; f: number; o?: number}> = ({r, text, s, f, o = 1}) => (
	<div style={{position: 'absolute', left: r.x + (13 + measure(text, 18, 'Arial, "Liberation Sans", sans-serif')) * s, top: r.y + r.h * 0.22, width: 4, height: r.h * 0.56, background: '#111', opacity: Math.floor(f / 12) % 2 === 0 ? o : 0, zIndex: 30}} />
);

const Bubble: React.FC<{x: number; y: number; o: number; children: React.ReactNode; w?: number; color?: string; size?: number}> = ({x, y, o, children, w, color = PURPLE, size = 44}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, opacity: o, transform: `scale(${0.85 + 0.15 * o})`, background: 'white', border: `5px solid ${color}`, borderRadius: 26, padding: '12px 26px', fontSize: size, fontWeight: 800, textAlign: 'center', whiteSpace: w ? undefined : 'nowrap', boxSizing: 'border-box', zIndex: 35}}>{children}</div>
);

/* ---------------- hook: the shop door ---------------- */

const HOOK = lesson.scenes[0].narration as string;
const Bell: React.FC<{down: number}> = ({down}) => (
	<g>
		<rect x={-44} y={-56} width={88} height={112} rx={18} fill="#F4F1EA" stroke="#6B675F" strokeWidth={5} />
		<circle cx={0} cy={6} r={30} fill="#B9B0A0" />
		<circle cx={0} cy={down * 8} r={26} fill={down > 0.5 ? '#8E1F1F' : '#C0392B'} stroke="#7A1B12" strokeWidth={4} />
	</g>
);
const ShopDoor: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = speechCue(HOOK, 20, beats[0].dur - 65);
	const push = at('A plate says');
	const pull = at('A handle says');
	const closed = at('A sign says');
	const bell = at('The bell goes');
	const web = at('A good web page');
	const down = between(f, bell + 16, bell + 46, 5);
	const glow = (a: number, b: number) => between(f, a, b);
	const ring = (x: number, y: number, w: number, h: number, o: number) => <rect x={x} y={y} width={w} height={h} rx={16} fill="none" stroke="#F2B705" strokeWidth={10} opacity={o} />;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<svg width={760} height={460} viewBox="0 0 760 460">
				<rect x={0} y={440} width={760} height={20} fill="#C9A878" />
				<rect x={150} y={8} width={400} height={432} rx={8} fill="#5A3A22" />
				<rect x={166} y={24} width={180} height={416} fill="#2E7D32" stroke="#1B5E20" strokeWidth={5} />
				<rect x={354} y={24} width={180} height={416} fill="#2E7D32" stroke="#1B5E20" strokeWidth={5} />
				<rect x={186} y={46} width={140} height={130} rx={6} fill="#CFE8F5" />
				<rect x={374} y={46} width={140} height={130} rx={6} fill="#CFE8F5" />
				<rect x={196} y={236} width={120} height={78} rx={8} fill="#E7E3DA" stroke="#8C867B" strokeWidth={4} />
				<text x={256} y={288} textAnchor="middle" fontSize={38} fontWeight={800} fill={colors.ink}>PUSH</text>
				<path d="M400 216 C380 216 380 340 400 340" fill="none" stroke="#F2C14E" strokeWidth={16} strokeLinecap="round" />
				<text x={468} y={292} textAnchor="middle" fontSize={38} fontWeight={800} fill="white">PULL</text>
				<g opacity={between(f, closed - 4)} transform={`rotate(${f > closed ? Math.sin((f - closed) / 5) * 8 * Math.max(0, 1 - (f - closed) / 60) : 0} 444 60)`}>
					<path d="M404 92 L444 56 L484 92" fill="none" stroke="#6B675F" strokeWidth={5} />
					<rect x={364} y={90} width={160} height={62} rx={8} fill="#C0392B" stroke="white" strokeWidth={5} />
					<text x={444} y={134} textAnchor="middle" fontSize={36} fontWeight={800} fill="white">CLOSED</text>
				</g>
				<g transform="translate(646 260)">
					<Bell down={down} />
				</g>
				{ring(186, 226, 140, 98, glow(push, pull - 6))}
				{ring(370, 200, 146, 156, glow(pull, closed - 6))}
				{ring(352, 78, 184, 88, glow(closed, bell - 6))}
				{ring(588, 190, 116, 140, glow(bell, web))}
			</svg>
			<div style={{position: 'absolute', left: 612, top: 250 + (1 - between(f, bell, web, 14)) * 60 + down * 8, fontSize: 110, opacity: between(f, bell, web)}}>👆🏾</div>
			{f > web ? (
				<div style={{position: 'absolute', left: 150, top: 374, transform: `scale(${pop(f, fps, web)})`, background: 'white', border: `5px solid ${PURPLE}`, borderRadius: 24, padding: '10px 26px', fontSize: 42, fontWeight: 800}}>💬 The page talks too</div>
			) : null}
		</div>
	);
};

/* ---------------- beat 1: many states ---------------- */

const cues1 = makeCues(lesson, '8-10/StateRow');
const StateRow: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues1(beats);
	const row = at(0, 'Here is our');
	const kinds: StateKind[] = ['normal', 'hover', 'focus', 'active', 'disabled'];
	const changes: StateKind[] = ['normal', 'hover', 'active', 'hover', 'focus', 'disabled'];
	const k = changes[Math.min(5, Math.max(0, Math.floor((beatFrame - 20) / Math.max(12, (row - beats[0].from - 20) / 6))))];
	const step = Math.max(8, (beats[0].from + beats[0].dur - row - 40) / 5);
	return (
		<Stage>
			<div style={{position: 'absolute', left: 540, top: 90, opacity: between(g, 0, row - 10)}}>
				<StateTile kind={k} f={g} w={620} h={330} s={4} label={k} hot={1} />
			</div>
			{kinds.map((n, i) => {
				const a = row + i * step;
				return (
					<div key={n} style={{position: 'absolute', left: 10 + i * 342, top: 130, opacity: between(g, a), transform: `scale(${g > a ? pop(g, fps, a) : 0.7})`}}>
						<StateTile kind={n} f={g - a} hot={g > a && g < a + step ? 1 : 0} />
					</div>
				);
			})}
		</Stage>
	);
};

/* ---------------- beats 2-3: hover and active, close up ---------------- */

const HOVER = `button:hover {
  background-color: #1b5e20;
}`;
const ACTIVE = rule6('button:active');
const cues2 = makeCues(lesson, '8-10/HoverActive');
const HoverActive: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues2(beats);
	const rest = at(0, 'the mouse rests');
	const hand = at(0, 'Like a hand');
	const dark = at(0, 'Our button goes');
	const css1 = at(0, 'In C S S');
	const b1 = at(1);
	const press = at(1, 'it is being pressed');
	const moves = at(1, 'and moves down');
	const felt = at(1, 'It says');
	const css2 = at(1, 'Button colon');
	const on = g > rest + 6;
	// Press and hold while the words describe it, then two quick presses.
	const held = (g > press && g < felt - 4) || (g > felt + 16 && g < felt + 34) || (g > css2 + 40 && g < css2 + 64);
	const s = 4.8;
	const W = 860;
	const H = 370;
	const o: PageOpts = {html: '<button>Calculate</button>', css: COOP6_CSS, extraCss: MID, width: Math.floor(W / s), states: on ? {button: held ? 'hover active' : 'hover'} : undefined};
	const m0 = measurePage({...o, html: o.html, states: undefined, extraCss: `${MID} body{min-height:${Math.ceil(H / s)}px}`}, 'button') ?? {x: 0, y: 0, w: 0, h: 0};
	const B = {x: m0.x * s, y: m0.y * s, w: m0.w * s, h: m0.h * s};
	const c = glide(g, [[beats[0].from + 4, 780, 350], [rest + 10, B.x + B.w * 0.68, B.y + B.h * 0.66]]);
	const code = typed(g, [[0, ''], [css1, HOVER, 40], [css2, `${HOVER}\n\n${ACTIVE}`, 60]]);
	const state = !on ? 'normal' : held ? ':active' : ':hover';
	const sw: [string, string, boolean][] = [['#2e7d32', 'normal', !on], ['#1b5e20', 'hover', on && !held], ['#0b3d0f', 'active', held]];
	return (
		<Stage>
			<div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, borderRadius: 26, overflow: 'hidden', border: '4px solid #D9CFBC', boxSizing: 'border-box'}}>
				<HtmlPage {...o} scale={s} height={H} />
			</div>
			<div style={{position: 'absolute', left: 24, top: 290, background: held ? '#0b3d0f' : on ? '#1b5e20' : '#8C867B', color: 'white', borderRadius: 18, padding: '6px 26px', fontSize: 50, fontWeight: 800, zIndex: 20}}>{state}</div>
			{held ? (
				<>
					<div style={{position: 'absolute', left: B.x - 30, top: B.y, width: B.w + 60, borderTop: '5px dashed #B45F06', zIndex: 20}} />
					<div style={{position: 'absolute', left: B.x + B.w + 36, top: B.y - 34, fontSize: 40, fontWeight: 800, color: '#B45F06', zIndex: 20, opacity: between(g, moves)}}>↓ 2 dots</div>
				</>
			) : null}
			{[press, felt + 16, css2 + 40].map((t) => (
				<Ripple key={t} x={c.x} y={c.y} f={g} at={t} />
			))}
			<Cursor x={c.x} y={c.y + (held ? 2 * s : 0)} size={110} kind={on ? 'hand' : 'arrow'} />

			{/* what the real mouse is doing */}
			<div style={{position: 'absolute', left: 0, top: 400, width: W, height: 240, background: 'white', borderRadius: 26, border: `4px solid ${colors.line}`, boxSizing: 'border-box'}}>
				<MouseShape x={120} y={116} glow={held ? 1 : 0} left={held ? 1 : 0} scale={1} />
				<div style={{position: 'absolute', left: 240, top: 26, fontSize: 48, fontWeight: 800, color: held ? '#B45F06' : colors.ink}}>{held ? 'Mouse button DOWN' : on ? 'Resting, not pressing' : 'Mouse not there yet'}</div>
				<div style={{position: 'absolute', left: 240, top: 104, display: 'flex', gap: 22}}>
					{sw.map(([hex, n, hot]) => (
						<div key={hex} style={{textAlign: 'center', transform: `scale(${hot ? 1.06 : 0.9})`}}>
							<div style={{width: 170, height: 62, borderRadius: 14, background: hex, border: `6px solid ${hot ? '#F2B705' : 'white'}`, boxSizing: 'border-box'}} />
							<div style={{fontSize: 34, fontWeight: 700}}>{n}</div>
						</div>
					))}
				</div>
			</div>

			<div style={{position: 'absolute', left: 900, top: 0, opacity: Math.max(between(g, css1 - 10, b1 + 2), between(g, css2 - 12))}}>
				<CodePane w={800} h={beat === 0 ? 270 : 510} code={code.code} lang="css" files={['style.css']} fs={40} caret={code.caret} caretOn={code.typing} marks={[{find: 'button:hover', o: between(g, css1 + 34, b1)}, {find: '#1b5e20', o: between(g, css1 + 44, b1)}, {find: 'translateY(2px)', o: between(g, css2 + 60)}]} />
			</div>
			<div style={{position: 'absolute', left: 900, top: 300, width: 800, height: 340, background: '#FFF6DD', borderRadius: 26, opacity: between(g, hand, b1 - 6)}}>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontSize: 110}}>🥭🥭🥭🥭</div>
				<div style={{position: 'absolute', left: glide(g, [[hand, 60, 0], [hand + 24, 230, 0], [dark - 10, 360, 0], [css1, 260, 0]]).x, top: 24, fontSize: 130, transform: 'rotate(180deg)'}}>✋🏾</div>
				<div style={{position: 'absolute', left: 24, top: 14, fontSize: 38, fontWeight: 800}}>above,</div>
				<div style={{position: 'absolute', right: 24, top: 14, fontSize: 38, fontWeight: 800}}>not touching</div>
			</div>
			<div style={{position: 'absolute', left: 1050, top: 40, width: 500, height: 360, opacity: between(g, moves, css2 - 14)}}>
				<svg width={500} height={330} viewBox="-125 -80 250 165">
					<Bell down={held ? 1 : 0} />
				</svg>
				<div style={{position: 'absolute', left: 240, top: 170 + (held ? 14 : 0), fontSize: 130}}>👆🏾</div>
				<div style={{textAlign: 'center', fontSize: 44, fontWeight: 800}}>like the shop bell</div>
			</div>
			{g > felt ? <Bubble x={1050} y={536} w={500} o={between(g, felt)} color={colors.good}>“I felt that!”</Bubble> : null}
			{beat === 1 && g < press + 4 ? <div style={{position: 'absolute', left: 1060, top: 200, fontSize: 60, fontWeight: 800, color: PURPLE, transform: `scale(${pop(g, fps, b1)})`}}>Now press…</div> : null}
		</Stage>
	);
};

/* ---------------- beat 4: focus ---------------- */

const cues3 = makeCues(lesson, '8-10/FocusRing');
const FocusRing: Visual = ({beat, beatFrame, beats}) => {
	const g = beats[beat].from + beatFrame;
	const at = cues3(beats);
	const tab = at(0, 'Press tab');
	const jump = at(0, 'jumps from link');
	const text = at(0, 'In a text box');
	const caret = at(0, 'the blinking line');
	const torch = at(0, 'The ring is a torch');
	const css = at(0, 'Colon focus');
	const every = (text - jump) / 5;
	const stops: [number, string, string][] = [
		[tab + 14, 'nav a[href="#prices"]', 'a link'],
		[jump, 'nav a[href="#calculator"]', 'a link'],
		[jump + every, 'nav a[href="#contact"]', 'a link'],
		[jump + every * 2, 'a[href="eggs.html"]', 'a link'],
		[jump + every * 3.4, '#product', 'the drop-down list'],
		[text, '#kg', 'the kg box'],
		[torch, '#delivery', 'the tick box'],
		[torch + (css - torch) * 0.5, '#calc-button', 'the button'],
	];
	const cur = stops.filter((s) => g >= s[0]).pop();
	const s = 1.44;
	const v = siteView({
		w: 1060,
		s,
		g,
		url: SHORT,
		o: {html: COOP6_HTML, css: COOP6_CSS, values: {'#kg': g > caret + 6 ? '3' : '1'}, states: cur ? {[cur[1]]: 'focus-visible'} : undefined},
		scroll: [[0, 0], [stops[3][0] - 4, 'a[href="eggs.html"]', 14, 200], [stops[4][0] - 4, '#calculator', 14, 4]],
	});
	const r = cur ? v.r(cur[1]) : null;
	const dark = between(g, torch, css);
	const kg = v.r('#kg');
	const code = typed(g, [[0, ''], [css, FOCUS_RULE, 80]]);
	return (
		<Stage>
			{v.el}
			{cur?.[1] === '#kg' ? <Caret r={kg} text={g > caret + 6 ? '3' : '1'} s={s} f={g} /> : null}
			{r && dark > 0 ? (
				<div style={{position: 'absolute', left: 3, top: CHROME.TOP, width: 1054, height: 640 - CHROME.TOP - 3, overflow: 'hidden', borderRadius: '0 0 16px 16px', opacity: dark}}>
					<div style={{position: 'absolute', left: r.x - 3 - 34, top: r.y - CHROME.TOP - 30, width: r.w + 68, height: r.h + 60, borderRadius: 60, boxShadow: '0 0 24px 2000px rgba(16,20,30,0.78)'}} />
				</div>
			) : null}
			{cur?.[1] === '#kg' ? <Tag x={kg.x + kg.w + 30} y={kg.y - 2} o={between(g, caret, torch)} text="| the caret" color={BLUE} size={44} /> : null}
			<TabKey x={1230} y={30} f={g} at={stops.map((x) => x[0])} size={110} o={between(g, tab - 6)} />
			<div style={{position: 'absolute', left: 1100, top: 250, width: 600, textAlign: 'center', fontSize: 48, fontWeight: 800, color: '#0d47a1', opacity: between(g, tab + 14, css - 8)}}>
				The ring is on
				<br />
				{cur?.[2]}
			</div>
			<div style={{position: 'absolute', left: 1100, top: 410, width: 600, textAlign: 'center', opacity: between(g, torch, css - 8)}}>
				<div style={{fontSize: 110, lineHeight: 1.1}}>🔦</div>
				<div style={{fontSize: 42, fontWeight: 800}}>It shows where you are</div>
			</div>
			<div style={{position: 'absolute', left: 1100, top: 262, opacity: between(g, css - 6)}}>
				<CodePane w={600} h={378} code={code.code} lang="css" files={['style.css']} fs={32} caret={code.caret} caretOn={code.typing} marks={[{find: ':focus-visible', o: between(g, css + 20)}, {find: '3px solid #0d47a1', o: between(g, css + 80)}]} />
			</div>
		</Stage>
	);
};

/* ---------------- beat 5: visited and checked ---------------- */

const cues4 = makeCues(lesson, '8-10/VisitedChecked');
const VisitedChecked: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues4(beats);
	const b0 = beats[0].from;
	const purple = at(0, 'turns purple');
	const click = b0 + (purple - b0) * 0.42;
	const list = at(0, 'like ticking');
	const chk = at(0, 'Checked:');
	const tick = at(0, 'that is ticked');
	const green = at(0, 'Ours turns');
	const beans = at(0, 'Beans,');
	const calc = at(0, 'with delivery');
	const away = g > click + 4 && g < purple - 2;
	const s = 1.55;
	const W = 1000;
	const ticked = g > tick;
	const done = g > calc + 12;
	const v = siteView({
		w: W,
		s,
		g,
		url: away ? '…/farm-site/eggs.html' : SHORT,
		tabs: [away ? 'Eggs - Tumaini…' : 'Tumaini Farmers Co-op'],
		o: away
			? {html: EGGS_HTML, states: g > purple - 14 ? {a: 'hover'} : undefined}
			: {
					html: done ? COOP6_HTML : COOP6_HTML.replace('Total: 0', 'Total: 360'),
					css: COOP6_CSS,
					values: {'#product': '120', '#kg': '3', '#delivery': ticked},
					states: {'a[href="eggs.html"]': g < click + 4 ? (g > click - 12 ? 'hover' : '') || '_' : 'visited', '#calc-button': g > calc - 10 ? (g > calc + 6 && g < calc + 14 ? 'hover active' : 'hover') : '_'},
					js: COOP6_JS,
					clicks: done ? 1 : 0,
					clickSel: '#calc-button',
				},
		scroll: [[0, 'h2:nth-of-type(2)', 1, 10], [chk - 6, '#kg', 20, 50]],
	});
	const E = v.mid('a[href="eggs.html"]');
	const back = v.mid('a');
	const T = v.mid('#delivery');
	const C = v.mid('#calc-button', 0.6, 0.6);
	const c = away
		? glide(g, [[click + 6, 90, 440], [purple - 8, back[0], back[1]]])
		: g < chk
			? glide(g, [[b0, 700, 560], [click - 6, E[0], E[1]], [purple + 6, E[0], E[1]], [purple + 26, 560, 600]])
			: glide(g, [[chk, 760, 600], [tick - 4, T[0], T[1]], [tick + 14, T[0], T[1]], [tick + 34, T[0] + 460, T[1] + 40], [beans, T[0] + 460, T[1] + 40], [calc, C[0], C[1]]]);
	const hand = away ? g > purple - 14 : (g < purple + 8 && g > click - 12) || (g > tick - 12 && g < tick + 18) || g > calc - 10;
	const er = v.r('a[href="eggs.html"]');
	const lr = v.r('.tick-row');
	const ar = v.r('#answer');
	const RX = 1040;
	const rv = rule6('a:visited');
	const rc = rule6('.tick:checked + label');
	const code = typed(g, [[0, ''], [b0 + 10, rv, 40], [chk, `${rv}\n\n${rc}`, 80]]);
	const line = (y: number, a: number, t: React.ReactNode) => <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontSize: 50, fontWeight: 800, color: BLUE, opacity: between(g, a)}}>{t}</div>;
	return (
		<Stage>
			{v.el}
			{g > purple && g < chk ? (
				<>
					<div style={{position: 'absolute', left: er.x - 14, top: er.y - 8, width: er.w + 28, height: er.h + 16, borderRadius: 14, border: '6px solid #6a1b9a', transform: `scale(${pop(g, fps, purple)})`, boxSizing: 'border-box'}} />
					<Tag x={er.x + er.w + 40} y={er.y - 16} o={between(g, purple + 4)} text="purple = opened before" color="#6a1b9a" size={42} />
				</>
			) : null}
			{g > green && g < beans ? <div style={{position: 'absolute', left: lr.x - 14, top: lr.y - 12, width: 480, height: lr.h + 24, borderRadius: 16, border: `6px solid ${colors.good}`, transform: `scale(${pop(g, fps, green)})`, boxSizing: 'border-box'}} /> : null}
			{done ? <div style={{position: 'absolute', left: ar.x - 12, top: ar.y - 4, width: 250, height: ar.h + 8, borderRadius: 16, border: '6px solid #F2B705', transform: `scale(${pop(g, fps, calc + 12)})`, boxSizing: 'border-box'}} /> : null}
			<Ripple x={E[0]} y={E[1]} f={g} at={click} />
			<Ripple x={c.x} y={c.y} f={g} at={[purple - 5, tick - 2, calc + 8]} />
			<Cursor x={c.x} y={c.y} size={62} kind={hand ? 'hand' : 'arrow'} />
			<div style={{position: 'absolute', left: RX, top: 0}}>
				<CodePane w={660} h={400} code={code.code} lang="css" files={['style.css']} fs={30} caret={code.typing ? code.caret : undefined} marks={[{find: ':visited', o: between(g, b0 + 40, chk)}, {find: ':checked', o: between(g, chk + 40)}]} />
			</div>
			<div style={{position: 'absolute', left: RX, top: 420, width: 660, height: 220, background: '#FFF6DD', borderRadius: 26, opacity: between(g, list, chk), boxSizing: 'border-box', padding: '12px 40px', fontSize: 46, fontWeight: 700}}>
				{['Amina', 'Otieno', 'Wanjiru'].map((n, i) => (
					<div key={n} style={{display: 'flex', gap: 24, height: 66, alignItems: 'center'}}>
						<span style={{color: '#6a1b9a', fontWeight: 900, width: 50}}>{g > list + 10 + i * 10 && i < 2 ? '✓' : ''}</span>
						{n}
					</div>
				))}
			</div>
			<div style={{position: 'absolute', left: RX, top: 420, width: 660, height: 220, background: 'white', borderRadius: 26, border: `5px solid ${PURPLE}`, boxSizing: 'border-box', opacity: between(g, beans)}}>
				{line(4, beans, '120 × 3 = 360')}
				{line(70, calc, '360 + 100 = 460')}
				<div style={{position: 'absolute', left: 0, right: 0, top: 146, textAlign: 'center', fontSize: 36, color: colors.muted}}>example prices</div>
			</div>
		</Stage>
	);
};

/* ---------------- beat 6: disabled ---------------- */

const DIS = rule6('button:disabled');
const WRONG_CSS = COOP_CSS.replace('button:hover {', `${DIS}\n\nbutton:hover {`);
const ORDER_CODE = `button:hover    { … }
button:active   { … }
button:disabled { … }`;
const cues5 = makeCues(lesson, '8-10/DisabledButton');
const DisabledButton: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues5(beats);
	const b0 = beats[0].from;
	const cur = at(0, 'The cursor shows');
	const line = at(0, 'not allowed.');
	const tab = at(0, 'Tab skips it');
	const why = at(0, 'Always say why');
	const last = at(0, 'And put this rule');
	const s = 1.5;
	const t1 = tab - 16;
	const t2 = tab + 8;
	const focus = g > t2 ? 'a[href^="tel"]' : g > t1 ? '#calc-button' : '';
	const v = siteView({w: 960, s, g, url: SHORT, o: {html: COOP6_HTML, css: COOP6_CSS, states: focus ? {[focus]: 'focus-visible'} : undefined}, scroll: [[0, '#calc-button', 1, 14]]});
	const O = v.mid('#order-button', 0.44, 0.6);
	const or = v.r('#order-button');
	const cb = v.r('#calc-button');
	const tl = v.r('a[href^="tel"]');
	const c = glide(g, [[b0, 860, 600], [cur - 4, O[0], O[1]], [tab - 36, O[0], O[1]], [tab - 18, 880, 690]]);
	const over = g > cur - 14 && g < tab - 30;
	const arc = interpolate(g, [t2 - 6, t2 + 8], [0, 1], clamp);
	const X = 1000;
	const code = typed(g, [[0, ''], [last - 8, ORDER_CODE, 40]]);
	const mini = (x: number, css: string, ok: boolean, a: number, label: string) => (
		<div style={{position: 'absolute', left: x, top: 290, width: 335, opacity: between(g, a)}}>
			<div style={{position: 'relative', height: 200, borderRadius: 20, border: `6px solid ${ok ? colors.good : colors.bad}`, overflow: 'hidden', boxSizing: 'border-box'}}>
				<HtmlPage html="<button disabled>Order</button>" css={css} extraCss={MID} states={{button: 'hover'}} width={Math.floor(323 / 2.6)} scale={2.6} height={188} />
			</div>
			<Cursor x={210} y={120} kind="notallowed" size={70} />
			<Mark x={318} y={8} ok={ok} size={70} s={g > a ? pop(g, fps, a) : 0} />
			<div style={{textAlign: 'center', fontSize: 38, fontWeight: 800, marginTop: 12, lineHeight: 1.15, color: ok ? colors.good : colors.bad}}>{label}</div>
		</div>
	);
	return (
		<Stage>
			{v.el}
			<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0, zIndex: 20, opacity: between(g, t2 - 8, last - 10)}}>
				<path d={`M${cb.x + cb.w + 14} ${cb.y + cb.h / 2} C900 ${cb.y + 20} 900 ${tl.y} ${tl.x + tl.w + 24} ${tl.y + tl.h / 2}`} fill="none" stroke="#0d47a1" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - arc} opacity={arc > 0 ? 1 : 0} />
				{arc >= 1 ? <path d={`M${tl.x + tl.w + 20} ${tl.y + tl.h / 2} l28 -24 M${tl.x + tl.w + 20} ${tl.y + tl.h / 2} l34 14`} stroke="#0d47a1" strokeWidth={9} strokeLinecap="round" /> : null}
			</svg>
			<Tag x={680} y={or.y + 4} o={between(g, t2 + 4, why + 30)} text="skipped" color="#0d47a1" size={42} />
			{g > why && g < last + 20 ? <div style={{position: 'absolute', left: or.x + or.w * 0.46, top: or.y + 4, width: or.w * 0.54 + 6, height: or.h - 12, border: '6px solid #F2B705', borderRadius: 14, boxSizing: 'border-box', transform: `scale(${pop(g, fps, why)})`, zIndex: 20}} /> : null}
			<Ripple x={O[0]} y={O[1]} f={g} at={[line + 6, line + 28]} />
			<Cursor x={c.x} y={c.y} size={66} kind={over ? 'notallowed' : 'arrow'} opacity={between(g, 0, tab - 22)} />

			{/* right side: the cursor, the Tab key, the reason, the order of the rules */}
			<div style={{position: 'absolute', left: X, top: 40, width: 700, textAlign: 'center', opacity: between(g, b0 + 6, cur - 8)}}>
				<div style={{margin: '0 auto', width: 520}}>
					<StateTile kind="disabled" f={g} w={520} h={300} s={3.4} label="grey" sub="cannot be used now" hot={1} />
				</div>
			</div>
			<div style={{position: 'absolute', left: X, top: 30, width: 700, textAlign: 'center', opacity: between(g, cur, tab - 32)}}>
				<div style={{display: 'inline-block', transform: `scale(${pop(g, fps, cur)})`}}>
					<CursorShape kind="notallowed" size={330} />
				</div>
				<div style={{fontSize: 60, fontWeight: 800}}>not allowed</div>
				<div style={{fontSize: 46, fontWeight: 700, color: colors.muted, marginTop: 14, opacity: between(g, line + 10)}}>click… nothing happens</div>
			</div>
			<TabKey x={1240} y={60} f={g} at={[t1, t2]} size={120} o={between(g, tab - 22, why - 6)} />
			<div style={{position: 'absolute', left: X, top: 320, width: 700, textAlign: 'center', fontSize: 50, fontWeight: 800, color: '#0d47a1', opacity: between(g, tab - 4, why - 6)}}>
				Calculate → phone link
				<br />
				<span style={{color: colors.muted, fontWeight: 700}}>no stop on the grey button</span>
			</div>
			<Bubble x={X + 60} y={180} w={580} o={between(g, why, last - 14)} size={54}>
				Why is it grey?
				<br />
				<span style={{color: colors.good}}>“coming soon”</span>
			</Bubble>
			<div style={{opacity: between(g, last - 8)}}>
				<div style={{position: 'absolute', left: X, top: 0}}>
					<CodePane w={700} h={240} code={code.code} lang="css" files={['style.css']} fs={38} marks={[{find: 'button:disabled { … }', o: between(g, last + 40), label: 'last', labelSize: 36}]} />
				</div>
				{mini(X, WRONG_CSS, false, last + 14, 'not last: turns green')}
				{mini(X + 365, COOP6_CSS, true, last + 48, 'last: stays grey')}
			</div>
		</Stage>
	);
};

/* ---------------- beat 7: outline none ---------------- */

const RING = 'outline: 3px solid #0d47a1;';
const cues6 = makeCues(lesson, '8-10/KeepTheRing');
const KeepTheRing: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues6(beats);
	const hide = at(0, 'hide the ring');
	const tab = at(0, 'Now press tab');
	const where = at(0, 'Where are you');
	const nobody = at(0, 'Nobody knows');
	const keep = at(0, 'Keep the focus');
	const col = at(0, 'Change its colour');
	const never = at(0, 'but never');
	const NONE = FOCUS_RULE.replace(RING, 'outline: none;');
	const OTHER = FOCUS_RULE.replace('#0d47a1', '#6a1b9a');
	const states: CodeState[] = [[0, FOCUS_RULE], [hide, NONE, 20], [keep, FOCUS_RULE, 26], [col, OTHER, 14]];
	const code = typed(g, states);
	const gone = g > hide + 16 && g < keep + 24;
	const colour = g > col + 14 ? '#6a1b9a' : '#0d47a1';
	const css = COOP6_CSS.replace(RING, gone ? 'outline: none;' : `outline: 3px solid ${colour};`);
	const order = ['#product', '#kg', '#delivery', '#calc-button'];
	const presses = [tab + 10, where, where + (nobody - where) * 0.6, never];
	const n = presses.filter((p) => g >= p).length;
	const sel = order[n % 4];
	const s = 1.44;
	const v = siteView({w: 960, s, g, url: SHORT, o: {html: COOP6_HTML, css, states: {[sel]: 'focus-visible'}}, scroll: [[0, '#calculator', 1, 4]]});
	const ask = between(g, where, keep);
	return (
		<Stage>
			{v.el}
			<div style={{position: 'absolute', left: 560, top: 190 + Math.sin(g / 12) * 16, fontSize: 280, fontWeight: 900, color: colors.bad, opacity: ask, lineHeight: 1, zIndex: 20}}>?</div>
			{g > keep + 24 ? <Mark x={820} y={360} ok size={170} s={pop(g, fps, keep + 24)} /> : null}
			<div style={{position: 'absolute', left: 1000, top: 0}}>
				<CodePane w={700} h={420} code={code.code} lang="css" files={['style.css']} fs={36} caret={code.typing ? code.caret : undefined} marks={[{find: 'outline: none;', color: '#F5B7B1', o: between(g, hide + 18, keep)}, {find: RING, color: '#A5E0BC', o: between(g, keep + 26, col)}, {find: '#6a1b9a', o: between(g, col + 14)}]} />
				{g > hide + 18 && g < keep ? <Mark x={640} y={300} ok={false} size={96} s={pop(g, fps, hide + 18)} /> : null}
			</div>
			<TabKey x={1030} y={470} f={g} at={presses} size={90} o={between(g, tab - 6)} />
			<div style={{position: 'absolute', left: 1290, top: 460, width: 410, fontSize: 48, fontWeight: 800, lineHeight: 1.2}}>
				<div style={{position: 'absolute', color: colors.bad, opacity: between(g, where, keep - 8)}}>Where am I? Nobody knows.</div>
				<div style={{position: 'absolute', color: colors.good, opacity: between(g, keep + 8)}}>{g > col ? 'New colour? Fine. No ring? Never.' : 'Keep the focus ring.'}</div>
			</div>
		</Stage>
	);
};

/* ---------------- try, quiz, recap ---------------- */

const KeyRow: Visual = ({beatFrame: f}) => {
	const keys: [string, string][] = [['Tab', 'forward'], ['Shift + Tab', 'back'], ['Enter', 'press'], ['Space', 'press, tick'], ['↑ ↓', 'change']];
	const k = Math.floor(f / 40) % 5;
	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: '20px 26px', alignItems: 'flex-start'}}>
			{keys.map(([l, t], i) => (
				<div key={l} style={{textAlign: 'center'}}>
					<div style={{display: 'flex', gap: 10, justifyContent: 'center'}}>
						{l.split(' + ').map((x) => (
							<Keycap key={x} label={x} size={40} down={i === k ? between(f % 40, 6, 26, 4) : 0} />
						))}
					</div>
					<div style={{fontSize: 36, fontWeight: 700, marginTop: 16, color: PURPLE}}>{t}</div>
				</div>
			))}
		</div>
	);
};

const QuizButtons: Visual = ({beatFrame: f, beats}) => {
	const show = quizReveal(lesson, beats[0].dur);
	const kinds: StateKind[] = ['hover', 'active', 'disabled'];
	return (
		<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 26}}>
			{kinds.map((k, i) => (
				<div key={k} style={{display: 'flex', justifyContent: 'center', opacity: f > show && i ? 0.5 : 1}}>
					<StateTile kind={k} f={f} w={460} h={230} s={2.7} bare hot={f > show && i === 0 ? 1 : 0} />
				</div>
			))}
		</div>
	);
};

const cues7 = makeCues(lesson, '8-10/SixStates');
const SixStates: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues7(beats);
	const kinds: StateKind[] = ['hover', 'focus', 'active', 'visited', 'disabled', 'checked'];
	return (
		<Stage>
			{kinds.map((k, i) => {
				const a = at(0, `${k}${i === 5 ? '.' : ','}`);
				return (
					<div key={k} style={{position: 'absolute', left: 100 + (i % 3) * 530, top: Math.floor(i / 3) * 325, opacity: between(g, beats[0].from + i * 5) * (g > a ? 1 : 0.45), transform: `scale(${g > a ? 0.92 + 0.08 * pop(g, fps, a) : 0.92})`}}>
						<StateTile kind={k} f={g - a} w={440} h={196} s={2.5} hot={g > a ? 1 : 0} />
					</div>
				);
			})}
		</Stage>
	);
};

export const visuals = {ShopDoor, StateRow, HoverActive, FocusRing, VisitedChecked, DisabledButton, KeepTheRing, KeyRow, QuizButtons, SixStates};
