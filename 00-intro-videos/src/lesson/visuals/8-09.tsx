import React from 'react';
import {Easing, interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop} from '../../theme';
import type {Visual} from '../registry';
import {Cursor, Mark, Ripple, glide} from './1-13';
import {BLUE, CHROME, COOP_CSS, CodePane, FILE_URL, HtmlPage, PhoneFrame, SiteBrowser, Tag, between, clamp, codeSpot, makeCues, measurePage, typed} from './8-03';
import type {CodeState, PageOpts, Rect} from './8-03';
import lesson from '../../lessons/8-09.json';

/*
 * Lesson 8.9 "Links", plus shared helpers for 8.10 and 8.11:
 *
 *   COOP6_HTML, COOP6_CSS, COOP6_JS, EGGS_HTML   the finished site (build card, part 7)
 *   rule6('button:active')   one rule of the session 6 style.css, as written
 *   siteView                 a browser on a real page, with rects of its elements
 *   scrollTrack              page scroll through [frame, y, frames?] stops
 *   speechCue                frame at which a phrase is spoken in a hook or try scene
 *   PageCard                 one file as a small page with its file name
 */

export const COOP6_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tumaini Farmers Co-op</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Tumaini Farmers Co-op</h1>
    <p>Fresh food from our village farms.</p>
  </header>

  <nav>
    <a href="#prices">Prices</a>
    <a href="#calculator">Calculator</a>
    <a href="#contact">Contact</a>
  </nav>

  <main>
    <h2>About us</h2>
    <p>We are 30 farmers who sell together at the market. We grow maize, beans and vegetables.</p>
    <img src="images/maize.jpg" alt="Green maize plants growing in a field" width="400">

    <h2>What we sell</h2>
    <ul>
      <li>Maize</li>
      <li>Beans</li>
      <li>Tomatoes</li>
      <li><a href="eggs.html">Eggs</a></li>
    </ul>

    <h2 id="prices">Prices</h2>
    <p class="note">Example prices only. Use your local prices.</p>
    <div class="table-box">
      <table>
        <tr>
          <th>Product</th>
          <th>Price per kg</th>
        </tr>
        <tr>
          <td>Maize</td>
          <td>50</td>
        </tr>
        <tr>
          <td>Beans</td>
          <td>120</td>
        </tr>
        <tr>
          <td>Tomatoes</td>
          <td>80</td>
        </tr>
      </table>
    </div>

    <h2 id="calculator">Price calculator</h2>
    <label for="product">Product</label>
    <select id="product">
      <option value="50">Maize</option>
      <option value="120">Beans</option>
      <option value="80">Tomatoes</option>
    </select>
    <label for="kg">How many kg?</label>
    <input type="number" id="kg" min="0" value="1">
    <p class="tick-row">
      <input type="checkbox" id="delivery" class="tick">
      <label for="delivery">Deliver to my village (+100)</label>
    </p>
    <button id="calc-button">Calculate</button>
    <p id="answer">Total: 0</p>
    <button id="order-button" disabled>Order online (coming soon)</button>

    <h2 id="contact">Contact</h2>
    <p>Visit us at the Tuesday market, near the matatu stage.</p>
    <p>Call us: <a href="tel:+254700000000">0700 000 000</a></p>
    <p>Email us: <a href="mailto:orders@tumaini.example">orders@tumaini.example</a></p>
    <p><a href="https://www.fao.org" target="_blank" rel="noopener">Learn more about farming (FAO website, opens in a new tab)</a></p>
  </main>

  <footer>
    <p>Tumaini Farmers Co-op · <a href="#top">Back to top</a></p>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;

const S6 = `/* ===== Session 6: links, states and cursors ===== */

/* The menu of jump links */
nav {
  background-color: #e8f5e9;
  text-align: center;
  padding: 8px;
}

nav a {
  display: inline-block;
  margin: 4px 8px;
  padding: 8px 12px;
}

/* Links: visited, hover, active (keep this order) */
a:visited {
  color: #6a1b9a;
}

a:hover {
  background-color: #fff3c4;
}

a:active {
  color: #b71c1c;
}

footer a,
footer a:visited {
  color: white;
}

footer a:hover {
  color: #222222;
}

/* Focus: the ring that shows where the keyboard is */
a:focus-visible,
button:focus-visible,
select:focus-visible,
input:focus-visible {
  outline: 3px solid #0d47a1;
  outline-offset: 3px;
}

footer a:focus-visible {
  outline-color: white;
}

/* The drop-down list can be clicked, so promise it with the hand */
select {
  cursor: pointer;
}

/* Button being pressed: it moves down a little */
button:active {
  background-color: #0b3d0f;
  transform: translateY(2px);
}

/* A button that cannot be used yet: grey, no hand, no movement */
button:disabled {
  background-color: #cccccc;
  color: #555555;
  cursor: not-allowed;
  transform: none;
}

/* The tick box and its words */
.tick-row label {
  display: inline;
  margin-left: 8px;
  cursor: pointer;
}

.tick {
  width: 24px;
  height: 24px;
  vertical-align: middle;
  accent-color: #2e7d32;
  cursor: pointer;
}

.tick:checked + label {
  color: #2e7d32;
  text-decoration: underline;
}`;

export const COOP6_JS = `// Tumaini Farmers Co-op: the electricity

let button = document.getElementById("calc-button");

button.addEventListener("click", function () {
  let price = Number(document.getElementById("product").value);
  let kg = Number(document.getElementById("kg").value);
  let total = price * kg;
  console.log("Price " + price + " x " + kg + " kg = " + total);
  if (document.getElementById("delivery").checked) {
    total = total + 100;
    console.log("Delivery + 100 = " + total);
  }
  document.getElementById("answer").textContent = "Total: " + total;
});`;

export const EGGS_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Eggs - Tumaini Farmers Co-op</title>
</head>
<body>
  <h1>Our eggs</h1>
  <p>Fresh eggs from village hens, every morning.</p>
  <p><a href="index.html">Back to the home page</a></p>
</body>
</html>`;

export const COOP6_CSS = `${COOP_CSS}\n\n${S6}`;

/** One rule of the session 6 style.css, exactly as in the build card. */
export const rule6 = (sel: string) => {
	const i = S6.indexOf(`\n${sel} {`);
	if (i < 0) throw new Error(`no rule for ${sel}`);
	return S6.slice(i + 1, S6.indexOf('}', i) + 1);
};
/** The four focus selectors share one rule. */
export const FOCUS_RULE = S6.slice(S6.indexOf('a:focus-visible,'), S6.indexOf('}', S6.indexOf('a:focus-visible,')) + 1);

export const PURPLE = '#7A3E9D';
export const Stage: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>{children}</div>;

const plain = (t: string) => t.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1');
const weight = (t: string) => t.length + (t.match(/[.!?:]/g) ?? []).length * 9 + (t.match(/,/g) ?? []).length * 4 + (t.match(/\b[A-Z]\b/g) ?? []).length * 3;
/** Hook, try or quiz pictures: at('phrase') = frame when the scene's narration says it. `dur` is the length of the speech. */
export const speechCue = (narration: string, from: number, dur: number) => (phrase: string, offset = 0) => {
	const t = plain(narration);
	const i = t.indexOf(phrase);
	if (i < 0) throw new Error(`"${phrase}" is not in the narration`);
	return from + (weight(t.slice(0, i)) / weight(t)) * dur + offset;
};

/** Page scroll in css px: [frame, y, frames to get there]. */
export const scrollTrack = (g: number, stops: [number, number, number?][]) => {
	let v = stops[0]?.[1] ?? 0;
	stops.slice(1).forEach(([f, y, len = 24]) => {
		v += (y - v) * interpolate(g, [f, f + len], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	});
	return v;
};

export type SiteCfg = {
	x?: number;
	y?: number;
	w: number;
	h?: number;
	/** Page zoom. */
	s: number;
	o: Omit<PageOpts, 'width'>;
	/** Scroll stops: [frame, selector or y, frames?, margin?]. */
	scroll?: [number, string | number, number?, number?][];
	g: number;
	url?: string;
	tabs?: string[];
	active?: number;
	urlGlow?: number;
	tabGlow?: number;
	tabW?: number;
};
/** A browser showing a real page; `r(sel)` is where an element is on the stage. */
export const siteView = ({x = 0, y = 0, w, h = 640, s, o, scroll = [[0, 0]], g, url = FILE_URL, tabs = ['Tumaini Farmers Co-op'], active, urlGlow, tabGlow, tabW = 390}: SiteCfg) => {
	const page: PageOpts = {...o, width: Math.floor((w - 6) / s)};
	const viewH = (h - CHROME.TOP) / s;
	const max = Math.max(0, (measurePage(page, 'page')?.h ?? 0) - viewH);
	const sy = scrollTrack(
		g,
		scroll.map(([f, to, len, m = 0]) => [f, Math.max(0, Math.min(max, typeof to === 'number' ? to : (measurePage(page, to)?.y ?? 0) - m)), len]),
	);
	const r = (sel: string, nth = 0): Rect => {
		const m = measurePage(page, sel, nth) ?? {x: 0, y: 0, w: 0, h: 0};
		return {x: x + 3 + m.x * s, y: y + CHROME.TOP + (m.y - sy) * s, w: m.w * s, h: m.h * s};
	};
	const mid = (sel: string, fx = 0.5, fy = 0.5, nth = 0): [number, number] => {
		const m = r(sel, nth);
		return [m.x + m.w * fx, m.y + m.h * fy];
	};
	const el = (
		<div style={{position: 'absolute', left: x, top: y}}>
			<SiteBrowser w={w} h={h} url={url} tabs={tabs} active={active} urlGlow={urlGlow} tabGlow={tabGlow} tabW={tabW}>
				<HtmlPage {...page} scale={s} height={h - CHROME.TOP} scrollY={sy} />
			</SiteBrowser>
		</div>
	);
	return {el, r, mid, sy};
};

/** One file as a small sheet with its name on top. */
export const PageCard: React.FC<{x: number; y: number; w: number; h: number; name: string; html: string; css?: string; s: number; hot?: number; states?: Record<string, string>; o?: number}> = ({x, y, w, h, name, html, css, s, hot = 0, states, o = 1}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 14, overflow: 'hidden', background: 'white', border: `4px solid ${hot > 0.5 ? PURPLE : '#8C867B'}`, boxSizing: 'border-box', boxShadow: '0 8px 18px rgba(0,0,0,0.18)', opacity: o}}>
		<div style={{height: 52, lineHeight: '52px', textAlign: 'center', fontFamily: mono, fontWeight: 800, fontSize: 34, background: hot > 0.5 ? PURPLE : '#ECE5D6', color: hot > 0.5 ? 'white' : colors.ink}}>{name}</div>
		<HtmlPage html={html} css={css} states={states} width={Math.floor((w - 8) / s)} scale={s} height={h - 60} />
	</div>
);

/** A dirt road from (x1,y1) to (x2,y2), drawn as far as p. */
const Road: React.FC<{d: string; p?: number; hot?: number; w?: number}> = ({d, p = 1, hot = 0, w = 34}) => (
	<g>
		<path d={d} fill="none" stroke={hot > 0.5 ? '#B98ACF' : '#C9A878'} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - p} opacity={p > 0 ? 1 : 0} />
		<path d={d} fill="none" stroke="white" strokeWidth={5} strokeDasharray="16 18" opacity={p >= 0.98 ? 1 : 0} />
	</g>
);

/* ---------------- hook ---------------- */

const HOOK = lesson.scenes[0].narration as string;
const RoadSign: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = speechCue(HOOK, 20, beats[0].dur - 65);
	const shop = at('go to Mama Joy');
	const web = at('On a web page');
	const way: [string, string, number, number, number][] = [
		['🌐', 'another site', at('another site'), 520, 26],
		['📄', 'another page', at('another page'), 520, 134],
		['⬇️', 'same page', at('further down'), 520, 242],
		['📞', 'a phone call', at('phone call'), 520, 350],
	];
	const s1 = between(f, 0, web);
	const s2 = between(f, web);
	const go = interpolate(f, [shop, shop + 34], [0, 1], clamp);
	const walk = interpolate(f, [at('It sends you'), web - 4], [0, 1], clamp);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{opacity: s1}}>
				<svg width={760} height={460} style={{position: 'absolute'}}>
					<Road d="M150 380 C300 420 380 280 590 340" p={go} w={46} />
				</svg>
				<div style={{position: 'absolute', left: 20, top: 150, fontSize: 180}}>🧔🏾</div>
				<div style={{position: 'absolute', left: 205 + Math.sin(f / 8) * 8, top: 200, fontSize: 96, transform: `scale(${pop(f, fps, 14)})`}}>👉🏾</div>
				<div style={{position: 'absolute', left: 500, top: 130, fontSize: 200, transform: `scale(${pop(f, fps, shop)})`}}>🏪</div>
				<div style={{position: 'absolute', left: 480, top: 76, width: 260, textAlign: 'center', background: '#F9A825', borderRadius: 14, fontSize: 38, fontWeight: 800, padding: '6px 0', opacity: between(f, shop)}}>Mama Joy's</div>
				<div style={{position: 'absolute', left: 60, top: 20, background: 'white', border: `4px solid ${PURPLE}`, borderRadius: 24, padding: '10px 24px', fontSize: 38, fontWeight: 700, opacity: between(f, at('for maize'))}}>🌽 “For maize…”</div>
				{walk > 0 && walk < 1 ? <div style={{position: 'absolute', left: 170 + walk * 330, top: 300 - Math.sin(walk * 3.14) * 6, fontSize: 90, transform: 'scaleX(-1)'}}>🚶🏾</div> : null}
			</div>
			<div style={{opacity: s2}}>
				<svg width={760} height={460} style={{position: 'absolute'}}>
					{way.map(([, l, a, x, y]) => (
						<Road key={l} d={`M210 226 C340 226 340 ${y + 46} ${x - 80} ${y + 46}`} p={interpolate(f, [a - 14, a + 4], [0, 1], clamp)} w={26} />
					))}
				</svg>
				<div style={{position: 'absolute', left: 20, top: 180, background: 'white', border: '4px solid #8C867B', borderRadius: 18, padding: '14px 30px', fontSize: 56, fontWeight: 700, color: '#1565c0', textDecoration: 'underline'}}>a link</div>
				<Cursor x={150} y={246} kind="hand" size={72} />
				{way.map(([e, l, a, x, y]) => (
					<div key={l} style={{position: 'absolute', left: x - 90, top: y, transform: `scale(${pop(f, fps, a)})`, width: 330, textAlign: 'center', background: 'white', border: `4px solid ${PURPLE}`, borderRadius: 20, height: 84, display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', boxSizing: 'border-box', fontSize: 36, fontWeight: 800, whiteSpace: 'nowrap'}}>
						<span style={{fontSize: 48}}>{e}</span>
						{l}
					</div>
				))}
			</div>
		</div>
	);
};

/* ---------------- beat 1: the a tag ---------------- */

const A_TAG = '<a href="#prices">Our prices</a>';
const cues1 = makeCues(lesson, '8-09/LinkTag');
const LinkTag: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues1(beats);
	const start = at(0) + 6;
	const href = at(0, 'H ref');
	const words = at(0, 'The words');
	const click = at(0, 'are what people');
	const clear = at(0, 'Write clear');
	const never = at(0, 'Never click');
	const code = typed(g, [[0, ''], [start, '<a href="…"></a>', 40], [href, '<a href="#prices"></a>', 24], [words, A_TAG, 26]]);
	const css = `body{font-family:Arial,sans-serif;font-size:20px;margin:18px;background:#fdf8ec;color:#222} a{color:#1565c0}`;
	const link = g > words + 26;
	const s = 2.5;
	const fs = 66;
	const card = (x: number, html: string, a: number, ok: boolean, markAt: number, caption: string) => (
		<div style={{position: 'absolute', left: x, top: 300, width: 810, opacity: between(g, a)}}>
			<div style={{borderRadius: 18, overflow: 'hidden', border: `6px solid ${g > markAt ? (ok ? colors.good : colors.bad) : '#C9C3B6'}`, width: 810, boxSizing: 'border-box'}}>
				<HtmlPage html={html} css={css} width={Math.floor(798 / s)} scale={s} height={150} />
			</div>
			<div style={{fontSize: 42, fontWeight: 800, marginTop: 22, textAlign: 'center', color: ok ? colors.good : colors.bad, opacity: between(g, markAt)}}>{caption}</div>
			<Mark x={790} y={4} ok={ok} size={92} s={g > markAt ? pop(g, fps, markAt) : 0} />
		</div>
	);
	const c = glide(g, [[words, 640, 620], [click + 8, 420, 372], [never + 10, 420, 372]]);
	return (
		<Stage>
			<CodePane
				w={1700}
				h={260}
				code={code.code}
				lang="html"
				fs={fs}
				caret={code.caret}
				caretOn={code.typing || Math.floor(g / 15) % 2 === 0}
				marks={[
					{find: '<a', o: between(g, start + 30, href), label: 'a link', at: 'below', labelSize: 40},
					{find: '"#prices"', o: between(g, href + 24, words), label: 'where it goes', at: 'below', labelSize: 40},
					{find: 'Our prices', o: between(g, words + 26), label: 'what people click', at: 'below', labelSize: 40},
				]}
			/>
			{card(0, link ? '<p>Maize and beans: <a>Our prices</a></p>' : '<p>Maize and beans: Our prices</p>', words, true, clear, 'Clear words: I know where I am going')}
			{card(890, '<p>To see our prices, <a>click here</a></p>', never - 6, false, never + 12, '“Click here”: where does it go?')}
			<Cursor x={c.x} y={c.y} kind={g > click - 2 ? 'hand' : 'arrow'} size={76} opacity={between(g, words + 8, clear)} />
		</Stage>
	);
};

/* ---------------- beats 2-3: absolute and relative ---------------- */

const ABS = '<a href="https://www.fao.org">FAO website</a>';
const REL = '<a href="eggs.html">Eggs</a>';
const sellPart = `<main>${/<h2>What we sell<\/h2>[\s\S]*?<\/ul>/.exec(COOP6_HTML)![0]}</main>`;

const Usb: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) => (
	<svg width={520} height={230} viewBox="0 0 520 230" style={{position: 'absolute', left: x, top: y, opacity: o}}>
		<rect x={400} y={50} width={110} height={130} rx={6} fill="#C9D3DD" stroke="#7D8791" strokeWidth={5} />
		<rect x={440} y={76} width={36} height={24} fill="#7D8791" />
		<rect x={440} y={130} width={36} height={24} fill="#7D8791" />
		<rect x={6} y={14} width={400} height={202} rx={34} fill="#37474F" stroke="#1E2A30" strokeWidth={6} />
	</svg>
);

const cues2 = makeCues(lesson, '8-09/TwoAddresses');
const TwoAddresses: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues2(beats);
	const b1 = at(1);
	const states: CodeState[] = [[0, ''], [at(0) + 4, ABS, 60], [b1, REL, 40]];
	const code = typed(g, states);
	const addr = at(0, 'Like giving');
	const lines: [string, string, number][] = [['🏙️', 'Town', at(0, 'town,')], ['🛣️', 'Street', at(0, 'street,')], ['🏠', 'House', at(0, 'house.')]];
	const hs = at(0, 'H T T P S');
	const dom = at(0, 'the domain');
	const same = at(1, 'in the same folder');
	const next = at(1, 'the house next');
	const move = at(1, 'when you move');
	const mv = interpolate(g, [move - 8, move + 34], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const road = interpolate(g, [same, same + 26], [0, 1], clamp);
	const walk = (a: number) => interpolate(g, [a, a + 44], [0, 1], clamp);
	const w = g > move ? walk(move + 44) : walk(same + 30);
	const fscale = 1 - 0.6 * mv;
	return (
		<Stage>
			<CodePane
				w={1700}
				h={210}
				code={code.code}
				lang="html"
				fs={54}
				caret={code.caret}
				caretOn={code.typing}
				marks={
					beat === 0
						? [
								{find: 'https://', o: between(g, hs, dom), label: 'how', at: 'below', labelSize: 38},
								{find: 'www.fao.org', o: between(g, dom), label: 'the domain', at: 'below', labelSize: 38},
							]
						: [{find: 'eggs.html', o: between(g, at(1, 'eggs dot H T M L')), label: 'only the file name', at: 'below', labelSize: 38}]
				}
			/>
			{beat === 0 ? (
				<>
					<div style={{position: 'absolute', left: 0, top: 250, width: 960, height: 380}}>
						<svg width={960} height={380} style={{position: 'absolute'}}>
							<Road d="M330 210 C450 120 560 290 680 190" p={interpolate(g, [at(0) + 50, at(0) + 100], [0, 1], clamp)} w={44} />
						</svg>
						<PageCard x={0} y={60} w={340} h={290} name="our page" html={'<main><p>Learn more:</p><p><a href="#">FAO website</a></p></main>'} css={COOP6_CSS} s={1.7} />
						<div style={{position: 'absolute', left: 655, top: 50, width: 300, textAlign: 'center', transform: `scale(${pop(g, fps, at(0) + 70)})`}}>
							<div style={{fontSize: 190, lineHeight: 1.15}}>🌐</div>
							<div style={{fontSize: 42, fontWeight: 800, fontFamily: mono, whiteSpace: 'nowrap'}}>www.fao.org</div>
							<div style={{fontSize: 36, color: colors.muted, fontWeight: 700}}>another website</div>
						</div>
						<div style={{position: 'absolute', left: 360 + walk(at(0) + 104) * 240, top: 130, fontSize: 100, transform: 'scaleX(-1)', opacity: between(g, at(0) + 100)}}>🚶🏾</div>
					</div>
					<div style={{position: 'absolute', left: 1040, top: 262, width: 640, height: 350, background: '#FFF6DD', border: '5px solid #D8B65A', borderRadius: 18, boxSizing: 'border-box', padding: '20px 34px', opacity: between(g, addr), transform: `scale(${pop(g, fps, addr)})`}}>
						<div style={{fontSize: 42, fontWeight: 800}}>✉️ The whole address</div>
						{lines.map(([e, t, a]) => (
							<div key={t} style={{display: 'flex', gap: 24, alignItems: 'center', fontSize: 52, fontWeight: 700, marginTop: 10, opacity: between(g, a), transform: `translateX(${(1 - between(g, a)) * 40}px)`}}>
								<span>{e}</span>
								{t}
								<span style={{flex: 1, borderBottom: '4px solid #D8B65A', marginTop: 34}} />
							</div>
						))}
					</div>
				</>
			) : (
				<>
					<Usb x={1090} y={350} o={between(g, move - 8)} />
					<div style={{position: 'absolute', left: 0, top: 240, width: 1060, height: 400, transform: `translate(${mv * 1140}px, ${mv * 112}px) scale(${fscale * (0.9 + 0.1 * pop(g, fps, b1))})`, transformOrigin: '0 0'}}>
						<div style={{position: 'absolute', left: 0, top: 0, width: 360, height: 80, background: '#D9A23A', borderRadius: '20px 20px 0 0', display: 'flex', alignItems: 'center', padding: '0 0 22px 30px', fontSize: 40, fontWeight: 800, fontFamily: mono, boxSizing: 'border-box'}}>farm-site</div>
						<div style={{position: 'absolute', left: 0, top: 56, width: 1060, height: 340, background: '#F2C14E', borderRadius: '0 24px 24px 24px'}} />
						<PageCard x={34} y={82} w={380} h={290} name="index.html" html={sellPart} css={`${COOP6_CSS}\nmain{padding:0 12px} h2{margin:6px 0} ul{margin:4px 0}`} s={1.25} hot={between(g, b1, same + 40)} />
						<PageCard x={646} y={82} w={380} h={290} name="eggs.html" html={EGGS_HTML} s={1.25} hot={g > same + 70 ? 1 : 0} />
						<svg width={1060} height={400} style={{position: 'absolute', left: 0, top: 0}}>
							<Road d="M430 270 L630 270" p={road} w={44} />
						</svg>
						<div style={{position: 'absolute', left: 420 + w * 120, top: 160, fontSize: 100, transform: 'scaleX(-1)', opacity: road >= 1 ? 1 : 0}}>🚶🏾</div>
					</div>
					<div style={{position: 'absolute', left: 1120, top: 270, width: 560, opacity: between(g, next, move - 20)}}>
						<div style={{fontSize: 150, whiteSpace: 'nowrap'}}>🏠<span style={{color: PURPLE, fontWeight: 800, fontSize: 110}}> → </span>🏠</div>
						<div style={{fontSize: 46, fontWeight: 800, color: PURPLE}}>“the house next door”</div>
					</div>
					{g > move ? (
						<>
							<div style={{position: 'absolute', left: 60, top: 320, fontSize: 52, fontWeight: 800, lineHeight: 1.35, opacity: between(g, move + 30)}}>
								The folder moved.
								<br />
								<span style={{color: colors.good}}>The road still works.</span>
							</div>
							<Mark x={860} y={390} ok size={120} s={pop(g, fps, move + 70)} />
						</>
					) : null}
				</>
			)}
		</Stage>
	);
};

/* ---------------- beat 4: the same page ---------------- */

const SHORT = '…/farm-site/index.html';
const DOWN = '<!-- further down the page -->\n';
const NAV = `<nav>
  <a href="#prices">Prices</a>
  <a href="#calculator">Calculator</a>
  <a href="#contact">Contact</a>
</nav>`;
const NO_NAV = COOP6_HTML.replace(/ {2}<nav>[\s\S]*?<\/nav>\n\n/, '');
const cues3 = makeCues(lesson, '8-09/HashJump');
const HashJump: Visual = ({beat, beatFrame, beats}) => {
	const g = beats[beat].from + beatFrame;
	const at = cues3(beats);
	const id = at(0, 'First give');
	const link = at(0, 'Then the link');
	const jump = at(0, 'jumps straight');
	const long = at(0, 'On a long page');
	const top = at(0, 'Hash top');
	const click2 = top + 34;
	const nav = `${NAV}\n\n`;
	const h0 = `${DOWN}<h2>Prices</h2>`;
	const h1 = `${DOWN}<h2 id="prices">Prices</h2>`;
	const foot = '\n\n<!-- in the footer -->\n<a href="#top">Back to top</a>';
	const code = typed(g, [[0, h0], [id, h1, 26], [link - 10, nav + h1, 40], [top - 20, nav + h1 + foot, 26]]);
	const hot = (sel: string, a: number, b: number) => (g > a && g < b ? {[sel]: 'hover'} : {});
	const v = siteView({
		x: 820,
		w: 880,
		s: 1.5,
		g,
		url: SHORT + (g > click2 ? '#top' : g > jump ? '#prices' : ''),
		urlGlow: Math.max(between(g, jump + 6, long), between(g, click2 + 6)),
		o: {html: g > link + 30 ? COOP6_HTML : NO_NAV, css: COOP6_CSS, states: {...hot('nav a[href="#prices"]', jump - 12, jump + 8), ...hot('footer a', click2 - 14, click2 + 4)}},
		scroll: [[0, 0], [jump + 2, 'h2:nth-of-type(3)', 14], [long + 10, 9999, Math.max(40, top - long - 40)], [click2 + 2, 0, 16]],
	});
	const P = v.mid('nav a');
	const F = v.mid('footer a');
	const c = g < long ? glide(g, [[link + 20, 1500, 600], [jump - 6, P[0], P[1]]]) : glide(g, [[top, 1560, 420], [click2 - 6, F[0], F[1]]]);
	const cx = g > jump && g < long ? {x: P[0], y: v.mid('nav a')[1] + v.sy * 1.5} : c;
	const w = 780;
	const a = codeSpot(code.code, '#prices', 0, w, 32);
	const b = codeSpot(code.code, 'id="prices"', 0, w, 32);
	const wire = interpolate(g, [link + 34, link + 60], [0, 1], clamp) * between(g, 0, long);
	const pw = 330;
	const ps = (pw - 28) / 360;
	const po = {html: COOP6_HTML, css: COOP6_CSS, width: 360};
	const swipes = 4;
	const seg = Math.max(18, (top - long - 40) / (swipes + 1));
	const py = scrollTrack(g, [[0, 0], ...Array.from({length: swipes}, (_, i) => [long + 16 + i * seg, (i + 1) * 330, seg * 0.6] as [number, number, number])]);
	const phase = ((g - long - 16) % seg) / seg;
	const swiping = g > long + 16 && g < long + 16 + swipes * seg;
	return (
		<Stage>
			<CodePane
				w={w}
				h={640}
				code={code.code}
				lang="html"
				fs={32}
				caret={code.typing ? code.caret : undefined}
				marks={[
					{find: 'id="prices"', o: between(g, id + 26, link - 12), label: 'its name', at: 'below', labelSize: 38},
					{find: 'prices', nth: g > link + 30 ? 1 : 0, o: between(g, link + 30, long)},
					{find: '#prices', o: between(g, link + 30, long)},
					{find: '#top', o: between(g, top + 8)},
				]}
			/>
			<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0, zIndex: 8}}>
				<path d={`M${a.x + a.w} ${a.y + a.h / 2} C${w + 40} ${a.y + 40} ${w + 40} ${b.y - 40} ${b.x + b.w + 8} ${b.y + b.h / 2}`} fill="none" stroke={PURPLE} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - wire} opacity={wire > 0 ? 0.5 : 0} />
			</svg>
			{v.el}
			<Ripple x={cx.x} y={cx.y} f={g} at={jump} />
			<Ripple x={F[0]} y={g > click2 ? c.y : F[1]} f={g} at={click2} />
			<Cursor x={cx.x} y={cx.y} size={64} kind={(g > jump - 10 && g < jump + 8) || (g > click2 - 12 && g < click2 + 8) ? 'hand' : 'arrow'} opacity={Math.max(between(g, link + 24, long), between(g, top))} />
			<div style={{position: 'absolute', left: 60, top: 0, opacity: between(g, long, top - 24), zIndex: 30}}>
				<div style={{position: 'absolute', left: -60, top: 0, width: w, height: 640, background: 'rgba(247,242,232,0.93)', borderRadius: 16}} />
				<PhoneFrame w={pw} h={640}>
					<HtmlPage {...po} scale={ps} height={572} scrollY={py} />
				</PhoneFrame>
				<div style={{position: 'absolute', left: 190, top: 430 - (swiping ? phase * 210 : 0), fontSize: 110}}>👆🏾</div>
				<div style={{position: 'absolute', left: 365, top: 190, width: 350, fontSize: 48, fontWeight: 800, lineHeight: 1.25, color: colors.ink}}>
					Small phone:
					<br />
					scroll, scroll, scroll…
				</div>
				<div style={{position: 'absolute', left: 365, top: 400, width: 350, fontSize: 48, fontWeight: 800, color: colors.good, opacity: between(g, long + (top - long) * 0.55)}}># jumps there in one tap</div>
			</div>
		</Stage>
	);
};

/* ---------------- beat 5: phone and email ---------------- */

const TEL = '<a href="tel:+254700000000">0700 000 000</a>';
const MAIL = '<a href="mailto:orders@tumaini.example">\n  orders@tumaini.example</a>';
const cues4 = makeCues(lesson, '8-09/TelMail');
const TelMail: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues4(beats);
	const tap = at(0, "opens the phone") + 4;
	const cc = at(0, 'Write the country');
	const sp = at(0, 'no spaces');
	const mail = at(0, 'Mail to colon');
	const tap2 = at(0, 'opens the email') + 4;
	const lap = at(0, 'On a laptop');
	const normal = at(0, 'That is normal');
	const code = typed(g, [[0, ''], [at(0) + 2, TEL, 36], [mail - 8, `${TEL}\n${MAIL}`, 40]]);
	const PW = 420;
	const px = 1230;
	const inner = PW - 28;
	const s = 1.5;
	const o: PageOpts = {html: COOP6_HTML, css: COOP6_CSS, width: Math.floor(inner / s), states: {...(g > tap - 6 && g < tap + 6 ? {'a[href^="tel"]': 'active'} : {}), ...(g > tap2 - 6 && g < tap2 + 6 ? {'a[href^="mailto"]': 'active'} : {})}};
	const top = (measurePage(o, '#contact')?.y ?? 0) - 10;
	const spot = (sel: string) => {
		const m = measurePage(o, sel) ?? {x: 0, y: 0, w: 0, h: 0};
		return {x: px + 14 + (m.x + m.w / 2) * s, y: 34 + (m.y + m.h / 2 - top) * s};
	};
	const T = spot('a[href^="tel"]');
	const M = spot('a[href^="mailto"]');
	const dial = between(g, tap + 8, mail - 14, 8);
	const mapp = between(g, tap2 + 8, lap - 10, 8);
	const finger = g < mail - 10 ? glide(g, [[at(0) + 6, 1500, 640], [tap - 4, T.x, T.y]]) : glide(g, [[mail, 1500, 640], [tap2 - 4, M.x, M.y]]);
	const lapO = between(g, lap);
	const v = siteView({x: 160, y: 300, w: 900, h: 340, s: 1.6, g, url: SHORT, o: {html: COOP6_HTML, css: COOP6_CSS, states: g > lap + 24 ? {'a[href^="tel"]': 'hover'} : undefined}, scroll: [[0, 'a[href^="tel"]', 1, 40]]});
	const L = v.mid('a[href^="tel"]');
	const lc = glide(g, [[lap, 900, 600], [lap + 26, L[0], L[1]]]);
	return (
		<Stage>
			<CodePane
				w={1160}
				h={280}
				code={code.code}
				lang="html"
				fs={39}
				caret={code.typing ? code.caret : undefined}
				marks={[
					{find: 'tel:', o: between(g, at(0) + 30, cc)},
					{find: '+254', o: between(g, cc, sp), label: 'country code', at: 'below', labelSize: 38},
					{find: '+254700000000', o: between(g, sp, mail - 12), label: 'no spaces', at: 'below', labelSize: 38},
					{find: 'mailto:', o: between(g, mail + 30, lap)},
				]}
			/>
			<div style={{position: 'absolute', left: 0, top: 330, width: 1160, opacity: between(g, at(0) + 34, lap - 10)}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 34, background: 'white', border: `5px solid ${g < mail - 10 ? PURPLE : colors.line}`, borderRadius: 26, padding: '14px 34px', fontSize: 48, fontWeight: 800, opacity: g < mail - 10 ? 1 : 0.55}}>
					<span style={{fontSize: 80}}>📞</span>
					<span style={{fontFamily: mono, color: PURPLE}}>tel:</span> opens the dialler
				</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 34, background: 'white', border: `5px solid ${PURPLE}`, borderRadius: 26, padding: '14px 34px', fontSize: 48, fontWeight: 800, marginTop: 24, opacity: between(g, mail), transform: `scale(${g > mail ? pop(g, fps, mail) : 0.8})`}}>
					<span style={{fontSize: 80}}>✉️</span>
					<span style={{fontFamily: mono, color: PURPLE}}>mailto:</span> opens the email app
				</div>
			</div>
			<div style={{position: 'absolute', left: px, top: 0}}>
				<PhoneFrame w={PW} h={640}>
					<HtmlPage {...o} scale={s} height={572} scrollY={top} />
					<div style={{position: 'absolute', inset: 0, background: '#F4F6F8', opacity: dial, textAlign: 'center'}}>
						<div style={{fontSize: 34, fontWeight: 700, color: colors.muted, marginTop: 30}}>Phone</div>
						<div style={{fontSize: 46, fontWeight: 800, color: BLUE, marginTop: 14, letterSpacing: 1, transform: `scale(${pop(g, fps, tap + 10)})`}}>+254700000000</div>
						<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 84px)', gap: '12px 26px', justifyContent: 'center', marginTop: 24}}>
							{['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((k) => (
								<div key={k} style={{height: 64, lineHeight: '64px', borderRadius: 32, background: 'white', border: '2px solid #D5DADF', fontSize: 36, fontWeight: 700}}>{k}</div>
							))}
						</div>
						<div style={{width: 92, height: 92, borderRadius: 46, background: '#2E8B57', margin: '18px auto 0', fontSize: 50, lineHeight: '92px'}}>📞</div>
					</div>
					<div style={{position: 'absolute', inset: 0, background: 'white', opacity: mapp, fontSize: 34}}>
						<div style={{background: '#1F5FA8', color: 'white', fontWeight: 800, padding: '18px 22px', fontSize: 38}}>✉️ New email</div>
						<div style={{padding: '18px 16px', borderBottom: '2px solid #DDD', fontWeight: 700, background: '#FFF3C4'}}>
							<div style={{color: colors.muted}}>To:</div>
							<div style={{color: BLUE, fontSize: 30, whiteSpace: 'nowrap'}}>orders@tumaini.example</div>
						</div>
						<div style={{padding: '18px 16px', borderBottom: '2px solid #DDD', color: colors.muted}}>Subject:</div>
						<div style={{padding: '18px 16px'}}>
							<span style={{display: 'inline-block', width: 4, height: 40, background: Math.floor(g / 15) % 2 ? '#222' : 'transparent'}} />
						</div>
					</div>
				</PhoneFrame>
			</div>
			<Ripple x={T.x} y={T.y} f={g} at={tap} />
			<Ripple x={M.x} y={M.y} f={g} at={tap2} />
			<div style={{position: 'absolute', left: finger.x - 46, top: finger.y - 6, fontSize: 110, opacity: Math.max(between(g, at(0) + 8, tap + 10), between(g, mail, tap2 + 10)), zIndex: 40}}>👆🏾</div>
			<div style={{position: 'absolute', left: px - 50, top: 576, background: '#F9A825', borderRadius: 14, padding: '4px 18px', fontSize: 34, fontWeight: 800, opacity: between(g, tap + 14, lap - 10), zIndex: 45}}>example {g > mail - 14 ? 'address' : 'number'}</div>
			<div style={{opacity: lapO}}>
				{v.el}
				<div style={{position: 'absolute', left: 0, top: 360, fontSize: 130}}>💻</div>
				<Ripple x={L[0]} y={L[1]} f={g} at={lap + 32} />
				<Ripple x={L[0]} y={L[1]} f={g} at={lap + 56} />
				<Cursor x={lc.x} y={lc.y} kind={g > lap + 22 ? 'hand' : 'arrow'} size={62} />
				<Tag x={600} y={540} o={between(g, lap + 50, normal)} text="… nothing …" color={colors.muted} size={42} />
				<Tag x={600} y={540} o={between(g, normal)} text="Normal on a laptop ✓" color={colors.good} size={42} />
			</div>
		</Stage>
	);
};

/* ---------------- beat 6: a new tab ---------------- */

const FAO0 = `<a href="https://www.fao.org">
  Learn more about farming
  (FAO website)</a>`;
const FAO1 = FAO0.replace('.org">', '.org"\n   target="_blank">');
const FAO2 = FAO1.replace('website)', 'website, opens in a new tab)');
const FAO3 = FAO2.replace('_blank">', '_blank" rel="noopener">');
const FAO_PAGE = `<div style="background:#1565c0;color:white;padding:18px;font:bold 26px Arial">www.fao.org</div><div style="padding:18px"><div style="height:120px;background:#D5E3F2;border-radius:8px"></div>${[92, 80, 96, 60].map((w) => `<div style="height:14px;width:${w}%;background:#DDD;border-radius:7px;margin-top:16px"></div>`).join('')}</div>`;

const cues5 = makeCues(lesson, '8-09/NewTab');
const NewTab: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues5(beats);
	const click = at(0, 'opens the link') + 10;
	const stay = at(0, 'so your page');
	const say = at(0, 'and say so');
	const rel = at(0, 'Always add');
	const door = at(0, 'It closes');
	const cannot = at(0, 'so the new site');
	const code = typed(g, [[0, FAO0], [at(0) + 2, FAO1, 24], [say, FAO2, 30], [rel, FAO3, 30]]);
	const w = 880;
	const x = w + 40;
	const opened = g > click + 6;
	const back = g > stay && g < stay + 50;
	const showNew = opened && !back;
	const v = siteView({
		x,
		w: 780,
		s: 1.5,
		g,
		url: showNew ? 'https://www.fao.org' : SHORT,
		tabs: opened ? ['Tumaini Farmers…', 'www.fao.org'] : ['Tumaini Farmers…'],
		active: showNew ? 1 : 0,
		tabGlow: Math.max(between(g, click + 8, stay - 6), between(g, stay + 4, stay + 44)),
		tabW: 330,
		o: showNew ? {html: FAO_PAGE, css: 'body{margin:0}'} : {html: g > click ? COOP6_HTML : COOP6_HTML.replace(' (FAO website, opens in a new tab)', ' (FAO website)'), css: COOP6_CSS, states: g > click - 12 ? {'a[target]': 'hover'} : undefined},
		scroll: [[0, showNew ? 0 : 9999, 1]],
	});
	const A = v.mid('a[target]', 0.4, 0.3);
	const c = glide(g, [[at(0) + 4, x + 640, 600], [click - 4, A[0], A[1]]]);
	const open = 1 - interpolate(g, [door + 6, door + 26], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
	const shut = g > door + 26;
	const sneak = interpolate(g, [rel, door], [0, 1], clamp);
	return (
		<Stage>
			<CodePane
				w={w}
				h={300}
				code={code.code}
				lang="html"
				fs={36}
				caret={code.typing ? code.caret : undefined}
				marks={[
					{find: 'target="_blank"', o: between(g, at(0) + 26, say)},
					{find: 'opens in a new tab', o: between(g, say + 24, rel)},
					{find: 'rel="noopener"', o: between(g, rel + 26)},
				]}
			/>
			{v.el}
			{!opened ? <Cursor x={c.x} y={c.y} size={62} kind={g > click - 12 ? 'hand' : 'arrow'} opacity={between(g, at(0) + 4)} /> : null}
			<Ripple x={A[0]} y={A[1]} f={g} at={click - 2} />
			<Tag x={x + 40} y={560} o={between(g, stay + 6, stay + 48)} text="Our page is still open" color={colors.good} size={42} />
			<div style={{position: 'absolute', left: 0, top: 340, width: w, opacity: between(g, at(0, 'Use it only'), rel - 8)}}>
				{([['🌐', 'Another site: new tab', true, at(0, 'Use it only')], ['🏠', 'Our own page: same tab', true, at(0, 'Use it only') + 20], ['💬', 'Say it in the words', true, say]] as [string, string, boolean, number][]).map(([e, t, , a]) => (
					<div key={t} style={{display: 'flex', alignItems: 'center', gap: 26, fontSize: 48, fontWeight: 800, marginBottom: 14, opacity: between(g, a), transform: `translateX(${(1 - between(g, a)) * 40}px)`}}>
						<span style={{fontSize: 66}}>{e}</span>
						{t}
					</div>
				))}
			</div>
			<div style={{position: 'absolute', left: 0, top: 325, width: w, height: 315, opacity: between(g, rel)}}>
				<svg width={w} height={315} viewBox={`0 0 ${w} 315`}>
					<rect x={0} y={0} width={w} height={315} rx={24} fill="#FFF6DD" />
					<rect x={0} y={275} width={w} height={40} fill="#C9A878" />
					<rect x={365} y={20} width={150} height={256} fill="#3A2A1E" />
					<path d={`M365 20 L${365 + 150 * (1 - open * 0.75)} ${20 + open * 26} L${365 + 150 * (1 - open * 0.75)} ${276 + open * 18} L365 276 Z`} fill="#8A5A33" stroke="#4A2C17" strokeWidth={5} />
					<circle cx={365 + 128 * (1 - open * 0.75)} cy={156} r={8} fill="#F9A825" />
				</svg>
				<div style={{position: 'absolute', left: 20, top: 30, width: 250, textAlign: 'center', fontSize: 38, fontWeight: 800}}>new site</div>
				<div style={{position: 'absolute', left: 70 + (shut ? 60 - 30 * Math.min(1, (g - door - 26) / 12) : sneak * 130), top: 96, fontSize: 130}}>🌐</div>
				<div style={{position: 'absolute', left: 590, top: 30, width: 270, textAlign: 'center', fontSize: 38, fontWeight: 800}}>our page</div>
				<div style={{position: 'absolute', left: 655, top: 96, fontSize: 130}}>📄</div>
				{shut ? <div style={{position: 'absolute', left: 392, top: 120, fontSize: 84, transform: `scale(${pop(g, fps, door + 26)})`}}>🔒</div> : null}
				{g > cannot ? <Mark x={840} y={210} ok size={80} s={pop(g, fps, cannot)} /> : null}
			</div>
		</Stage>
	);
};

/* ---------------- answer to the try-it ---------------- */

const SELL0 = '<nav>\n  <a href="#prices">Prices</a>\n</nav>\n\n<h2>What we sell</h2>';
const SELL1 = SELL0.replace('<h2>', '<h2 id="sell">');
const SELL2 = SELL1.replace('</a>\n', '</a>\n  <a href="#sell">What we sell</a>\n');
const SELL_PAGE = COOP6_HTML.replace('<h2>What we sell', '<h2 id="sell">What we sell').replace('    <a href="#calculator">', '    <a href="#sell">What we sell</a>\n    <a href="#calculator">');
const cues6 = makeCues(lesson, '8-09/JumpAnswer');
const JumpAnswer: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cues6(beats);
	const id = at(0, 'The heading');
	const link = at(0, 'The link');
	const match = at(0, 'The names');
	const click = at(0, 'so the jump');
	const code = typed(g, [[0, SELL0], [id, SELL1, 22], [link, SELL2, 34]]);
	const v = siteView({
		x: 860,
		w: 840,
		s: 1.5,
		g,
		url: SHORT + (g > click ? '#sell' : ''),
		urlGlow: between(g, click + 6),
		o: {html: g > link + 34 ? SELL_PAGE : COOP6_HTML, css: COOP6_CSS, states: g > click - 12 && g < click + 6 ? {'a[href="#sell"]': 'hover'} : undefined},
		scroll: [[0, 0], [click + 2, 'h2:nth-of-type(2)', 14]],
	});
	const A = v.mid('a[href="#sell"]');
	const c = glide(g, [[link + 20, 1500, 600], [click - 4, A[0], g > click ? A[1] + v.sy * 1.5 : A[1]]]);
	const glow = 0.75 + 0.25 * Math.sin(g / 5);
	return (
		<Stage>
			<CodePane w={820} h={440} code={code.code} lang="html" fs={36} caret={code.typing ? code.caret : undefined} marks={[{find: '"sell"', o: between(g, id + 20) * glow}, {find: '#sell', o: between(g, link + 30) * glow}]} />
			<div style={{position: 'absolute', left: 0, top: 480, width: 820, height: 130, background: 'white', border: `6px solid ${colors.good}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, fontFamily: mono, fontSize: 56, fontWeight: 800, boxSizing: 'border-box', opacity: between(g, match), transform: `scale(${pop(g, fps, match)})`}}>
				#sell <span style={{color: colors.good}}>→</span> id="sell" <span style={{color: colors.good}}>✓</span>
			</div>
			{v.el}
			<Ripple x={A[0]} y={c.y} f={g} at={click} />
			<Cursor x={c.x} y={c.y} size={62} kind={g > click - 10 && g < click + 6 ? 'hand' : 'arrow'} opacity={between(g, link + 20)} />
		</Stage>
	);
};

export const visuals = {RoadSign, LinkTag, TwoAddresses, HashJump, TelMail, NewTab, JumpAnswer};
