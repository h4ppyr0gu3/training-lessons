import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import type {Lesson} from '../types';
import {Leaf} from './10-03';
import {Abs, Arrow, BLUE, Panel, Phone, Tag, cueClock, ease, hookCue, lerp} from './6-01';
import lessonJson from '../../lessons/10-08.json';

/* ==================================================================== */
/* CHAT KIT (exported; used by 10-09 and 10-10)                          */
/*  <Chat x y w h f msgs/>   plain chat window. The learner's messages    */
/*                           are on the right, the chatbot's on the left. */
/*                           It scrolls by itself when it is full.        */
/*     msgs: {me, at, text | parts, type, think, width}                   */
/*       at     frame it appears    type  frames to type it (0 = at once) */
/*       think  frames of "..." before a chatbot answer                   */
/*       parts  [{t, bg, bold}] coloured pieces instead of text           */
/*  <Mark ok s/>             round green tick or red cross; (x,y) centre  */
/*  revealFrame              when a quiz picture may show the answer      */
/* ==================================================================== */

export type ChatPart = {t: string; bg?: string; bold?: boolean; color?: string};
export type Msg = {me?: boolean; at: number; text?: string; parts?: ChatPart[]; type?: number; think?: number; width?: number | string; node?: React.ReactNode};

const Bubble: React.FC<{m: Msg; f: number; size: number}> = ({m, f, size}) => {
	const topic = useTopic();
	if (f < m.at) return null;
	const grow = ease(f, m.at, m.at + 9);
	const start = m.at + (m.think ?? 0);
	const parts = m.parts ?? [{t: m.text ?? ''}];
	const total = parts.reduce((n, p) => n + p.t.length, 0);
	let left = m.type ? Math.round(total * Math.max(0, Math.min(1, (f - start) / m.type))) : total;
	const dots = f < start;
	return (
		<div style={{display: 'grid', gridTemplateRows: `${grow}fr`, opacity: grow}}>
			<div style={{overflow: 'hidden', minHeight: 0, display: 'flex', justifyContent: m.me ? 'flex-end' : 'flex-start', gap: 14, alignItems: 'flex-start', paddingBottom: 18}}>
				{m.me ? null : <div style={{fontSize: 50, lineHeight: 1.1, flexShrink: 0}}>🤖</div>}
				<div
					style={{
						maxWidth: m.width ?? '84%',
						boxSizing: 'border-box',
						background: m.me ? topic.soft : 'white',
						border: `3px solid ${m.me ? topic.accent : colors.line}`,
						borderRadius: m.me ? '26px 26px 6px 26px' : '6px 26px 26px 26px',
						padding: '12px 24px',
						fontSize: size,
						lineHeight: 1.32,
						fontWeight: 600,
						whiteSpace: 'pre-wrap',
					}}
				>
					{dots ? (
						<span style={{letterSpacing: 8, fontWeight: 900, color: colors.muted}}>{'•'.repeat(1 + (Math.floor((f - m.at) / 6) % 3))}</span>
					) : (
						(m.node ??
						parts.map((p, i) => {
							const s = p.t.slice(0, Math.max(0, left));
							left -= p.t.length;
							return s ? <span key={i} style={{background: p.bg, color: p.color, fontWeight: p.bold ? 800 : undefined, borderRadius: 8, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', padding: p.bg ? '1px 5px' : undefined}}>{s}</span> : null;
						}))
					)}
				</div>
			</div>
		</div>
	);
};

export const Chat: React.FC<{x: number; y: number; w: number; h: number; f: number; msgs: Msg[]; size?: number; title?: string; s?: number; o?: number; children?: React.ReactNode}> = ({x, y, w, h, f, msgs, size = 34, title = 'Chatbot', s = 1, o = 1, children}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: '#FBF9F4', border: `5px solid ${topic.accent}`, borderRadius: 30, overflow: 'hidden', boxShadow: `0 10px 0 ${topic.soft}`, transform: `scale(${s})`, opacity: o, display: 'flex', flexDirection: 'column'}}>
			<div style={{height: 60, flexShrink: 0, background: topic.accent, color: 'white', fontSize: 34, fontWeight: 800, display: 'flex', alignItems: 'center', padding: '0 24px'}}>💬 {title}</div>
			<div style={{flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'}}>
				<div style={{minHeight: '100%', flexShrink: 0, boxSizing: 'border-box', padding: '20px 24px 4px'}}>
					{msgs.map((m, i) => <Bubble key={i} m={m} f={f} size={size} />)}
				</div>
			</div>
			{children}
		</div>
	);
};

export const Mark: React.FC<{x: number; y: number; ok?: boolean; s?: number; size?: number}> = ({x, y, ok, s = 1, size = 80}) =>
	s <= 0.01 ? null : (
		<div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size, background: ok ? colors.good : colors.bad, transform: `scale(${s})`, zIndex: 35, border: '4px solid white', boxSizing: 'border-box'}}>
			<svg viewBox="0 0 100 100" style={{display: 'block'}}>
				<path d={ok ? 'M26 53 L43 70 L75 33' : 'M31 31 L69 69 M69 31 L31 69'} fill="none" stroke="white" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
			</svg>
		</div>
	);

const plain = (t: string) => t.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1').length;
/** Frame at which the quiz answer is shown, seen from a quiz picture. */
export const revealFrame = (lesson: unknown, dur: number) => {
	const q = (lesson as Lesson).scenes.find((s) => s.kind === 'quiz');
	if (!q || q.kind !== 'quiz') return dur * 0.7;
	const secs = (q.seconds ?? 5) * 30;
	const a = plain(q.narration);
	const b = plain(q.reveal);
	return 31 + secs + (a / (a + b)) * (dur - 81 - secs) + 14;
};

/* ---------- the four parts --------------------------------------------- */

const PARTS = [
	{name: 'Who I am', bg: '#D5E2F4', edge: BLUE, text: 'I am a small farmer. I do not know science words.', cue: 'Who I am'},
	{name: 'What I need', bg: '#FBE8A9', edge: '#A9770B', text: 'My tomato leaves have yellow edges and brown spots. 3 possible reasons?', cue: 'What I need'},
	{name: 'How simple', bg: '#CFEBDA', edge: colors.good, text: 'Explain it as if I am 12.', cue: 'How simple'},
	{name: 'How long', bg: '#F8D9CB', edge: '#B4532A', text: '5 short sentences or less.', cue: 'How long'},
];

const PartIcon: React.FC<{i: number; size: number}> = ({i, size}) =>
	i === 1 ? (
		<svg width={size * 1.35} height={size * 1.15} viewBox="-90 -115 240 230" style={{display: 'block', margin: '0 auto'}}>
			<Leaf kind="sick" hole="white" />
			<text x={104} y={46} textAnchor="middle" fontSize={130} fontWeight={900} fill={colors.bad}>?</text>
		</svg>
	) : (
		<div style={{fontSize: size, lineHeight: 1.15, textAlign: 'center', height: size * 1.15}}>{['🧑🏾‍🌾', '', '🧒🏾', '📏'][i]}</div>
	);

/* ---------- hook -------------------------------------------------------- */

const Say: React.FC<{x: number; y: number; w: number; s: number; tail?: 'l' | 'r'; children: React.ReactNode}> = ({x, y, w, s, tail = 'l', children}) =>
	s <= 0.01 ? null : (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${s})`, transformOrigin: tail === 'l' ? '15% 110%' : '85% 110%', background: 'white', border: `5px solid ${colors.ink}`, borderRadius: 30, textAlign: 'center', fontSize: 54, fontWeight: 800, padding: '10px 0', boxSizing: 'border-box', zIndex: 5}}>
			{children}
			<svg width={44} height={34} style={{position: 'absolute', bottom: -33, [tail === 'l' ? 'left' : 'right']: 44}}><path d="M2,0 L20,30 L42,0" fill="white" stroke={colors.ink} strokeWidth={5} /></svg>
		</div>
	);

const OfficerHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lessonJson, beats[0].dur);
	const say = cue('tomato?');
	const no = cue('She cannot');
	const chat = cue('A chatbot is');
	const clear = cue('A clear question');
	const swap = ease(f, chat - 4, chat + 14);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<Abs x={0} y={150} s={pop(f, fps, 6)} style={{fontSize: 220, lineHeight: 1.2}}>👨🏾‍🌾</Abs>
			<Abs x={205} y={lerp(300, 235, ease(f, say - 8, say + 6))} style={{fontSize: 110, lineHeight: 1.2}}>🍅</Abs>
			<Say x={70} y={20} w={270} s={f < say ? 0 : pop(f, fps, say)}>Tomato?</Say>
			<Abs x={470 + swap * 60} y={150} o={1 - swap} s={pop(f, fps, 10)} style={{fontSize: 220, lineHeight: 1.2}}>{f < no ? '👩🏿‍💼' : '🤷🏿‍♀️'}</Abs>
			{f >= no && swap < 1 ? <Abs x={560} y={10} o={1 - swap} s={pop(f, fps, no)} style={{fontSize: 120, fontWeight: 900, color: colors.bad, lineHeight: 1.1}}>?</Abs> : null}
			{f >= chat - 4 ? (
				<Chat x={400} y={40} w={350} h={390} f={f} o={swap} s={0.8 + 0.2 * swap} size={40} msgs={[{me: true, at: chat + 6, text: 'Tomato?'}, {at: chat + 20, text: '???'}, ...(f >= clear ? [{me: true, at: clear, text: 'My tomato leaves…'}] : [])]} />
			) : null}
		</div>
	);
};

/* ---------- beat 1: a vague question ------------------------------------ */

const LONG: ChatPart[] = [
	{t: 'The tomato is a fruit that people often cook as a vegetable. There are thousands of kinds: big, small, red, yellow and even purple.\n'},
	{t: 'History. ', bold: true},
	{t: 'Tomatoes first grew wild in South America. People in Mexico farmed them long ago. In the 1500s, ships took them to Europe. Later they spread to Africa and Asia.\n'},
	{t: 'Recipes. ', bold: true},
	{t: 'You can make sauce, soup, stew, salad or chutney. For a sauce, fry onions, add chopped tomatoes and salt, and cook slowly.\n'},
	{t: 'How to grow it. ', bold: true},
	{t: 'Sow the seeds in a nursery bed. After some weeks, move the young plants to the field. Tomatoes need sun, water and sticks to hold them up. There is much more to say about tomatoes…'},
];

const VagueChat: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '10-08/VagueChat', beat, beats);
	const word = cue('tomato.');
	const ans = cue('The answer is');
	const items: [string, string, number][] = [['📜', 'History', cue('History')], ['🍲', 'Recipes', cue('recipes')], ['🌱', 'How to grow it', cue('how to grow')]];
	const no = cue('Not about');
	return (
		<>
			<Chat x={0} y={0} w={1080} h={630} f={f} s={0.9 + 0.1 * pop(f, fps, 0)} msgs={[{me: true, at: word - 10, text: 'tomato', type: 12}, {at: word + 12, think: Math.max(4, ans - word - 16), type: Math.max(60, no - ans + 6), parts: LONG}]} />
			<Panel x={1140} y={0} w={560} h={300} color={f >= no ? colors.bad : undefined}>
				<div style={{fontSize: 42, fontWeight: 800, padding: '14px 28px'}}>My problem</div>
				<svg width={250} height={210} viewBox="-130 -115 260 230" style={{position: 'absolute', left: 30, top: 74}}><Leaf kind="sick" hole="white" s={0.98} /></svg>
				<div style={{position: 'absolute', left: 270, top: 100, fontSize: 44, fontWeight: 700, lineHeight: 1.25}}>My leaves<br />are sick!</div>
			</Panel>
			{items.map(([e, t, at], i) => (
				<Abs key={t} x={1140} y={330 + i * 74} w={560} o={appear(f, at, 8)} style={{fontSize: 44, fontWeight: 700, transform: `translateX(${(1 - appear(f, at, 10)) * -80}px)`}}>{e} {t}</Abs>
			))}
			{f >= no ? (
				<>
					<Mark x={1186} y={594} s={pop(f, fps, no)} size={78} />
					<Abs x={1242} y={564} o={appear(f, no, 8)} style={{fontSize: 46, fontWeight: 800, color: colors.bad, whiteSpace: 'nowrap'}}>Not my problem</Abs>
				</>
			) : null}
		</>
	);
};

/* ---------- beats 2-4: build the question ------------------------------- */

const MESSAGE: ChatPart[] = [
	{t: 'I am a small farmer and I do not know science words.', bg: PARTS[0].bg},
	{t: ' '},
	{t: 'My tomato leaves have yellow edges and brown spots. What are 3 possible reasons?', bg: PARTS[1].bg},
	{t: ' '},
	{t: 'Explain it as if I am 12.', bg: PARTS[2].bg},
	{t: ' '},
	{t: 'Use 5 short sentences or less.', bg: PARTS[3].bg},
];
const ANSWER = 'Your leaves may be sick or hungry.\n1. A fungus can make brown spots.\n2. Too little plant food can make yellow edges.\n3. Too much or too little water can hurt leaves.\nShow a leaf to an expert.';

const BuildQuestion: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '10-08/BuildQuestion', beat, beats);
	const at = PARTS.map((p) => cue(p.cue));
	const W = 400;
	const gap = (1700 - 4 * W) / 3;
	const merge = beat === 2 ? ease(f, 2, 34) : 0;
	const ans = beat === 2 ? cue('The answer is') - 14 : 0;
	const good = beat === 2 ? [cue('short,'), cue('simple and'), cue('about your')] : [];
	return (
		<>
			{beat === 2 ? (
				<>
					<Chat x={0} y={0} w={1200} h={636} f={f} o={ease(f, 8, 30)} msgs={[{me: true, at: 22, parts: MESSAGE, width: '92%'}, {at: ans - 16, think: 14, type: 34, text: ANSWER, width: '92%'}]} />
					{['Short', 'Simple', 'About my leaves'].map((t, i) =>
						f >= good[i] ? (
							<React.Fragment key={t}>
								<Mark ok x={1284} y={250 + i * 110} s={pop(f, fps, good[i])} />
								<Abs x={1336} y={220 + i * 110} o={appear(f, good[i], 8)} style={{fontSize: 44, fontWeight: 800, whiteSpace: 'nowrap'}}>{t}</Abs>
							</React.Fragment>
						) : null,
					)}
				</>
			) : null}
			{merge < 1
				? PARTS.map((p, i) => {
						const s = beat === 0 ? (f < at[i] ? 0 : pop(f, fps, at[i])) : 1;
						const on = f >= at[i] && f < (at[i + 1] ?? (beat === 0 ? at[i] + 40 : 1e9)) && beat < 2 ? 1 : 0;
						const x0 = i * (W + gap);
						const text = beat === 0 ? '' : beat === 1 ? p.text.slice(0, Math.round(p.text.length * ease(f, at[i] + 18, Math.max(at[i] + 40, (at[i + 1] ?? beats[beat].dur - 10) - 24)))) : p.text;
						return (
							<div key={p.name} style={{position: 'absolute', left: lerp(x0, 480, merge), top: lerp(30, -130, merge), width: W, height: 560, boxSizing: 'border-box', background: 'white', border: `6px solid ${p.edge}`, borderRadius: 30, boxShadow: `0 0 0 ${on * 12}px ${p.bg}, 0 10px 0 ${p.bg}`, transform: `scale(${s * lerp(1, 0.34, merge)})`, opacity: 1 - ease(f, 20, 34) * (beat === 2 ? 1 : 0), overflow: 'hidden', zIndex: 10}}>
								<div style={{background: p.bg, padding: '20px 0 14px'}}>
									<PartIcon i={i} size={118} />
									<div style={{textAlign: 'center', fontSize: 50, fontWeight: 800, color: p.edge}}>{p.name}</div>
								</div>
								<div style={{padding: '20px 26px', fontSize: 40, fontWeight: 700, lineHeight: 1.28}}>
									{text || (beat === 0 ? <div style={{fontSize: 44, color: '#C9C2B2', lineHeight: 1.6}}>______________<br />______________</div> : null)}
								</div>
							</div>
						);
					})
				: null}
		</>
	);
};

/* ---------- beat 5: check with a person ---------------------------------- */

const Bottle: React.FC<{x: number; y: number; s?: number; hot?: number}> = ({x, y, s = 1, hot = 0}) => (
	<svg width={1} height={1} style={{position: 'absolute', left: x, top: y, overflow: 'visible', zIndex: 6}}>
		<g transform={`scale(${s})`}>
			<rect x={-26} y={-150} width={52} height={40} rx={8} fill="#B4532A" />
			<path d="M-24 -110 H24 V-90 Q72 -78 72 -40 V122 Q72 142 52 142 H-52 Q-72 142 -72 122 V-40 Q-72 -78 -24 -90 Z" fill="#7BA68B" stroke="#4F7A60" strokeWidth={6} />
			<rect x={-62} y={-30} width={124} height={130} rx={8} fill="#FFFDF5" stroke={hot > 0.02 ? '#F2B705' : '#D8D0BE'} strokeWidth={4 + hot * 10} />
			<path d="M0 -18 L22 20 H-22 Z" fill="#F2B705" stroke={colors.ink} strokeWidth={4} strokeLinejoin="round" />
			<path d="M0 -4 V8 M0 14 V15" stroke={colors.ink} strokeWidth={5} strokeLinecap="round" />
			{[38, 56, 74].map((yy, i) => <path key={yy} d={`M-46 ${yy} H${[46, 36, 20][i]}`} stroke={colors.ink} strokeWidth={6} strokeLinecap="round" />)}
		</g>
	</svg>
);

const OfficerCheck: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '10-08/OfficerCheck', beat, beats);
	const no = cue('No.');
	const take = cue('Take these');
	const officer = cue('the extension');
	const dealer = cue('or agro');
	const label = cue('follow the label');
	const m = ease(f, take - 4, take + 20);
	const card = (x: number, at: number, e: string, t: string) =>
		f < at ? null : (
			<Panel x={x} y={0} w={410} h={330} style={{transform: `scale(${pop(f, fps, at)})`}}>
				<div style={{fontSize: 180, lineHeight: 1.2, textAlign: 'center'}}>{e}</div>
				{e === '🏪' ? <div style={{position: 'absolute', left: 102, top: 4, width: 112, height: 90, borderRadius: 10, background: colors.good, fontSize: 56, lineHeight: '84px', textAlign: 'center'}}>🌱</div> : null}
				<div style={{fontSize: 41, fontWeight: 800, textAlign: 'center'}}>{t}</div>
			</Panel>
		);
	return (
		<>
			<Phone x={20} y={0} w={400} h={630} bg="#FBF9F4">
				<div style={{padding: '14px 20px', fontSize: 34, fontWeight: 700, lineHeight: 1.3}}>
					<div style={{fontSize: 60, lineHeight: 1.2}}>🤖</div>
					3 ideas:
					{['Fungus', 'Plant food', 'Water'].map((t, i) => (
						<div key={t} style={{marginTop: 18, background: 'white', border: `3px solid ${colors.line}`, borderRadius: 18, padding: '12px 18px', fontSize: 38}}><span style={{color: BLUE, fontWeight: 900}}>{i + 1}</span> {t}</div>
					))}
				</div>
			</Phone>
			<Bottle x={lerp(1060, 930, m)} y={lerp(330, 510, m)} s={lerp(1.75, 0.82, m)} hot={appear(f, label, 10)} />
			<Abs x={680} y={230} o={1 - m} s={pop(f, fps, 8)} style={{fontSize: 150}}>💵</Abs>
			<Arrow x1={850} y1={330} x2={925} y2={330} p={f < take ? ease(f, 14, 30) : 0} color={colors.muted} />
			<Abs x={1250} y={170} o={(1 - m) * appear(f, 10)} style={{fontSize: 150, fontWeight: 900, color: colors.bad}}>{f < no ? '?' : ''}</Abs>
			{f >= no && m < 1 ? <div style={{opacity: 1 - m}}><Mark x={1060} y={350} s={pop(f, fps, no)} size={300} /></div> : null}
			<Arrow x1={440} y1={165} x2={760} y2={165} p={ease(f, take, officer)} w={16} />
			{f >= take ? <Tag x={600} y={90} mid text="Is this right?" size={42} s={pop(f, fps, take + 8)} /> : null}
			{card(790, officer, '👩🏿‍💼', 'Extension officer')}
			{card(1250, dealer, '🏪', 'Agro-dealer')}
			{f >= label ? <Tag x={1060} y={510} text="📖 Follow the label" size={56} s={pop(f, fps, label)} color={colors.good} /> : null}
		</>
	);
};

/* ---------- beat 6: ask again -------------------------------------------- */

const AskAgain: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-08/AskAgain', beat, beats);
	const asks: [string, string, string, number, string][] = [
		['✂️', 'Shorter', 'Make it shorter.', cue('Make it shorter'), 'Early blight, a fungus, makes brown spots. Remove infected leaves.'],
		['😊', 'Friendlier', 'Make it friendlier.', cue('Make it friendlier'), 'Hello! Early blight, a fungus, makes the brown spots. Please remove infected leaves. 🌱'],
		['🔤', 'Simpler words', 'Use simpler words.', cue('Use simpler'), 'Hello! A plant sickness makes the brown spots. Please pick off the sick leaves. 🌱'],
		['🌍', 'Your language', 'Translate it into Swahili.', cue('Translate it'), 'Habari! Ugonjwa wa mmea unaleta madoa ya kahawia. Tafadhali ondoa majani yenye ugonjwa.'],
	];
	const end = cue('Each time');
	const msgs: Msg[] = [
		{at: -30, text: 'One possible reason is early blight, a fungal disease of tomato plants. It causes brown spots with rings on the lower leaves first. Infected leaves should be removed, and the foliage should be kept dry when you irrigate.'},
		...asks.flatMap(([, , ask, at, ans]): Msg[] => [{me: true, at, text: ask}, {at: at + 12, think: 6, type: 14, text: ans}]),
	];
	return (
		<>
			<Chat x={0} y={0} w={1130} h={636} f={f} msgs={msgs} size={36} />
			{asks.map(([e, t, , at], i) => {
				const on = f >= at;
				const hot = on && f < (asks[i + 1]?.[3] ?? end) ? 1 : 0;
				return (
					<Abs key={t} x={1180} y={14 + i * 154} w={516} h={130} style={{boxSizing: 'border-box', background: on ? 'white' : '#F1ECE1', border: `5px solid ${on ? topic.accent : colors.line}`, borderRadius: 26, boxShadow: `0 0 0 ${hot * 9}px ${topic.soft}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', fontSize: 44, fontWeight: 800, color: on ? colors.ink : '#A79F8E'}}>
						<span style={{fontSize: 60, opacity: on ? 1 : 0.35}}>{e}</span>{t}
						{on ? <Mark ok x={500} y={6} s={pop(f, fps, at + 26)} size={62} /> : null}
					</Abs>
				);
			})}
		</>
	);
};

/* ---------- beat 7: a draft notice ---------------------------------------- */

/** Words with a hand-drawn green ring that grows round them (p 0..1). */
export const Circled: React.FC<{p: number; children: React.ReactNode}> = ({p, children}) => (
	<span style={{position: 'relative'}}>
		{children}
		<span style={{position: 'absolute', left: -12, right: -12, top: -4, bottom: -8, boxSizing: 'border-box', border: `7px solid ${colors.good}`, borderRadius: 40, clipPath: `inset(-10px ${(1 - p) * 100}% -10px 0)`, opacity: p > 0.02 ? 1 : 0}} />
	</span>
);

const DraftNotice: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '10-08/DraftNotice', beat, beats);
	const out = cue('a notice');
	const X = 800;
	const marks = [
		{at: cue('names,'), label: 'Names', x: X + 373, y: 508, w: 148},
		{at: cue('dates,'), label: 'Dates', x: X + 64, y: 140, w: 400},
		{at: cue('times and'), label: 'Times', x: X + 512, y: 140, w: 125},
		{at: cue('numbers'), label: 'Numbers', x: X + 369, y: 416, w: 24},
	];
	const you = cue('You are responsible');
	const pen = marks.reduce((p, m) => {
		const g = ease(f, m.at - 8, m.at + 2);
		return {x: lerp(p.x, m.x + m.w * ease(f, m.at + 2, m.at + 16), g), y: lerp(p.y, m.y + 44, g)};
	}, {x: X + 760, y: 620});
	const ring = (i: number) => ease(f, marks[i].at + 2, marks[i].at + 16);
	const line: React.CSSProperties = {position: 'absolute', fontWeight: 700, fontSize: 50, whiteSpace: 'nowrap', lineHeight: '68px'};
	return (
		<>
			<Chat x={0} y={0} w={690} h={330} f={f} size={38} msgs={[{me: true, at: 2, text: 'Write a short notice for our co-op meeting.', type: 20}, {at: 30, think: 16, text: 'Here is a draft. 📄'}]} />
			{marks.map((m, i) => {
				const on = f >= m.at + 10;
				return (
					<Abs key={m.label} x={(i % 2) * 350} y={370 + Math.floor(i / 2) * 82} o={appear(f, m.at - 6, 8)} style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 48, fontWeight: 800}}>
						<span style={{width: 58, height: 58, boxSizing: 'border-box', borderRadius: 14, border: `5px solid ${on ? colors.good : colors.muted}`, color: 'white', background: on ? colors.good : 'white', textAlign: 'center', lineHeight: '48px', fontSize: 42}}>{on ? '✓' : ''}</span>
						{m.label}
					</Abs>
				);
			})}
			<Abs x={0} y={552} o={appear(f, you, 10)} s={f < you ? 0 : pop(f, fps, you)} origin="left center" style={{background: colors.good, color: 'white', borderRadius: 24, fontSize: 48, fontWeight: 800, padding: '10px 32px', whiteSpace: 'nowrap'}}>🙋🏾 I checked. Now I send it.</Abs>
			<Abs x={X + (1 - ease(f, out, out + 20)) * -300} y={0} w={820} h={630} o={ease(f, out, out + 14)} style={{background: '#FFFBEA', borderRadius: 10, boxShadow: '0 0 0 2px #E1D6B4, 10px 12px 0 #EADFC0'}}>
				<div style={{...line, left: 0, right: 0, textAlign: 'center', top: 20, fontSize: 60, fontWeight: 900}}>📌 CO-OP MEETING</div>
				<div style={{...line, left: 64, top: 140}}><Circled p={ring(1)}>Saturday 6 March</Circled><span style={{marginRight: 26}} /><Circled p={ring(2)}>10 am</Circled></div>
				<div style={{...line, left: 64, top: 232}}>At the primary school</div>
				<div style={{...line, left: 64, top: 324}}>About the broken water pump</div>
				<div style={{...line, left: 64, top: 416}}>Please bring&nbsp;<Circled p={ring(3)}>1</Circled>&nbsp;idea each</div>
				<div style={{...line, left: 64, top: 508}}>Chairperson:&nbsp;<Circled p={ring(0)}>Amina</Circled></div>
			</Abs>
			<Abs x={pen.x - 10} y={pen.y - 10} o={appear(f, marks[0].at - 16, 10) * (1 - appear(f, you, 12))} z={25} style={{fontSize: 110, lineHeight: 1}}>✍🏾</Abs>
		</>
	);
};

/* ---------- try and quiz ---------------------------------------------------- */

const FourBlanks: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	return (
		<>
			<Abs x={0} y={0} o={appear(f, 26)} style={{background: useTopic().soft, border: `4px solid ${useTopic().accent}`, borderRadius: '26px 26px 26px 6px', fontSize: 44, fontWeight: 700, padding: '4px 28px'}}>fertiliser</Abs>
			{PARTS.map((p, i) => (
				<Abs key={p.name} x={i * 252} y={92} w={238} h={240} s={pop(f, fps, 40 + i * 10)} style={{boxSizing: 'border-box', background: 'white', border: `5px dashed ${p.edge}`, borderRadius: 22, textAlign: 'center'}}>
					<div style={{paddingTop: 10}}><PartIcon i={i} size={72} /></div>
					<div style={{fontSize: 37, fontWeight: 800, color: p.edge}}>{p.name}</div>
					<div style={{fontSize: 40, color: '#B5AE9F', lineHeight: 1.2}}>________</div>
				</Abs>
			))}
		</>
	);
};

const MissingPart: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const r = revealFrame(lessonJson, beats[0].dur);
	const on = f >= r;
	const seg = (t: string, i: number) => <span style={{background: on ? PARTS[i].bg : undefined, borderRadius: 10, padding: '2px 8px'}}>{t}</span>;
	const tag = (x: number, t: string, i: number, d: number) => <Tag x={x} y={130} mid text={t} size={36} color={PARTS[i].edge} s={on ? pop(f, fps, r + d) : 0} />;
	return (
		<>
			<Abs x={0} y={6} w={1690} style={{boxSizing: 'border-box', background: useTopic().soft, border: `4px solid ${useTopic().accent}`, borderRadius: 28, fontSize: 45, fontWeight: 700, padding: '16px 24px', whiteSpace: 'nowrap'}}>
				{seg('I am a small maize farmer.', 0)} {seg('When is the best time to add fertiliser?', 1)}
			</Abs>
			{tag(310, 'Who ✓', 0, 4)}
			{tag(1040, 'What ✓', 1, 14)}
			{on ? (
				<Abs x={0} y={164} s={pop(f, fps, r + 50)} origin="left center" style={{background: PARTS[3].bg, border: `4px dashed ${PARTS[3].edge}`, borderRadius: 24, fontSize: 42, fontWeight: 800, padding: '6px 26px', whiteSpace: 'nowrap'}}>+ Explain simply in 4 sentences.</Abs>
			) : null}
		</>
	);
};

export const visuals: Record<string, Visual> = {OfficerHook, VagueChat, BuildQuestion, OfficerCheck, AskAgain, DraftNotice, FourBlanks, MissingPart};
