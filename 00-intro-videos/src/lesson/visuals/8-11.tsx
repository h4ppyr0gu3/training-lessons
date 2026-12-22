import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {colors, mono, pop} from '../../theme';
import type {Visual} from '../registry';
import {MouseShape} from './1-01';
import {Cursor, CursorShape, Mark, Ripple, glide} from './1-13';
import type {CursorKind} from './1-13';
import {CodePane, HtmlPage, Tag, between, clamp, makeCues, quizReveal, typed} from './8-03';
import type {CodeState} from './8-03';
import {COOP6_CSS, COOP6_HTML, COOP6_JS, PURPLE, Stage, rule6, siteView, speechCue} from './8-09';
import {Caret, TabKey} from './8-10';
import lesson from '../../lessons/8-11.json';

/*
 * Lesson 8.11 "Why the cursor changes". Reusable:
 *   GrabShape      the open and closed hand
 *   AnyShape, AnyCursor   every CSS cursor by its CSS name: default, pointer,
 *                  text, not-allowed, wait, grab, grabbing
 *   PromiseCard    one big cursor, its CSS name and its promise
 *   CURSORS_HTML   the practice page cursors.html (session 6)
 */

const SHORT = '…/farm-site/index.html';

/** The practice page, exactly as in the session plan. */
export const CURSORS_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cursor promises</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      font-size: 20px;
      background-color: #fdf8ec;
      padding: 16px;
    }
    .box {
      border: 2px solid #333333;
      border-radius: 8px;
      padding: 16px;
      margin: 12px 0;
      background-color: white;
    }
    .pointer { cursor: pointer; }
    .text { cursor: text; }
    .not-allowed { cursor: not-allowed; }
    .wait { cursor: wait; }
    .grab { cursor: grab; }
    .grab:active { cursor: grabbing; }
    .default { cursor: default; }
  </style>
</head>
<body>
  <h1>Cursor promises</h1>
  <p>Move the mouse slowly over each box. Watch the cursor change.</p>
  <p>These boxes only show the shapes. On a real page, every shape must keep its promise.</p>
  <div class="box pointer">pointer: "Click me and something happens."</div>
  <div class="box text">text: "You can type or select words here."</div>
  <div class="box not-allowed">not-allowed: "This will not work now."</div>
  <div class="box wait">wait: "I am busy. Please wait."</div>
  <div class="box grab">grab: "Hold the button down and drag me."</div>
  <div class="box default">default (the arrow): "Nothing special here."</div>
</body>
</html>`;

const CURSORS_CSS = /<style>([\s\S]*?)<\/style>/.exec(CURSORS_HTML)![1];

/* ---------------- cursors by their CSS name ---------------- */

export type CssCursor = 'default' | 'pointer' | 'text' | 'not-allowed' | 'wait' | 'grab' | 'grabbing';
const DRAWN: Record<string, CursorKind> = {default: 'arrow', pointer: 'hand', text: 'ibeam', 'not-allowed': 'notallowed', wait: 'busy'};

/** Open hand (grab) or closed hand (grabbing), in the style of the other cursors. */
export const GrabShape: React.FC<{closed?: boolean; size?: number}> = ({closed, size = 48}) => {
	const tops = closed ? [11.2, 9.8, 10, 11.4] : [6.6, 3.6, 4.4, 7.6];
	const x = (i: number) => 9.6 + i * 4;
	const parts = (
		<>
			{tops.map((t, i) => (
				<rect key={i} x={x(i)} y={t} width={4} height={22 - t} rx={2} />
			))}
			{closed ? <rect x={6.4} y={15.4} width={5} height={8} rx={2.4} /> : <rect x={-2} y={-9.5} width={4.2} height={13} rx={2.1} transform="translate(9.6 23) rotate(-42)" />}
			<path d="M9.6 17 L25.6 17 L25.6 22 C25.6 27 22.4 29.4 18.4 29.4 L16 29.4 C12.6 29.4 10.4 27.4 8.6 24.6 L7.6 22.6 Z" />
		</>
	);
	return (
		<svg width={size} height={size} viewBox="0 0 32 32" style={{overflow: 'visible', filter: 'drop-shadow(1px 2px 1.5px rgba(0,0,0,0.4))'}}>
			<g fill="#111" stroke="#111" strokeWidth={2.8} strokeLinejoin="round">{parts}</g>
			<g fill="white">{parts}</g>
			<path d={[1, 2, 3].map((i) => `M${x(i)} ${Math.max(tops[i - 1], tops[i]) + 1.6} L${x(i)} ${closed ? 15.4 : 17}`).join(' ')} stroke="#111" strokeWidth={1.2} strokeLinecap="round" />
		</svg>
	);
};

export const AnyShape: React.FC<{css: CssCursor; size?: number; f?: number}> = ({css, size = 48, f = 0}) =>
	css === 'grab' || css === 'grabbing' ? <GrabShape closed={css === 'grabbing'} size={size} /> : <CursorShape kind={DRAWN[css]} size={size} spin={f * 9} />;

export const AnyCursor: React.FC<{css: CssCursor; x: number; y: number; size?: number; f?: number; opacity?: number}> = ({css, x, y, size = 66, f = 0, opacity = 1}) =>
	css === 'grab' || css === 'grabbing' ? (
		<div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, opacity, zIndex: 50}}>
			<GrabShape closed={css === 'grabbing'} size={size} />
		</div>
	) : (
		<Cursor x={x} y={y} kind={DRAWN[css]} size={size} spin={f * 9} opacity={opacity} />
	);

/** One big cursor with its CSS name and its promise. */
export const PromiseCard: React.FC<{css: CssCursor; f: number; w: number; h: number; promise?: React.ReactNode; size?: number; hot?: boolean; fs?: number}> = ({css, f, w, h, promise, size = 200, hot = true, fs = 46}) => (
	<div style={{width: w, height: h, background: 'white', border: `6px solid ${hot ? PURPLE : '#D9CFBC'}`, borderRadius: 28, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, textAlign: 'center'}}>
		<AnyShape css={css} size={size} f={f} />
		<div style={{fontFamily: mono, fontWeight: 800, fontSize: fs, color: PURPLE, whiteSpace: 'nowrap'}}>{css}</div>
		{promise ? <div style={{fontSize: fs, fontWeight: 800, lineHeight: 1.15}}>{promise}</div> : null}
	</div>
);

const Bubble: React.FC<{x: number; y: number; o: number; text: string; tail?: boolean; color?: string}> = ({x, y, o, text, tail = true, color = PURPLE}) => (
	<div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${0.7 + 0.3 * o})`, transformOrigin: '0 100%', background: 'white', border: `5px solid ${color}`, borderRadius: tail ? '26px 26px 26px 4px' : 26, padding: '10px 26px', fontSize: 46, fontWeight: 800, whiteSpace: 'nowrap', zIndex: 40}}>{text}</div>
);

/* ---------------- hook: the shopkeeper's promise ---------------- */

const Sack: React.FC<{full: boolean; w?: number}> = ({full, w = 190}) => (
	<svg width={w} height={w} viewBox="0 0 190 190">
		{full ? (
			<>
				<path d="M34 66 C14 110 16 160 30 184 L160 184 C174 160 176 110 156 66 Z" fill="#D8B98A" stroke="#8A6A3C" strokeWidth={5} />
				{Array.from({length: 13}).map((_, i) => (
					<circle key={i} cx={44 + (i % 7) * 17 + (i > 6 ? 9 : 0)} cy={i > 6 ? 40 : 56} r={12} fill="#F4C430" stroke="#C48A12" strokeWidth={3} />
				))}
				<path d="M30 62 C60 78 130 78 160 62 L160 80 C130 94 60 94 30 80 Z" fill="#C9A673" stroke="#8A6A3C" strokeWidth={5} />
			</>
		) : (
			<>
				<path d="M22 134 C16 160 18 176 24 184 L166 184 C174 172 172 150 164 138 C140 150 120 126 94 140 C70 152 46 130 22 134 Z" fill="#D8B98A" stroke="#8A6A3C" strokeWidth={5} />
				<ellipse cx={94} cy={140} rx={62} ry={11} fill="#6B4E2A" />
			</>
		)}
	</svg>
);
const HOOK = lesson.scenes[0].narration as string;
const SackPromise: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = speechCue(HOOK, 20, beats[0].dur - 65);
	const say = at('come back tomorrow');
	const yes = at('If it is there');
	const no = at('If it is never');
	const mouse = at('The mouse cursor');
	const panel = (x: number, a: number, ok: boolean) => (
		<div style={{position: 'absolute', left: x, top: 40, width: 360, height: 390, background: ok ? '#E3F3EA' : '#F9E4E1', border: `6px solid ${ok ? colors.good : colors.bad}`, borderRadius: 28, boxSizing: 'border-box', opacity: between(f, a, mouse - 4), transform: `scale(${f > a ? pop(f, fps, a) : 0.8})`}}>
			<div style={{textAlign: 'center', fontSize: 38, fontWeight: 800, marginTop: 12}}>Tomorrow</div>
			<div style={{position: 'absolute', left: 8, top: 146}}>
				<Sack full={ok} w={190} />
			</div>
			<div style={{position: 'absolute', left: 206, top: 140, fontSize: 108}}>{ok ? '😊' : '😠'}</div>
			<Mark x={262} y={318} ok={ok} size={76} />
		</div>
	);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', inset: 0, opacity: between(f, 0, yes - 4)}}>
				<div style={{position: 'absolute', left: 20, top: 190, fontSize: 200}}>🧔🏾</div>
				<div style={{position: 'absolute', left: 260 + Math.sin(f / 8) * 8, top: 260, fontSize: 96}}>👉🏾</div>
				<div style={{position: 'absolute', left: 420, top: 160}}>
					<Sack full={false} w={270} />
				</div>
				<div style={{position: 'absolute', left: 60, top: 40, background: 'white', border: `5px solid ${PURPLE}`, borderRadius: '26px 26px 26px 4px', padding: '10px 26px', fontSize: 42, fontWeight: 800, opacity: between(f, say)}}>“Tomorrow: maize. I promise.”</div>
			</div>
			{panel(0, yes, true)}
			{panel(390, no, false)}
			<div style={{position: 'absolute', inset: 0, opacity: between(f, mouse)}}>
				<div style={{position: 'absolute', left: 130, top: 150, transform: `scale(${pop(f, fps, mouse)})`}}>
					<CursorShape kind="hand" size={270} />
				</div>
				<div style={{position: 'absolute', left: 380, top: 70, background: 'white', border: `5px solid ${PURPLE}`, borderRadius: '26px 26px 26px 4px', padding: '14px 26px', fontSize: 50, fontWeight: 800, whiteSpace: 'nowrap'}}>“I promise…”</div>
			</div>
		</div>
	);
};

/* ---------------- beats 1-3: hand, I-beam, not allowed ---------------- */

const css1 = (sel: string, v: string) => `${sel} {\n  cursor: ${v};\n}`;
const cues1 = makeCues(lesson, '8-11/ThreePromises');
const PAGE = COOP6_HTML.replace('Tuesday market', '<span id="words">Tuesday market</span>');
const PAGE50 = PAGE.replace('Total: 0', 'Total: 50');
const ThreePromises: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues1(beats);
	const b0 = beats[0].from;
	const link = at(0, 'over a link');
	const jump = at(0, 'or a button') - 2;
	const btn = at(0, 'The arrow becomes');
	const prom = at(0, 'The hand promises');
	const press = at(0, 'something will');
	const css = at(0, 'In C S S');
	const b1 = at(1);
	const box = at(1, 'the cursor becomes');
	const typeIn = at(1, 'It promises');
	const words = at(1, 'Over normal words');
	const sel = at(1, 'you can select');
	const c1 = at(1, 'Cursor colon');
	const b2 = at(2);
	const grey = at(2, 'the cursor shows');
	const says = at(2, 'It says');
	const c2 = at(2, 'Cursor colon');
	const click = at(2, 'a click does');
	const s = 1.5;
	const inBox = g > typeIn && g < words;
	const kg = g > typeIn + 26 ? '3' : '1';
	const states: Record<string, string> = {};
	if (g > link + 4 && g < jump + 8) states['nav a[href="#calculator"]'] = 'hover';
	if (g > btn + 6 && g < b1 + 10) states['#calc-button'] = g > press && g < press + 10 ? 'hover active' : 'hover';
	if (inBox) states['#kg'] = 'focus-visible';
	const pressed = g > press + 8;
	const v = siteView({
		w: 1000,
		s,
		g,
		url: SHORT + (g > jump ? '#calculator' : ''),
		o: {html: g >= b1 ? PAGE50 : PAGE, css: COOP6_CSS, values: {'#kg': g >= b1 ? kg : '1'}, states, js: COOP6_JS, clicks: pressed && g < b1 ? 1 : 0, clickSel: '#calc-button'},
		scroll: [[0, 0], [jump + 2, '#calculator', 14, 0], [btn - 16, '#calculator', 16, -60], [words - 4, '#order-button', 20, 40]],
	});
	const N = v.mid('nav a[href="#calculator"]');
	const B = v.mid('#calc-button', 0.62, 0.6);
	const K = v.mid('#kg', 0.5, 0.55);
	const w = v.r('#words');
	const O = v.mid('#order-button', 0.44, 0.6);
	const grow = interpolate(g, [sel, sel + 30], [0, 1], clamp);
	const c =
		g < jump + 8
			? glide(g, [[b0, 860, 600], [link, N[0], N[1]]])
			: beat === 0
				? glide(g, [[jump + 14, 480, 300], [btn + 6, B[0], B[1]]])
				: beat === 1
					? g < words
						? glide(g, [[b1, B[0], B[1]], [box, K[0], K[1]]])
						: {x: glide(g, [[words, 700, 0], [words + 24, w.x, 0], [sel, w.x, 0], [sel + 30, w.x + w.w, 0]]).x, y: w.y + w.h / 2}
					: glide(g, [[b2, w.x + w.w, w.y + w.h / 2], [grey - 4, O[0], O[1]]]);
	const shape: CssCursor = beat === 0 ? ((g > link - 2 && g < jump + 8) || g > btn + 2 ? 'pointer' : 'default') : beat === 1 ? (g < box - 12 ? (g < b1 + 10 ? 'pointer' : 'default') : g > words && g < words + 16 ? 'default' : 'text') : g > grey - 10 ? 'not-allowed' : g < b2 + 6 ? 'text' : 'default';
	const reach = [link, box, grey][beat];
	const big: CssCursor = g > reach && !(beat === 0 && g > jump + 8 && g < btn + 2) ? (['pointer', 'text', 'not-allowed'] as const)[beat] : 'default';
	const promise = beat === 0 ? (g > prom ? 'Click me: something will happen' : '') : beat === 1 ? (g > sel - 20 ? 'Select these words' : g > typeIn ? 'Type here' : '') : g > says ? 'This will not work now' : '';
	const code = typed(g, [[0, ''], [css, css1('button', 'pointer'), 34], [b1, '', 1], [c1, css1('input', 'text'), 34], [b2, '', 1], [c2, css1('button:disabled', 'not-allowed'), 34]]);
	const cst = [css, c1, c2][beat];
	return (
		<Stage>
			{v.el}
			{g > sel ? <div style={{position: 'absolute', left: w.x, top: w.y, width: w.w * grow, height: w.h, background: '#A9CBF2', mixBlendMode: 'multiply', opacity: between(g, sel, b2 + 6, 4), zIndex: 10}} /> : null}
			{inBox ? <Caret r={v.r('#kg')} text={kg} s={s} f={g} /> : null}
			<Bubble x={B[0] + 80} y={B[1] - 44} o={between(g, prom, b1 - 4)} text="Click me!" />
			{pressed && g < b1 ? <div style={{position: 'absolute', left: v.r('#answer').x - 12, top: v.r('#answer').y - 4, width: 230, height: v.r('#answer').h + 8, border: '6px solid #F2B705', borderRadius: 16, boxSizing: 'border-box', transform: `scale(${pop(g, fps, press + 8)})`}} /> : null}
			<Tag x={O[0] + 210} y={O[1] - 40} o={between(g, click + 16)} text="… nothing …" color={colors.muted} size={44} />
			<Ripple x={c.x} y={c.y} f={g} at={[jump, press, typeIn, click, click + 22]} />
			<AnyCursor css={shape} x={c.x} y={c.y} size={74} />

			<div style={{position: 'absolute', left: 1040, top: 0, transform: `scale(${g > reach ? 0.94 + 0.06 * pop(g, fps, reach) : 0.94})`}}>
				<PromiseCard css={big} f={g} w={660} h={390} size={175} promise={promise || ' '} hot={g > reach} />
			</div>
			<div style={{position: 'absolute', left: 1040, top: 410, opacity: between(g, cst - 6)}}>
				<CodePane w={660} h={230} code={code.code} lang="css" files={['style.css']} fs={38} caret={code.caret} caretOn={code.typing} marks={[{find: 'cursor:', o: between(g, cst + 36)}]} />
			</div>
		</Stage>
	);
};

/* ---------------- beat 4: wait and grab ---------------- */

const FarmMap: React.FC<{dx: number; dy: number; w: number; h: number}> = ({dx, dy, w, h}) => (
	<svg width={w} height={h} style={{display: 'block', background: '#DDEBCB'}}>
		<g transform={`translate(${dx} ${dy})`}>
			<path d="M-300 120 C-60 40 120 260 380 180 C600 110 760 240 1100 150" fill="none" stroke="#8EC5E8" strokeWidth={34} />
			<path d="M-300 260 L260 230 L520 60 L1100 20 M260 230 L330 520" fill="none" stroke="white" strokeWidth={24} />
			<path d="M-300 260 L260 230 L520 60 L1100 20 M260 230 L330 520" fill="none" stroke="#C9A878" strokeWidth={14} />
			{([['🏪', 'Shop', 250, 216], ['🏫', 'School', 530, 60], ['🌽', 'Farm', 60, 90], ['⛲', 'Water', 720, 250], ['🏥', 'Clinic', -150, 240]] as [string, string, number, number][]).map(([e, t, x, y]) => (
				<g key={t}>
					<text x={x} y={y} fontSize={64} textAnchor="middle">{e}</text>
					<text x={x} y={y + 38} fontSize={34} fontWeight={800} textAnchor="middle" fill={colors.ink}>{t}</text>
				</g>
			))}
		</g>
	</svg>
);

const cues2 = makeCues(lesson, '8-11/WaitGrab');
const WaitGrab: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues2(beats);
	const b0 = beats[0].from;
	const real = at(0, 'A real site');
	const done = at(0, 'and takes it');
	const open = at(0, 'An open hand');
	const map = at(0, 'like a map');
	const press = at(0, 'Press, and');
	const s = 1.35;
	const v = siteView({w: 900, s, g, url: '…/farm-site/cursors.html', tabs: ['Cursor promises'], o: {html: CURSORS_HTML, css: CURSORS_CSS}, scroll: [[0, '.text', 1, 20]]});
	const W = v.mid('.wait', 0.72);
	const G = v.mid('.grab', 0.86);
	const px = 940;
	const py = 330;
	const pw = 760;
	const ph = 310;
	const sent = [px + 540, py + 120];
	const mp = [px + 420, py + 150];
	const drag = interpolate(g, [press + 14, press + 60], [0, 1], clamp);
	const c = glide(g, [[b0, 700, 620], [b0 + 20, W[0], W[1]], [real, W[0], W[1]], [real + 20, sent[0], sent[1]], [open - 6, sent[0], sent[1]], [open + 18, G[0], G[1]], [map, G[0], G[1]], [map + 22, mp[0], mp[1]], [press + 14, mp[0], mp[1]], [press + 60, mp[0] - 190, mp[1] - 40]]);
	const shape: CssCursor = g < b0 + 12 ? 'default' : g < done + 12 ? 'wait' : g < open + 10 ? 'default' : g > press ? 'grabbing' : 'grab';
	const prog = interpolate(g, [real + 14, done + 10], [0, 1], clamp);
	const word = {default: 'Finished: the arrow is back', wait: 'I am busy, please wait', grab: 'Hold and drag me', grabbing: 'Holding: move it', pointer: '', text: '', 'not-allowed': ''}[shape];
	const since = [b0 + 12, done + 12, open + 10, press].filter((x) => g >= x).pop() ?? b0;
	return (
		<Stage>
			{v.el}
			<div style={{position: 'absolute', left: px, top: 0, width: pw, height: 300, background: 'white', border: `6px solid ${PURPLE}`, borderRadius: 28, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px'}}>
				<div style={{transform: `scale(${pop(g, fps, since)})`, flexShrink: 0}}>
					<AnyShape css={shape} size={210} f={g} />
				</div>
				<div>
					<div style={{fontFamily: mono, fontWeight: 800, fontSize: 56, color: PURPLE}}>{shape}</div>
					<div style={{fontSize: 48, fontWeight: 800, lineHeight: 1.2}}>{word}</div>
				</div>
			</div>
			<div style={{position: 'absolute', left: px, top: py, width: pw, height: ph, background: '#fdf8ec', border: '5px solid #C9C3B6', borderRadius: 24, boxSizing: 'border-box', opacity: between(g, real - 6, open + 4), padding: '30px 40px'}}>
				<div style={{fontSize: 48, fontWeight: 800}}>{g > done + 10 ? '✅ Order sent' : '📤 Sending your order…'}</div>
				<div style={{height: 54, borderRadius: 27, background: '#E4DCCB', marginTop: 70, overflow: 'hidden'}}>
					<div style={{height: '100%', width: `${prog * 100}%`, background: colors.good}} />
				</div>
			</div>
			<div style={{position: 'absolute', left: px, top: py, width: pw, height: ph, border: '5px solid #8C867B', borderRadius: 24, overflow: 'hidden', boxSizing: 'border-box', opacity: between(g, map - 8)}}>
				<FarmMap dx={60 - drag * 190} dy={-drag * 40} w={pw} h={ph} />
			</div>
			<AnyCursor css={shape} x={c.x} y={c.y} size={84} f={g} />
		</Stage>
	);
};

/* ---------------- beat 5: who sets it ---------------- */

const SELECT = rule6('select');
const cues3 = makeCues(lesson, '8-11/WhoSets');
const WhoSets: Visual = ({beat, beatFrame, beats}) => {
	const g = beats[beat].from + beatFrame;
	const at = cues3(beats);
	const b0 = beats[0].from;
	const self = at(0, 'The browser gives');
	const rest = at(0, 'The rest are');
	const ours = at(0, 'In our page');
	const hand = at(0, 'the hand,');
	const s = 1.44;
	const v = siteView({x: 780, w: 920, s, g, url: SHORT, o: {html: COOP6_HTML, css: COOP6_CSS}, scroll: [[0, '#calculator', 1, 6]]});
	const K = v.mid('#kg', 0.55, 0.55);
	const P = v.mid('#product', 0.6, 0.6);
	const c = glide(g, [[b0, 1500, 600], [self, K[0], K[1]], [rest + 10, K[0], K[1]], [rest + 40, P[0], P[1]]]);
	const over = g > self - 8 && g < rest + 22;
	const shape: CssCursor = over ? 'text' : g > hand ? 'pointer' : 'default';
	const code = typed(g, [[0, ''], [ours, SELECT, Math.max(20, hand - ours - 6)]]);
	const row = (y: number, a: number, e: string, who: string, css: CssCursor, what: string) => (
		<div style={{position: 'absolute', left: 0, top: y, width: 740, height: 180, background: 'white', border: `5px solid ${PURPLE}`, borderRadius: 26, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', opacity: between(g, a), transform: `translateX(${(1 - between(g, a)) * -40}px)`}}>
			<div style={{fontSize: 100}}>{e}</div>
			<div style={{flex: 1}}>
				<div style={{fontSize: 46, fontWeight: 800}}>{who}</div>
				<div style={{fontSize: 38, color: colors.muted, fontWeight: 600}}>{what}</div>
			</div>
			<AnyShape css={css} size={110} />
		</div>
	);
	return (
		<Stage>
			{row(0, self, '🌐', 'The browser', 'text', 'by itself: a text box')}
			{row(204, rest, '👩🏾', 'You, in CSS', 'pointer', 'the rest: you choose')}
			<div style={{position: 'absolute', left: 0, top: 408, opacity: between(g, ours - 8)}}>
				<CodePane w={740} h={232} code={code.code} lang="css" files={['style.css']} fs={40} caret={code.caret} caretOn={code.typing} marks={[{find: 'cursor: pointer;', o: between(g, hand)}]} />
			</div>
			{v.el}
			<div style={{position: 'absolute', left: 1050, top: P[1] - 34, zIndex: 40, opacity: between(g, rest + 40, hand - 4), fontSize: 44, fontWeight: 800, color: colors.muted}}>still the arrow</div>
			<Bubble x={1050} y={P[1] - 50} o={between(g, hand + 4)} text="Now a hand!" />
			<Ripple x={P[0]} y={P[1]} f={g} at={hand} />
			<AnyCursor css={shape} x={c.x} y={c.y} size={90} />
		</Stage>
	);
};

/* ---------------- beat 6: the fake hand ---------------- */

const NOTE = css1('.note', 'pointer');
const cues4 = makeCues(lesson, '8-11/FakeHand');
const FakeHand: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues4(beats);
	const b0 = beats[0].from;
	const type = at(0, 'Someone puts');
	const hand = at(0, 'The hand appears');
	const click = at(0, 'You click');
	const noth = at(0, 'Nothing happens');
	const think = at(0, 'You think');
	const broken = at(0, 'That is a broken');
	const never = at(0, 'Never fake');
	const del = at(0, 'Delete that');
	const states: CodeState[] = [[0, ''], [type, NOTE, 40], [del + 16, '', 1]];
	const code = typed(g, states);
	const gone = g > del + 16;
	const s = 1.75;
	const v = siteView({w: 1040, s, g, url: SHORT, o: {html: COOP6_HTML, css: COOP6_CSS}, scroll: [[0, '#prices', 1, 14]]});
	const N = v.mid('.note', 0.36, 0.55);
	const c = glide(g, [[b0, 860, 610], [hand, N[0], N[1]], [del, N[0], N[1]], [del + 30, N[0] + 20, N[1]]]);
	const shape: CssCursor = g < hand - 8 ? 'default' : gone ? 'text' : 'pointer';
	return (
		<Stage>
			{v.el}
			<Ripple x={N[0]} y={N[1]} f={g} at={[click + 4, noth, noth + 20]} />
			<AnyCursor css={shape} x={c.x} y={c.y} size={96} />
			<div style={{position: 'absolute', left: 640, top: 190, fontSize: 190, opacity: between(g, noth + 4, del), transform: `scale(${pop(g, fps, noth + 4)})`, zIndex: 30}}>😕</div>
			<Bubble x={330} y={440} o={between(g, think, broken - 4)} text="Is this page broken?" tail={false} color={colors.bad} />
			<div style={{position: 'absolute', left: 1080, top: 0}}>
				<CodePane w={620} h={250} code={code.code} lang="css" files={['style.css']} fs={42} caret={code.typing || gone ? code.caret : undefined} caretOn={code.typing || Math.floor(g / 15) % 2 === 0} marks={[{find: NOTE, color: '#F5B7B1', o: between(g, broken, del + 16)}]} />
			</div>
			{!gone && g > broken ? <Mark x={1670} y={30} ok={false} size={100} s={pop(g, fps, broken)} /> : null}
			<div style={{position: 'absolute', left: 1080, top: 290, width: 620, textAlign: 'center', opacity: between(g, hand, del + 10)}}>
				<div style={{fontSize: 48, fontWeight: 800, opacity: g > broken ? 0.45 : 1}}>The hand said “Click me”</div>
				<div style={{fontSize: 64, fontWeight: 800, color: colors.bad, marginTop: 22, opacity: between(g, broken)}}>Broken promise</div>
				<div style={{fontSize: 52, fontWeight: 800, marginTop: 22, opacity: between(g, never)}}>Never fake the hand</div>
			</div>
			{gone ? (
				<div style={{position: 'absolute', left: 1080, top: 300, width: 620, textAlign: 'center', opacity: between(g, del + 18)}}>
					<div style={{display: 'flex', justifyContent: 'center', gap: 40, alignItems: 'center'}}>
						<CursorShape kind="ibeam" size={170} />
						<div style={{position: 'relative', width: 120, height: 120}}>
							<Mark x={60} y={60} ok size={120} s={pop(g, fps, del + 22)} />
						</div>
					</div>
					<div style={{fontSize: 50, fontWeight: 800, color: colors.good, marginTop: 18}}>Plain words: I-beam again</div>
				</div>
			) : null}
		</Stage>
	);
};

/* ---------------- beat 7: no mouse ---------------- */

const cues5 = makeCues(lesson, '8-11/RingIsCursor');
const RingIsCursor: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues5(beats);
	const b0 = beats[0].from;
	const noMouse = at(0, 'use no mouse');
	const noCur = at(0, 'there is no cursor');
	const ring = at(0, 'The focus ring');
	const keep = at(0, 'So keep it');
	const end = b0 + beats[0].dur;
	const links = ['#prices', '#calculator', '#contact'];
	const step = Math.max(16, (end - ring) / 3.4);
	const presses = [ring - 4, ring + step, ring + step * 2];
	const n = presses.filter((p) => g >= p).length;
	const away = interpolate(g, [noMouse, noMouse + 40], [0, 1], clamp);
	const s = 1.75;
	const v = siteView({w: 1080, s, g, url: SHORT, o: {html: COOP6_HTML, css: COOP6_CSS, states: n ? {[`nav a[href="${links[n - 1]}"]`]: 'focus-visible'} : undefined}});
	const r = n ? v.r(`nav a[href="${links[n - 1]}"]`) : null;
	return (
		<Stage>
			{v.el}
			{r ? <div style={{position: 'absolute', left: r.x - 24, top: r.y - 24, width: r.w + 48, height: r.h + 48, borderRadius: 26, background: 'rgba(242,183,5,0.28)', mixBlendMode: 'multiply'}} /> : null}
			<AnyCursor css="default" x={600 + away * 900} y={470 + away * 260} size={80} opacity={1 - between(g, noCur - 20, 1e9, 14)} />
			<div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - away}}>
				<MouseShape x={1400 + away * 380} y={250} glow={0} scale={1.7} />
			</div>
			<div style={{position: 'absolute', left: 1120, top: 60, width: 580, textAlign: 'center', fontSize: 58, fontWeight: 800, color: colors.muted, opacity: between(g, noCur - 6, ring - 8)}}>
				No mouse,
				<br />
				no cursor
			</div>
			<TabKey x={1290} y={60} f={g} at={presses} size={120} o={between(g, ring - 10)} />
			<div style={{position: 'absolute', left: 1120, top: 320, width: 580, textAlign: 'center', fontSize: 58, fontWeight: 800, color: '#0d47a1', lineHeight: 1.2, opacity: between(g, ring)}}>
				The ring is
				<br />
				their cursor
			</div>
			{g > keep ? <Mark x={1410} y={540} ok size={120} s={pop(g, fps, keep)} /> : null}
		</Stage>
	);
};

/* ---------------- try, quiz, recap ---------------- */

const FindThree: Visual = ({beatFrame: f}) => {
	const list: [CssCursor, string][] = [['pointer', 'a link'], ['text', 'the kg box'], ['not-allowed', 'the grey button']];
	return (
		<div style={{display: 'flex', gap: 22}}>
			{list.map(([c, t], i) => (
				<div key={c} style={{width: 306, height: 250, background: 'white', border: `5px solid ${PURPLE}`, borderRadius: 26, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
					<div style={{transform: `translateY(${Math.sin(f / 14 + i) * 5}px)`}}>
						<AnyShape css={c} size={130} />
					</div>
					<div style={{fontSize: 36, fontWeight: 800, whiteSpace: 'nowrap'}}>{t}</div>
				</div>
			))}
		</div>
	);
};

const HandOnHeading: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const show = quizReveal(lesson, beats[0].dur);
	const cyc = f % 80;
	const c = glide(f, [[10, 900, 220], [40, 520, 130]]);
	return (
		<div style={{position: 'relative', width: 1000, height: 240}}>
			<div style={{borderRadius: 22, overflow: 'hidden', border: '5px solid #C9C3B6', width: 1000, height: 240, boxSizing: 'border-box'}}>
				<HtmlPage html="<h2>What we sell</h2>" css={COOP6_CSS} extraCss="body{padding:0 24px}h2{margin:22px 0}" width={330} scale={3} height={230} />
			</div>
			<Ripple x={c.x} y={c.y} f={f < show ? cyc : 999} at={50} />
			<Cursor x={c.x} y={c.y} kind={f > 28 ? 'hand' : 'arrow'} size={110} />
			{f > show ? <Mark x={900} y={110} ok={false} size={130} s={pop(f, fps, show)} /> : null}
		</div>
	);
};

const cues6 = makeCues(lesson, '8-11/PromiseGrid');
const PromiseGrid: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues6(beats);
	const set = at(0, 'Set it with');
	const list: [CssCursor, string][] = [['pointer', 'Click'], ['text', 'Type'], ['not-allowed', 'No'], ['wait', 'Wait'], ['grab', 'Drag']];
	const step = Math.max(8, (set - beats[0].from - 24) / 5);
	const k = Math.floor((g - set) / 18);
	const code = `cursor: ${list[Math.max(0, Math.min(4, k))][0]};`;
	return (
		<Stage>
			{list.map(([c, t], i) => {
				const a = beats[0].from + 6 + i * step;
				return (
					<div key={c} style={{position: 'absolute', left: i * 344, top: 20, opacity: between(g, a), transform: `scale(${g > a ? pop(g, fps, a) : 0.7})`}}>
						<PromiseCard css={c === 'grab' && Math.floor(g / 24) % 2 ? 'grabbing' : c} f={g} w={324} h={400} size={170} promise={t} hot={g > set ? i === Math.min(4, k) : true} fs={44} />
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 350, top: 470, width: 1000, textAlign: 'center', fontFamily: mono, fontSize: 84, fontWeight: 800, background: 'white', borderRadius: 24, border: `5px solid ${colors.line}`, boxSizing: 'border-box', padding: '10px 0', opacity: between(g, set)}}>
				<span style={{color: '#A14A00'}}>cursor</span>
				{code.slice(6)}
			</div>
		</Stage>
	);
};

export const visuals = {SackPromise, ThreePromises, WaitGrab, WhoSets, FakeHand, RingIsCursor, FindThree, HandOnHeading, PromiseGrid};
