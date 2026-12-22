import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Abs, Arrow, BLUE, Tag, clamp, cueClock, ease, hookCue, lerp, typed} from './6-01';
import {Cross} from './2-08';
import {Keycap, tap} from './1-05';
import {DnsBook, Envelope, Server, Stage} from './7-05';
import {Building, Door} from './7-06';
import {At} from './5-01';
import {Web} from './5-04';
import {COOP_CSS, HtmlPage} from './8-03';
import lesson from '../../lessons/8-01.json';

/* ================================================================== */
/* 8-01 From address to page. Exports for the other Website videos:     */
/*  <Paper>    a file drawn as a sheet with icon, name and what it holds */
/*  <Flag>     white label with code text, centred on x, y              */
/*  <StepRail> the five steps in a row, one lit                         */
/*  <Router>   small box with aerials; <Hand> open hand, five numbers    */
/*  <CoopSite> the co-op price page as a real page (plain, css, photo)   */
/* ================================================================== */

export const IP = '203.0.113.10';
export const NAME = 'co-op.example';
const URL = 'co-op.example/prices';

export const Paper: React.FC<{icon: string; name: string; what?: string; w?: number}> = ({icon, name, what, w = 380}) => {
	const topic = useTopic();
	const c = 60;
	return (
		<div style={{width: w, height: 440, position: 'relative', filter: 'drop-shadow(0 9px 0 rgba(0,0,0,0.12))'}}>
			<div style={{position: 'absolute', inset: 0, background: 'white', clipPath: `polygon(0 0, calc(100% - ${c}px) 0, 100% ${c}px, 100% 100%, 0 100%)`, borderTop: `16px solid ${topic.accent}`, textAlign: 'center'}}>
				<div style={{fontSize: 150, lineHeight: 1.25, marginTop: 22}}>{icon}</div>
				<div style={{fontFamily: mono, fontSize: 54, fontWeight: 800}}>{name}</div>
				{what ? <div style={{fontSize: 46, fontWeight: 700, color: topic.accent, marginTop: 10}}>{what}</div> : null}
			</div>
			<div style={{position: 'absolute', right: 0, top: 0, width: c, height: c, background: '#D9C6E4', clipPath: 'polygon(0 0, 100% 100%, 0 100%)'}} />
		</div>
	);
};
export const FILES: [string, string, string][] = [
	['📝', 'index.html', 'the words'],
	['🎨', 'style.css', 'the colours'],
	['🌽', 'maize.jpg', 'a picture'],
];

export const Flag: React.FC<{x: number; y: number; s?: number; o?: number; size?: number; color?: string; border?: string; z?: number; children: React.ReactNode}> = ({x, y, s = 1, o = 1, size = 42, color = colors.ink, border, z = 30, children}) => {
	const topic = useTopic();
	return s <= 0.01 || o <= 0.01 ? null : (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, opacity: o, background: 'white', border: `5px solid ${border ?? topic.accent}`, borderRadius: 18, padding: '6px 20px', fontFamily: mono, fontSize: size, fontWeight: 800, color, whiteSpace: 'nowrap', zIndex: z}}>{children}</div>
	);
};

export const STEPS = ['DNS', 'Connect', 'Request', 'Response', 'Draw'];
export const StepRail: React.FC<{on: number; f: number}> = ({on, f}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: 1700, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
			{STEPS.map((s, i) => (
				<React.Fragment key={s}>
					{i ? <span style={{fontSize: 44, fontWeight: 800, color: i <= on ? topic.accent : '#B9B2A3'}}>→</span> : null}
					<div style={{width: 276, height: 64, boxSizing: 'border-box', borderRadius: 34, border: `4px solid ${i <= on ? topic.accent : '#CFC7B8'}`, background: i === on ? topic.accent : i < on ? topic.soft : 'white', color: i === on ? 'white' : i < on ? topic.accent : '#8A8478', fontSize: 38, fontWeight: 800, textAlign: 'center', lineHeight: '54px', transform: `scale(${i === on ? 0.9 + 0.12 * pop(f, fps, 2) : 1})`}}>
						{i < on ? '✓' : i + 1} {s}
					</div>
				</React.Fragment>
			))}
		</div>
	);
};

export const Router: React.FC<{x: number; y: number; f: number; hot?: number; label?: string}> = ({x, y, f, hot = 0, label = 'router'}) => (
	<div style={{position: 'absolute', left: x - 70, top: y - 60, width: 140, zIndex: 6}}>
		<svg width={140} height={96} style={{overflow: 'visible'}}>
			<path d="M28 44 L16 0 M112 44 L124 0" stroke="#3A4650" strokeWidth={9} strokeLinecap="round" />
			<rect x={2} y={42} width={136} height={52} rx={12} fill="#566572" stroke={hot > 0.1 ? '#F2C230' : '#3A4650'} strokeWidth={5 + 5 * hot} />
			{[0, 1, 2].map((i) => <circle key={i} cx={40 + i * 30} cy={68} r={8} fill={Math.floor(f / 8 + i) % 3 === 0 || hot > 0.5 ? '#5BE38A' : '#2F6B47'} />)}
		</svg>
		<div style={{textAlign: 'center', fontSize: 36, fontWeight: 700, lineHeight: 1.1}}>{label}</div>
	</div>
);

/** The co-op price page. stage 0 = plain words, 1 = with colours, 2 = with the photo. */
const PRICE_HTML = `<body><header><h1>Tumaini Farmers Co-op</h1></header><main><img src="images/maize.jpg" alt="Green maize plants growing in a field"><h2>Prices</h2><p class="note">Example prices only.</p><table><tr><th>Product</th><th>Price per kg</th></tr><tr><td>Maize</td><td>50</td></tr><tr><td>Beans</td><td>120</td></tr><tr><td>Tomatoes</td><td>80</td></tr></table></main></body>`;
export const CoopSite: React.FC<{w: number; h: number; stage?: 0 | 1 | 2; css?: number}> = ({w, h, stage = 2, css = 760}) => (
	<HtmlPage
		html={PRICE_HTML}
		css={stage > 0 ? COOP_CSS : ''}
		extraCss={`img{float:right;width:290px !important;height:194px !important;margin:16px 0 0 24px}main table{width:calc(100% - 330px)}main h2{margin-right:330px}h1{margin:${stage > 0 ? 0 : '8px 0'}}td,th{text-align:left}`}
		width={css}
		scale={w / css}
		height={h}
		broken={stage < 2}
	/>
);

/* ---------------- hook ---------------- */

const MagicPage: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = hookCue(lesson, beats[0].dur);
	const ent = cue('press Enter') + 14;
	const app = cue('and a page') + 6;
	const mag = cue('It feels like');
	const no = cue('It is not magic');
	const steps = cue('It is five');
	const down = tap(f, ent, 8);
	const p = f > app ? pop(f, fps, app) : 0;
	const calm = ease(f, steps, steps + 10);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<Web w={760} h={450} url={typed(f, 22, Math.max(20, ent - 44), URL)} caret={f < ent} f={f} size={42}>
				{p > 0.01 ? (
					<div style={{transform: `scale(${0.7 + 0.3 * p})`, opacity: Math.min(1, p)}}>
						<CoopSite w={754} h={364} css={720} />
					</div>
				) : f > ent + 4 ? <div style={{textAlign: 'center', fontSize: 110, color: colors.muted, marginTop: 60}}>{'•'.repeat(1 + (Math.floor(f / 6) % 3))}</div> : null}
			</Web>
			<Abs x={480} y={300} o={interpolate(f, [ent - 26, ent - 16, app + 4, app + 14], [0, 1, 1, 0], clamp)} z={20}>
				<Keycap label="Enter ⏎" size={120} w={250} down={down} style={{fontSize: 46}} />
			</Abs>
			{f > mag ? (
				<Abs x={150} y={180} w={460} z={30} s={pop(f, fps, mag)} o={1 - calm} style={{textAlign: 'center'}}>
					<div style={{background: '#FFF3C4', border: '6px solid #E0B93A', borderRadius: 40, fontSize: 84, fontWeight: 800, padding: '8px 0', transform: 'rotate(-4deg)'}}>✨ magic?</div>
				</Abs>
			) : null}
			{f > no ? <div style={{opacity: 1 - calm}}><Cross x={280} y={150} size={200} s={pop(f, fps, no)} /></div> : null}
			{[0, 1, 2, 3, 4].map((i) => (
				<Abs key={i} x={70 + i * 130} y={250} w={106} h={106} s={f > steps + i * 7 ? pop(f, fps, steps + i * 7) : 0} z={32}>
					<div style={{width: 106, height: 106, borderRadius: 60, background: topic.accent, color: 'white', border: '6px solid white', boxSizing: 'border-box', fontSize: 64, fontWeight: 800, textAlign: 'center', lineHeight: '92px'}}>{i + 1}</div>
				</Abs>
			))}
		</div>
	);
};

/* ---------------- a page is files ---------------- */

const PageIsFiles: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lesson, '8-01/PageIsFiles', beat, beats);
	const tv = cue('is not a T V');
	const set = cue('It is a set');
	const t = [cue('One file has'), cue('One has the'), cue('Some are')];
	const srv = cue('A server keeps');
	const ask = cue('Your browser asks');
	const fly = cue('for them');
	const put = cue('puts them together');
	const early = 1 - ease(f, t[0] - 12, t[0]);
	const m = ease(f, srv, srv + 22);
	return (
		<Stage>
			<At x={430} y={300} s={pop(f, fps, 6)} o={early}><div style={{fontSize: 330, lineHeight: 1.1}}>📺</div></At>
			{f > tv ? <div style={{opacity: early}}><Cross x={270} y={130} size={320} s={pop(f, fps, tv + 6)} /></div> : null}
			<div style={{opacity: early}}>
				{[0, 1, 2].map((i) => (
					<At key={i} x={1070 + i * 120} y={250 - 70 * ease(f, set + 10 + i * 6, set + 26 + i * 6)} r={(i - 1) * 9} s={f > set ? pop(f, fps, set + i * 4) : 0} z={5}><div style={{fontSize: 190, lineHeight: 1}}>📄</div></At>
				))}
				<Envelope x={1190} y={400} w={560} s={f > set ? pop(f, fps, set) : 0} />
			</div>
			<Web x={0} y={80} w={720} h={470} s={f > srv ? 0.6 + 0.4 * pop(f, fps, srv + 6) : 0} o={ease(f, srv, srv + 12)} url="co-op.example" size={42}>
				{f > put ? <div style={{opacity: ease(f, put, put + 12)}}><CoopSite w={714} h={384} css={760} /></div> : <div style={{textAlign: 'center', fontSize: 130, marginTop: 70}}>🌐<div style={{fontSize: 44, fontWeight: 800}}>your browser</div></div>}
			</Web>
			<Server x={1400} y={110} w={270} f={f} s={f > srv ? pop(f, fps, srv) : 0} name="server" />
			<div style={{position: 'absolute', left: 960, top: 440, width: 410, height: 26, borderRadius: 8, background: '#8C6430', opacity: m}} />
			<div style={{position: 'absolute', left: 990, top: 466, width: 350, height: 90, background: '#B89768', opacity: m}} />
			<Arrow x1={735} y1={150} x2={1380} y2={150} p={ease(f, ask, ask + 18)} />
			<Tag x={1050} y={90} text="Files, please!" size={48} s={f > ask ? pop(f, fps, ask + 4) : 0} mid />
			{FILES.map(([ic, n, w], i) => {
				const back = ease(f, fly + 10 + i * 5, put + i * 5);
				const x = lerp(lerp(310 + i * 540, 1040 + i * 125, m), 360, back);
				const y = lerp(lerp(310, 382, m), 330, back) - 90 * Math.sin(Math.PI * back);
				return <At key={n} x={x} y={y} z={20} s={(f > t[i] ? pop(f, fps, t[i]) : 0) * lerp(1.12, 0.28, m)} o={1 - ease(f, put + i * 5 - 3, put + i * 5 + 5)}><Paper icon={ic} name={n} what={w} /></At>;
			})}
		</Stage>
	);
};

/* ---------------- the five steps ---------------- */

const DNS_ROWS: [string, string][] = [
	['school.example', '198.51.100.20'],
	[NAME, IP],
	['market.example', '203.0.113.20'],
];

/** Beats: 0 and 1 are both step 1 (ask DNS, DNS answers), then one beat for each step. */
const FiveSteps: Visual = ({beat: b, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const beat = Math.max(0, b - 1);
	const gap = beats[1].from - beats[0].from;
	const f = b === 1 ? beatFrame + gap : beatFrame;
	const cue = cueClock(lesson, '8-01/FiveSteps', b === 1 ? 0 : b, beats);
	const reply = (phrase: string) => cueClock(lesson, '8-01/FiveSteps', 1, beats)(phrase) + gap;
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const face = (txt: string, big = 44) => (
		<div style={{textAlign: 'center', fontSize: 92, marginTop: 16, lineHeight: 1.2}}>🌐<div style={{fontSize: big, fontWeight: 800}}>{txt}</div></div>
	);
	let body: React.ReactNode = null;
	if (beat === 0) {
		const want = cue('You want');
		const ask = cue('The browser asks');
		const q = cue('what is the number');
		const ans = reply('D N S answers');
		const num = reply('two oh three');
		const lit = ease(f, ans - 6, ans + 6);
		const go = ease(f, ask + 6, q + 10);
		const back = ease(f, num - 4, num + 30);
		body = (
			<>
				<Web x={0} y={110} w={590} h={320} url={URL} size={37} s={pop(f, fps, 2)}>{face(f > want ? 'I only know the name' : 'browser')}</Web>
				<DnsBook x={800} y={105} w={900} h={400} open={ease(f, ask - 4, ask + 18)} lit={lit} rows={DNS_ROWS} size={42} />
				<Arrow x1={600} y1={200} x2={790} y2={200} p={ease(f, ask, ask + 16)} />
				<Flag x={lerp(330, 1010, go)} y={lerp(470, 560, go)} s={at(ask)} o={1 - ease(f, ans + 10, ans + 22)} size={50}>{NAME}?</Flag>
				<Arrow x1={790} y1={350} x2={600} y2={350} p={ease(f, ans, ans + 16)} color={BLUE} />
				<Flag x={lerp(1160, 560, back)} y={lerp(310, 560, back)} color={BLUE} border={BLUE} size={64} s={f > num - 4 ? 1 : 0}><span style={{color: colors.ink}}>{NAME}</span> → {IP}</Flag>
			</>
		);
	}
	if (beat === 1) {
		const go = cue('The browser goes');
		const d1 = cue('to door');
		const four = cue('four four three');
		const d2 = cue('or door');
		const rem = cue('Remember');
		const pts: [number, number][] = [[330, 330], [600, 250], [890, 420], [1470, 420]];
		const T = [go, go + (d1 - go) * 0.45, go + (d1 - go) * 0.9, four + 6];
		const k = f < T[1] ? 0 : f < T[2] ? 1 : 2;
		const u = ease(f, T[k], T[k + 1]);
		const x = lerp(pts[k][0], pts[k + 1][0], u);
		const y = lerp(pts[k][1], pts[k + 1][1], u) - 70 * Math.sin(Math.PI * u);
		const both = f > rem ? 0.5 + 0.5 * Math.sin((f - rem) / 5) : 0;
		body = (
			<>
				<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}>
					<path d="M400 330 L600 270 L890 440 L1130 440" fill="none" stroke="#B9B2A3" strokeWidth={10} strokeDasharray="4 24" strokeLinecap="round" />
				</svg>
				<Web x={0} y={190} w={420} h={270} url={NAME} size={33}>{face('browser', 40)}</Web>
				<Router x={600} y={270} f={f} hot={interpolate(f, [T[1] - 6, T[1], T[1] + 14, T[1] + 22], [0, 1, 1, 0], clamp)} />
				<Router x={890} y={440} f={f} hot={interpolate(f, [T[2] - 6, T[2], T[2] + 14, T[2] + 22], [0, 1, 1, 0], clamp)} />
				<Building x={1130} y={96} w={560} h={540} roof={100} size={56} title={<span style={{fontFamily: mono}}>{IP}</span>} glow={interpolate(f, [go, go + 8, d1 - 8, d1], [0, 1, 1, 0], clamp)}>
					<Door x={60} y={118} w={190} h={200} n="80" size={56} icon="📄" open={0} glow={Math.max(both, interpolate(f, [d2, d2 + 8, rem - 10, rem - 2], [0, 1, 1, 0], clamp))} label="http" labelO={ease(f, d2, d2 + 10)} />
					<Door x={310} y={118} w={190} h={200} n="443" size={56} icon="🔒" open={ease(f, four, four + 16)} glow={Math.max(both, interpolate(f, [d1, d1 + 8, d2 - 8, d2], [0, 1, 1, 0], clamp))} label="https" labelO={ease(f, four, four + 10)} />
				</Building>
				<Envelope x={x} y={y} w={300} to={IP} size={38} s={at(go - 6)} o={1 - ease(f, T[3] + 4, T[3] + 14)} />
				<Tag x={1410} y={600} text="ports = doors" size={48} s={at(rem)} mid />
				<Tag x={560} y={580} text="door 443 = sealed · door 80 = plain" size={44} s={at(d2 + 8)} color={BLUE} mid />
			</>
		);
	}
	if (beat === 2 || beat === 3) {
		body = (
			<>
				<Web x={0} y={110} w={500} h={300} url={NAME} size={40}>{face('browser')}</Web>
				<Server x={1400} y={104} w={260} f={f} name="server" />
			</>
		);
	}
	if (beat === 2) {
		const say = cue('get, slash');
		const sl = cue('slash prices');
		const g = cue('GET means');
		const pl = cue('please give me');
		const t = ease(f, say + 26, g - 4);
		body = (
			<>
				{body}
				<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}><path d="M520 250 H1370" stroke="#B9B2A3" strokeWidth={10} strokeDasharray="4 24" strokeLinecap="round" /></svg>
				{f > say ? (
					<div style={{position: 'absolute', left: lerp(720, 1140, t), top: 250, transform: `translate(-50%,-50%) scale(${pop(f, fps, say)})`, background: topic.accent, color: 'white', borderRadius: 40, padding: '18px 44px', fontFamily: mono, fontSize: 76, fontWeight: 800, whiteSpace: 'nowrap', zIndex: 20}}>
						GET <span style={{opacity: ease(f, sl - 4, sl + 4)}}>/prices</span>
						<div style={{position: 'absolute', left: -22, top: 44, width: 0, height: 0, borderTop: '20px solid transparent', borderBottom: '20px solid transparent', borderRight: `30px solid ${topic.accent}`}} />
					</div>
				) : null}
				{[
					{x: 330, w: 500, big: 'GET', small: 'please give me', a: say + 8, hot: ease(f, g, g + 8), sm: ease(f, pl - 6, pl + 4)},
					{x: 910, w: 500, big: '/prices', small: 'the price page', a: sl + 8, hot: 0, sm: ease(f, sl + 14, sl + 24)},
				].map((c) => (
					<Abs key={c.big} x={c.x} y={440} w={c.w} s={at(c.a)}>
						<div style={{background: 'white', border: `6px solid ${topic.accent}`, boxShadow: `0 0 0 ${12 * c.hot}px #F2C230`, borderRadius: 28, textAlign: 'center', padding: '8px 0 14px'}}>
							<div style={{fontFamily: mono, fontSize: 80, fontWeight: 800, color: topic.accent, lineHeight: 1.15}}>{c.big}</div>
							<div style={{fontSize: 50, fontWeight: 800, opacity: c.sm}}>{c.small}</div>
						</div>
					</Abs>
				))}
			</>
		);
	}
	if (beat === 3) {
		const h = cue('The server hands');
		const t = [cue('Two hundred'), cue('Four oh four'), cue('Five hundred')];
		const p = ease(f, h + 4, t[0] - 2);
		const C: [string, string, string, string, string][] = [
			['200', 'OK', 'here it is', '📄', colors.good],
			['404', 'Not found', 'it is not here', '🔍', '#B4570B'],
			['500', 'Server error', 'back office problem', '🛠️', colors.bad],
		];
		body = (
			<>
				{body}
				<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}><path d="M520 250 H1370" stroke="#B9B2A3" strokeWidth={10} strokeDasharray="4 24" strokeLinecap="round" /></svg>
				<At x={lerp(1330, 730, p)} y={150} z={24} o={f > h ? 1 : 0}><div style={{fontSize: 110, lineHeight: 1}}>📄</div></At>
				<Envelope x={lerp(1330, 730, p)} y={262} w={390} s={f > h ? pop(f, fps, h) : 0} />
				{f > t[0] - 4 ? <div style={{position: 'absolute', left: 730, top: 262, transform: `translate(-50%,-50%) rotate(-7deg) scale(${1 + 1.2 * (1 - ease(f, t[0] - 4, t[0] + 6))})`, opacity: ease(f, t[0] - 4, t[0] + 2), border: `8px solid ${colors.good}`, borderRadius: 16, color: colors.good, background: 'rgba(255,255,255,0.92)', fontSize: 72, fontWeight: 800, padding: '0 24px', whiteSpace: 'nowrap', zIndex: 30, lineHeight: 1.25}}>200 OK</div> : null}
				{C.map(([n, a, b, e, c], i) => (
					<Abs key={n} x={i * 577} y={430} w={546} s={at(t[i])} z={12}>
						<div style={{background: 'white', border: `7px solid ${c}`, borderRadius: 28, height: 200, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px'}}>
							<span style={{fontSize: 96}}>{e}</span>
							<div style={{whiteSpace: 'nowrap'}}>
								<div style={{fontFamily: mono, fontSize: 78, fontWeight: 800, color: c, lineHeight: 1}}>{n}</div>
								<div style={{fontSize: 46, fontWeight: 800, lineHeight: 1.15}}>{a}</div>
								<div style={{fontSize: 38, fontWeight: 600, color: colors.muted, lineHeight: 1.15}}>{b}</div>
							</div>
						</div>
					</Abs>
				))}
			</>
		);
	}
	if (beat === 4) {
		const draw = cue('draws the page');
		const says = cue('The file says');
		const ask = cue('So the browser');
		const fill = cue('and the page fills');
		const mid = ask + (fill - ask) * 0.45;
		const css = ask + (fill - ask) * 0.7;
		const stage = f < css ? 0 : f < fill + 8 ? 1 : 2;
		const trip = (y: number, a: number, b: number, file: string, icon: string) => {
			const back = ease(f, lerp(a, b, 0.5), b);
			return (
				<React.Fragment key={file}>
					<Arrow x1={960} y1={y} x2={1385} y2={y} p={ease(f, a, lerp(a, b, 0.5))} />
					<div style={{position: 'absolute', left: 960, width: 425, top: y - 80, textAlign: 'center', fontFamily: mono, fontSize: 46, fontWeight: 800, color: topic.accent, opacity: ease(f, a, a + 8), whiteSpace: 'nowrap'}}>GET /{file}</div>
					<Arrow x1={1385} y1={y + 70} x2={960} y2={y + 70} p={back} color={colors.good} />
					<At x={lerp(1370, 900, back)} y={y + 70} z={20} o={back > 0 && back < 0.99 ? 1 : 0}><div style={{fontSize: 90}}>{icon}</div></At>
				</React.Fragment>
			);
		};
		body = (
			<>
				<Web x={0} y={84} w={940} h={556} url={URL} size={42}>
					{f > draw ? (
						<div style={{opacity: ease(f, draw, draw + 10)}}><CoopSite w={934} h={470} stage={stage} css={690} /></div>
					) : (
						<At x={467} y={220} s={pop(f, fps, 8) * (1 + 0.06 * Math.sin(f / 5))}><div style={{textAlign: 'center', fontSize: 200, lineHeight: 1.1}}>📄<div style={{fontSize: 46, fontWeight: 800}}>reading the file…</div></div></At>
					)}
				</Web>
				<Server x={1430} y={200} w={240} f={f} name="server" />
				<Abs x={980} y={190} w={400} s={at(says)} o={1 - ease(f, ask - 10, ask)} z={22}>
					<div style={{background: '#FFF3C4', border: '6px solid #E0B93A', borderRadius: 34, fontSize: 46, fontWeight: 800, textAlign: 'center', padding: '18px 10px', lineHeight: 1.3}}>I also need<br /><span style={{fontFamily: mono}}>🎨 style.css</span><br /><span style={{fontFamily: mono}}>🌽 maize.jpg</span></div>
				</Abs>
				{trip(210, ask, css, 'style.css', '🎨')}
				{trip(440, mid, fill + 8, 'maize.jpg', '🌽')}
			</>
		);
	}
	return (
		<Stage>
			<StepRail on={beat} f={f} />
			{body}
		</Stage>
	);
};

/* ---------------- the hand ---------------- */

/** Fingertips in the hand's own 460 x 480 box: thumb to little finger. */
export const TIPS: [number, number][] = [[62, 250], [150, 104], [228, 62], [306, 90], [384, 158]];
export const Hand: React.FC<{h?: number; s: number[]}> = ({h = 480, s}) => {
	const topic = useTopic();
	const skin = '#9A6240';
	const roots = [[178, 400], [168, 300], [228, 290], [290, 296], [342, 320]];
	return (
		<svg width={(h * 460) / 480} height={h} viewBox="0 0 460 480" style={{overflow: 'visible'}}>
			<path d="M160 290 Q250 250 350 296 Q372 380 340 440 L336 490 H190 L186 446 Q130 400 160 290 Z" fill={skin} stroke={skin} strokeWidth={26} strokeLinejoin="round" />
			{TIPS.map(([x, y], i) => <line key={i} x1={roots[i][0]} y1={roots[i][1]} x2={x} y2={y} stroke={skin} strokeWidth={i === 0 ? 68 : 62} strokeLinecap="round" />)}
			<path d="M200 380 Q260 350 330 384 M206 420 Q250 400 300 424" stroke="#7D4C2F" strokeWidth={6} fill="none" strokeLinecap="round" />
			{TIPS.map(([x, y], i) =>
				s[i] > 0.01 ? (
					<g key={i} transform={`translate(${x} ${y}) scale(${s[i]})`}>
						<circle r={35} fill={topic.accent} stroke="white" strokeWidth={5} />
						<text y={16} textAnchor="middle" fontSize={46} fontWeight={800} fill="white">{i + 1}</text>
					</g>
				) : null,
			)}
		</svg>
	);
};

const CountHand: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const loop = (f - 40) % 190;
	return (
		<div style={{position: 'relative', width: 1000, height: 300, display: 'flex', alignItems: 'center', gap: 60}}>
			<Hand h={300} s={[0, 1, 2, 3, 4].map((i) => (f > 40 && loop > i * 24 ? pop(loop, fps, i * 24) : 0))} />
			<div style={{fontSize: 58, fontWeight: 800, lineHeight: 1.3}}>
				{[0, 1, 2, 3, 4].map((i) => <span key={i} style={{opacity: f > 40 && loop > i * 24 ? 1 : 0.25}}>{i + 1}&nbsp;? &nbsp;</span>)}
			</div>
		</div>
	);
};

const HandAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lesson, '8-01/HandAnswer', beat, beats);
	const t = ['D N S', 'Connect', 'Request', 'Response', 'Draw'].map((w) => cue(w));
	const s = t.map((x) => (f > x ? pop(f, fps, x) : 0));
	const H = 440;
	const k = H / 480;
	const X0 = 850 - 230 * k;
	const Y0 = 210;
	const E = ['📞', '🚪', '🙋🏾', '📬', '🖌️'];
	return (
		<Stage>
			<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}>
				{TIPS.map(([x, y], i) => {
					const p = ease(f, t[i], t[i] + 10);
					const x1 = X0 + x * k;
					const y1 = Y0 + y * k;
					return p > 0 ? <line key={i} x1={x1} y1={y1} x2={lerp(x1, 170 + i * 340, p)} y2={lerp(y1, 150, p)} stroke={topic.accent} strokeWidth={7} strokeDasharray="3 16" strokeLinecap="round" /> : null;
				})}
			</svg>
			<Abs x={X0} y={Y0}><Hand h={H} s={s} /></Abs>
			{STEPS.map((n, i) => (
				<At key={n} x={170 + i * 340} y={80} s={s[i]}>
					<div style={{width: 316, height: 150, boxSizing: 'border-box', background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 28, textAlign: 'center'}}>
						<div style={{fontSize: 66, lineHeight: 1.15}}>{E[i]}</div>
						<div style={{fontSize: 48, fontWeight: 800, lineHeight: 1.1}}><span style={{color: topic.accent}}>{i + 1}</span> {n}</div>
					</div>
				</At>
			))}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {MagicPage, PageIsFiles, FiveSteps, CountHand, HandAnswer};
