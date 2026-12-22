import React from 'react';
import {interpolate, interpolateColors, useVideoConfig} from 'remotion';
import {colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Abs, Arrow, BLUE, Phone, Tag, clamp, cueClock, ease, hookCue, lerp, typed} from './6-01';
import {Cross, EnterKey, Term} from './2-08';
import type {TermItem} from './2-08';
import {Keycap, tap} from './1-05';
import {DnsBook, Envelope, Server, Stage, quizReveal} from './7-05';
import {Building, Door} from './7-06';
import {At} from './5-01';
import {Laptop, Shop, Web} from './5-04';
import {CoopSite, Flag} from './8-01';
import {NoticeBoard, OrderBook} from './8-07';
import lesson from '../../lessons/8-08.json';

/* ================================================================== */
/* 8-08 Putting it online. Exports for later lessons:                   */
/*  <Signboard> name board on two posts (a domain)                      */
/*  <Plot>      piece of land with pegs; children stand on it (hosting) */
/* ================================================================== */

const DOMAIN = 'tumainicoop.example';

export const Signboard: React.FC<{w: number; text: string; size?: number; code?: boolean; h?: number}> = ({w, text, size = 48, code = true, h = 250}) => (
	<div style={{position: 'relative', width: w, height: h}}>
		{[0.18, 0.76].map((p) => <div key={p} style={{position: 'absolute', left: w * p, top: 60, width: 26, bottom: 0, background: '#7C4A26', borderRadius: 4}} />)}
		<div style={{position: 'absolute', left: 0, top: 0, width: w, height: h * 0.56, boxSizing: 'border-box', background: '#2e7d32', border: '9px solid #F9A825', borderRadius: 20, color: 'white', fontFamily: code ? mono : undefined, fontSize: size, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap'}}>{text}</div>
	</div>
);

export const Plot: React.FC<{w: number; h: number; glow?: number; children?: React.ReactNode}> = ({w, h, glow = 0, children}) => (
	<div style={{position: 'relative', width: w, height: h}}>
		<svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
			<path d={`M${w * 0.1},${h - 90} H${w * 0.9} L${w},${h - 6} H0 Z`} fill="#A9CB84" stroke={glow > 0.05 ? '#F2C230' : '#7FA35A'} strokeWidth={6 + 8 * glow} strokeLinejoin="round" />
			{[[0.1, -90], [0.9, -90], [1, -6], [0, -6]].map(([x, y], i) => <rect key={i} x={w * x - 8} y={h + y - 38} width={16} height={46} rx={4} fill="#7C4A26" />)}
		</svg>
		{children}
	</div>
);

/* ---------------- hook ---------------- */

const PlotAndSign: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lesson, beats[0].dur);
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const pl = cue('A plot');
	const st = cue('where the shop');
	const nm = cue('and a name');
	const ppl = cue('so people');
	const web = cue('A website');
	const rise = ease(f, st, st + 26);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<Abs x={10} y={0}><Plot w={740} h={440} glow={interpolate(f, [pl, pl + 8, st + 20, st + 30], [0, 1, 1, 0], clamp)} /></Abs>
			<div style={{position: 'absolute', left: 90, top: 30, width: 330, height: 350, overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: 10, top: (1 - rise) * 350}}><Shop w={310} open={ease(f, ppl, ppl + 16)} /></div>
			</div>
			<Abs x={430} y={120} s={at(nm)} origin="50% 100%"><Signboard w={310} h={270} text="Tumaini Co-op" size={42} code={false} /></Abs>
			{['👩🏾', '👨🏿', '👵🏾'].map((p, i) => <At key={p} x={lerp(800, 320 + i * 100, ease(f, ppl + i * 6, ppl + 26 + i * 6))} y={400} o={ease(f, ppl + i * 6, ppl + 10 + i * 6)} z={6}><div style={{fontSize: 92, lineHeight: 1}}>{p}</div></At>)}
			<At x={260} y={90} s={at(web)} z={9}><div style={{fontSize: 130, lineHeight: 1}}>🌐</div></At>
		</div>
	);
};

/* ---------------- the laptop as a server ---------------- */

const PS = 'PS C:\\Users\\Amina\\Documents\\farm-site> ';
const CMD = 'python -m http.server 8000';

/** Beats 0 to 2 share one clock: explain, type the command, open the page. */
const LaptopStart: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const f = beatFrame + beats[beat].from - beats[0].from;
	const cue = (b: number, phrase: string) => cueClock(lesson, '8-08/LaptopTest', b, beats)(phrase) + beats[b].from - beats[0].from;
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const waits = cue(0, 'that waits');
	const gives = cue(0, 'and hands out');
	const fo = cue(1, 'In the farm');
	const a = cue(1, 'python');
	const m = cue(1, 'minus M');
	const h = cue(1, 'H T T P dot');
	const n = cue(1, 'eight thousand');
	const op = cue(2, 'Open localhost');
	const lo = cue(2, 'Localhost means');
	const ent = op - 8;
	const cmd = (g: number) => (g < a ? '' : g < m ? typed(g, a, 14, 'python ') : g < h ? 'python ' + typed(g, m, 8, '-m ') : g < n ? 'python -m ' + typed(g, h, 22, 'http.server ') : 'python -m http.server ' + typed(g, n, 10, '8000'));
	const items: TermItem[] = [{p: PS, cmd: CMD, at: a, typed: cmd, enterAt: ent, out: [{t: 'Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...'}]}];
	const demo = ease(f, waits + 10, waits + 24) * (1 - ease(f, fo - 4, fo + 8));
	const open = Math.max(demo, ease(f, ent + 8, ent + 24));
	const file = ease(f, gives, gives + 30);
	const URL = 'http://localhost:8000';
	return (
		<Stage>
			<Term w={1700} h={200} items={items} f={f} fs={43} lines={2} />
			<EnterKey items={items} f={f} x={1490} y={122} />
			<Building x={30} y={226} w={430} h={404} roof={84} size={48} title="your laptop 💻" s={pop(f, fps, 6)}>
				<Door x={115} y={96} w={200} h={210} n="8000" size={56} icon="📄" open={open} glow={open > 0.3 ? 1 : 0} />
			</Building>
			{f < fo ? (
				<>
					<Tag x={900} y={300} text="server = a program that waits" size={48} s={at(waits)} />
					<At x={820} y={300} s={at(waits)}><div style={{fontSize: 110, lineHeight: 1}}>⚙️</div></At>
					{f > gives ? <At x={lerp(260, 1150, file)} y={510 - 50 * Math.sin(Math.PI * file)} z={20}><div style={{fontSize: 130, lineHeight: 1}}>📄</div></At> : null}
					<At x={1380} y={500} s={at(gives + 6)}><div style={{fontSize: 170, lineHeight: 1}}>🙋🏾</div></At>
				</>
			) : null}
			{f > fo && f < op + 6 ? (
				<Abs x={580} y={240} w={1100} s={pop(f, fps, fo)} o={1 - ease(f, op - 6, op + 6)}>
					<div style={{width: 320, height: 60, background: '#E3A93B', borderRadius: '18px 18px 0 0', color: colors.ink, fontSize: 42, fontWeight: 800, textAlign: 'center', lineHeight: '58px'}}>📁 farm-site</div>
					<div style={{background: '#F6C65B', borderRadius: '0 24px 24px 24px', height: 300, display: 'flex', alignItems: 'center', justifyContent: 'space-evenly'}}>
						{[['📝', 'index.html'], ['🎨', 'style.css'], ['⚡', 'script.js'], ['🖼️', 'images']].map(([e, t], i) => (
							<div key={t} style={{width: 246, height: 220, background: 'white', borderRadius: 18, textAlign: 'center', transform: `scale(${at(fo + 8 + i * 5)})`}}>
								<div style={{fontSize: 110, lineHeight: 1.3}}>{e}</div>
								<div style={{fontFamily: mono, fontSize: 40, fontWeight: 800}}>{t}</div>
							</div>
						))}
					</div>
				</Abs>
			) : null}
			{f > op ? (
				<>
					<Web x={560} y={226} w={1130} h={404} url={typed(f, op + 4, 26, URL)} caret={f < op + 40} f={f} size={46} s={0.8 + 0.2 * pop(f, fps, op)}>
						{f > op + 40 ? <div style={{opacity: ease(f, op + 40, op + 50)}}><CoopSite w={1124} h={318} css={860} /></div> : null}
					</Web>
					<Tag x={1125} y={590} text="localhost = this same computer 💻" size={50} s={at(lo)} color={BLUE} mid />
				</>
			) : null}
		</Stage>
	);
};

const LaptopTest: Visual = (props) => (props.beat < 3 ? <LaptopStart {...props} /> : <LaptopAndPhone {...props} />);

const LaptopAndPhone: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lesson, '8-08/LaptopTest', beat, beats);
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const ip = cue("with the laptop's");
	const dr = cue('and the door number');
	const both = cue('The phone and the laptop');
	const stop = cue('Stop the server');
	const cc = cue('control C');
	const run = cue('a running server');
	const shut = ease(f, cc + 14, cc + 30);
	const down = tap(f, cc + 10, 10);
	const got = f > dr + 34;
	const ask = ease(f, dr + 6, dr + 22);
	const back = ease(f, dr + 24, dr + 36);
	const pulse = f > both ? 0.6 * (1 - ease(f, stop - 10, stop)) : 0;
	return (
		<Stage>
			<Abs x={0} y={20} style={{filter: pulse > 0.05 ? `drop-shadow(0 0 ${30 * pulse}px ${topic.accent})` : undefined}}>
				<Laptop w={740} h={440} bg="white">
					<div style={{height: 60, background: '#DCDFE3', padding: '8px 14px', boxSizing: 'border-box'}}><div style={{background: 'white', borderRadius: 22, height: 44, fontFamily: mono, fontSize: 34, fontWeight: 700, padding: '0 20px', lineHeight: '42px'}}>localhost:8000</div></div>
					<CoopSite w={581} h={316} css={640} />
				</Laptop>
			</Abs>
			<Tag x={370} y={500} text="laptop = server" size={44} mid />
			<Door x={870} y={60} w={210} h={230} n="8000" size={60} icon="📄" open={1 - shut} glow={shut > 0.4 ? 0 : 0.8} />
			<div style={{position: 'absolute', left: 1080, width: 210, top: 0, textAlign: 'center', fontSize: 38, fontWeight: 800, lineHeight: 1.15, opacity: ease(f, 10, 20)}}><span style={{fontSize: 74}}>📶</span><br />same Wi-Fi</div>
			<Arrow x1={1280} y1={215} x2={1110} y2={215} p={ask * (1 - shut)} />
			<Arrow x1={1110} y1={310} x2={1280} y2={310} p={back * (1 - shut)} color={colors.good} />
			<Phone x={1300} y={0} w={390} h={530} s={pop(f, fps, 6)} glow={pulse}>
				<div style={{margin: '6px 4px 10px', height: 58, borderRadius: 29, border: `3px solid ${BLUE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 25, fontWeight: 800, whiteSpace: 'nowrap'}}>
					{f > ip ? 'http://192.168.1.23' : ''}<span style={{color: '#B4570B'}}>{f > dr ? ':8000' : ''}</span>
				</div>
				{got ? <div style={{opacity: ease(f, dr + 34, dr + 44)}}>
					<div style={{background: '#2e7d32', color: 'white', fontSize: 32, fontWeight: 800, textAlign: 'center', padding: '12px 0', whiteSpace: 'nowrap'}}>Tumaini Farmers Co-op</div>
					<div style={{fontSize: 110, textAlign: 'center', lineHeight: 1.25}}>🌽</div>
					<div style={{fontSize: 36, fontWeight: 700, padding: '0 24px', lineHeight: 1.35}}>Maize <b style={{float: 'right', color: BLUE}}>50</b><br />Beans <b style={{float: 'right', color: BLUE}}>120</b></div>
					<div style={{fontSize: 34, padding: '2px 24px', color: colors.muted, fontStyle: 'italic'}}>example prices</div>
				</div> : null}
			</Phone>
			{f > ip && f < stop - 6 ? (
				<Flag x={960} y={590} s={at(ip)} size={70}><span style={{color: BLUE}}>192.168.1.23</span><span style={{color: '#B4570B', opacity: ease(f, dr, dr + 8)}}>:8000</span></Flag>
			) : null}
			{f > ip && f < stop - 6 ? <div style={{position: 'absolute', left: 1345, top: 565, fontSize: 40, fontWeight: 800, color: '#B4570B', opacity: ease(f, dr, dr + 8), whiteSpace: 'nowrap'}}>= laptop : door</div> : null}
			{f > stop - 6 ? (
				<div style={{position: 'absolute', left: 620, top: 510, display: 'flex', gap: 20, alignItems: 'center', fontSize: 64, fontWeight: 800, transform: `scale(${pop(f, fps, stop - 6)})`, transformOrigin: '20% 50%'}}>
					<Keycap label="Ctrl" size={120} w={190} down={down} glow={down > 0.4} style={{fontSize: 52}} /> + <Keycap label="C" size={120} down={down} glow={down > 0.4} style={{fontSize: 60}} />
				</div>
			) : null}
			<Tag x={1050} y={575} text="running server = open door" size={46} s={at(run)} color={colors.bad} />
			{shut > 0.6 ? <Tag x={975} y={420} text="closed ✓" size={46} s={at(cc + 26)} color={colors.good} mid /> : null}
		</Stage>
	);
};

/* ---------------- hosting is the plot ---------------- */

const Sky: React.FC<{w: number; h: number; night: number}> = ({w, h, night}) => (
	<div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: 26, overflow: 'hidden', background: interpolateColors(night, [0, 1], ['#CFE8F5', '#26315C'])}}>
		<div style={{position: 'absolute', left: 40, top: 20 + night * 260, fontSize: 110, lineHeight: 1, opacity: 1 - night}}>☀️</div>
		<div style={{position: 'absolute', left: 40, top: 280 - night * 260, fontSize: 110, lineHeight: 1, opacity: night}}>🌙</div>
		{[[230, 50], [420, 90], [610, 40], [780, 110]].map(([x, y]) => <div key={x} style={{position: 'absolute', left: x, top: y, width: 10, height: 10, borderRadius: 6, background: 'white', opacity: night}} />)}
	</div>
);

const HostingPlot: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lesson, '8-08/HostingPlot', beat, beats);
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const sl = cue('sleeps');
	const mv = cue('moves');
	const real = cue('A real site');
	const on = cue('that is always on');
	const con = cue('and always connected');
	const ans = cue('answering visitors');
	const plot = cue('That is the plot');
	const close = ease(f, sl + 8, sl + 26);
	const go = ease(f, mv, mv + 26);
	const cyc = f > ans ? 0.5 - 0.5 * Math.cos(((f - ans) / Math.max(30, plot - ans)) * Math.PI * 3) : 0;
	const PW = 900;
	return (
		<Stage>
			<Abs x={60 - go * 40} y={60} w={600} o={1 - 0.55 * ease(f, real, real + 14)}>
				<div style={{transform: `translate(${Math.sin(f / 3) * 10 * Math.sin(Math.PI * go)}px, ${-40 * Math.sin(Math.PI * go)}px) rotate(${-8 * Math.sin(Math.PI * go)}deg)`}}>
					<div style={{height: 366, transform: `scaleY(${1 - 0.93 * close})`, transformOrigin: '50% 100%'}}>
						<div style={{margin: '0 54px', height: 366, boxSizing: 'border-box', border: '13px solid #3B4246', borderRadius: '20px 20px 0 0', background: close > 0.1 ? '#59636A' : 'white', textAlign: 'center', fontSize: 220, lineHeight: '330px'}}>{f > sl - 14 ? '🥱' : '🙂'}</div>
					</div>
					<div style={{height: 36, borderRadius: '6px 6px 26px 26px', background: '#8B9398', borderTop: '5px solid #B9C0C4'}} />
				</div>
			</Abs>
			{f > sl + 20 && f < real + 200 ? [0, 1, 2].map((i) => {
				const p = ((f - sl + i * 22) % 66) / 66;
				return <div key={i} style={{position: 'absolute', left: 400 + p * 90, top: 330 - p * 190, fontSize: 50 + p * 46, fontWeight: 800, color: colors.muted, opacity: Math.sin(p * Math.PI)}}>z</div>;
			}) : null}
			<Tag x={350} y={540} text="closed = site is gone" size={46} s={at(sl + 26)} color={colors.bad} mid />
			<Abs x={780} y={0} w={PW} h={540} s={at(real)}>
				<Sky w={PW} h={520} night={cyc} />
				<div style={{position: 'absolute', left: 60, top: 70}}><Plot w={780} h={460} glow={ease(f, plot, plot + 10)} /></div>
				<Building x={270} y={120} w={360} h={350} roof={76} size={46} title="hosting"><div style={{position: 'absolute', left: 0, top: 0}}><Server x={85} y={96} w={190} f={f} /></div></Building>
				<At x={450} y={95} s={at(on)} z={12}><div style={{display: 'flex', alignItems: 'center', gap: 14, background: 'white', borderRadius: 30, padding: '4px 24px', fontSize: 40, fontWeight: 800, whiteSpace: 'nowrap', color: colors.good}}><span style={{width: 34, height: 34, borderRadius: 20, background: '#35C56A', boxShadow: '0 0 0 8px rgba(53,197,106,0.3)'}} />always on</div></At>
				<At x={760} y={250} s={at(con)} z={12}><div style={{textAlign: 'center', fontSize: 38, fontWeight: 800, background: 'white', borderRadius: 22, padding: '6px 16px', lineHeight: 1.15}}><span style={{fontSize: 70}}>📶</span><br />connected</div></At>
				{['👩🏾', '👨🏿', '👵🏾', '🧕🏾'].map((p, i) => {
					const period = 60;
					const u = f > ans ? (((f - ans) + i * 15) % period) / period : 0;
					const left = i % 2 === 0;
					return f > ans ? <At key={p} x={left ? lerp(20, 250, u) : lerp(880, 650, u)} y={440} z={14} o={Math.min(1, 3 * Math.sin(Math.PI * u))}><div style={{fontSize: 80, lineHeight: 1, whiteSpace: 'nowrap'}}>{p}</div></At> : null;
				})}
			</Abs>
			<Tag x={1230} y={590} text="HOSTING = the plot" size={56} s={at(plot)} mid />
		</Stage>
	);
};

/* ---------------- the domain is the name ---------------- */

const DomainName: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lesson, '8-08/DomainName', beat, beats);
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const yr = cue('usually one year');
	const reg = cue('from a company');
	const dns = cue('Then D N S');
	const host = cue('to your hosting');
	const pr = cue('Prices change');
	const own = cue("on the company's");
	const y2 = cue('and check the price');
	const lit = ease(f, dns + 10, dns + 22);
	return (
		<Stage>
			<Abs x={0} y={0} s={pop(f, fps, 4)} origin="50% 100%"><Signboard w={620} h={270} text={DOMAIN} size={52} /></Abs>
			<Abs x={670} y={0} w={230} s={at(yr)}>
				<div style={{background: 'white', border: '5px solid #C9C0B0', borderRadius: 20, overflow: 'hidden', textAlign: 'center'}}>
					<div style={{background: colors.bad, color: 'white', fontSize: 38, fontWeight: 800, lineHeight: 1.4}}>rent for</div>
					<div style={{fontSize: 110, fontWeight: 800, color: BLUE, lineHeight: 1.05}}>1</div>
					<div style={{fontSize: 46, fontWeight: 800, lineHeight: 1.2, paddingBottom: 6}}>year 🔁</div>
				</div>
			</Abs>
			<At x={1080} y={120} s={at(reg)}><div style={{textAlign: 'center', fontSize: 160, lineHeight: 1.1}}>🏢<div style={{fontSize: 46, fontWeight: 800}}>registrar</div></div></At>
			<Abs x={1290} y={0} s={at(host)}><Plot w={400} h={300} glow={ease(f, host, host + 10) * (1 - ease(f, pr, pr + 10))}><Server x={115} y={10} w={170} f={f} /></Plot></Abs>
			<At x={1490} y={320} s={at(host)}><div style={{fontSize: 40, fontWeight: 800, whiteSpace: 'nowrap'}}>your hosting</div></At>
			<DnsBook x={330} y={300} w={960} h={176} open={f > dns ? ease(f, dns, dns + 18) : 0.03} lit={lit} rows={[[DOMAIN, '203.0.113.10']]} litRow={0} size={40} s={f > dns - 6 ? pop(f, fps, dns - 6) : 0} />
			<Arrow x1={230} y1={285} x2={320} y2={390} p={ease(f, dns + 8, dns + 20)} />
			<Arrow x1={1300} y1={420} x2={1440} y2={350} p={ease(f, host, host + 12)} color={BLUE} />
			{f > pr ? (
				<Abs x={60} y={500} w={1580} s={pop(f, fps, pr)}>
					<div style={{background: '#FFF3C4', border: '6px solid #E0B93A', borderRadius: 28, height: 128, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', fontSize: 46, fontWeight: 800, whiteSpace: 'nowrap'}}>
						<span>💰 Prices change</span>
						<span style={{opacity: ease(f, own, own + 10), color: topic.accent}}>✓ company's own site</span>
						<span style={{opacity: ease(f, y2, y2 + 10), color: topic.accent}}>✓ year 2 price</span>
					</div>
				</Abs>
			) : null}
		</Stage>
	);
};

/* ---------------- static plot, dynamic plot ---------------- */

const TwoPlots: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lesson, '8-08/TwoPlots', beat, beats);
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const jf = cue('is just files');
	const ch = cue('so it is cheap');
	const fr = cue('and some services');
	const ru = cue('Read their');
	const dy = cue('A dynamic');
	const code = cue('that runs code');
	const db = cue('and keeps');
	const G = '#2E7D32';
	return (
		<Stage>
			<Abs x={0} y={0} s={pop(f, fps, 4)}>
				<Plot w={800} h={430} />
				<div style={{position: 'absolute', left: 230, top: 60}}>
					<NoticeBoard w={340} h={240}>
						<div style={{fontSize: 92, lineHeight: 1.1, textAlign: 'center', transform: `scale(${at(jf)})`}}>📝🎨<br />🌽</div>
					</NoticeBoard>
				</div>
				<div style={{position: 'absolute', left: 0, width: 800, top: 0, textAlign: 'center', fontSize: 50, fontWeight: 800}}>STATIC: just files</div>
			</Abs>
			<Tag x={400} y={480} text="cheap to host" size={48} s={at(ch)} color={G} mid />
			<Tag x={400} y={556} text="free services exist, like GitHub Pages" size={40} s={at(fr)} color={G} mid />
			<At x={400} y={616} s={at(ru)}><div style={{fontSize: 40, fontWeight: 800, whiteSpace: 'nowrap'}}>📖 Read their rules</div></At>
			<div style={{position: 'absolute', left: 848, top: 0, height: 630, borderLeft: '6px dashed #CFC7B8'}} />
			<Abs x={890} y={0} o={0.45 + 0.55 * ease(f, dy, dy + 10)}><Plot w={800} h={430} /><div style={{position: 'absolute', left: 0, width: 800, top: 0, textAlign: 'center', fontSize: 50, fontWeight: 800}}>DYNAMIC{f > dy ? ': a back office' : ''}</div></Abs>
			<Abs x={890} y={0} w={800} h={430} s={at(dy)}>
				<div style={{position: 'absolute', left: 60, top: 72}}><Shop w={310} open={1} name="shop" /></div>
				<div style={{position: 'absolute', left: 390, top: 150, width: 350, height: 240, background: '#EBDDF3', border: '8px solid #8C6430', boxSizing: 'border-box'}} />
				<At x={478} y={262} s={at(code)}><div style={{background: '#1E2420', color: '#8FE0B0', fontFamily: mono, fontWeight: 800, fontSize: 60, borderRadius: 16, padding: '10px 16px', whiteSpace: 'nowrap'}}>{'{ }'}</div></At>
				<At x={645} y={266} s={at(db)}><OrderBook w={160} lines={['1 …', '2 …', '3 …']} p={ease(f, db, db + 24)} size={36} /></At>
			</Abs>
			<Tag x={1290} y={480} text="a server that runs code" size={48} s={at(code)} mid />
			<Tag x={1290} y={562} text="+ a database" size={48} s={at(db)} color={BLUE} mid />
		</Stage>
	);
};

/* ---------------- the padlock ---------------- */

const PadlockName: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lesson, '8-08/PadlockName', beat, beats);
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const hs = cue('H T T P S');
	const pad = cue('The padlock');
	const seal = cue('the letters are');
	const nota = cue('It does not mean');
	const hon = cue('is honest');
	const chk = cue('Still check');
	const T = ease(f, seal, nota - 4);
	const late = f > chk;
	const END = beats[beat].dur - 30;
	const prog = interpolate(f, [chk + 10, Math.max(chk + 20, END)], [0, DOMAIN.length], clamp);
	const FAKE = 'tumainico p.example'.split('');
	const cell = 82;
	const X0 = (1700 - cell * DOMAIN.length) / 2 + 40;
	const row = (y: number, letters: string[], fake: boolean) => (
		<>
			<div style={{position: 'absolute', left: X0 - 92, top: y + 8, fontSize: 70, lineHeight: 1.2}}>🔒</div>
			{letters.map((c, i) => {
				const seen = prog > i;
				const bad = fake && c === ' ';
				return (
					<div key={i} style={{position: 'absolute', left: X0 + i * cell, top: y, width: cell - 8, height: 100, boxSizing: 'border-box', borderRadius: 12, border: `5px solid ${!seen ? '#C9C0B0' : bad ? colors.bad : colors.good}`, background: !seen ? 'white' : bad ? '#FFD9D3' : '#E3F3EA', fontFamily: mono, fontSize: 68, fontWeight: 800, textAlign: 'center', lineHeight: '88px', transform: `scale(${1 + 0.22 * Math.max(0, 1 - Math.abs(prog - i - 0.5))})`}}>{bad && seen ? '✗' : c}</div>
				);
			})}
		</>
	);
	return (
		<Stage>
			<Abs x={150} y={0} w={1400} s={0.9 + 0.1 * pop(f, fps, 2)}>
				<div style={{height: 120, background: '#DCDFE3', borderRadius: 26, padding: 16, boxSizing: 'border-box'}}>
					<div style={{height: 88, background: 'white', borderRadius: 46, display: 'flex', alignItems: 'center', gap: 20, padding: '0 34px', fontFamily: mono, fontSize: 58, fontWeight: 800, whiteSpace: 'nowrap'}}>
						<span style={{fontSize: 62, transform: `scale(${f > pad ? 1 + 0.3 * Math.sin(Math.PI * ease(f, pad, pad + 24)) : 1})`}}>🔒</span>
						<span><span style={{color: f > hs ? colors.good : colors.muted}}>https://</span><span style={{background: late ? '#FFE08A' : undefined, borderRadius: 10}}>{DOMAIN}</span></span>
					</div>
				</div>
			</Abs>
			{!late ? (
				<>
					<At x={150} y={290} s={at(8)}><div style={{fontSize: 190, lineHeight: 1}}>📱</div></At>
					<Server x={1430} y={190} w={220} f={f} s={at(12)} />
					<div style={{position: 'absolute', left: 280, right: 300, top: 290, height: 12, borderRadius: 6, background: '#CFC7B8'}} />
					<Envelope x={lerp(420, 1270, T)} y={290} w={300} s={at(pad)} />
					<At x={lerp(420, 1270, T)} y={306} z={30} s={at(seal)}><div style={{fontSize: 88, lineHeight: 1}}>🔒</div></At>
					<Tag x={500} y={500} text="sealed on the way ✓" size={52} s={at(seal)} color={colors.good} mid />
					<At x={1200} y={500} s={at(nota)}><div style={{display: 'flex', alignItems: 'center', gap: 24, fontSize: 52, fontWeight: 800, color: colors.bad, whiteSpace: 'nowrap'}}><span style={{fontSize: 130, lineHeight: 1}}>🏪</span>honest shop?</div></At>
					{f > hon ? <Cross x={920} y={430} size={140} s={pop(f, fps, hon)} /> : null}
				</>
			) : (
				<div style={{opacity: ease(f, chk, chk + 10)}}>
					{row(190, DOMAIN.split(''), false)}
					<div style={{position: 'absolute', left: X0, top: 300, fontSize: 46, fontWeight: 800, color: colors.good}}>✓ the co-op: every letter is right</div>
					{row(420, FAKE, true)}
					<div style={{position: 'absolute', left: X0, top: 530, fontSize: 46, fontWeight: 800, color: colors.bad, opacity: ease(f, chk + 10 + (END - chk) * 0.52, chk + 20 + (END - chk) * 0.52)}}>✗ one letter is missing: another shop, with a padlock too!</div>
				</div>
			)}
		</Stage>
	);
};

/* ---------------- try, answer, quiz ---------------- */

const SignOrPlot: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const w = 1 + 0.1 * Math.sin(f / 8);
	const q = <div style={{fontSize: 110, fontWeight: 800, color: '#7A3E9D', transform: `scale(${w})`, lineHeight: 1}}>?</div>;
	return (
		<div style={{position: 'relative', width: 1010, height: 300}}>
			<Abs x={0} y={30} s={pop(f, fps, 20)}><Signboard w={400} h={230} text={DOMAIN} size={33} /></Abs>
			<At x={455} y={110} s={pop(f, fps, 60)}>{q}</At>
			<Abs x={530} y={0} s={pop(f, fps, 40)}><Plot w={360} h={290}><Server x={95} y={10} w={170} f={f} /></Plot></Abs>
			<At x={940} y={110} s={pop(f, fps, 60)}>{q}</At>
		</div>
	);
};

const SignPlotAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lesson, '8-08/SignPlotAnswer', beat, beats);
	const a = cue('is the domain');
	const b = cue('is the hosting');
	const on = cue('the computer');
	const drop = (t: number) => ({s: f > t ? pop(f, fps, t) : 0, y: 40 - 80 * (1 - ease(f, t, t + 12))});
	const lab = (x: number, t: number, big: string, small: string, c: string) => (
		<At x={x} y={drop(t).y + 30} s={drop(t).s}><div style={{background: c, color: 'white', borderRadius: 28, padding: '10px 50px', textAlign: 'center', fontSize: 70, fontWeight: 800, lineHeight: 1.15, whiteSpace: 'nowrap'}}>{big}<div style={{fontSize: 42}}>{small}</div></div></At>
	);
	return (
		<Stage>
			{lab(400, a, 'DOMAIN', 'the name', '#7A3E9D')}
			{lab(1260, b, 'HOSTING', 'the plot', BLUE)}
			<Abs x={60} y={230} s={pop(f, fps, 2)}><Signboard w={690} h={390} text={DOMAIN} size={58} /></Abs>
			<Abs x={910} y={190} s={pop(f, fps, 8)}><Plot w={700} h={440} glow={ease(f, b, b + 10)}><Server x={215} y={30} w={270} f={f} /></Plot></Abs>
			<Tag x={1260} y={545} text="always on" size={46} s={f > on ? pop(f, fps, on) : 0} color={colors.good} mid />
		</Stage>
	);
};

const QuizPrice: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const rv = quizReveal(lesson, beats[0].dur);
	const p = ease(f, rv + 24, rv + 50);
	const bar = (x: number, h: number, c: string, t: string) => (
		<>
			<div style={{position: 'absolute', left: x, bottom: 0, width: 300, height: lerp(110, h, p), background: c, borderRadius: '18px 18px 0 0', color: 'white', fontSize: 60, fontWeight: 800, textAlign: 'center', lineHeight: '100px'}}>{p > 0.5 ? '💰' : '?'}</div>
			<div style={{position: 'absolute', left: x + 320, bottom: 20, fontSize: 48, fontWeight: 800, lineHeight: 1.1}}>{t}</div>
		</>
	);
	return (
		<Stage h={240}>
			<Abs x={0} y={30} s={pop(f, fps, 14)}><Signboard w={460} h={210} text={DOMAIN} size={38} /></Abs>
			<div style={{position: 'absolute', left: 520, right: 0, bottom: 0, height: 6, background: colors.line}} />
			{bar(560, 100, BLUE, 'year 1')}
			{bar(1130, 225, '#B4570B', 'year 2')}
			<div style={{position: 'absolute', left: 1450, bottom: 76, fontSize: 40, fontWeight: 700, color: '#B4570B', opacity: p}}>often more</div>
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {PlotAndSign, LaptopTest, HostingPlot, DomainName, TwoPlots, PadlockName, SignOrPlot, SignPlotAnswer, QuizPrice};
