import React, {useLayoutEffect, useRef} from 'react';
import {Easing, continueRender, delayRender, interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Cursor, KeyCombo, Keycap, Ripple, glide, kf, measure} from './1-13';
import lesson from '../../lessons/8-03.json';

/*
 * Lesson 8.3 "HTML: the walls", plus the shared toolkit for the Websites videos:
 *
 *   HtmlPage      a REAL web page: the browser itself renders your html + css
 *                 (and can run your js), so what learners see is always true
 *   measurePage   where an element is on such a page (for cursors, scrolling)
 *   SiteBrowser   browser window (tabs, address bar); PhoneFrame, a phone
 *   CodePane      light code panel: file tabs, line numbers, colours, marks
 *   typed         types the difference between two versions of a file
 *   CodeAndPage   editor on the left, page on the right, updating as you type
 *   CodeToPage    the same as a ready visual for lesson JSON
 *   makeCues      the frame at which a phrase of the narration is spoken
 *   House         village house in layers: walls, paint, light
 *   COOP_HTML, COOP_CSS, COOP_JS   the build card's files
 */

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
export const UI = '"Ubuntu Sans", "Ubuntu", "Noto Color Emoji", sans-serif';
export const FILE_URL = 'file:///home/amina/Documents/farm-site/index.html';

/* ------------------------------------------------------------------ */
/* cues: when is a phrase spoken?                                      */
/* ------------------------------------------------------------------ */

export type Beats = {from: number; dur: number}[];
type LessonLike = {scenes: {kind: string; visual?: string; narration?: string; reveal?: string; beats?: {narration: string}[]}[]};

const spoken = (t: string) => t.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1');
const weight = (t: string) => {
	let n = t.length;
	n += (t.match(/[.!?:]/g) ?? []).length * 9;
	n += (t.match(/,/g) ?? []).length * 4;
	n += (t.match(/\b[A-Z]\b/g) ?? []).length * 3;
	return n;
};

/**
 * const cues = makeCues(lessonJson, '8-03/TagsAndSkeleton');
 * const at = cues(beats);  at(1, 'The head') = scene frame when beat 1 says "The head".
 */
export const makeCues = (l: unknown, visual: string) => {
	const scene = (l as LessonLike).scenes.find((s) => s.kind === 'show' && s.visual === visual);
	return (beats: Beats) => (b: number, phrase?: string, offset = 0) => {
		const bt = beats[Math.min(b, beats.length - 1)];
		if (!phrase) return bt.from + offset;
		const text = spoken(scene?.beats?.[b]?.narration ?? '');
		const i = text.indexOf(phrase);
		if (i < 0) throw new Error(`${visual} beat ${b}: "${phrase}" is not in the narration`);
		return bt.from + 6 + (weight(text.slice(0, i)) / weight(text)) * (bt.dur - 18) + offset;
	};
};

/** Scene frame at which a quiz shows its answer (for quiz pictures). */
export const quizReveal = (l: unknown, dur: number) => {
	const q = (l as LessonLike).scenes.find((s) => s.kind === 'quiz')!;
	const a = weight(spoken(q.narration ?? ''));
	const b = weight(spoken(q.reveal ?? ''));
	return dur - 50 - ((dur - 231) * b) / (a + b);
};

/** 0 → 1 at frame a, back to 0 at frame b. */
export const between = (g: number, a: number, b = 1e9, len = 10) =>
	Math.min(interpolate(g, [a, a + len], [0, 1], clamp), interpolate(g, [b, b + len], [1, 0], clamp));

/* ------------------------------------------------------------------ */
/* the co-op site (Farm Site Build Card)                               */
/* ------------------------------------------------------------------ */

export const SKELETON = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Tumaini Farmers Co-op</title>
</head>
<body>
  <h1>Tumaini Farmers Co-op</h1>
</body>
</html>`;

export const COOP_HTML = `<!DOCTYPE html>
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

    <h2>Prices</h2>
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

    <h2>Price calculator</h2>
    <label for="product">Product</label>
    <select id="product">
      <option value="50">Maize</option>
      <option value="120">Beans</option>
      <option value="80">Tomatoes</option>
    </select>
    <label for="kg">How many kg?</label>
    <input type="number" id="kg" min="0" value="1">
    <button id="calc-button">Calculate</button>
    <p id="answer">Total: 0</p>

    <h2>Contact</h2>
    <p>Visit us at the Tuesday market, near the matatu stage.</p>
    <p><a href="https://www.fao.org">Learn more about farming (FAO website)</a></p>
  </main>

  <footer>
    <p>Tumaini Farmers Co-op</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;

/** style.css after session 5, rule by rule. */
export const COOP_RULES = {
	body: `body {
  font-family: Arial, sans-serif;
  font-size: 18px;
  line-height: 1.5;
  color: #222222;
  background-color: #fdf8ec;
  margin: 0;
}`,
	header: `header {
  background-color: #2e7d32;
  color: white;
  padding: 16px;
  text-align: center;
}`,
	main: `main {
  max-width: 700px;
  margin: 0 auto;
  padding: 16px;
}`,
	h2: `h2 {
  color: #2e7d32;
  border-bottom: 2px solid #f9a825;
}`,
	img: `img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
}`,
	note: `.note {
  font-style: italic;
  color: #555555;
}`,
	tableBox: `.table-box {
  overflow-x: auto;
}`,
	table: `table {
  border-collapse: collapse;
  width: 100%;
}

th, td {
  border: 1px solid #999999;
  padding: 8px;
  text-align: left;
}`,
	th: `th {
  background-color: #f9a825;
}`,
	form: `label {
  display: block;
  margin-top: 12px;
  font-weight: bold;
}

select, input, button {
  font-size: 18px;
  padding: 10px;
  margin-top: 4px;
}

button {
  display: block;
  margin-top: 16px;
  background-color: #2e7d32;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background-color: #1b5e20;
}

#answer {
  font-size: 22px;
  font-weight: bold;
}

a {
  color: #1565c0;
}`,
	footer: `footer {
  background-color: #333333;
  color: white;
  text-align: center;
  padding: 8px;
}`,
};
export const COOP_CSS = Object.values(COOP_RULES).join('\n\n');

export const COOP_JS = `// Tumaini Farmers Co-op: the electricity

let button = document.getElementById("calc-button");

button.addEventListener("click", function () {
  let price = Number(document.getElementById("product").value);
  let kg = Number(document.getElementById("kg").value);
  let total = price * kg;
  document.getElementById("answer").textContent = "Total: " + total;
  console.log("Price " + price + " x " + kg + " kg = " + total);
});`;

/* ------------------------------------------------------------------ */
/* HtmlPage: real html + css in a shadow root                          */
/* ------------------------------------------------------------------ */

/** The maize "photo" (3:2), used for images/maize.jpg. */
const plant = (x: number, y: number, s: number, dark: boolean) => {
	const g1 = dark ? '#2F6B2A' : '#4C9A3A';
	const g2 = dark ? '#3C7F33' : '#6DB84C';
	return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 L0 -150" stroke="${g1}" stroke-width="9" stroke-linecap="round"/><path d="M0 -20 C-30 -70 -70 -70 -86 -34 C-60 -52 -30 -44 0 -8Z" fill="${g2}"/><path d="M0 -40 C30 -92 74 -92 90 -52 C62 -72 30 -62 0 -28Z" fill="${g1}"/><path d="M0 -80 C-26 -130 -66 -134 -84 -100 C-58 -114 -28 -104 0 -68Z" fill="${g2}"/><path d="M0 -100 C24 -148 60 -154 80 -122 C54 -134 26 -124 0 -88Z" fill="${g2}"/><path d="M0 -130 L-14 -186 M0 -130 L0 -194 M0 -130 L14 -186" stroke="#D8B65A" stroke-width="5" stroke-linecap="round"/><ellipse cx="13" cy="-66" rx="9" ry="24" fill="#E9C94F" transform="rotate(14 13 -66)"/></g>`;
};
const maizeSvg = () => {
	let s = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FBCE6"/><stop offset="1" stop-color="#E4F1F5"/></linearGradient></defs><rect width="600" height="400" fill="url(#a)"/><circle cx="505" cy="62" r="32" fill="#FFF3C0"/><path d="M0 190 C120 120 230 170 330 150 C430 124 520 150 600 132 L600 400 L0 400Z" fill="#8DB48A"/><rect y="205" width="600" height="195" fill="#8A5A33"/>';
	for (let i = 0; i < 15; i++) s += plant(12 + i * 42, 262, 0.55, true);
	for (let i = 0; i < 10; i++) s += plant(28 + i * 62, 328, 0.85, i % 2 === 0);
	for (let i = 0; i < 7; i++) s += plant(30 + i * 92, 412, 1.2, i % 2 === 1);
	return s + '</svg>';
};
export const MAIZE_IMG = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(maizeSvg())}`;

/** The part of a file a visitor sees (what is inside <body>). */
export const pageBody = (code: string) => {
	let c = code.replace(/<!--[\s\S]*?-->/g, '');
	const m = c.search(/<body[^<>]*>/i);
	if (m < 0 && /<(!doctype|html|head)\b/i.test(c)) return '';
	if (m >= 0) c = c.slice(m).replace(/^<body[^<>]*>/i, '');
	return c
		.replace(/<\/body>[\s\S]*$/i, '')
		.replace(/<script[\s\S]*?<\/script>/gi, '')
		.replace(/<link[^<>]*>/gi, '');
};
export const titleOf = (code: string) => /<title>([^<]*)/i.exec(code)?.[1] ?? '';

const shadowCss = (css: string) =>
	css
		.replace(/\/\*[\s\S]*?(\*\/|$)/g, '')
		.replace(/(^|[\s,}])body(?=[\s,{])/g, '$1.__body')
		.replace(/:(hover|active|focus-visible|focus|visited)\b/g, '.__$1');

export type PageOpts = {
	html: string;
	css?: string;
	/** Extra css for effects only (outlines, glows). Not shown as code. */
	extraCss?: string;
	/** Width of the page in css pixels. */
	width: number;
	/** Set form fields: {'#kg': '3', '#delivery': true}. */
	values?: Record<string, string | boolean>;
	/** Pretend states: {'#calc-button': 'hover'} turns on :hover rules. hover, active, focus, focus-visible, visited. */
	states?: Record<string, string>;
	/** Runs your script on the page, then clicks `clickSel` `clicks` times. */
	js?: string;
	clicks?: number;
	clickSel?: string;
	/** Pictures that did not load: the alt words show. */
	broken?: boolean;
};

const fillPage = (root: ShadowRoot, o: PageOpts, minH: number) => {
	const base = `:host{all:initial;display:flow-root}
.__body{display:block;margin:8px;color:#000;font:16px "Liberation Serif","DejaVu Serif","Noto Color Emoji",serif;min-height:${minH}px;box-sizing:border-box}
img{aspect-ratio:3/2${o.broken ? ';display:block;width:400px;height:170px;background:#D5D5D5;font-size:21px' : ''}}`;
	let body = pageBody(o.html).replace(/<img /g, '<img decoding="sync" ');
	body = body.replace(/src="images\/maize\.jpg"/g, `src="${o.broken ? 'data:image/jpeg;base64,AA' : MAIZE_IMG}"`);
	root.innerHTML = `<style>${base}\n${shadowCss(o.css ?? '')}\n${shadowCss(o.extraCss ?? '')}</style><div class="__body">${body}</div>`;
	for (const [sel, v] of Object.entries(o.values ?? {})) {
		const el = root.querySelector(sel) as HTMLInputElement | null;
		if (!el) continue;
		if (typeof v === 'boolean') el.checked = v;
		else el.value = v;
	}
	for (const [sel, s] of Object.entries(o.states ?? {})) {
		root.querySelectorAll(sel).forEach((el) => s.split(' ').forEach((x) => el.classList.add(`__${x}`)));
	}
	if (o.js) {
		try {
			// The page's own script, with the shadow root standing in for `document`.
			new Function('document', 'console', o.js)(root, {log: () => undefined});
			for (let i = 0; i < (o.clicks ?? 0); i++) (root.querySelector(o.clickSel ?? 'button') as HTMLElement | null)?.click();
		} catch {
			// a page with a script error simply stays as it is, as in a browser
		}
	}
};

/** A real page, drawn at `scale`, seen through a window `height` screen px tall. */
export const HtmlPage: React.FC<PageOpts & {scale?: number; height: number; scrollY?: number; scrollX?: number}> = ({scale = 1, height, scrollY = 0, scrollX = 0, ...o}) => {
	const ref = useRef<HTMLDivElement>(null);
	const last = useRef('');
	const frameRef = useRef<HTMLDivElement>(null);
	const minH = Math.ceil(height / scale);
	const key = JSON.stringify([o, minH]);
	useLayoutEffect(() => {
		const host = ref.current;
		if (!host || last.current === key) return;
		last.current = key;
		const root = host.shadowRoot ?? host.attachShadow({mode: 'open'});
		fillPage(root, o, minH);
		// As in a browser, the body's background fills the whole window.
		const bg = getComputedStyle(root.querySelector('.__body')!).backgroundColor;
		if (frameRef.current) frameRef.current.style.background = bg === 'rgba(0, 0, 0, 0)' ? 'white' : bg;
		root.querySelectorAll('img').forEach((img) => {
			if (img.complete) return;
			const h = delayRender('page picture');
			const ok = () => continueRender(h);
			img.addEventListener('load', ok, {once: true});
			img.addEventListener('error', ok, {once: true});
		});
	});
	return (
		<div ref={frameRef} style={{position: 'relative', width: o.width * scale, height, overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: -scrollX * scale, top: -scrollY * scale, width: o.width, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
				<div ref={ref} />
			</div>
		</div>
	);
};

export type Rect = {x: number; y: number; w: number; h: number};
let ruler: HTMLDivElement | null = null;
let rulerKey = '';
const rects = new Map<string, Rect | null>();
/** Where an element is on the page, in css pixels: measurePage(opts, 'h2', 1). 'page' gives the whole page. */
export const measurePage = (o: PageOpts, sel: string, nth = 0): Rect | null => {
	const pk = JSON.stringify(o);
	const k = `${pk}|${sel}|${nth}`;
	if (rects.has(k)) return rects.get(k)!;
	if (typeof document === 'undefined') return null;
	if (!ruler) {
		ruler = document.createElement('div');
		ruler.style.cssText = 'position:absolute;left:-20000px;top:0;visibility:hidden';
		ruler.attachShadow({mode: 'open'});
		document.body.appendChild(ruler);
	}
	if (rulerKey !== pk) {
		rulerKey = pk;
		ruler.style.width = `${o.width}px`;
		fillPage(ruler.shadowRoot!, o, 0);
	}
	const h = ruler.getBoundingClientRect();
	const el = sel === 'page' ? ruler : ruler.shadowRoot!.querySelectorAll(sel)[nth];
	const r = el?.getBoundingClientRect();
	const out = r ? {x: r.left - h.left, y: r.top - h.top, w: r.width, h: r.height} : null;
	if (rects.size > 4000) rects.clear();
	rects.set(k, out);
	return out;
};

/** Glide the page so that each element in turn is in view: stops = [frame, selector, nth?][]. */
export const pageScroll = (g: number, o: PageOpts, viewH: number, stops: [number, string, number?][], margin = 24) => {
	const max = Math.max(0, (measurePage(o, 'page')?.h ?? 0) - viewH);
	const y = (s: [number, string, number?]) => Math.max(0, Math.min(max, (measurePage(o, s[1], s[2] ?? 0)?.y ?? 0) - margin));
	let v = 0;
	stops.forEach((s, i) => {
		if (i === 0) v = y(s);
		else v += (y(s) - v) * interpolate(g, [s[0], s[0] + 22], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	});
	return v;
};

/* ------------------------------------------------------------------ */
/* browser and phone                                                   */
/* ------------------------------------------------------------------ */

export const CHROME = {TABS: 54, BAR: 58, TOP: 112};

/** Browser window. Children fill the page area (w × (h - CHROME.TOP)). */
export const SiteBrowser: React.FC<{
	w: number;
	h: number;
	url: string;
	tabs: string[];
	active?: number;
	/** 0..1 ring around the active tab / the address / the reload arrow. */
	tabGlow?: number;
	urlGlow?: number;
	reload?: number;
	tabW?: number;
	children?: React.ReactNode;
	overlay?: React.ReactNode;
}> = ({w, h, url, tabs, active = 0, tabGlow = 0, urlGlow = 0, reload = 0, tabW = 360, children, overlay}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'relative', width: w, height: h, fontFamily: UI}}>
			<div style={{position: 'absolute', inset: 0, borderRadius: 16, overflow: 'hidden', background: 'white', border: '3px solid #C9C3B6', boxShadow: '0 12px 28px rgba(0,0,0,0.16)', boxSizing: 'border-box'}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: CHROME.TABS, background: '#DDE0E4'}}>
					{tabs.map((t, i) => (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: 14 + i * (tabW + 8),
								top: 8,
								width: tabW,
								height: CHROME.TABS - 8,
								borderRadius: '12px 12px 0 0',
								background: i === active ? 'white' : '#EDEFF1',
								boxShadow: i === active && tabGlow ? `0 0 0 ${6 * tabGlow}px ${topic.accent}` : 'none',
								display: 'flex',
								alignItems: 'center',
								gap: 10,
								padding: '0 16px',
								boxSizing: 'border-box',
								fontSize: 27,
								color: '#2B2B2B',
								whiteSpace: 'nowrap',
							}}
						>
							<span style={{fontSize: 22}}>🌐</span>
							<span style={{overflow: 'hidden', textOverflow: 'ellipsis', flex: 1}}>{t}</span>
							<span style={{color: '#888'}}>×</span>
						</div>
					))}
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: CHROME.TABS, height: CHROME.BAR, background: 'white', borderBottom: '2px solid #E1E1E1', display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', boxSizing: 'border-box'}}>
					<span style={{fontSize: 30, color: '#555'}}>←</span>
					<span style={{fontSize: 30, color: '#BBB'}}>→</span>
					<svg width={32} height={32} viewBox="0 0 32 32" style={{flexShrink: 0, transform: `rotate(${reload * 360}deg)`}}>
						<path d="M25 11 A11 11 0 1 0 27 17" fill="none" stroke={reload > 0 && reload < 1 ? topic.accent : '#555'} strokeWidth={3.6} strokeLinecap="round" />
						<path d="M26.5 4 L26 12.5 L18 11Z" fill={reload > 0 && reload < 1 ? topic.accent : '#555'} />
					</svg>
					<div style={{flex: 1, minWidth: 0, height: 42, borderRadius: 21, background: '#EFF1F3', display: 'flex', alignItems: 'center', padding: '0 16px', fontSize: 25, color: '#2B2B2B', whiteSpace: 'nowrap', overflow: 'hidden', boxShadow: urlGlow ? `0 0 0 ${5 * urlGlow}px ${topic.accent}` : 'none'}}>
						{url}
					</div>
				</div>
				<div style={{position: 'absolute', left: 0, top: CHROME.TOP, right: 0, bottom: 0, overflow: 'hidden'}}>{children}</div>
			</div>
			{overlay}
		</div>
	);
};

/** Phone; children fill the screen (w - 28 wide, h - 68 high). */
export const PhoneFrame: React.FC<{w: number; h: number; children?: React.ReactNode}> = ({w, h, children}) => (
	<div style={{position: 'relative', width: w, height: h, borderRadius: 44, background: '#22282B', boxShadow: '0 16px 30px rgba(0,0,0,0.25)', boxSizing: 'border-box'}}>
		<div style={{position: 'absolute', left: '50%', top: 14, width: 90, height: 8, marginLeft: -45, borderRadius: 4, background: '#59636A'}} />
		<div style={{position: 'absolute', left: 14, top: 34, width: w - 28, height: h - 68, borderRadius: 8, overflow: 'hidden', background: 'white'}}>{children}</div>
		<div style={{position: 'absolute', left: '50%', bottom: 10, width: 110, height: 8, marginLeft: -55, borderRadius: 4, background: '#59636A'}} />
	</div>
);

/* ------------------------------------------------------------------ */
/* code colouring and layout                                           */
/* ------------------------------------------------------------------ */

export type Lang = 'html' | 'css' | 'js';
const C = {tag: '#7A3E9D', attr: '#A14A00', str: '#2E7D32', num: BLUE, dim: '#77807A', ink: colors.ink};

/** One colour per character. */
export const colourCode = (code: string, lang: Lang): string[] => {
	const out: string[] = new Array(code.length).fill(C.ink);
	const paint = (a: number, b: number, c: string) => {
		for (let i = a; i < b; i++) out[i] = c;
	};
	const each = (re: RegExp, fn: (m: RegExpExecArray) => void) => {
		let m: RegExpExecArray | null;
		while ((m = re.exec(code))) fn(m);
	};
	if (lang === 'html') {
		each(/>([^<>]*)</g, (m) => {
			if (/^\s*\d+\s*$/.test(m[1])) paint(m.index + 1, m.index + 1 + m[1].length, C.num);
		});
		each(/<[/!]?[A-Za-z][^<>]*>?/g, (m) => {
			paint(m.index, m.index + m[0].length, C.tag);
			const re = /([\w-]+)(=)("[^"]*"?)?/g;
			let a: RegExpExecArray | null;
			while ((a = re.exec(m[0]))) {
				paint(m.index + a.index, m.index + a.index + a[1].length + 1, C.attr);
				if (a[3]) paint(m.index + a.index + a[1].length + 1, m.index + a.index + a[0].length, C.str);
			}
		});
	} else if (lang === 'css') {
		each(/([^{}]+)(\{)([^}]*)\}?/g, (m) => {
			paint(m.index, m.index + m[1].length, C.tag);
			const off = m.index + m[1].length + 1;
			const re = /([\w-]+)\s*:([^;}\n]*)/g;
			let a: RegExpExecArray | null;
			while ((a = re.exec(m[3]))) {
				paint(off + a.index, off + a.index + a[1].length, C.attr);
				const vs = off + a.index + a[0].length - a[2].length;
				paint(vs, vs + a[2].length, /[#\d]/.test(a[2]) ? C.num : C.str);
			}
		});
		each(/\/\*[\s\S]*?(\*\/|$)/g, (m) => paint(m.index, m.index + m[0].length, C.dim));
	} else {
		each(/\b\d+\b/g, (m) => paint(m.index, m.index + m[0].length, C.num));
		each(/\b(let|function|if|else|return|const)\b/g, (m) => paint(m.index, m.index + m[0].length, C.tag));
		each(/\b(addEventListener|getElementById|Number|log)\b/g, (m) => paint(m.index, m.index + m[0].length, C.attr));
		each(/"[^"\n]*"?/g, (m) => paint(m.index, m.index + m[0].length, C.str));
		each(/\/\/.*/g, (m) => paint(m.index, m.index + m[0].length, C.dim));
	}
	return out;
};

export type Row = {start: number; end: number; indent: number; line: number; first: boolean};
/** Break code into screen rows of at most `cols` characters. */
export const codeRows = (code: string, cols: number): Row[] => {
	const rows: Row[] = [];
	let pos = 0;
	code.split('\n').forEach((ln, i) => {
		const lead = Math.min(cols - 12, (/^ */.exec(ln)?.[0].length ?? 0) + 2);
		let a = 0;
		let first = true;
		do {
			const room = first ? cols : cols - lead;
			let b = ln.length;
			if (b - a > room) {
				// Break after a space, or before a method such as .getElementById.
				let cut = ln.lastIndexOf(' ', a + room) + 1;
				const dots = /\.(getElementById|addEventListener|querySelector|textContent|value)\b/g;
				let d: RegExpExecArray | null;
				while ((d = dots.exec(ln))) if (d.index <= a + room) cut = Math.max(cut, d.index);
				b = cut > a + lead ? cut : a + room;
			}
			rows.push({start: pos + a, end: pos + b, indent: first ? 0 : lead, line: i + 1, first});
			a = b;
			first = false;
		} while (a < ln.length);
		pos += ln.length + 1;
	});
	return rows;
};
const rowOf = (rows: Row[], i: number) => {
	let r = 0;
	rows.forEach((x, k) => {
		if (i >= x.start) r = k;
	});
	return r;
};
const nthIndex = (code: string, find: string, nth = 0) => {
	let i = -1;
	for (let k = 0; k <= nth; k++) {
		i = code.indexOf(find, i + 1);
		if (i < 0) return -1;
	}
	return i;
};

export type CodeMark = {
	/** The text to mark, and which one if it appears more than once. */
	find: string;
	nth?: number;
	color?: string;
	/** 0..1 */
	o: number;
	/** Shade whole rows, not only the words. */
	block?: boolean;
	label?: string;
	/** Label position: right end of the panel (default), or above/below the words. */
	at?: 'right' | 'above' | 'below';
	labelSize?: number;
};

/** Width of one code character. */
export const charW = (fs: number) => measure('M', 100, mono) * (fs / 100);

export const CODE_BAR = 58;
const LEFT = 66;

/** Geometry of a CodePane, to place wires and cursors: rect of the given words. */
export const codeSpot = (code: string, find: string, nth: number, w: number, fs: number, scrollRow = 0, bar = CODE_BAR): Rect => {
	const cw = charW(fs);
	const lh = fs * 1.36;
	const rows = codeRows(code, Math.floor((w - LEFT - 14) / cw));
	const i = Math.max(0, nthIndex(code, find, nth));
	const r = rowOf(rows, i);
	return {x: LEFT + (i - rows[r].start + rows[r].indent) * cw, y: bar + 12 + (r - scrollRow) * lh, w: find.length * cw, h: lh};
};

/** Light code editor panel. */
export const CodePane: React.FC<{
	w: number;
	h: number;
	code: string;
	lang: Lang;
	/** File tabs; the active one is the file shown. */
	files?: string[];
	active?: number;
	fs?: number;
	/** Character index of the typing caret, or undefined. */
	caret?: number;
	caretOn?: boolean;
	/** First visible row (may be a fraction while scrolling). */
	scrollRow?: number;
	marks?: CodeMark[];
	numbers?: boolean;
	dimOthers?: number;
}> = ({w, h, code, lang, files = ['index.html'], active = 0, fs = 34, caret, caretOn = true, scrollRow = 0, marks = [], numbers = true, dimOthers = 0}) => {
	const topic = useTopic();
	const cw = charW(fs);
	const lh = fs * 1.36;
	const cols = Math.floor((w - LEFT - 14) / cw);
	const rows = codeRows(code, cols);
	const cols1 = colourCode(code, lang);
	const y = (r: number) => 12 + (r - scrollRow) * lh;
	const boxes: {x: number; y: number; w: number; r: number; m: CodeMark; last: boolean; lead: boolean}[] = [];
	marks.forEach((m) => {
		if (m.o <= 0) return;
		const a = nthIndex(code, m.find, m.nth);
		if (a < 0) return;
		const b = a + m.find.length;
		rows.forEach((r, k) => {
			const s = Math.max(a, r.start);
			const e = Math.min(b, r.end);
			if (e < s || (e === s && !m.block) || (m.block && e === s && b === s)) return;
			boxes.push({
				x: m.block ? LEFT - 8 : LEFT + (s - r.start + r.indent) * cw - 3,
				w: m.block ? w - LEFT - 6 : (e - s) * cw + 6,
				y: y(k),
				r: k,
				m,
				last: b <= r.end + 1,
				lead: a >= r.start,
			});
		});
	});
	const marked = (k: number) => boxes.some((b) => b.r === k);
	return (
		<div style={{position: 'relative', width: w, height: h, borderRadius: 16, overflow: 'hidden', background: '#FFFDF8', border: `3px solid ${colors.line}`, boxShadow: '0 12px 28px rgba(0,0,0,0.12)', boxSizing: 'border-box'}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: CODE_BAR - 3, background: '#ECE5D6', display: 'flex', alignItems: 'flex-end', gap: 8, padding: '0 14px', zIndex: 5}}>
				{files.map((f, i) => (
					<div key={f} style={{height: 46, padding: '0 24px', borderRadius: '12px 12px 0 0', background: i === active ? '#FFFDF8' : 'transparent', borderTop: `5px solid ${i === active ? topic.accent : 'transparent'}`, fontSize: 30, fontWeight: 800, fontFamily: mono, display: 'flex', alignItems: 'center', color: i === active ? colors.ink : colors.muted}}>
						{f}
					</div>
				))}
			</div>
			<div style={{position: 'absolute', left: -3, right: -3, top: CODE_BAR - 3, bottom: 0, overflow: 'hidden'}}>
				{boxes.map((b, i) => (
					<div key={i} style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: lh, background: b.m.color ?? '#FFE08A', borderRadius: b.m.block ? 0 : 8, opacity: b.m.o}} />
				))}
				{rows.map((r, k) => {
					const yy = y(k);
					if (yy < -lh || yy > h) return null;
					const spans: React.ReactNode[] = [];
					let s = r.start;
					for (let i = r.start; i <= r.end; i++) {
						if (i === r.end || cols1[i] !== cols1[s]) {
							if (i > s) spans.push(<span key={s} style={{color: cols1[s]}}>{code.slice(s, i)}</span>);
							s = i;
						}
					}
					return (
						<div key={k} style={{position: 'absolute', left: 0, top: yy, height: lh, lineHeight: `${lh}px`, fontFamily: mono, fontSize: fs, whiteSpace: 'pre', opacity: dimOthers && !marked(k) ? 1 - 0.65 * dimOthers : 1}}>
							{numbers && r.first ? (
								<span style={{position: 'absolute', left: 0, width: LEFT - 18, textAlign: 'right', color: '#B3AA99', fontSize: fs * 0.8}}>{r.line}</span>
							) : null}
							<span style={{position: 'absolute', left: LEFT + r.indent * cw}}>{spans}</span>
						</div>
					);
				})}
				{caret !== undefined && caretOn
					? (() => {
							const k = rowOf(rows, caret);
							return <div style={{position: 'absolute', left: LEFT + (caret - rows[k].start + rows[k].indent) * cw - 1, top: y(k) + lh * 0.1, width: 4, height: lh * 0.8, background: topic.accent}} />;
						})()
					: null}
				{boxes
					.filter((b) => b.m.label && (b.m.block ? b.lead : b.last))
					.map((b, i) => {
						const p = b.m.at ?? 'right';
						return (
							<div
								key={i}
								style={{
									position: 'absolute',
									...(p === 'right' ? {right: 14, top: b.y - 2} : {left: b.x + b.w / 2, top: p === 'below' ? b.y + lh + 6 : b.y - lh - 8, transform: 'translateX(-50%)'}),
									background: topic.accent,
									color: 'white',
									borderRadius: 14,
									padding: '4px 18px',
									fontSize: b.m.labelSize ?? 32,
									lineHeight: 1.25,
									fontWeight: 800,
									whiteSpace: 'nowrap',
									opacity: b.m.o,
									zIndex: 6,
								}}
							>
								{b.m.label}
							</div>
						);
					})}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* typing                                                              */
/* ------------------------------------------------------------------ */

/** [frame it starts, the whole file afterwards, frames to type it (default by length)] */
export type CodeState = [number, string, number?];

/** The file at frame g: types what is new between one state and the next. */
export const typed = (g: number, states: CodeState[]) => {
	let i = 0;
	states.forEach((s, k) => {
		if (g >= s[0]) i = k;
	});
	const next = states[i][1];
	const prev = i > 0 ? states[i - 1][1] : next;
	let a = 0;
	while (a < prev.length && a < next.length && prev[a] === next[a]) a++;
	let b = 0;
	while (b < prev.length - a && b < next.length - a && prev[prev.length - 1 - b] === next[next.length - 1 - b]) b++;
	// An inserted block starts at a line start where it can, not in the middle of a tag.
	if (prev.length === a + b) {
		let k = 0;
		const len = next.length - a - b;
		while (k < a && len > 0 && next[a - k - 1] !== '\n' && next[a - k - 1] === next[a - k - 1 + len]) k++;
		if (k > 0 && (a === k || next[a - k - 1] === '\n')) {
			a -= k;
			b += k;
		}
	}
	const mid = next.slice(a, next.length - b);
	const gap = i + 1 < states.length ? states[i + 1][0] - states[i][0] : 1e9;
	const len = Math.max(1, Math.min(states[i][2] ?? Math.min(110, mid.length * 1.3), gap));
	const n = Math.round(interpolate(g - states[i][0], [0, len], [0, mid.length], clamp));
	const before = next.slice(0, a) + mid.slice(0, n);
	const typing = n < mid.length;
	// While a block is typed, the line below it stays on its own line.
	const after = (typing && mid.endsWith('\n') && !before.endsWith('\n') ? '\n' : '') + next.slice(next.length - b);
	return {
		code: before + after,
		/** Safe to show on the page: a half-typed tag or css line is left out. */
		html: (typing ? before.replace(/<[^<>]*$/, '') : before) + after,
		css: (typing ? before.replace(/[^;{}]*$/, '') : before) + after,
		caret: before.length,
		typing,
	};
};

/** Scroll the editor so the typed place (or the words in `focus`) stays in view. */
export const editorScroll = (g: number, states: CodeState[], cols: number, visible: number, focus: [number, string | null, number?][] = []) => {
	const target = (f: number) => {
		const t = typed(f, states);
		const rows = codeRows(t.code, cols);
		let at = t.caret;
		let lead = 0.62;
		focus.forEach(([from, find, nth]) => {
			if (f >= from && find !== null) {
				const k = nthIndex(t.code, find, nth);
				if (k >= 0) {
					at = k;
					lead = 0.3;
				}
			} else if (f >= from) {
				at = t.caret;
				lead = 0.62;
			}
		});
		return Math.max(0, Math.min(rows.length - visible, rowOf(rows, at) - Math.floor(visible * lead)));
	};
	let s = 0;
	const N = 12;
	for (let k = 0; k < N; k++) s += target(g - k);
	return s / N;
};

/* ------------------------------------------------------------------ */
/* CodeAndPage: editor on the left, page on the right                  */
/* ------------------------------------------------------------------ */

export type CodeAndPageProps = {
	/** Frame on the timeline that the states use. */
	g: number;
	html: CodeState[];
	css?: CodeState[];
	/** Which file the editor shows (default html). */
	show?: 'html' | 'css';
	marks?: CodeMark[];
	focus?: [number, string | null, number?][];
	/** Page stops: [frame, selector, nth?]. */
	scroll?: [number, string, number?][];
	extraCss?: string;
	broken?: boolean;
	w?: number;
	h?: number;
	editorW?: number;
	fs?: number;
	pageScale?: number;
	url?: string;
	tab?: string;
	tabGlow?: number;
	/** Keep an earlier page while the file is being rewritten. */
	pageHtml?: string;
	/** Drawn over the page; `at(sel, nth)` gives an element's place in screen px of the whole visual. */
	overlay?: (at: (sel: string, nth?: number) => Rect | null) => React.ReactNode;
};

export const CodeAndPage: React.FC<CodeAndPageProps> = ({g, html, css, show = 'html', marks, focus, scroll, extraCss, broken, w = 1700, h = 640, editorW = 860, fs = 34, pageScale = 1.9, url = FILE_URL, tab, tabGlow, pageHtml, overlay}) => {
	const H = typed(g, html);
	const S = css ? typed(g, css) : null;
	const ed = show === 'css' && S ? S : H;
	const states = show === 'css' && css ? css : html;
	const cols = Math.floor((editorW - LEFT - 14) / charW(fs));
	const visible = Math.floor((h - CODE_BAR - 16) / (fs * 1.36));
	const bw = w - editorW - 40;
	const pageH = h - CHROME.TOP;
	const o: PageOpts = {html: pageHtml ?? H.html, css: S?.css, extraCss, width: Math.round((bw - 6) / pageScale), broken};
	const sy = scroll ? pageScroll(g, o, pageH / pageScale, scroll) : 0;
	const at = (sel: string, nth = 0) => {
		const r = measurePage(o, sel, nth);
		return r && {x: editorW + 43 + r.x * pageScale, y: CHROME.TOP + (r.y - sy) * pageScale, w: r.w * pageScale, h: r.h * pageScale};
	};
	return (
		<div style={{position: 'relative', width: w, height: h, margin: '0 auto'}}>
			<CodePane
				w={editorW}
				h={h}
				code={ed.code}
				lang={show}
				files={css ? ['index.html', 'style.css'] : ['index.html']}
				active={show === 'css' ? 1 : 0}
				fs={fs}
				caret={ed.caret}
				caretOn={ed.typing || Math.floor(g / 15) % 2 === 0}
				scrollRow={editorScroll(g, states, cols, visible, focus)}
				marks={marks}
			/>
			<div style={{position: 'absolute', left: editorW + 40, top: 0}}>
				<SiteBrowser w={bw} h={h} url={url} tabs={[(tab ?? titleOf(pageHtml ?? H.code)) || 'index.html']} tabGlow={tabGlow} tabW={390}>
					<HtmlPage {...o} scale={pageScale} height={pageH} scrollY={sy} />
				</SiteBrowser>
			</div>
			{overlay?.(at)}
		</div>
	);
};

/**
 * For lesson JSON. props.steps[beat] = {html?, css?, show?, mark?, scrollTo?, at?}:
 * the whole file after this beat; `at` is when typing starts (0..1 of the beat).
 */
type Step = {html?: string; css?: string; show?: 'html' | 'css'; mark?: string; scrollTo?: string; at?: number};
export const CodeToPage: Visual = ({beat, beatFrame, beats, steps = [], pageScale = 1.9, fs = 34, url}) => {
	const L = steps as Step[];
	const g = beats[beat].from + beatFrame;
	const html: CodeState[] = [[0, '']];
	const css: CodeState[] = [[0, '']];
	const scroll: [number, string, number?][] = [[0, 'page']];
	let show: 'html' | 'css' = 'html';
	L.slice(0, beats.length).forEach((s, i) => {
		const f = beats[i].from + (s.at ?? 0.05) * beats[i].dur;
		const len = beats[i].dur * 0.6;
		if (s.html !== undefined) html.push([f, s.html, Math.min(len, s.html.length * 1.3)]);
		if (s.css !== undefined) css.push([f, s.css, len]);
		if (s.scrollTo) scroll.push([f + 10, s.scrollTo]);
		if (i <= beat && s.show) show = s.show;
	});
	const m = L[beat]?.mark;
	return (
		<CodeAndPage
			g={g}
			html={html}
			css={L.some((s) => s.css !== undefined) ? css : undefined}
			show={show}
			scroll={scroll}
			pageScale={pageScale as number}
			fs={fs as number}
			url={url as string | undefined}
			marks={m ? [{find: m, o: between(beatFrame, beats[beat].dur * 0.65)}] : []}
		/>
	);
};

/* ------------------------------------------------------------------ */
/* House in layers                                                     */
/* ------------------------------------------------------------------ */

/** Village house, 460 × 400 units. walls / paint / light go 0..1. */
export const House: React.FC<{walls?: number; paint?: number; light?: number; glow?: number; w?: number; id?: string}> = ({walls = 1, paint = 0, light = 0, glow = 0, w = 460, id = 'h'}) => {
	const topic = useTopic();
	const layer = (p: boolean) => {
		const wall = p ? '#43A047' : '#D3CEC4';
		const line = p ? '#1B5E20' : '#8C867B';
		return (
			<g>
				<rect x={70} y={170} width={320} height={190} fill={wall} stroke={line} strokeWidth={5} />
				{!p
					? [0, 1, 2, 3].map((r) => (
							<g key={r} stroke="#B5AEA1" strokeWidth={3}>
								<path d={`M72 ${208 + r * 38} L388 ${208 + r * 38}`} />
								{[0, 1, 2, 3, 4].map((c) => (
									<path key={c} d={`M${(r % 2 ? 100 : 130) + c * 62} ${172 + r * 38} l0 36`} />
								))}
							</g>
						))
					: null}
				<path d="M36 176 L230 52 L424 176 Z" fill={p ? '#B5482F' : '#B9B3A7'} stroke={p ? '#7F2D1C' : '#8C867B'} strokeWidth={5} strokeLinejoin="round" />
				<rect x={112} y={240} width={76} height={120} fill={p ? '#F9A825' : '#A39C8F'} stroke={line} strokeWidth={5} />
				<circle cx={174} cy={304} r={5} fill={line} />
			</g>
		);
	};
	const top = 380 - walls * 340;
	return (
		<svg width={w} height={(w * 400) / 460} viewBox="0 0 460 400" style={{overflow: 'visible'}}>
			<defs>
				<clipPath id={`${id}w`}>
					<rect x={0} y={top} width={460} height={400} />
				</clipPath>
				<clipPath id={`${id}p`}>
					<rect x={0} y={0} width={460 * paint} height={400} />
				</clipPath>
			</defs>
			<ellipse cx={230} cy={366} rx={225} ry={20} fill="#C9DDB4" />
			{glow > 0 ? <path d="M36 176 L230 52 L424 176 L390 176 L390 360 L70 360 L70 176 Z" fill="none" stroke={topic.accent} strokeWidth={26} opacity={glow * 0.55} strokeLinejoin="round" /> : null}
			<g clipPath={`url(#${id}w)`}>{layer(false)}</g>
			<g clipPath={`url(#${id}p)`}>{layer(true)}</g>
			{walls > 0.9 ? (
				<g>
					<rect x={250} y={222} width={100} height={78} fill={light > 0.5 ? '#FFE27A' : '#46525A'} stroke="#5C4A36" strokeWidth={6} />
					<path d="M300 222 L300 300 M250 261 L350 261" stroke="#5C4A36" strokeWidth={5} />
				</g>
			) : null}
			{light > 0 ? (
				<g opacity={Math.min(1, light * 2)}>
					<path d="M456 60 C420 100 400 100 372 142" fill="none" stroke="#333" strokeWidth={4} />
					<circle cx={300} cy={246} r={70 * light} fill="#FFE27A" opacity={0.4} />
				</g>
			) : null}
			{paint > 0 && paint < 1 ? (
				<text x={460 * paint} y={230} fontSize={90} textAnchor="middle">
					🖌️
				</text>
			) : null}
		</svg>
	);
};

const Pill: React.FC<{x: number; y: number; o: number; text: string; color?: string; size?: number}> = ({x, y, o, text, color, size = 40}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: x, top: y, opacity: o, transform: `scale(${0.8 + 0.2 * o})`, transformOrigin: '0 50%', background: color ?? topic.accent, color: 'white', fontSize: size, fontWeight: 800, borderRadius: 18, padding: '8px 24px', whiteSpace: 'nowrap', zIndex: 20}}>
			{text}
		</div>
	);
};
export const Tag = Pill;

/** Hook picture: the three layers of a house and of a web page. */
const HouseLayers: Visual = ({beatFrame: f, beats}) => {
	const d = beats[0].dur;
	const walls = interpolate(f, [d * 0.14, d * 0.34], [0, 1], clamp);
	const paint = interpolate(f, [d * 0.36, d * 0.47], [0, 1], clamp);
	const light = interpolate(f, [d * 0.5, d * 0.55], [0, 1], clamp);
	const today = interpolate(f, [d * 0.72, d * 0.76], [0, 1], clamp);
	const row = (y: number, o: number, icon: string, name: string, keep: boolean) => (
		<div style={{position: 'absolute', left: 470, top: y, opacity: o * (keep ? 1 : 1 - today * 0.6), display: 'flex', alignItems: 'center', gap: 12, fontSize: 39, fontWeight: 800, color: keep && today ? 'white' : colors.ink, background: keep && today ? '#7A3E9D' : 'white', border: '4px solid #7A3E9D', borderRadius: 18, padding: '8px 18px', transform: `scale(${keep ? 1 + today * 0.06 : 1})`, transformOrigin: '0 50%'}}>
			<span>{icon}</span>
			{name}
		</div>
	);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 0, top: 30}}>
				<House walls={walls} paint={paint} light={light} glow={today * (0.7 + 0.3 * Math.sin(f / 7))} />
			</div>
			{row(300, between(f, d * 0.2), '🧱', 'HTML', true)}
			{row(190, between(f, d * 0.4), '🎨', 'CSS', false)}
			{row(80, between(f, d * 0.52), '💡', 'JavaScript', false)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* 8.3, beats 1-3: a tag, the skeleton, headings and paragraphs         */
/* ------------------------------------------------------------------ */

const H1 = '<h1>Tumaini Farmers Co-op</h1>';
const RESTART = '<!DOCTYPE html>';
const S_HEAD = SKELETON.slice(0, SKELETON.indexOf('\n<body>'));
const TAG_P = '  <p>Fresh food from our village farms.</p>\n';
const ABOUT_H = '\n  <h2>About us</h2>\n';
const ABOUT_P = '  <p>We are 30 farmers who sell together at the market. We grow maize, beans and vegetables.</p>\n';
const CONTACT = '\n  <h2>Contact</h2>\n  <p>Visit us at the Tuesday market, near the matatu stage.</p>\n';
const body = (inner: string) => SKELETON.replace('</h1>\n', `</h1>\n${inner}`);

const cuesA = makeCues(lesson, '8-03/TagsAndSkeleton');
const TagsAndSkeleton: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const g = beats[beat].from + beatFrame;
	const at = cuesA(beats);
	if (beat === 0) {
		const pair = at(0, 'Most tags');
		const open = at(0, 'The H one tag');
		const close = at(0, 'Close H one');
		const big = between(g, open + 40, close);
		const door = between(g, pair + 20, open, 8);
		return (
			<CodeAndPage
				g={g}
				html={[[0, ''], [at(0, 'In H T M L', 10), H1, 70]]}
				fs={46}
				editorW={880}
				tab="index.html"
				extraCss={big ? `h1{background:rgba(255,224,138,${big})}` : ''}
				marks={[
					{find: '<', o: between(g, at(0, 'a less-than'), pair)},
					{find: '>', o: between(g, at(0, 'a greater-than'), pair)},
					{find: '<h1>', o: Math.max(door, between(g, open, close)), color: '#D9C2E8'},
					{find: '</h1>', o: Math.max(door, between(g, close)), color: '#D9C2E8'},
					{find: '/', o: between(g, at(0, 'with a slash')), color: '#FFC93C'},
				]}
				overlay={() => (
					<>
						{[['<', 'less-than', at(0, 'a less-than'), 90], ['>', 'greater-than', at(0, 'a greater-than'), 430]].map(([s, n, a, x]) => (
							<div key={s as string} style={{position: 'absolute', left: x as number, top: 330, width: 300, textAlign: 'center', opacity: between(g, a as number, pair), transform: `scale(${pop(g, fps, a as number)})`}}>
								<div style={{fontFamily: mono, fontSize: 150, fontWeight: 800, color: topic.accent, lineHeight: 1}}>{s}</div>
								<div style={{fontSize: 42, fontWeight: 700}}>{n}</div>
							</div>
						))}
						{g >= pair ? (
							<div style={{position: 'absolute', left: 60, top: 270, width: 760, height: 290, opacity: between(g, pair)}}>
								{[['<h1>', 0, open, close, 'door in'], ['</h1>', 560, close, 1e9, 'door out']].map(([t, x, a, b, name]) => (
									<div key={t as string} style={{position: 'absolute', left: x as number, top: 0, width: 200, textAlign: 'center', transform: `scale(${1 + 0.12 * between(g, a as number, b as number)})`}}>
										<div style={{fontSize: 40, fontWeight: 800, whiteSpace: 'nowrap'}}>{name}</div>
										<div style={{fontSize: 150, lineHeight: 1.1}}>🚪</div>
										<div style={{fontFamily: mono, fontSize: 52, fontWeight: 800, color: topic.accent}}>{t}</div>
									</div>
								))}
								<div style={{position: 'absolute', left: 190, right: 190, top: 140, height: 12, borderRadius: 6, background: colors.line}} />
								<div style={{position: 'absolute', left: interpolate(g, [open, close + 40], [170, 480], clamp), top: 30, fontSize: 120, transform: `translateY(${Math.abs(Math.sin(g / 5)) * -6}px) scaleX(-1)`}}>🚶🏾</div>
							</div>
						) : null}
					</>
				)}
			/>
		);
	}
	const b1 = at(1);
	const full = body(TAG_P + ABOUT_H + ABOUT_P + CONTACT);
	const tabOn = g >= at(1, 'like the title') ;
	const headO = between(g, at(1, 'The head'), at(2));
	const bodyO = between(g, at(1, 'The body'), at(2));
	const one = between(g, at(2, 'Use one'));
	return (
		<CodeAndPage
			g={g}
			html={[
				[0, ''],
				[b1 + 8, `${RESTART}\n<html lang="en">`, 50],
				[at(1, 'The head', -40), `${S_HEAD}`, 90],
				[at(1, 'The body', -50), SKELETON, 70],
				[at(2, 'H two', -4), body(TAG_P + ABOUT_H), 80],
				[at(2, 'P is', -4), body(TAG_P + ABOUT_H + ABOUT_P), 60],
				[at(2, 'P is', 66), full, 60],
			]}
			pageHtml={g < at(1, 'The body', 25) ? H1 : undefined}
			tab={tabOn ? 'Tumaini Farmers Co-op' : 'index.html'}
			tabGlow={between(g, at(1, 'like the title'), at(1, 'The body'))}
			scroll={[[0, 'h1'], [at(2, 'H two', 30), 'h2', 0], [at(2, 'P is', 70), 'h2', 1], [at(2, 'Use one'), 'h1', 0]]}
			focus={[[at(2, 'Use one'), '<h1>']]}
			extraCss={one ? `h1{background:rgba(255,224,138,${one})}` : ''}
			marks={[
				{find: RESTART, o: between(g, at(1, 'Doctype'), at(1, 'The head')), label: 'a modern web page', at: 'below'},
				{find: '<head>\n  <meta charset="UTF-8">\n  <title>Tumaini Farmers Co-op</title>\n</head>', o: headO, color: '#DADDE0', block: true, label: '🗄️ back office'},
				{find: '<title>Tumaini Farmers Co-op</title>', o: between(g, at(1, 'like the title'), at(1, 'The body'))},
				{find: '<body>\n  <h1>Tumaini Farmers Co-op</h1>\n</body>', o: bodyO, color: '#FBEBC2', block: true, label: '🛒 shop floor'},
				{find: '<h2>About us</h2>', o: between(g, at(2, 'like About us'), at(2, 'P is'))},
				{find: '<p>We are 30 farmers who sell together at the market. We grow maize, beans and vegetables.</p>', o: between(g, at(2, 'P is', 58), at(2, 'Use one')), color: '#FFEDB8'},
				{find: '<h1>Tumaini Farmers Co-op</h1>', o: one, label: '📰 one headline', at: 'above', labelSize: 34},
			]}
		/>
	);
};

/* ------------------------------------------------------------------ */
/* beats 4-5: list, picture, link, table                                */
/* ------------------------------------------------------------------ */

const IMG = '  <img src="images/maize.jpg" alt="Green maize plants growing in a field" width="400">\n';
const li = (t: string) => `    <li>${t}</li>\n`;
const UL = (n: number, eggs = 'Eggs') => `\n  <h2>What we sell</h2>\n  <ul>\n${['Maize', 'Beans', 'Tomatoes', eggs].slice(0, n).map(li).join('')}  </ul>\n`;
const LINK = '<a href="eggs.html">Eggs</a>';
const tr = (t: string, a: string, b: string) => `    <tr>\n      <${t}>${a}</${t}>\n      <${t}>${b}</${t}>\n    </tr>\n`;
const TABLE = (rows: string) => `\n  <h2>Prices</h2>\n  <p>Example prices only. Use your local prices.</p>\n  <table border="1">\n${rows}  </table>\n`;

const cuesB = makeCues(lesson, '8-03/ListsAndTables');
const ListsAndTables: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const g = beats[beat].from + beatFrame;
	const at = cuesB(beats);
	const mk = (img: string, ul: string, tbl: string) => body(TAG_P + ABOUT_H + ABOUT_P + img + ul + tbl + CONTACT);
	const lost = beat === 0 && g >= at(0, 'if the picture');
	const u4 = UL(4, LINK);
	const th = tr('th', 'Product', 'Price per kg');
	const states: CodeState[] = [
		[0, mk('', '', '')],
		[at(0, 'U L', -8), mk('', UL(0), ''), 50],
		[at(0, 'each L I'), mk('', UL(1), ''), 24],
		[at(0, 'maize, beans', 6), mk('', UL(4), ''), 60],
		[at(0, 'The I M G', -8), mk(IMG, UL(4), ''), 90],
		[at(1, 'The A tag', -4), mk(IMG, u4, ''), 50],
		[at(1, 'A table is', -10), mk(IMG, u4, TABLE('')), 70],
		[at(1, 'T R is'), mk(IMG, u4, TABLE('    <tr>\n    </tr>\n')), 22],
		[at(1, 'T H is'), mk(IMG, u4, TABLE(th)), 60],
		[at(1, 'T D is', 8), mk(IMG, u4, TABLE(th + tr('td', 'Maize', '50'))), 60],
		[at(1, 'Beans, one', -4), mk(IMG, u4, TABLE(th + tr('td', 'Maize', '50') + tr('td', 'Beans', '120'))), 55],
		[at(1, 'These are'), mk(IMG, u4, TABLE(th + tr('td', 'Maize', '50') + tr('td', 'Beans', '120') + tr('td', 'Tomatoes', '80'))), 45],
	];
	const aloud = between(g, at(0, 'A phone that'), at(0, 'And if the'));
	const linkGlow = between(g, at(1, 'The A tag', 30), at(1, 'A table is'));
	return (
		<CodeAndPage
			g={g}
			html={states}
			broken={lost}
			scroll={[[0, 'h2', 0], [at(0, 'U L'), 'h2', 1], [at(0, 'The I M G', 10), 'img', 0], [at(1), 'h2', 1], [at(1, 'A table is', 10), 'h2', 2]]}
			focus={[[at(0, 'S R C'), '<img'], [at(1), null]]}
			extraCss={linkGlow ? `a{background:rgba(255,224,138,${linkGlow})}` : ''}
			marks={[
				{find: '<ul>', o: between(g, at(0, 'U L'), at(0, 'and each'))},
				{find: '<li>Maize</li>', o: between(g, at(0, 'each L I'), at(0, 'The I M G'))},
				{find: '<img', o: between(g, at(0, 'The I M G'), at(0, 'S R C'))},
				{find: 'src="images/maize.jpg"', o: between(g, at(0, 'S R C'), at(0, 'Alt is'))},
				{find: 'alt="Green maize plants growing in a field"', o: between(g, at(0, 'Alt is'), at(1))},
				{find: '<a href="eggs.html">', o: between(g, at(1, 'The A tag'), at(1, 'H ref'))},
				{find: 'href="eggs.html"', o: between(g, at(1, 'H ref'), at(1, 'A table is')), label: 'where it goes', at: 'below'},
				{find: '<tr>', o: between(g, at(1, 'T R is'), at(1, 'T H is')), label: '<tr> = a row'},
				{find: '<th>Product</th>', o: between(g, at(1, 'T H is'), at(1, 'T D is')), label: 'heading cell'},
				{find: '<td>Maize</td>', o: between(g, at(1, 'T D is', 14), at(1, 'Beans, one')), label: 'normal cell'},
			]}
			overlay={() => (
				<>
					{aloud > 0 ? (
						<div style={{position: 'absolute', right: 20, bottom: 14, display: 'flex', alignItems: 'center', gap: 16, opacity: aloud, zIndex: 30}}>
							<div style={{background: 'white', border: '5px solid #7A3E9D', borderRadius: 30, padding: '14px 26px', fontSize: 38, fontWeight: 700, width: 440, lineHeight: 1.2}}>“Green maize plants growing in a field”</div>
							<div style={{fontSize: 120, transform: `scale(${pop(g, fps, at(0, 'A phone that'))}) rotate(${Math.sin(g / 5) * 3}deg)`}}>📱</div>
							<div style={{position: 'absolute', right: -6, top: -44, fontSize: 60}}>🔊</div>
						</div>
					) : null}
					<Pill x={950} y={555} o={between(g, at(0, 'if the picture', 12), at(1))} text="📶 No picture? The alt words show." color={colors.bad} size={36} />
					<Pill x={1330} y={565} o={between(g, at(1, 'Maize, fifty'))} text="example prices" size={36} />
				</>
			)}
		/>
	);
};

/* ------------------------------------------------------------------ */
/* beat 6: open the file, no internet                                   */
/* ------------------------------------------------------------------ */

const FULL = body(TAG_P + ABOUT_H + ABOUT_P + IMG + UL(4, LINK) + CONTACT);
const cuesC = makeCues(lesson, '8-03/OpenFile');
const OpenFile: Visual = ({beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const g = beats[0].from + beatFrame;
	const at = cuesC(beats);
	const save = at(0, 'Save the file');
	const dbl = at(0, 'double-click', 14);
	const opens = at(0, 'The page opens', -4);
	const rhythm = at(0, 'Save, switch');
	const open = between(g, opens, 1e9, 14);
	const cur = glide(g, [[save + 20, 700, 520], [dbl - 4, 240, 250]]);
	const url = between(g, at(0, 'The address'), at(0, 'The browser reads'));
	const read = between(g, at(0, 'The browser reads'), rhythm);
	const sel = g > dbl;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto', borderRadius: 20, background: 'linear-gradient(160deg, #6FA3A0, #3F7472)', overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 56, background: '#24393A', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 30px', gap: 16, color: 'white', fontSize: 32, fontWeight: 700}}>
				<svg width={44} height={36} viewBox="0 0 44 36">
					<g fill="none" stroke="#9FB3B3" strokeWidth={4} strokeLinecap="round">
						<path d="M4 13 C14 3 30 3 40 13 M11 20 C17 14 27 14 33 20" />
						<path d="M4 33 L40 3" stroke="#FF8A80" strokeWidth={5} />
					</g>
					<circle cx={22} cy={28} r={4} fill="#9FB3B3" />
				</svg>
				No internet
			</div>
			<div style={{position: 'absolute', left: 110, top: 120, width: 260, textAlign: 'center', borderRadius: 16, padding: '14px 0', background: sel ? 'rgba(255,255,255,0.35)' : 'transparent', transform: `scale(${pop(g, fps, save + 10)})`, opacity: between(g, save + 8)}}>
				<svg width={130} height={160} viewBox="0 0 130 160">
					<path d="M10 6 L88 6 L122 40 L122 154 L10 154 Z" fill="white" stroke="#59636A" strokeWidth={5} strokeLinejoin="round" />
					<path d="M88 6 L88 40 L122 40" fill="#DDE3E6" stroke="#59636A" strokeWidth={5} strokeLinejoin="round" />
					<text x={66} y={112} textAnchor="middle" fontSize={50} fontWeight={800} fill={topic.accent} fontFamily={mono}>
						{'</>'}
					</text>
				</svg>
				<div style={{fontSize: 40, fontWeight: 800, color: 'white'}}>index.html</div>
			</div>
			{open > 0 ? (
				<div style={{position: 'absolute', left: 430, top: 24, opacity: open, transform: `scale(${0.4 + 0.6 * open})`, transformOrigin: '-200px 220px'}}>
					<SiteBrowser w={1230} h={540} url={FILE_URL} tabs={['Tumaini Farmers Co-op']} tabW={420} urlGlow={url} reload={interpolate(g, [at(0, 'refresh', 10), at(0, 'refresh', 34)], [0, 1], clamp)}>
						<HtmlPage html={FULL} width={720} scale={1.7} height={428} />
					</SiteBrowser>
				</div>
			) : null}
			{read > 0 ? (
				<svg style={{position: 'absolute', left: 0, top: 0, opacity: read}} width={1700} height={640}>
					<path d="M330 230 L470 230" stroke="#FFE08A" strokeWidth={12} strokeDasharray="22 16" strokeDashoffset={-g * 2.4} />
					<path d="M470 204 L512 230 L470 256 Z" fill="#FFE08A" />
				</svg>
			) : null}
			<Pill x={1110} y={158} o={url} text="starts with file, not https" size={40} />
			<Pill x={96} y={400} o={read} text="💻 from your laptop" size={36} />
			<Ripple x={240} y={250} f={g} at={[dbl, dbl + 9]} />
			{g < opens + 30 ? <Cursor x={cur.x} y={cur.y} size={64} kind="arrow" opacity={between(g, save + 14)} /> : null}
			{[
				[['Ctrl', 'S'], 'Save', rhythm],
				[['Alt', 'Tab'], 'Switch', at(0, 'switch, refresh')],
				[['F5'], 'Refresh', at(0, 'refresh')],
			].map(([k, n, a], i) => {
				const o = between(g, a as number, 1e9, 6);
				return (
					<div key={i} style={{position: 'absolute', left: 440 + i * 440, top: 330, width: 340, opacity: o, transform: `scale(${pop(g, fps, a as number)})`, background: 'rgba(31,42,36,0.92)', borderRadius: 24, padding: '20px 0 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
						<div style={{display: 'flex', gap: 14, alignItems: 'center', color: 'white', fontSize: 44, fontWeight: 800}}>
							{(k as string[]).map((x, j) => (
								<React.Fragment key={x}>
									{j ? '+' : ''}
									<Keycap label={x} size={50} down={kf(g, [[(a as number) + 6, 0], [(a as number) + 10, 1], [(a as number) + 20, 0]])} />
								</React.Fragment>
							))}
						</div>
						<div style={{color: '#FFE08A', fontSize: 46, fontWeight: 800}}>{n as string}</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Try it: the missing closing tag                                      */
/* ------------------------------------------------------------------ */

const BUG = '<h1>Egg prices\n<p>Fresh every morning.</p>\n<p>Sold at the market.</p>';
const FIXED = '<h1>Egg prices</h1>\n<p>Fresh every morning.</p>\n<p>Sold at the market.</p>';
/** props.fix: type the missing tag. */
const FixBug: Visual = ({beatFrame: f, beats, fix}) => {
	const at0 = fix ? beats[0].dur * 0.22 : 1e9;
	const t = typed(f, [[0, BUG], [at0, FIXED, 24]]);
	const W = fix ? 1700 : 1080;
	const H = fix ? 480 : 340;
	const fs = fix ? 46 : 32;
	const ew = fix ? 820 : 560;
	return (
		<div style={{position: 'relative', width: W, height: H, margin: fix ? '70px auto 0' : 0}}>
			<CodePane w={ew} h={H} files={['eggs.html']} code={t.code} lang="html" fs={fs} caret={t.caret} caretOn={Boolean(fix) && Math.floor(f / 12) % 2 === 0} marks={[{find: '</h1>', o: between(f, at0 + 2), color: '#A5E0BC'}]} />
			<div style={{position: 'absolute', left: ew + 30, top: 0}}>
				<SiteBrowser w={W - ew - 30} h={H} url={fix ? 'file:///…/farm-site/eggs.html' : 'eggs.html'} tabs={['eggs.html']} tabW={260}>
					<HtmlPage html={t.html} width={fix ? 440 : 420} scale={fix ? 1.9 : 1.15} height={H - CHROME.TOP} />
				</SiteBrowser>
			</div>
			{fix && f > at0 + 30 ? <div style={{position: 'absolute', right: -10, top: -50, fontSize: 110, transform: `scale(${appear(f, at0 + 30)})`}}>✅</div> : null}
		</div>
	);
};

export {KeyCombo};
export const visuals = {CodeToPage, HouseLayers, TagsAndSkeleton, ListsAndTables, OpenFile, FixBug};
