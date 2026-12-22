import React from 'react';
import {interpolate as rawInterpolate} from 'remotion';
import {colors, mono, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {DARK, Emo, G, GOLD, GREY, NetLaptop, Pill, Stage, Txt, along, popAt} from './7-01';
import type {Pt} from './7-01';
import {Abs, Arrow, BLUE, Phone, clamp, cueClock, ease, hookCue, lerp} from './6-01';
import {quizReveal} from './7-05';
import {Door} from './7-06';
import {EnterKey, Term, YELLOW} from './2-08';
import type {TermItem} from './2-08';
import {Keycap, tap} from './1-05';
import {CHROME, HtmlPage, SiteBrowser, measurePage} from './8-03';
import type {PageOpts} from './8-03';
import {COOP6_CSS, COOP6_HTML} from './8-09';
import {BOX, Folder, SteelBox, Verdict} from './9-01';
import lessonJson from '../../lessons/9-04.json';

/* ==================================================================== */
/* 9-04 Ports. Exports <PortGate>: the laptop as a fenced compound, a     */
/* gate counter (laptop port) and a box with a door (container port).    */
/*   <PortGate y counter="8080" door="80" open arrow dot f />             */
/*   open 0 = no -p: the gate is shut with a lock, no counter.            */
/*   arrow 0..1 draws counter -> door; dot 0..1 a visitor rides along.    */
/*   gx = left edge of the counter, bx = left edge of the box, bw = its w */
/* The picture is 430 tall from y; ground is at y + 420.                 */
/* ==================================================================== */

/** interpolate that never fails when two events land on the same frame (voices of other lengths). */
const interpolate = (f: number, xs: number[], ys: number[], o: typeof clamp) => rawInterpolate(f, xs.reduce<number[]>((a, x) => [...a, a.length ? Math.max(x, a[a.length - 1] + 0.01) : x], []), ys, o);

const COL = '#B4570B'; // container numbers; laptop numbers are BLUE

export const PortGate: React.FC<{
	f: number;
	y?: number;
	gx?: number;
	bx?: number;
	bw?: number;
	counter?: string;
	door?: string;
	name?: string;
	title?: string;
	open?: number;
	arrow?: number;
	dot?: number;
	boxS?: number;
	doorOpen?: number;
	glowL?: number;
	glowC?: number;
	labels?: number;
	stage?: number;
	children?: React.ReactNode;
}> = ({f, y = 0, gx = 560, bx = 1130, bw = 470, counter = '8080', door = '80', name, title = 'the laptop', open = 0, arrow = 0, dot = 0, boxS = 1, doorOpen = 1, glowL = 0, glowC = 0, labels = 0, stage = 1700, children}) => {
	const right = bx + bw + 60;
	const wall = gx + 85;
	const pts: Pt[] = [[gx + 185, 338], [bx + 8, 338]];
	const [dx, dy] = along([[gx - 60, 338], [bx + 70, 338]], dot);
	return (
		<Abs x={0} y={y} w={stage} h={430}>
			<Stage w={stage} h={430}>
				<path d={`M0 422 H${stage}`} stroke="#D8C49C" strokeWidth={12} strokeLinecap="round" />
				<rect x={wall} y={40} width={right - wall} height={380} fill="#EAF3E4" />
				{/* fence at the back */}
				{Array.from({length: Math.floor((right - wall) / 42)}).map((_, i) => <path key={i} d={`M${wall + 14 + i * 42} 92 V54 l11 -14 l11 14 V92 Z`} fill="#C9A66B" stroke="#8C6A38" strokeWidth={3} />)}
				<rect x={wall} y={66} width={right - wall} height={11} fill="#A9834A" />
				<rect x={right - 14} y={40} width={20} height={380} fill="#A9834A" />
				{/* front wall with the gate in it */}
				<rect x={wall - 22} y={40} width={44} height={380} fill="#B98A5A" stroke="#8C6A38" strokeWidth={4} />
				{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${wall - 20} ${90 + i * 48} h40`} stroke="#8C6A38" strokeWidth={4} />)}
				<Pill x={(wall + bx) / 2 + 14} y={118} size={40} bg="white" ink={colors.ink} border={DARK}>💻 {title}</Pill>
				<SteelBox x={bx + bw / 2} y={420 - 127} w={bw} h={250} s={boxS} light="run" f={f} color={BOX.orange} />
				{name ? <G x={bx + bw / 2 + 74} y={300} s={boxS}><rect x={-name.length * 13 - 16} y={-34} width={name.length * 26 + 32} height={68} rx={10} fill="white" stroke={DARK} strokeWidth={4} /><text textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={46} fontWeight={800} fill={colors.ink}>{name}</text></G> : null}
			</Stage>
			<Door x={bx + 24} y={204} w={132} h={144} n={door} size={52} icon="🌐" open={doorOpen} glow={glowC} s={boxS} />
			{boxS > 0.98 ? <div style={{position: 'absolute', left: bx + 24, top: 204, width: 132, height: 68, boxSizing: 'border-box', textAlign: 'center', fontFamily: mono, fontSize: 52, fontWeight: 800, lineHeight: '60px', color: glowC > 0.5 ? 'white' : COL, background: glowC > 0.5 ? COL : 'white', border: `4px solid ${COL}`, borderRadius: 14, zIndex: 7}}>{door}</div> : null}
			{open < 0.5 ? (
				<Abs x={gx} y={262} w={170} h={160} s={1} z={6}>
					<div style={{position: 'absolute', inset: 0, background: '#8C5E33', border: '8px solid #5F3D1E', borderRadius: '12px 12px 0 0', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 84}}>🔒</div>
				</Abs>
			) : (
				<Door x={gx} y={204} w={170} h={144} n={counter} size={52} icon="🧑🏾‍💼" open={ease(open, 0.5, 1)} glow={glowL} s={0.8 + 0.2 * open} />
			)}
			<Arrow x1={pts[0][0]} y1={338} x2={pts[1][0]} y2={338} p={arrow} color={BLUE} w={14} />
			{dot > 0 && dot < 1 ? <div style={{position: 'absolute', left: dx - 26, top: dy - 26, width: 52, height: 52, borderRadius: 26, background: GOLD, border: `6px solid ${DARK}`, boxSizing: 'border-box', zIndex: 20}} /> : null}
			{labels > 0.01 ? (
				<Stage w={stage} h={430}>
					<Pill x={gx + 85} y={166} size={42} s={Math.min(1, labels)} bg={BLUE}>LAPTOP</Pill>
					<Pill x={bx + 120} y={176} size={42} s={Math.min(1, Math.max(0, labels - 1))} bg={COL}>CONTAINER</Pill>
				</Stage>
			) : null}
			{children}
		</Abs>
	);
};

/* ---------------- hook ---------------- */

const Compound: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const door = cue('its own door');
	const vis = cue('But a visitor');
	const no = cue('cannot reach');
	const un = cue('unless the gate');
	const lead = cue('that leads');
	const o = ease(f, un, un + 16);
	const fence = (x: number, n: number) => Array.from({length: n}).map((_, i) => <path key={`${x}${i}`} d={`M${x + i * 36} 440 V268 l13 -17 l13 17 V440 Z`} fill="#C9A66B" stroke="#8C6A38" strokeWidth={3} />);
	const step = f < no ? Math.abs(Math.sin(f / 5)) * 6 : 0;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<Stage w={760} h={460}>
				<path d="M0 444 H760" stroke="#D8C49C" strokeWidth={12} strokeLinecap="round" />
				<G x={560} y={0} s={1}>
					<path d="M-170 120 L-120 30 H150 L190 120 Z" fill="#A5552F" stroke={DARK} strokeWidth={5} />
					<rect x={-150} y={120} width={320} height={320} fill="#F0D9AE" stroke={DARK} strokeWidth={5} />
					<rect x={60} y={170} width={76} height={76} fill="#A9CBE6" stroke={DARK} strokeWidth={5} />
					<text x={10} y={80} textAnchor="middle" dominantBaseline="central" fontSize={46} fontWeight={800} fill="white">the flat</text>
				</G>
				{fence(366, 1)}
				{fence(620, 4)}
				<rect x={352} y={300} width={420} height={0} />
			</Stage>
			<Door x={450} y={188} w={130} h={164} n="80" size={48} icon="🙋🏾" open={ease(f, door, door + 14)} glow={ease(f, door, door + 6) * (1 - ease(f, vis - 6, vis))} />
			{o < 0.5 ? (
				<div style={{position: 'absolute', left: 214, top: 262, width: 140, height: 178, background: '#8C5E33', border: '8px solid #5F3D1E', boxSizing: 'border-box', borderRadius: '10px 10px 0 0', fontSize: 74, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>🔒</div>
			) : <Door x={206} y={196} w={150} h={156} n="8080" size={48} icon="🧑🏾‍💼" open={ease(f, un + 8, un + 22)} glow={1 - ease(f, lead, lead + 6)} />}
			<div style={{position: 'absolute', left: lerp(-130, 40, ease(f, vis - 6, no)), top: 270 - step, fontSize: 150, lineHeight: 1.15, opacity: ease(f, vis - 6, vis + 6)}}>🚶🏾‍♀️</div>
			<Stage w={760} h={460}><Verdict x={110} y={226} ok={o > 0.5} s={f > un ? popAt(f, lead + 10) : popAt(f, no)} r={42} /></Stage>
			<Arrow x1={366} y1={400} x2={446} y2={400} p={ease(f, lead, lead + 14)} color={BLUE} w={13} />
		</div>
	);
};

/* ---------------- main story ---------------- */

const A = 'docker run -d --name farmweb ';
const PORT = '-p 8080:80 ';
const IMG = 'nginx:alpine';
const FS = 54;

const BrowserIcon: React.FC<{x: number; y: number; s?: number; bad?: number; f: number}> = ({x, y, s = 1, bad = 0, f}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s}>
			<rect x={-120} y={-85} width={240} height={170} rx={16} fill="white" stroke={DARK} strokeWidth={8} />
			<path d="M-120 -44 H120" stroke={DARK} strokeWidth={6} />
			{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 24} cy={-64} r={7} fill={GREY} />)}
			<text y={20} textAnchor="middle" dominantBaseline="central" fontSize={76}>🌐</text>
			<text y={118} textAnchor="middle" dominantBaseline="central" fontSize={42} fontWeight={800} fill={colors.ink}>browser</text>
			{bad > 0 ? <Verdict x={104} y={-78} ok={false} s={bad} r={44} /> : <circle cx={0} cy={0} r={1} fill={topic.accent} opacity={0.01 * Math.sin(f)} />}
		</G>
	);
};

const GateStory: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-04/GateStory', beat, beats);
	const TY = 200;
	if (beat === 0) {
		const runs = cue('It runs');
		const own = cue('at its own door');
		const but = cue('But the browser');
		const no = cue('cannot reach');
		const shut = cue('The gate is closed');
		const cmd = 'docker run -d --name closedshop nginx:alpine';
		const e = runs - 8;
		const items: TermItem[] = [{p: '$ ', cmd, at: 4, cpf: Math.max(0.6, (e - 16) / cmd.length), enterAt: e}];
		const run = ease(f, but, no);
		const back = Math.sin(Math.min(1, Math.max(0, (f - no) / 26)) * Math.PI * 3) * 14 * (f < no + 26 ? 1 : 0);
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<Term w={1700} h={150} items={items} f={f} fs={FS} lines={1} />
				<PortGate f={f} y={TY} boxS={popAt(f, runs)} name="closedshop" doorOpen={ease(f, own, own + 14)} glowC={ease(f, own, own + 6) * (1 - ease(f, but - 6, but))} />
				<Stage h={640}>
					<BrowserIcon x={lerp(180, 380, run) - back} y={TY + 270} s={popAt(f, but - 14)} bad={popAt(f, no + 4)} f={f} />
					<Pill x={300} y={TY + 40} size={48} s={popAt(f, shut)} bg={colors.bad}>gate closed</Pill>
				</Stage>
				<EnterKey items={items} f={f} x={1440} y={62} size={80} />
			</div>
		);
	}
	if (beat === 1) {
		const e = beats[1].dur - 26;
		const n = Math.floor(interpolate(f, [10, e - 14], [0, PORT.length], clamp));
		const h = (t: string) => <span style={{background: YELLOW, color: '#1E2420', borderRadius: 6}}>{t}</span>;
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<div style={{position: 'absolute', inset: 0}}>
					<Term w={1700} h={150} items={[]} f={f} fs={FS} lines={1}>
						<div style={{position: 'absolute', left: 28, top: 68, fontFamily: mono, fontSize: FS, lineHeight: 1.3, whiteSpace: 'pre', color: '#E8EDE9'}}>
							<span style={{color: '#7FD18B'}}>$ </span>{A}{n > 0 ? h(PORT.slice(0, Math.min(n, PORT.length - 1))) : null}{n > 0 ? ' ' : null}{IMG}
						</div>
					</Term>
				</div>
				<PortGate f={f} y={TY} name="farmweb" doorOpen={1} open={ease(f, e, e + 18)} glowL={ease(f, e, e + 10)} />
				<Stage h={640}><BrowserIcon x={280} y={TY + 270} f={f} /></Stage>
				<EnterKey items={[{p: '', cmd: '', at: 0, enterAt: e}]} f={f} x={1500} y={158} size={80} />
			</div>
		);
	}
	const b2 = beat === 2;
	const out = b2 ? cue('outside eight') : -99;
	const goes = b2 ? cue('goes to') : -99;
	const inn = b2 ? cue('inside eighty') : -99;
	const left = b2 ? cue('The left number') : 1e9;
	const right = b2 ? cue('The right number') : 1e9;
	const lap = b2 ? 1e9 : cue('laptop first');
	const con = b2 ? 1e9 : cue('container second');
	const wave = (a: number, b: number) => ease(f, a, a + 8) * (1 - ease(f, b - 6, b));
	const gl = b2 ? Math.max(wave(out, goes), wave(left, right)) : ease(f, lap, lap + 8);
	const gc = b2 ? Math.max(wave(inn, left), ease(f, right, right + 8)) : ease(f, con, con + 8);
	const num = (t: string, c: string, g: number, x: number, w: number) => <div style={{position: 'absolute', left: x, width: w, textAlign: 'center', top: 0, color: c, transform: `scale(${1 + 0.12 * g})`, background: g > 0.3 ? YELLOW : 'transparent', borderRadius: 20}}>{t}</div>;
	const CWD = 130 * 0.557;
	const X = 440;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: X, top: 0, width: 800, height: 170, fontFamily: mono, fontWeight: 800, fontSize: 130, lineHeight: 1.12, whiteSpace: 'pre'}}>
				<div style={{position: 'absolute', left: 0}}>-p</div>
				{num('8080', BLUE, gl, 3 * CWD - 10, 4 * CWD + 20)}
				<div style={{position: 'absolute', left: 7 * CWD}}>:</div>
				{num('80', COL, gc, 8 * CWD - 6, 2 * CWD + 20)}
			</div>
			<div style={{position: 'absolute', left: 0, width: X - 30, top: 34, textAlign: 'right', fontSize: 66, fontWeight: 800, color: BLUE, opacity: b2 ? ease(f, out, out + 8) : ease(f, lap, lap + 8)}}>{b2 ? 'outside' : 'laptop first'}</div>
			<div style={{position: 'absolute', left: X + 10 * CWD + 36, top: 34, fontSize: b2 ? 66 : 56, fontWeight: 800, color: COL, whiteSpace: 'nowrap', opacity: b2 ? ease(f, inn, inn + 8) : ease(f, con, con + 8)}}>{b2 ? 'inside' : 'container second'}</div>
			<PortGate f={f} y={TY} name="farmweb" open={1} doorOpen={1} arrow={b2 ? ease(f, goes, goes + 20) : 1} glowL={gl} glowC={gc} labels={b2 ? Math.min(1, popAt(f, left)) + Math.min(1, popAt(f, right)) : 2} dot={b2 ? 0 : ((f + 20) % 70) / 70} />
			<Stage h={640}><BrowserIcon x={280} y={TY + 270} f={f} /></Stage>
		</div>
	);
};

/* ---------------- the welcome page ---------------- */

const WELCOME: PageOpts = {
	html: '<body><h1>Welcome to nginx!</h1><p>If you see this page, the nginx web server is successfully installed and working. Further configuration is required.</p><p>For online documentation and support please refer to <a href="#">nginx.org</a>.<br>Commercial support is available at <a href="#">nginx.com</a>.</p><p><em>Thank you for using nginx.</em></p></body>',
	css: 'body { margin: 0 24px; font-family: Tahoma, Verdana, Arial, sans-serif; }',
	width: 460,
};

const OpenBrowser: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-04/OpenBrowser', 0, beats);
	const ty = cue('local host, colon');
	const me = cue('Local host means');
	const wel = cue('Welcome');
	const came = cue('The visitor');
	const url = 'http://localhost:8080';
	const u = url.slice(0, Math.floor(interpolate(f, [ty, me - 8], [0, url.length], clamp)));
	const go = ease(f, wel - 22, wel - 2);
	const again = ease(f, came, came + 44);
	const W = 830;
	const page = ease(f, wel, wel + 8);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${popAt(f + 4, 2)})`}}>
				<SiteBrowser w={W} h={600} url={u} tabs={[page > 0.5 ? 'Welcome to nginx!' : 'New tab']} urlGlow={ease(f, ty, ty + 8) * (1 - ease(f, me, me + 8))}>
					<div style={{opacity: page, height: '100%'}}><HtmlPage {...WELCOME} scale={(W - 6) / 460} height={600 - CHROME.TOP - 6} /></div>
				</SiteBrowser>
			</div>
			<PortGate f={f} y={170} gx={900} bx={1280} bw={360} open={1} arrow={1} dot={f < came ? go : again} glowL={ease(f, wel - 18, wel - 12) * (1 - ease(f, wel, wel + 8))} glowC={ease(f, wel - 4, wel + 4)} doorOpen={1} />
			<Stage h={640}>
				<Pill x={1290} y={62} size={48} s={popAt(f, me)} bg={BLUE}>localhost = this same laptop 💻</Pill>
				<Pill x={1290} y={146} size={42} s={popAt(f, came)} bg={colors.good}>through the gate ✓</Pill>
			</Stage>
		</div>
	);
};

/* ---------------- lend the folder ---------------- */

const farm = (price: string): string => COOP6_HTML.replace('<td>50</td>', `<td>${price}</td>`);
const FarmBrowser: React.FC<{w: number; h: number; pageW: number; html: string; o?: number; reload?: number; at?: string}> = ({w, h, pageW, html, o = 1, reload = 0, at}) => {
	const po: PageOpts = {html, css: COOP6_CSS, width: pageW};
	const sc = (w - 6) / pageW;
	const y = at ? Math.max(0, (measurePage(po, at)?.y ?? 0) - 10) : 0;
	return (
		<SiteBrowser w={w} h={h} url="http://localhost:8080" tabs={[o > 0.5 ? 'Tumaini Farmers Co-op' : 'New tab']} reload={reload}>
			<div style={{opacity: o, height: '100%'}}><HtmlPage {...po} scale={sc} height={h - CHROME.TOP - 6} scrollY={y} /></div>
		</SiteBrowser>
	);
};

const LendFolder: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '9-04/LendFolder', beat, beats);
	const rope = (x1: number, x2: number, y: number, p: number, flow: number) => {
		const d = `M${x1} ${y} Q${(x1 + x2) / 2} ${y + 60} ${lerp(x1, x2, p)} ${lerp(y, y, p)}`;
		return p > 0 ? <><path d={d} fill="none" stroke="#8C5E33" strokeWidth={13} strokeLinecap="round" />{flow > 0 ? <path d={d} fill="none" stroke={GOLD} strokeWidth={7} strokeDasharray="10 26" strokeDashoffset={-f * 3} strokeLinecap="round" opacity={flow} /> : null}</> : null;
	};
	if (beat === 0) {
		const lend = cue('We lend');
		const v = cue('with dash V');
		const show = cue('Engine x shows');
		const cmd = 'docker run -d --name farmweb -p 8080:80 \\\n>   -v "$(pwd)/farm-site":/usr/share/nginx/html:ro nginx:alpine';
		const cut = cmd.indexOf('-v');
		const e = show - 12;
		const items: TermItem[] = [
			{p: '$ ', cmd: 'docker rm -f farmweb', at: 2, cpf: 0.9, enterAt: 26, out: [{t: 'farmweb'}]},
			{p: '$ ', cmd, at: 34, enterAt: e, typed: (g) => cmd.slice(0, Math.floor(g < v - 16 ? interpolate(g, [36, Math.max(37, v - 16)], [0, cut], clamp) : interpolate(g, [v - 16, e - 6], [cut, cmd.length], clamp)))},
		];
		const p = ease(f, lend + 14, lend + 40);
		const on = f > e;
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<Term w={1700} h={286} items={items} f={f} fs={39} lines={5} />
				<Stage h={640}>
					{f > v ? <rect x={115} y={273} width={1325 * ease(f, v, show - 14)} height={7} rx={3} fill={GOLD} /> : null}
					<Folder x={lerp(-200, 170, ease(f, lend - 6, lend + 16))} y={440} s={1.4} name="farm-site" />
					<Txt x={170} y={574} size={38}>on the laptop</Txt>
					{rope(305, 530, 450, p, on ? 1 : 0)}
					<SteelBox x={780} y={450} w={480} h={230} s={popAt(f, 34)} open={ease(f, lend, lend + 20)} light={on ? 'run' : 'stop'} f={f} name="farmweb" size={44} color={BOX.orange}>
						<text y={-34} textAnchor="middle" dominantBaseline="central" fontSize={62} opacity={ease(p, 0.8, 1)}>📄 🎨 🖼️</text>
						<rect x={-215} y={14} width={430} height={12} rx={4} fill="#A5673B" />
						<text y={62} textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={35} fontWeight={800} fill={colors.ink}>/usr/share/nginx/html</text>
					</SteelBox>
					<path d="M1090 450 H1160 M1142 432 L1160 450 L1142 468" stroke={topic.accent} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, show, show + 8)} />
					<Txt x={780} y={608} size={36} o={ease(f, v + 6, v + 16)} color={colors.muted}>:ro = the box can read, not change</Txt>
				</Stage>
				<div style={{position: 'absolute', left: 1180, top: 292, transform: `scale(${popAt(f, show - 4)})`}}><FarmBrowser w={520} h={344} pageW={430} html={farm('50')} o={ease(f, show + 8, show + 16)} /></div>
				<EnterKey items={items.slice(1)} f={f} x={1480} y={60} size={76} />
			</div>
		);
	}
	const sv = cue('save');
	const rf = cue('refresh');
	const chg = cue('The change shows');
	const why = cue('because the box');
	const typedP = f < 16 ? '50' : f < 22 ? '5' : '55';
	const done = f > rf + 10;
	const saved = f > sv + 6;
	const line = (t: React.ReactNode, hot = 0) => <div style={{whiteSpace: 'pre', background: hot > 0.3 ? YELLOW : undefined, borderRadius: 8}}>{t}</div>;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Abs x={0} y={0} w={500} h={330}>
				<div style={{position: 'absolute', inset: 0, background: 'white', border: `5px solid ${DARK}`, borderRadius: 20, boxSizing: 'border-box', overflow: 'hidden'}}>
					<div style={{background: '#E7ECEF', fontSize: 38, fontWeight: 800, padding: '6px 22px'}}>📝 index.html {saved ? <span style={{color: colors.good}}>saved ✓</span> : f > 16 ? <span style={{color: colors.bad}}>●</span> : null}</div>
					<div style={{fontFamily: mono, fontSize: 46, lineHeight: 1.28, padding: '10px 22px'}}>
						{line('<tr>')}
						{line('  <td>Maize</td>')}
						{line(<>{'  <td>'}<span style={{color: BLUE, fontWeight: 800}}>{typedP}</span>{'</td>'}</>, 1 - ease(f, rf, rf + 10))}
						{line('</tr>')}
					</div>
				</div>
			</Abs>
			<Stage h={640}>
				<path d="M250 336 V400" stroke={GREY} strokeWidth={9} strokeDasharray="3 16" strokeLinecap="round" />
				<Folder x={250} y={480} s={1.35} name="farm-site" />
				{rope(380, 590, 480, 1, saved ? 1 : 0)}
				<SteelBox x={760} y={480} w={330} h={200} open={1} light="run" f={f} name="farmweb" size={42} color={BOX.orange}>
					<text y={-6} textAnchor="middle" dominantBaseline="central" fontSize={66}>📄 🎨 🖼️</text>
					<rect x={-150} y={44} width={300} height={12} rx={4} fill="#A5673B" />
				</SteelBox>
				<Txt x={760} y={628} size={38} o={ease(f, why, why + 10)}>reads straight from our folder</Txt>
				<Pill x={760} y={230} size={46} s={popAt(f, chg)} bg={colors.good}>changed at once ✓</Pill>
			</Stage>
			<Abs x={540} y={30} w={440} h={130} o={interpolate(f, [sv - 14, sv - 6, rf - 6, rf], [0, 1, 1, 0], clamp)}>
				<div style={{display: 'flex', gap: 16, alignItems: 'center', fontSize: 56, fontWeight: 800}}><Keycap label="Ctrl" size={104} w={160} down={tap(f, sv, 8)} glow={f > sv} style={{fontSize: 46}} /> + <Keycap label="S" size={104} down={tap(f, sv, 8)} glow={f > sv} /></div>
			</Abs>
			<div style={{position: 'absolute', left: 1020, top: 0}}><FarmBrowser w={680} h={620} pageW={400} html={farm(done ? '55' : '50')} reload={interpolate(f, [rf - 4, rf + 2, rf + 18, rf + 26], [0, 1, 1, 0], clamp)} at="#prices" /></div>
			<Pill2 x={760} y={95} o={interpolate(f, [rf, rf + 6, chg - 4, chg + 4], [0, 1, 1, 0], clamp)}>refresh ↻</Pill2>
		</div>
	);
};
const Pill2: React.FC<{x: number; y: number; o: number; children: React.ReactNode}> = ({x, y, o, children}) => (
	<div style={{position: 'absolute', left: 0, top: 0}}><Stage h={640}><Pill x={x} y={y} size={56} o={o} bg={BLUE}>{children}</Pill></Stage></div>
);

/* ---------------- the phone ---------------- */

const PhoneVisit: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-04/PhoneVisit', beat, beats);
	const b0 = beat === 0;
	const lh = b0 ? cue('local host') : -99;
	const self = b0 ? cue('the phone itself') : -99;
	const ad = b0 ? 1e9 : cue("the laptop's address");
	const ty = b0 ? 1e9 : cue('one nine two');
	const co = b0 ? 1e9 : cue('colon');
	const end = Math.max(b0 ? 0 : co + 26, beats[beat].dur - 50);
	const U1 = 'http://localhost:8080';
	const U2 = 'http://192.168.1.23:8080';
	const u = b0 ? U1.slice(0, Math.floor(interpolate(f, [lh - 14, self - 6], [0, U1.length], clamp))) : f < ty - 10 ? '' : f < co ? U2.slice(0, Math.floor(interpolate(f, [ty - 10, co - 4], [0, 19], clamp))) : U2.slice(0, Math.floor(interpolate(f, [co, end - 14], [19, U2.length], clamp)));
	const go = ease(f, end - 12, end + 6);
	const page = b0 ? 0 : ease(f, end + 6, end + 12);
	const po: PageOpts = {html: farm('55'), css: COOP6_CSS, width: 340};
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<PortGate f={f} y={200} gx={600} bx={1150} name="farmweb" title={b0 ? 'the laptop' : '192.168.1.23'} open={1} arrow={1} dot={go} glowL={b0 ? 0 : ease(f, co, co + 8)} glowC={page} />
			<Phone x={40} y={0} w={440} h={632} glow={b0 ? ease(f, self, self + 8) * (0.6 + 0.4 * Math.sin(f / 6)) : 0}>
				<div style={{margin: '6px 8px 10px', height: 60, borderRadius: 30, border: `4px solid ${BLUE}`, display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: mono, fontSize: 28, fontWeight: 800, whiteSpace: 'nowrap', background: 'white'}}>{u}</div>
				{b0 && f > self ? <div style={{textAlign: 'center', marginTop: 60}}><div style={{fontSize: 120, lineHeight: 1.2}}>📱❓</div><div style={{fontSize: 42, fontWeight: 800, color: colors.bad, lineHeight: 1.2, marginTop: 10}}>no website<br />in this phone</div></div> : null}
				{page > 0 ? <div style={{opacity: page}}><HtmlPage {...po} scale={414 / 340} height={500} /></div> : null}
			</Phone>
			<Stage h={640}>
				<Pill x={1160} y={54} size={48} s={popAt(f, b0 ? 8 : -99)} bg="white" ink={colors.ink} border={DARK}>📶 same Wi-Fi</Pill>
				{b0 ? <Pill x={1160} y={146} size={48} s={popAt(f, self)} bg={colors.bad}>localhost here = the phone 📱</Pill> : null}
				{!b0 ? (
					<G x={1160} y={150} s={popAt(f, ad)}>
						<foreignObject x={-560} y={-50} width={1120} height={100}>
							<div style={{textAlign: 'center', fontFamily: mono, fontSize: 66, fontWeight: 800, color: BLUE, lineHeight: '96px', whiteSpace: 'nowrap'}}><span style={{background: f < co ? YELLOW : undefined, borderRadius: 12}}>192.168.1.23</span><span style={{opacity: ease(f, co, co + 6), background: YELLOW, borderRadius: 12}}>:8080</span></div>
						</foreignObject>
					</G>
				) : null}
			</Stage>
		</div>
	);
};

/* ---------------- try, answer, quiz ---------------- */

const Slots: React.FC<{a: string; b: string; url: string; w?: number}> = ({a, b, url, w = 1000}) => {
	const slot = (t: string, wd: number, c: string) => <span style={{display: 'inline-block', width: wd, height: 104, lineHeight: '96px', textAlign: 'center', border: `5px ${t ? 'solid' : 'dashed'} ${c}`, borderRadius: 16, background: 'white', color: c, boxSizing: 'border-box', verticalAlign: 'middle'}}>{t || '?'}</span>;
	return (
		<div style={{width: w, fontFamily: mono, fontSize: 80, fontWeight: 800}}>
			<div style={{whiteSpace: 'pre', height: 120}}>-p {slot(a, 220, BLUE)} : {slot(b, 150, COL)}</div>
			<div style={{marginTop: 34, height: 96, boxSizing: 'border-box', border: `5px solid ${DARK}`, borderRadius: 48, background: 'white', display: 'flex', alignItems: 'center', padding: '0 30px', fontSize: 52, whiteSpace: 'nowrap'}}>🌐&nbsp;{url || <span style={{color: '#B9B2A3'}}>http://?</span>}</div>
		</div>
	);
};
const TryPort: Visual = () => <Slots a="" b="" url="" w={940} />;
const PortAnswer: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-04/PortAnswer', 0, beats);
	const a = cue('eight zero nine');
	const b = cue('eighty');
	const lap = cue('Laptop first');
	const con = cue('container second');
	const br = cue('In the browser');
	const lo = cue('local host');
	const U = 'http://localhost:8090';
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 0, top: 0, display: 'flex'}}><Slots a={f > a ? '8090' : ''} b={f > b ? '80' : ''} url="" w={660} /></div>
			<div style={{position: 'absolute', left: 0, top: 130, width: 680, height: 130, background: colors.bg}} />
			<Abs x={730} y={8} w={960} o={ease(f, br, br + 8)}>
				<div style={{height: 100, boxSizing: 'border-box', border: `5px solid ${DARK}`, borderRadius: 50, background: 'white', display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: mono, fontWeight: 800, fontSize: 58, whiteSpace: 'nowrap'}}>🌐&nbsp;{U.slice(0, Math.floor(interpolate(f, [lo - 8, lo + 50], [0, U.length], clamp)))}</div>
			</Abs>
			<PortGate f={f} y={200} name="farmweb" counter="8090" open={ease(f, a, a + 16)} arrow={ease(f, b, b + 16)} glowL={ease(f, a, a + 8) * (1 - ease(f, b - 6, b))} glowC={ease(f, b, b + 8) * (1 - ease(f, lap - 6, lap))} labels={Math.min(1, popAt(f, lap)) + Math.min(1, popAt(f, con))} dot={ease(f, lo + 52, lo + 84)} />
			<Stage h={640}><BrowserIcon x={280} y={470} s={popAt(f, br - 6)} f={f} /></Stage>
		</div>
	);
};
const QuizPort: Visual = ({beatFrame: f, beats}) => {
	const rv = quizReveal(lessonJson, beats[0].dur);
	const r = ease(f, rv, rv + 10);
	const pulse = r * (0.6 + 0.4 * Math.sin(f / 5));
	const CH = 150 * 0.557;
	const x = 850 - 5 * CH;
	const t = (s: string, at: number, c: string) => <text x={x + at * CH} y={118} dominantBaseline="central" fontFamily={mono} fontSize={150} fontWeight={800} fill={c} xmlSpace="preserve">{s}</text>;
	return (
		<Stage w={1700} h={240}>
			<rect x={x + 3 * CH - 14} y={38} width={4 * CH + 24} height={160} rx={24} fill={GOLD} opacity={0.7 * pulse} />
			{t('-p', 0, colors.ink)}{t('8080', 3, r > 0.5 ? BLUE : colors.ink)}{t(':', 7, colors.ink)}{t('80', 8, r > 0.5 ? COL : colors.ink)}
			<NetLaptop x={200} y={118} s={1.25} glow={pulse} />
			<SteelBox x={1490} y={126} s={1} light="run" f={f} />
			<path d={`M340 118 H${x + 3 * CH - 30}`} stroke={BLUE} strokeWidth={10} strokeDasharray="3 18" strokeLinecap="round" opacity={0} />
			<Emo x={0} y={0} s={0}>.</Emo>
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {Compound, GateStory, OpenBrowser, LendFolder, PhoneVisit, TryPort, PortAnswer, QuizPort};
