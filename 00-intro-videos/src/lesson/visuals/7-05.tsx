import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import type {Lesson} from '../types';
import {Abs, AppBar, Arrow, BLUE, Phone, Tag, Tap, clamp, cueClock, ease, hookCue, lerp, pushed, tryCountdown, typed} from './6-01';
import {EnterKey, OUT, Term} from './2-08';
import type {TermItem} from './2-08';
import lessonJson from '../../lessons/7-05.json';

/* ================================================================== */
/* 7-05 DNS. Exports a small internet kit used by 7-06 and 7-07:       */
/*  <Server> rack, <Envelope> packet with an address, <DnsBook>,        */
/*  <Bracket> curly side bracket, <Band> crossfading layer,            */
/*  quizReveal(lesson, dur): frame at which the quiz answer shows.     */
/* ================================================================== */

export const Stage: React.FC<{w?: number; h?: number; children?: React.ReactNode}> = ({w = 1700, h = 640, children}) => (
	<div style={{position: 'relative', width: w, height: h, margin: '0 auto'}}>{children}</div>
);

/** Frame of the quiz picture at which the answer is revealed (estimated from the words). */
export const quizReveal = (lesson: unknown, dur: number) => {
	const q = (lesson as Lesson).scenes.find((s) => s.kind === 'quiz');
	if (!q || q.kind !== 'quiz') return dur * 0.6;
	const n = (t: string) => t.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1').length + 8;
	const wait = (q.seconds ?? 5) * 30;
	const speech = dur - 15 - 10 - wait - 6 - 50;
	return 15 + 10 + wait + 6 + (speech * n(q.narration)) / (n(q.narration) + n(q.reveal));
};

/** A computer in a data centre: rack with blinking lights and a label under it. */
export const Server: React.FC<{x: number; y: number; w?: number; f: number; label?: React.ReactNode; name?: string; s?: number; glow?: number; o?: number}> = ({x, y, w = 230, f, label, name, s = 1, glow = 0, o = 1}) => {
	const topic = useTopic();
	return (
		<Abs x={x} y={y} w={w} s={s} o={o} origin="50% 60%" z={4}>
			<div style={{background: '#3A4650', borderRadius: 18, padding: 14, boxShadow: `0 0 0 ${12 * glow}px ${topic.soft}, 0 10px 0 rgba(0,0,0,0.12)`}}>
				{[0, 1, 2].map((i) => (
					<div key={i} style={{height: w * 0.22, borderRadius: 9, background: '#566572', marginTop: i ? 10 : 0, display: 'flex', alignItems: 'center', gap: 9, padding: '0 14px'}}>
						{[0, 1].map((j) => (
							<div key={j} style={{width: 15, height: 15, borderRadius: 8, background: Math.floor(f / (9 + i * 3)) % 2 === j ? '#5BE38A' : '#2F6B47'}} />
						))}
						<div style={{flex: 1, height: 8, borderRadius: 4, background: '#3A4650', marginLeft: 8}} />
					</div>
				))}
			</div>
			{name ? <div style={{textAlign: 'center', fontSize: 38, fontWeight: 800, marginTop: 16, marginLeft: -60, marginRight: -60, whiteSpace: 'nowrap'}}>{name}</div> : null}
			{label ? <div style={{textAlign: 'center', fontSize: 40, fontWeight: 800, fontFamily: mono, color: BLUE, marginTop: name ? 0 : 14, marginLeft: -60, marginRight: -60, whiteSpace: 'nowrap'}}>{label}</div> : null}
		</Abs>
	);
};

/** An envelope (packet) centred on x, y, with an address on it. */
export const Envelope: React.FC<{x: number; y: number; to?: React.ReactNode; w?: number; s?: number; o?: number; size?: number; color?: string; z?: number}> = ({x, y, to, w = 250, s = 1, o = 1, size = 36, color = BLUE, z = 25}) => {
	const topic = useTopic();
	const h = w * 0.5;
	return (
		<Abs x={x - w / 2} y={y - h / 2} w={w} h={h} s={s} o={o} z={z}>
			<svg width={w} height={h} viewBox="0 0 200 100" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
				<rect x={2} y={2} width={196} height={96} rx={10} fill="#FFFDF5" stroke={topic.accent} strokeWidth={4} />
				<path d="M5,6 L100,46 L195,6" fill="none" stroke={topic.accent} strokeWidth={3.5} strokeLinejoin="round" />
			</svg>
			{to ? <div style={{position: 'absolute', left: 0, right: 0, bottom: h * 0.07, textAlign: 'center', fontFamily: mono, fontWeight: 800, fontSize: size, color, whiteSpace: 'nowrap', lineHeight: 1.1}}><span style={{background: '#FFFDF5', padding: '0 4px'}}>{to}</span></div> : null}
		</Abs>
	);
};

const ROWS: [string, string][] = [
	['school.example', '198.51.100.20'],
	['tumaini-coop.example', '203.0.113.5'],
	['weather.example', '192.0.2.33'],
];

/** The DNS phonebook. open 0 = shut (cover shows), 1 = open. lit = highlight of the Tumaini row. */
export const DnsBook: React.FC<{x: number; y: number; w?: number; h?: number; open?: number; lit?: number; dim?: number; asleep?: number; f?: number; rows?: [string, string][]; litRow?: number; size?: number; s?: number}> = ({x, y, w = 780, h = 330, open = 1, lit = 0, dim = 0, asleep = 0, f = 0, rows = ROWS, litRow = 1, size = 31, s = 1}) => {
	const topic = useTopic();
	const page = (side: 0 | 1) => (
		<div style={{position: 'absolute', top: 12, bottom: 12, left: side ? '50%' : 14, right: side ? 14 : '50%', background: '#FFFDF5', borderRadius: side ? '4px 14px 14px 4px' : '14px 4px 4px 14px', boxShadow: side ? 'inset 14px 0 18px -12px rgba(0,0,0,0.25)' : 'inset -14px 0 18px -12px rgba(0,0,0,0.25)', padding: '12px 0', boxSizing: 'border-box'}}>
			<div style={{fontSize: 36, fontWeight: 800, color: topic.accent, textAlign: 'center', marginBottom: 8}}>{side ? 'Number' : 'Name'}</div>
			{rows.map((r, i) => (
				<div key={i} style={{fontFamily: mono, fontSize: size, fontWeight: i === litRow && lit > 0.5 ? 800 : 500, height: (h - 110) / rows.length, display: 'flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap', color: side ? BLUE : colors.ink, background: i === litRow ? `rgba(255,214,60,${0.6 * lit})` : 'transparent', borderTop: '2px solid #E4DCCB'}}>{r[side]}</div>
			))}
		</div>
	);
	const cover = Math.max(0, 1 - open * 2.4);
	return (
		<Abs x={x} y={y} w={w} h={h} s={s} o={1 - 0.62 * dim} z={6}>
			{open > 0.02 ? (
				<div style={{position: 'absolute', inset: 0, background: topic.accent, borderRadius: 20, transform: `scaleX(${lerp(0.4, 1, open)})`, opacity: interpolate(open, [0.36, 0.6], [0, 1], clamp)}}>
					{page(0)}
					{page(1)}
				</div>
			) : null}
			{cover > 0.02 ? (
				<div style={{position: 'absolute', left: w * 0.3, width: w * 0.4, top: 0, bottom: 0, background: topic.accent, borderRadius: '10px 24px 24px 10px', opacity: Math.min(1, cover * 1.8), color: 'white', textAlign: 'center', boxSizing: 'border-box', borderLeft: '16px solid #1D4C6D', transform: `rotate(${asleep * -5}deg)`}}>
					<div style={{fontSize: h * 0.29, fontWeight: 800, marginTop: h * 0.08, lineHeight: 1.1}}>DNS</div>
					<div style={{fontSize: h * 0.24, lineHeight: 1.25}}>{asleep > 0.5 ? '😴' : '📞'}</div>
					<div style={{fontSize: 34, fontWeight: 700, lineHeight: 1.2}}>{h > 260 ? 'phonebook' : ''}</div>
				</div>
			) : null}
			{asleep > 0.3
				? [0, 1, 2].map((i) => {
						const p = ((f + i * 22) % 66) / 66;
						return <div key={i} style={{position: 'absolute', left: w * 0.68 + p * 80, top: 40 - p * 110, fontSize: 40 + p * 34, fontWeight: 800, color: topic.accent, opacity: asleep * Math.sin(p * Math.PI)}}>z</div>;
					})
				: null}
		</Abs>
	);
};

/** Curly bracket opening to the left, covering y..y+h, with a label on its right. */
export const Bracket: React.FC<{x: number; y: number; h: number; p: number; color: string; label: React.ReactNode; size?: number}> = ({x, y, h, p, color, label, size = 46}) =>
	p <= 0.01 ? null : (
		<>
			<svg width={44} height={h} style={{position: 'absolute', left: x, top: y, opacity: p, overflow: 'visible'}}>
				<path d={`M4,4 Q24,4 24,24 V${h / 2 - 14} Q24,${h / 2} 42,${h / 2} Q24,${h / 2} 24,${h / 2 + 14} V${h - 24} Q24,${h - 4} 4,${h - 4}`} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" />
			</svg>
			<div style={{position: 'absolute', left: x + 60 + (1 - p) * 30, top: y + h / 2, transform: 'translateY(-50%)', color, fontSize: size, fontWeight: 800, lineHeight: 1.15, opacity: p}}>{label}</div>
		</>
	);

/** A web page inside a phone or browser. */
const CoopPage: React.FC<{o: number}> = ({o}) => (
	<div style={{opacity: o, textAlign: 'center', transform: `translateY(${(1 - o) * 26}px)`}}>
		<div style={{background: colors.good, color: 'white', fontSize: 38, fontWeight: 800, padding: '16px 0'}}>Tumaini Co-op</div>
		<div style={{fontSize: 92, lineHeight: 1.3}}>🌽🫘🥚</div>
		<div style={{fontSize: 36, fontWeight: 700}}>Welcome!</div>
		<div style={{fontSize: 34, color: colors.muted}}>See our price list</div>
	</div>
);

const NAME = 'tumaini-coop.example';
const IP = '203.0.113.5';
const NameChip: React.FC<{x: number; y: number; s?: number; o?: number; children: React.ReactNode; color?: string}> = ({x, y, s = 1, o = 1, children, color = colors.ink}) => {
	const topic = useTopic();
	return s <= 0.01 || o <= 0.01 ? null : (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, opacity: o, background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 18, padding: '6px 18px', fontFamily: mono, fontSize: 40, fontWeight: 800, color, whiteSpace: 'nowrap', zIndex: 30}}>{children}</div>
	);
};
const Step: React.FC<{x: number; y: number; n: number; s: number}> = ({x, y, n, s}) => {
	const topic = useTopic();
	return s <= 0.01 ? null : <div style={{position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, background: topic.accent, color: 'white', fontSize: 44, fontWeight: 800, textAlign: 'center', lineHeight: '68px', transform: `scale(${s})`, zIndex: 32}}>{n}</div>;
};

const PhoneScreen: React.FC<{text: string; caret: boolean; page: number; wait?: boolean; f: number}> = ({text, caret, page, wait, f}) => (
	<>
		<div style={{margin: '8px 10px 14px', height: 62, borderRadius: 31, border: `3px solid ${BLUE}`, display: 'flex', alignItems: 'center', padding: '0 14px', fontFamily: mono, fontSize: 28, fontWeight: 700, whiteSpace: 'nowrap', background: 'white'}}>
			{text}
			{caret && Math.floor(f / 12) % 2 === 0 ? <span style={{width: 3, height: 36, background: colors.ink}} /> : null}
		</div>
		{wait ? <div style={{textAlign: 'center', fontSize: 70, marginTop: 110, letterSpacing: 8, color: colors.muted}}>{'•'.repeat(1 + (Math.floor(f / 10) % 3))}</div> : null}
		{page > 0.01 ? <CoopPage o={page} /> : null}
	</>
);

const DnsFlow: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-05/DnsFlow', beat, beats);
	const PX = 10;
	const BX = 640;
	let text = NAME;
	let caret = false;
	let page = 0;
	let wait = false;
	let open = 1;
	let lit = 0;
	let dim = 0;
	let srv = 1;
	const extra: React.ReactNode[] = [];
	if (beat === 0) {
		const t0 = cue('You type');
		const t1 = cue('Packets');
		const t2 = cue('D N S,');
		const t3 = cue('turns the name');
		const t4 = cue('It\'s the phonebook');
		text = typed(f, t0 + 6, t1 - t0 - 14, NAME);
		caret = f < t1;
		srv = pop(f, fps, t1);
		open = ease(f, t2, t2 + 24);
		lit = ease(f, t3, t3 + 10);
		const env = f > t1 ? pop(f, fps, t1 + 8) : 0;
		extra.push(
			<Envelope key="e" x={595} y={495} to={lit > 0.6 ? IP : 'TO: ?'} s={env * (1 + 0.12 * Math.sin(Math.PI * ease(f, t3 + 14, t3 + 34)))} color={lit > 0.6 ? BLUE : colors.bad} size={40} w={280} />,
			<div key="l" style={{position: 'absolute', left: 765, top: 455, fontSize: 44, fontWeight: 800, opacity: ease(f, t1 + 12, t1 + 24)}}>
				{lit > 0.6 ? <span>name <span style={{color: topic.accent}}>→</span> <span style={{color: BLUE}}>number</span> ✓</span> : <span>A packet needs an<br />IP address, not a name</span>}
			</div>,
			<Tag key="p" x={BX + 390} y={372} text="the phonebook of the internet" s={f > t4 ? pop(f, fps, t4) : 0} size={42} mid />,
		);
	}
	if (beat === 1) {
		const a = cue('asks D N S');
		const b = cue('D N S answers');
		const b2 = cue('Then the phone');
		const c = cue('sends packets');
		const d = cue('and the page');
		const p1 = ease(f, a, a + 26);
		const p2 = ease(f, b, b + 26);
		const p3 = ease(f, c - 6, c + 24);
		lit = ease(f, b - 20, b - 8);
		page = ease(f, d + 18, d + 30);
		wait = page < 0.05 && f > a;
		const back = ease(f, d - 2, d + 20);
		extra.push(
			<Arrow key="1" x1={430} y1={110} x2={630} y2={110} p={p1} />,
			<Step key="s1" x={526} y={50} n={1} s={f > a ? pop(f, fps, a) : 0} />,
			<NameChip key="q" x={lerp(300, 1000, ease(f, a + 6, b - 26))} y={lerp(110, 190, ease(f, a + 6, b - 26))} o={interpolate(f, [a, a + 8, b - 22, b - 12], [0, 1, 1, 0], clamp)}>{NAME}?</NameChip>,
			<Arrow key="2" x1={630} y1={250} x2={430} y2={250} p={p2} color={BLUE} />,
			<Step key="s2" x={526} y={190} n={2} s={f > b ? pop(f, fps, b) : 0} />,
			<NameChip key="ans" x={lerp(1220, 590, ease(f, b + 4, b + 44))} y={lerp(210, 330, ease(f, b + 4, b + 44))} color={BLUE} s={f > b ? 1.1 : 0} o={1 - ease(f, b2 + 4, b2 + 14)}>{IP}</NameChip>,
			<Arrow key="3" x1={430} y1={520} x2={1400} y2={520} p={p3} />,
			<Step key="s3" x={490} y={450} n={3} s={f > b2 ? pop(f, fps, b2) : 0} />,
			...[0, 1, 2].map((i) => {
				const t = ease(f, c + 2 + i * 9, c + 34 + i * 9);
				return <Envelope key={`v${i}`} x={lerp(560, 1370, t)} y={520} to={IP} o={t > 0 && t < 0.98 ? 1 - back : 0} />;
			}),
			back > 0 && back < 1 ? <div key="pg" style={{position: 'absolute', left: lerp(1360, 380, back), top: 550, fontSize: 80, zIndex: 26}}>📄</div> : null,
		);
	}
	if (beat === 2) {
		const r = cue('the phone remembers');
		const g = cue('goes straight');
		const m = cue('That memory');
		const t = ease(f, 4, r - 4);
		text = NAME.slice(0, Math.round(t * NAME.length));
		caret = t < 1;
		dim = ease(f, r, r + 14);
		const back = ease(f, g + 44, g + 62);
		page = ease(f, g + 60, g + 74);
		wait = t >= 1 && page < 0.05;
		const bub = f > r ? pop(f, fps, r + 4) : 0;
		extra.push(
			<Abs key="b" x={455} y={215} w={440} h={190} s={bub} z={30} origin="0% 60%">
				<div style={{position: 'absolute', left: 30, top: 0, right: 0, bottom: 0, background: '#FFF3C4', border: '6px solid #E0B93A', borderRadius: 60, textAlign: 'center', paddingTop: 18, boxSizing: 'border-box'}}>
					<div style={{fontSize: 40, fontWeight: 800}}>💭 I remember!</div>
					<div style={{fontFamily: mono, fontSize: 54, fontWeight: 800, color: BLUE}}>{IP}</div>
				</div>
				<div style={{position: 'absolute', left: -6, top: 140, width: 34, height: 34, borderRadius: 20, background: '#FFF3C4', border: '6px solid #E0B93A', boxSizing: 'border-box'}} />
			</Abs>,
			<Tag key="c" x={695} y={405} text="the cache" s={f > m ? pop(f, fps, m + 8) : 0} size={48} mid />,
			<Tag key="n" x={1165} y={165} text="No need to ask" s={f > r + 12 ? pop(f, fps, r + 12) : 0} size={44} color={colors.muted} mid />,
			<Arrow key="3" x1={430} y1={520} x2={1400} y2={520} p={ease(f, g, g + 24)} />,
			...[0, 1].map((i) => {
				const q = ease(f, g + 6 + i * 13, g + 44 + i * 13);
				return <Envelope key={`v${i}`} x={lerp(560, 1370, q)} y={520} to={IP} o={q > 0 && q < 0.98 ? 1 : 0} />;
			}),
			back > 0 && back < 1 ? <div key="pg" style={{position: 'absolute', left: lerp(1360, 380, back), top: 550, fontSize: 80, zIndex: 26}}>📄</div> : null,
		);
	}
	return (
		<Stage>
			<Phone x={PX} y={5} w={410} h={620}>
				<PhoneScreen text={text} caret={caret} page={page} wait={wait} f={f} />
			</Phone>
			<DnsBook x={BX} y={0} w={800} open={open} lit={lit} dim={dim} />
			<Server x={1430} y={365} w={220} f={f} s={srv} label={IP} />
			{extra}
		</Stage>
	);
};

/* ---------------- nslookup ---------------- */

const PS = 'PS C:\\Users\\Amina> ';
const Hl: React.FC<{on: number; children: React.ReactNode}> = ({on, children}) => <span style={{background: `rgba(252,233,168,${on})`, color: on > 0.5 ? '#1E2420' : undefined, borderRadius: 6}}>{children}</span>;

const Nslookup: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-05/Nslookup', beat, beats);
	if (beat === 0) {
		const a = cue('N S lookup');
		const sp = cue('space');
		const w = cue('wikipedia');
		const CMD = 'nslookup wikipedia.org';
		const ent = w + 44;
		const items: TermItem[] = [{p: PS, cmd: CMD, at: a, enterAt: ent, typed: (g) => (g < a ? '' : g < sp ? typed(g, a, sp - a - 6, 'nslookup') : g < w ? 'nslookup ' : 'nslookup ' + typed(g, w, 30, 'wikipedia.org'))}];
		const part = (t: number, big: string, small: string, color: string, wd: number) => {
			const s = f > t ? pop(f, fps, t) : 0;
			return (
				<div style={{width: wd, textAlign: 'center', transform: `scale(${s})`}}>
					<div style={{fontFamily: mono, fontSize: 72, fontWeight: 800, color, background: 'white', border: `5px solid ${color}`, borderRadius: 20, padding: '10px 0', whiteSpace: 'pre', minHeight: 84}}>{big}</div>
					<div style={{fontSize: 42, fontWeight: 700, marginTop: 16}}>{small}</div>
				</div>
			);
		};
		return (
			<Stage>
				<Term w={1700} h={230} items={items} f={f} fs={58} lines={2} scale={0.7 + 0.3 * pop(f, fps, 2)} />
				<EnterKey items={items} f={f} x={1440} y={110} />
				{f < a ? <DnsBook x={460} y={300} w={780} h={290} open={0} s={pop(f, fps, 6) * (1 - ease(f, a - 10, a))} /> : null}
				<div style={{position: 'absolute', top: 310, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 40}}>
					{part(a, 'nslookup', 'look up in the phonebook', topic.accent, 520)}
					{part(sp, ' ', 'space', colors.muted, 170)}
					{part(w, 'wikipedia.org', 'the name', BLUE, 620)}
				</div>
			</Stage>
		);
	}
	const bot = cue('The bottom');
	const dots = cue('Dots mean');
	const cols = cue('Colons mean');
	const non = cue('Non-authoritative');
	const top = cue('The top');
	const v4 = ease(f, dots, dots + 8);
	const v6 = ease(f, cols, cols + 8);
	const na = ease(f, non, non + 8);
	const FS = 42;
	const LH = FS * 1.3;
	const items: TermItem[] = [
		{
			p: PS,
			cmd: 'nslookup wikipedia.org',
			out: [
				{t: 'Server:  router.home'},
				{t: 'Address:  192.168.1.1'},
				{t: ' '},
				{t: <Hl on={na}>Non-authoritative answer:</Hl>},
				{t: 'Name:    wikipedia.org'},
				{t: <>Addresses:  <Hl on={v6}>2a02:ec80:600:ed1a::1</Hl></>},
				{t: <>{'          '}<Hl on={v4}>185.15.58.224</Hl></>},
			],
		},
	];
	const y0 = 54 + 14;
	const lineY = (i: number) => y0 + LH * i;
	const pb = ease(f, bot, bot + 14);
	const pt = ease(f, top + 8, top + 22);
	const TOPC = '#B4570B';
	const side = (y: number, on: number, txt: React.ReactNode, color: string) => (
		<Abs x={1130} y={y} o={on} z={30}>
			<div style={{background: color, color: 'white', fontSize: 38, fontWeight: 800, borderRadius: 14, padding: '1px 18px', whiteSpace: 'nowrap', transform: `translateX(${(1 - on) * 30}px)`}}>{txt}</div>
		</Abs>
	);
	return (
		<Stage>
			<Term w={1110} h={560} items={items} f={f + 100} fs={FS} lines={9}>
				<div style={{position: 'absolute', left: 14, right: 14, top: lineY(1) - 4, height: LH * 2 + 8, border: '6px solid #FFB454', borderRadius: 16, boxSizing: 'border-box', opacity: pt * (1 - 0.6 * pb)}} />
				<div style={{position: 'absolute', left: 14, right: 14, top: lineY(5) - 2, height: LH * 3 + 8, border: `6px solid ${OUT}`, borderRadius: 16, boxSizing: 'border-box', opacity: pb}} />
			</Term>
			<Bracket x={1130} y={lineY(1)} h={LH * 2} p={pt} color={TOPC} label="WHO WE ASKED" />
			{side(lineY(4) - 6, na, 'normal ✓', colors.good)}
			<Bracket x={1130} y={lineY(5)} h={LH * 3} p={pb} color={BLUE} label="THE ANSWER" />
			<div style={{position: 'absolute', left: 0, right: 0, top: 578, display: 'flex', justifyContent: 'center', gap: 50, fontSize: 44, fontWeight: 800}}>
				<span style={{opacity: v4, transform: `scale(${f > dots ? pop(f, fps, dots) : 0})`}}><span style={{fontFamily: mono, color: BLUE}}>185<b style={{color: colors.bad}}>.</b>15<b style={{color: colors.bad}}>.</b>58<b style={{color: colors.bad}}>.</b>224</span> dots = IPv4</span>
				<span style={{opacity: v6, transform: `scale(${f > cols ? pop(f, fps, cols) : 0})`}}><span style={{fontFamily: mono, color: BLUE}}>2a02<b style={{color: colors.bad}}>:</b>ec80<b style={{color: colors.bad}}>:</b>…</span> colons = IPv6</span>
			</div>
		</Stage>
	);
};

/* ---------------- no answer ---------------- */

const BAD = 'this-name-does-not-exist-tumaini.org';
const NoAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '7-05/NoAnswer', beat, beats);
	if (beat === 0) {
		const a = cue('You see non');
		const b = cue('or in the browser');
		const items: TermItem[] = [
			{p: PS, cmd: `nslookup ${BAD}`, at: 2, cpf: Math.max(0.3, (a - 14) / 46), enterAt: a - 6, out: [{t: 'Server:  router.home'}, {t: 'Address:  192.168.1.1'}, {t: ' '}, {t: <>*** router.home can't find {BAD}: <span style={{background: '#FFD9D3', color: colors.bad, fontWeight: 800, borderRadius: 6}}>Non-existent domain</span></>, c: '#FF9D91'}]},
		];
		const s = f > b ? pop(f, fps, b) : 0;
		return (
			<Stage>
				<Term w={1700} h={312} items={items} f={f} fs={35} lines={6} />
				<DnsBook x={0} y={345} w={760} h={280} open={1} rows={[['school.example', '198.51.100.20'], [BAD.slice(0, 16) + '…', f < a - 6 ? '?' : 'not in the book']]} litRow={1} lit={ease(f, a, a + 12)} size={34} />
				<Abs x={830} y={340} w={870} h={290} s={s} z={10}>
					<div style={{width: 870, height: 290, background: 'white', borderRadius: 22, border: `5px solid ${colors.line}`, overflow: 'hidden', boxSizing: 'border-box', boxShadow: '0 10px 0 rgba(0,0,0,0.07)'}}>
						<div style={{background: '#E9E4D8', height: 72, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px'}}>
							<span style={{fontSize: 36}}>🌐</span>
							<div style={{flex: 1, background: 'white', borderRadius: 24, height: 50, display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: mono, fontSize: 34, whiteSpace: 'nowrap'}}>{BAD}</div>
						</div>
						<div style={{padding: '22px 34px', display: 'flex', gap: 28, alignItems: 'center'}}>
							<span style={{fontSize: 110, lineHeight: 1}}>🚫</span>
							<div>
								<div style={{fontSize: 58, fontWeight: 800, color: colors.bad}}>Server not found</div>
								<div style={{fontSize: 38, color: colors.muted}}>or: This site can't be reached</div>
							</div>
						</div>
					</div>
				</Abs>
			</Stage>
		);
	}
	const z = ease(f, 8, 26);
	const n = cue('nothing opens');
	const r = cue('even though');
	const ask = ease(f, 14, n - 10);
	const road = ease(f, r, r + 18);
	const x = f > n ? pop(f, fps, n) : 0;
	return (
		<Stage>
			<Phone x={10} y={5} w={410} h={620}>
				<PhoneScreen text="wikipedia.org" caret={false} page={0} wait={x < 0.1} f={f} />
				{x > 0.02 ? (
					<div style={{textAlign: 'center', transform: `scale(${x})`}}>
						<div style={{fontSize: 130}}>🚫</div>
						<div style={{fontSize: 40, fontWeight: 800, color: colors.bad}}>Nothing opens</div>
					</div>
				) : null}
			</Phone>
			<DnsBook x={600} y={20} w={800} h={320} open={1 - z} asleep={z} f={f} />
			<NameChip x={lerp(520, 700, ask)} y={180} o={interpolate(f, [12, 20], [0, 1], clamp)}>wikipedia.org?</NameChip>
			<Server x={1420} y={320} w={220} f={f} name="fine ✓" />
			<div style={{position: 'absolute', left: 430, top: 450, width: 970, height: 100, background: '#69737A', borderRadius: 14, boxShadow: `0 0 0 ${12 * road}px ${colors.good}`}}>
				<div style={{position: 'absolute', left: 20, right: 20, top: 45, height: 10, backgroundImage: 'repeating-linear-gradient(90deg, white 0 46px, transparent 46px 86px)'}} />
			</div>
			<Tag x={915} y={500} text="The roads are fine ✓" s={f > r ? pop(f, fps, r + 6) : 0} size={48} color={colors.good} mid />
		</Stage>
	);
};

/* ---------------- hook, try, quiz pictures ---------------- */

const ContactsCall: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = hookCue(lessonJson, beats[0].dur);
	const tapAt = cue('tap her name') + 10;
	const dial = cue('The phone dials');
	const nm = cue('We remember');
	const nu = cue('The phone needs');
	const call = ease(f, tapAt + 10, tapAt + 22);
	const people = [['👨🏿', 'Baraka'], ['👩🏾', 'Cousin Wanjiru'], ['👵🏾', 'Grandmother']];
	const card = (y: number, s: number, hot: number, face: string, who: string, what: string, blue?: boolean) => (
		<Abs x={390} y={y} w={370} s={s} z={8}>
			<div style={{background: 'white', borderRadius: 26, border: `5px solid ${hot > 0.3 ? topic.accent : colors.line}`, boxShadow: `0 0 0 ${10 * hot}px ${topic.soft}`, padding: '14px 10px', textAlign: 'center'}}>
				<div style={{fontSize: 34, fontWeight: 700, color: colors.muted, whiteSpace: 'nowrap'}}>{face} {who}</div>
				<div style={{fontSize: 48, fontWeight: 800, color: blue ? BLUE : colors.ink, whiteSpace: 'nowrap'}}>{what}</div>
			</div>
		</Abs>
	);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<Phone x={0} y={0} w={350} h={460}>
				<AppBar title="📇 Contacts" />
				{people.map(([e, n], i) => (
					<div key={n} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '0 12px', height: 92, borderBottom: '2px solid #E4DCCB', fontSize: 34, fontWeight: 700, whiteSpace: 'nowrap', background: i === 1 ? `rgba(255,214,60,${0.6 * pushed(f, tapAt) + 0.25 * ease(f, tapAt - 20, tapAt)})` : undefined}}>
						<span style={{fontSize: 48}}>{e}</span>
						<span style={{letterSpacing: -0.5}}>{n}</span>
					</div>
				))}
				{call > 0.01 ? (
					<div style={{position: 'absolute', inset: 0, background: '#1F3A2E', color: 'white', textAlign: 'center', transform: `translateY(${(1 - call) * 100}%)`, paddingTop: 14}}>
						<div style={{fontSize: 100, lineHeight: 1.2}}>👩🏾</div>
						<div style={{fontSize: 38, fontWeight: 800}}>Cousin Wanjiru</div>
						<div style={{fontSize: 40, fontWeight: 800, color: '#A8D1FF', fontFamily: mono, height: 52}}>{typed(f, dial, 26, '07xx xxx xxx')}</div>
						<div style={{fontSize: 34, opacity: ease(f, dial + 26, dial + 34)}}>Calling{'.'.repeat(1 + (Math.floor(f / 10) % 3))}</div>
						<div style={{width: 74, height: 74, borderRadius: 40, background: '#D6453A', margin: '10px auto 0', fontSize: 42, lineHeight: '74px'}}>📞</div>
					</div>
				) : null}
			</Phone>
			<Tap x={170} y={225} f={f} at={tapAt} o={ease(f, tapAt - 30, tapAt - 16) * (1 - call)} />
			{card(40, f > tapAt ? pop(f, fps, tapAt) : 0, ease(f, nm, nm + 10) * (1 - ease(f, nu, nu + 10)), '🧑🏾', 'You: a name', 'Wanjiru')}
			<Arrow x1={575} y1={196} x2={575} y2={262} p={ease(f, dial - 4, dial + 10)} />
			{card(278, f > dial ? pop(f, fps, dial + 8) : 0, ease(f, nu, nu + 10), '📱', 'Phone: a number', '07xx xxx xxx', true)}
		</div>
	);
};

const TryLookup: Visual = ({beatFrame: f, beats}) => {
	const cd = tryCountdown(lessonJson, beats[0].dur);
	const cue = (p: number) => 15 + p * (cd.from - 25);
	const [a, b, c] = [cue(0.36), cue(0.5), cue(0.62)];
	const t = ease(f, b - 14, b);
	const loop = Math.sin(f / 7) * 8;
	const box = (y: number, h: number, on: number, col: string) => <div style={{position: 'absolute', left: 10, width: 664, top: y, height: h, border: `6px solid ${col}`, borderRadius: 14, opacity: on, boxSizing: 'border-box'}} />;
	return (
		<div style={{position: 'relative', width: 1000, height: 300}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 684, height: 300, background: '#1E2420', borderRadius: 20, boxSizing: 'border-box', padding: '18px 26px', fontFamily: mono, fontSize: 34, lineHeight: '46px', color: OUT, whiteSpace: 'pre'}}>
				Server:  router.home{'\n'}Address:  192.168.1.1
				<div style={{height: 32}} />
				Name:    wikipedia.org{'\n'}Addresses:  2a02:ec80:600:ed1a::1{'\n'}{'          '}<Hl on={ease(f, c, c + 10)}>185.15.58.224</Hl>
				{box(12, 104, ease(f, a, a + 10), '#FFB454')}
				{box(138, 152, ease(f, b, b + 10), OUT)}
			</div>
			<div style={{position: 'absolute', left: 680 + loop, top: lerp(20, 170, t), fontSize: 72, opacity: ease(f, a - 10, a)}}>👈🏾</div>
			<div style={{position: 'absolute', left: 772, top: 38, fontSize: 38, fontWeight: 800, color: '#B4570B', opacity: ease(f, a, a + 10), whiteSpace: 'nowrap'}}>who you asked</div>
			<div style={{position: 'absolute', left: 772, top: 188, fontSize: 38, fontWeight: 800, color: BLUE, opacity: ease(f, b, b + 10), whiteSpace: 'nowrap'}}>the answer</div>
		</div>
	);
};

const QuizBook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const rv = quizReveal(lessonJson, beats[0].dur);
	const o = ease(f, rv, rv + 18);
	return (
		<Stage h={240}>
			<NameChip x={250} y={120} s={pop(f, fps, 14)}>{NAME}</NameChip>
			<Arrow x1={515} y1={120} x2={lerp(660, 545, o)} y2={120} p={ease(f, 26, 40)} />
			<DnsBook x={560} y={0} w={760} h={230} open={o} lit={o} rows={[[NAME, IP]]} litRow={0} />
			<Arrow x1={lerp(1110, 1335, o)} y1={120} x2={1385} y2={120} p={ease(f, 40, 54)} />
			<NameChip x={1540} y={120} s={pop(f, fps, 40)} color={o > 0.5 ? BLUE : colors.muted}>{o > 0.5 ? IP : '?'}</NameChip>
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {ContactsCall, DnsFlow, Nslookup, NoAnswer, TryLookup, QuizBook};
