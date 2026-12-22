import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, pop} from '../../theme';
import type {Visual} from '../registry';
import {HAND} from './3-01';
import {Bucket, DbTable, KeyTag} from './5-01';
import {Abs, AppBar, Arrow, BLUE, NotePage, Hand, PHONE_UI as UI, Phone, PToast, Tag, Tap, cueClock, ease, hookCue, lerp, pushed, tryCountdown, typed} from './6-01';
import {AI, AiBlocks, AppInventor, B, BC, DragGhost, Mouse, PartIcon, mouseAt, paletteY} from './6-03';
import type {ABlock, AStep, AiPart} from './6-03';
import lessonJson from '../../lessons/6-05.json';

/* ================================================================== */
/* HERD BOOK KIT (exported; used by 6-06 and 6-07)                      */
/*  <HerdScreen/>    the Herd Book app; put it inside a 370 x 630 Phone  */
/*  <HerdDesigner/>  App Inventor with the Herd Book in the Designer     */
/*  <Tin/>           labelled tin with a window: a variable, or TinyDB   */
/*  <Slip/>          one record as a paper slip; flies from a to b       */
/*  <Workspace/>     dotted blocks area that can pan                     */
/*  <Restarting/>    black phone screen with a turning arrow             */
/*  herdAdd({...})   the blocks of when ButtonAdd.Click                  */
/* ================================================================== */

export const HERD: string[] = ['Goat | 12 | age 2', 'Cow | Bella | age 5', 'Goat | 13 | age 1'];
const FORM = [['Goat', '12', '2'], ['Cow', 'Bella', '5'], ['Goat', '13', '1']];
export const VAR = BC.variable;
export const TINY = BC.call;
const GREEN = '#2E8B57';

/* ---------- the app ----------------------------------------------------- */

type HPart = 'title' | 'spinner' | 'tag' | 'age' | 'add' | 'count' | 'list';
export type HerdProps = {animal?: string; tag?: string; age?: string; rows?: React.ReactNode[]; push?: number; open?: number; glow?: Partial<Record<HPart, number>>; s?: Partial<Record<HPart, number>>; title?: string; bar?: boolean};
/** y of the centre of each part, from the top of a 370 x 630 Phone. */
export const HY = {title: 131, spinner: 178, tag: 236, age: 294, add: 358, count: 417, list: 520, row: (i: number) => 466 + i * 46};

export const HerdScreen: React.FC<HerdProps> = ({animal = 'Goat', tag = '', age = '', rows = [], push = 0, open = 0, glow = {}, s = {}, title = 'My Herd Book', bar = true}) => {
	const at = (p: HPart, h: number, st: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', left: 18, right: 18, top: HY[p] - 45 - h / 2, height: h, boxSizing: 'border-box', display: 'flex', alignItems: 'center', fontSize: 28, fontWeight: 700, whiteSpace: 'nowrap', borderRadius: 10, transform: `scale(${s[p] ?? 1})`, boxShadow: glow[p] ? `0 0 0 ${7 * glow[p]!}px #F2B705` : 'none', opacity: (s[p] ?? 1) < 0.01 ? 0 : 1, ...st});
	const box: React.CSSProperties = {border: '3px solid #9A9F98', padding: '0 14px', background: 'white', borderRadius: 6};
	return (
		<div style={{position: 'absolute', inset: 0, fontFamily: UI, color: colors.ink}}>
			{bar ? <AppBar title={title} color="#6E8F4B" /> : null}
			<div style={at('title', 42, {fontSize: 31, fontWeight: 800})}>Add an animal</div>
			<div style={at('spinner', 50, {background: '#ECE6DA', padding: '0 14px', justifyContent: 'space-between'})}><span>{animal}</span><svg width={22} height={14}><path d="M1,1 H21 L11,13 Z" fill={colors.ink} /></svg></div>
			<div style={at('tag', 50, box)}>{tag || <span style={{color: '#8C8779', fontWeight: 500, fontSize: 26}}>Tag number or name</span>}</div>
			<div style={at('age', 50, box)}>{age || <span style={{color: '#8C8779', fontWeight: 500, fontSize: 26}}>Age in years</span>}</div>
			<div style={{...at('add', 64, {background: GREEN, color: 'white', justifyContent: 'center', fontSize: 34, fontWeight: 900}), transform: `scale(${(s.add ?? 1) * (1 - push * 0.08)})`}}>ADD</div>
			<div style={at('count', 42, {fontSize: 31})}>Animals:&nbsp;<span style={{color: BLUE, fontWeight: 900}}>{rows.length}</span></div>
			<div style={at('list', 152, {background: '#23282B', borderRadius: 6, display: 'block', overflow: 'hidden'})}>
				{rows.slice(-3).map((r, i) => <div key={i} style={{height: 46, lineHeight: '46px', padding: '0 14px', color: 'white', fontSize: 29, borderBottom: '2px solid #4A5256'}}>{r}</div>)}
			</div>
			{open > 0.01 ? (
				<div style={{position: 'absolute', left: 18, right: 18, top: HY.spinner - 45 + 26, background: 'white', border: '3px solid #9A9F98', borderRadius: 8, opacity: open, zIndex: 8, boxShadow: '0 10px 18px rgba(0,0,0,0.3)'}}>
					{['Goat', 'Cow', 'Sheep', 'Chicken', 'Pig'].map((a, i) => <div key={a} style={{height: 50, lineHeight: '50px', padding: '0 16px', fontSize: 30, fontWeight: 700, background: i === 0 ? '#FFE27A' : 'white'}}>{a}</div>)}
				</div>
			) : null}
		</div>
	);
};

export const Restarting: React.FC<{f: number; o?: number}> = ({f, o = 1}) =>
	o <= 0.01 ? null : (
		<div style={{position: 'absolute', left: 0, right: 0, top: -32, bottom: 0, background: '#0F1412', opacity: o, zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20}}>
			<svg width={130} height={130} viewBox="-50 -50 100 100"><g transform={`rotate(${f * 9})`}><path d="M0,-34 A34,34 0 1 1 -32,-11" fill="none" stroke="white" strokeWidth={9} strokeLinecap="round" /><path d="M-16,-36 L4,-50 V-20 Z" fill="white" /></g></svg>
			<div style={{color: 'white', fontSize: 38, fontWeight: 800}}>restart</div>
		</div>
	);

/* ---------- the tin ------------------------------------------------------ */

/** lid 0 = open (lid gone), 1 = closed. lines sit in the window. */
export const Tin: React.FC<{x: number; y: number; w?: number; h?: number; label: React.ReactNode; color?: string; lines?: React.ReactNode[]; lid?: number; size?: number; lineSize?: number; glow?: number; s?: number; o?: number; note?: React.ReactNode}> = ({x, y, w = 340, h = 330, label, color = VAR, lines = [], lid = 0, size = 42, lineSize = 32, glow = 0, s = 1, o = 1, note}) => {
	const ry = 24;
	const lab = size * 1.6;
	return (
		<Abs x={x} y={y} w={w} h={h} s={s} o={o} z={6}>
			<svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
				<defs><linearGradient id="tinG" x1="0" x2="1"><stop offset="0" stopColor="#8E979C" /><stop offset="0.2" stopColor="#E3E8EA" /><stop offset="0.6" stopColor="#B9C2C6" /><stop offset="1" stopColor="#7F888D" /></linearGradient></defs>
				{glow > 0.01 ? <path d={`M0,${ry} V${h - ry} A${w / 2},${ry} 0 0 0 ${w},${h - ry} V${ry} A${w / 2},${ry} 0 0 0 0,${ry} Z`} fill="none" stroke="#F2B705" strokeWidth={24 * glow} /> : null}
				<path d={`M0,${ry} V${h - ry} A${w / 2},${ry} 0 0 0 ${w},${h - ry} V${ry} Z`} fill="url(#tinG)" stroke="#6B7479" strokeWidth={4} />
				<ellipse cx={w / 2} cy={ry} rx={w / 2} ry={ry} fill="#4A5357" stroke="#6B7479" strokeWidth={4} />
				<path d={`M0,${h - ry - lab - 14} A${w / 2},${ry} 0 0 0 ${w},${h - ry - lab - 14} V${h - ry - 10} A${w / 2},${ry} 0 0 1 0,${h - ry - 10} Z`} fill={color} />
			</svg>
			<div style={{position: 'absolute', left: 16, right: 16, top: ry * 2 + 10, height: h - ry * 2 - lab - 36, background: '#FFFDF3', border: '4px solid #6B7479', borderRadius: 12, boxSizing: 'border-box', overflow: 'hidden', padding: '4px 12px'}}>
				{lines.map((l, i) => <div key={i} style={{fontFamily: UI, fontSize: lineSize, fontWeight: 700, lineHeight: 1.5, whiteSpace: 'nowrap', borderBottom: '2px solid #D9E3EE'}}>{l}</div>)}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: h - lab - 13, textAlign: 'center', color: 'white', fontSize: size, fontWeight: 900, lineHeight: `${lab}px`, whiteSpace: 'nowrap'}}>{label}</div>
			{lid > 0.01 ? (
				<svg width={w} height={60} style={{position: 'absolute', left: 0, top: -26 - (1 - lid) * 100, overflow: 'visible', opacity: Math.min(1, lid * 2), transform: `rotate(${(1 - lid) * -14}deg)`}}>
					<path d={`M-6,26 V46 A${w / 2 + 6},${ry} 0 0 0 ${w + 6},46 V26 Z`} fill="#8E979C" stroke="#6B7479" strokeWidth={4} />
					<ellipse cx={w / 2} cy={26} rx={w / 2 + 6} ry={ry} fill="#D5DBDE" stroke="#6B7479" strokeWidth={4} />
				</svg>
			) : null}
			{note ? <div style={{position: 'absolute', left: -60, right: -60, top: h + 12, textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted, whiteSpace: 'nowrap'}}>{note}</div> : null}
		</Abs>
	);
};

/** A record on paper; centre moves from a to b while p goes 0..1 (hidden at 0 and 1). */
export const Slip: React.FC<{a: [number, number]; b: [number, number]; p: number; text: React.ReactNode; size?: number; bend?: number; stay?: boolean; hand?: boolean}> = ({a, b, p, text, size = 32, bend = 70, stay, hand}) =>
	p <= 0 || (p >= 1 && !stay) ? null : (
		<div style={{position: 'absolute', left: lerp(a[0], b[0], p), top: lerp(a[1], b[1], p) - Math.sin(p * Math.PI) * bend, transform: 'translate(-50%,-50%)', background: '#FFFDF3', border: '4px solid #F2B705', borderRadius: 10, padding: '6px 18px', fontFamily: hand ? HAND : UI, color: hand ? '#27408B' : colors.ink, fontSize: size, fontWeight: 700, whiteSpace: 'nowrap', zIndex: 35, boxShadow: '0 8px 14px rgba(0,0,0,0.25)'}}>{text}</div>
	);

export const Workspace: React.FC<{x: number; y: number; w: number; h: number; px?: number; py?: number; children?: React.ReactNode}> = ({x, y, w, h, px = 0, py = 0, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', borderRadius: 22, background: '#FDFDFB', backgroundImage: 'radial-gradient(#D5DACD 2px, transparent 2px)', backgroundSize: '34px 34px', border: '3px solid #C9D3BC', boxSizing: 'border-box'}}>
		<div style={{position: 'absolute', left: px, top: py}}>{children}</div>
	</div>
);

/* ---------- the blocks ---------------------------------------------------- */

const showList = (): ABlock[] => [
	B.set('elem', 'ListViewAnimals', 'Elements', B.getVar('g2', 'global animals')),
	B.set('cnt', 'LabelCount', 'Text', B.join('cj', [B.text('ct', 'Animals: '), B.other('len', BC.list, 'value', [B.row(['length of list', 'list'], B.getVar('g3', 'global animals'))])])),
];
/** when ButtonAdd.Click, as far as it is built. */
export const herdAdd = ({cond = true, alert = true, add = true, store = true, show = true, speak = false}: {cond?: boolean; alert?: boolean; add?: boolean; store?: boolean; show?: boolean; speak?: boolean} = {}): ABlock =>
	B.when('when', 'ButtonAdd', 'Click', cond ? [
		B.iff('if', B.other('emp', BC.text, 'value', [B.row(['is empty'], B.get('tt', 'TextBoxTag', 'Text'))]),
			alert ? [B.call('al', 'Notifier1', 'ShowAlert', [['notice', B.text('alt', 'Please type the tag or name')]])] : [],
			add ? [
				B.addItems('add', B.getVar('g1', 'global animals'), B.join('join', [B.get('j1', 'SpinnerType', 'Selection'), B.text('j2', ' | '), B.get('j3', 'TextBoxTag', 'Text'), B.text('j4', ' | age '), B.get('j5', 'TextBoxAge', 'Text')])),
				...(store ? [B.call('st', 'TinyDB1', 'StoreValue', [['tag', B.text('stt', 'animals')], ['valueToStore', B.getVar('g4', 'global animals')]])] : []),
				...(show ? showList() : []),
				...(speak ? [B.call('sp', 'TextToSpeech1', 'Speak', [['message', B.text('spt', 'Saved')]])] : []),
			] : []),
	] : []);
const herdInit = (get: boolean, show: boolean): ABlock =>
	B.when('init', 'Screen1', 'Initialize', [
		...(get ? [B.setVar('sv', 'global animals', B.call('gv', 'TinyDB1', 'GetValue', [['tag', B.text('gvt', 'animals')], ['valueIfTagNotThere', B.emptyList('gve')]], true))] : []),
		...(show ? showList() : []),
	]);

/* ---------- App Inventor with the herd book -------------------------------- */

export const HERD_PARTS: AiPart[] = [
	{type: 'Label', name: 'LabelTitle'}, {type: 'Spinner', name: 'SpinnerType'}, {type: 'TextBox', name: 'TextBoxTag'}, {type: 'TextBox', name: 'TextBoxAge'}, {type: 'Button', name: 'ButtonAdd'}, {type: 'Label', name: 'LabelCount'}, {type: 'ListView', name: 'ListViewAnimals'}, {type: 'Notifier', name: 'Notifier1'},
];
export const HerdDesigner: React.FC<{tiny?: number; open?: string; scroll?: number; hotItem?: string; props?: [string, React.ReactNode][]; screen?: React.ReactNode; children?: React.ReactNode; selected?: string}> = ({tiny = 0, open = 'User Interface', scroll, hotItem, props, screen, children, selected}) => {
	const sel = selected ?? (tiny > 0 ? 'TinyDB1' : 'Screen1');
	const list: AiPart[] = [{type: 'Screen', name: 'Screen1'}, ...HERD_PARTS, ...(tiny > 0 ? [{type: 'TinyDB', name: 'TinyDB1'}] : [])];
	return (
		<AppInventor project="LivestockRegister" open={open} scroll={scroll} hotItem={hotItem} selected={sel} parts={[HERD_PARTS[7], ...(tiny > 0 ? [{type: 'TinyDB', name: 'TinyDB1', s: tiny}] : [])]} props={props ?? (sel === 'TinyDB1' ? [['Namespace', 'TinyDB1']] : [['AlignHorizontal', 'Left : 1'], ['Title', 'My Herd Book'], ['ScreenOrientation', 'Portrait']])}>
			<div style={{position: 'absolute', left: AI.PH.x + 10, top: AI.PH.y + 28, width: AI.PH.w - 20, height: AI.PH.h - 38, background: 'white', overflow: 'hidden', borderRadius: '0 0 14px 14px'}}>
				<div style={{position: 'absolute', left: 0, top: 0, width: 344, height: 572, transform: 'scale(0.9, 0.655)', transformOrigin: '0 0'}}>{screen ?? <HerdScreen />}</div>
			</div>
			<div style={{position: 'absolute', left: AI.COMP.x + 2, top: AI.Y + AI.HEAD, width: AI.COMP.w - 6, height: 436, background: 'white', paddingTop: 8, boxSizing: 'border-box'}}>
				{list.map((p, i) => (
					<div key={p.name} style={{height: 40, marginLeft: i ? 34 : 6, marginRight: 8, display: 'flex', alignItems: 'center', gap: 12, padding: '0 10px', fontSize: 27, fontWeight: 700, borderRadius: 8, background: p.name === sel ? '#CFE3AE' : 'transparent', whiteSpace: 'nowrap'}}><PartIcon type={p.type} />{p.name}</div>
				))}
			</div>
			{children}
		</AppInventor>
	);
};

/* ---------- hook: water and ink -------------------------------------------- */

const WaterInk: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lessonJson, beats[0].dur);
	const tW = 14;
	const tWait = cue('Wait');
	const tGone = cue('Gone');
	const tP = cue('Now write');
	const tBox = cue('put it in a box');
	const tLid = cue('with a lid');
	const tTom = cue('Tomorrow');
	const tStill = cue('still there');
	const tApp = cue('Today our app');
	const w = ease(f, tW, tWait - 10);
	const dry = ease(f, tWait, tGone + 4);
	const drop = ease(f, tBox - 2, tBox + 22);
	const night = f > tTom - 4 && f < tStill;
	const lid = f < tLid ? 0 : f < tStill - 4 ? ease(f, tLid, tLid + 16) : 1 - ease(f, tStill - 4, tStill + 10);
	const right = f < tP - 6 ? 0 : pop(f, fps, tP - 6);
	return (
		<div style={{position: 'relative', width: 1700, height: 460}}>
			<Abs x={150} y={-22} s={pop(f, fps, 4)} style={{fontSize: 390, lineHeight: 1.2}}>🖐🏾</Abs>
			<div style={{position: 'absolute', left: 268, top: 258, fontFamily: HAND, fontWeight: 700, fontSize: 82, lineHeight: 1.1, color: '#BFE9FF', textShadow: '0 0 10px #4DB3E8, 0 0 3px #1E86C2', whiteSpace: 'nowrap', clipPath: `inset(-20% ${(1 - w) * 100}% -20% -5%)`, opacity: 1 - dry, filter: `blur(${dry * 5}px)`, zIndex: 6}}>Goat 12</div>
			{dry > 0 && dry < 1 ? [0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 300 + i * 80, top: 240 - dry * (70 + i * 18), fontSize: 50, color: '#4DB3E8', opacity: Math.sin(dry * Math.PI), zIndex: 7, fontWeight: 900}}>≈</div>) : null}
			{f < tWait ? <div style={{position: 'absolute', left: 250 + w * 260, top: 318, fontSize: 90, lineHeight: 1, zIndex: 8}}>👆🏾</div> : null}
			<Tag x={350} y={420} mid text="✗ gone" color={colors.bad} s={f < tGone ? 0 : pop(f, fps, tGone)} size={62} />
			{right > 0 ? (
				<>
					<Tin x={1040} y={96} w={400} h={330} label="animals" color={TINY} s={right} lid={lid} size={50} lines={drop >= 1 ? [<span key="g" style={{fontFamily: HAND, fontSize: 66, color: '#27408B'}}>Goat 12</span>] : []} />
					{drop < 1 ? (
						<div style={{position: 'absolute', left: lerp(720, 1110, drop), top: lerp(150, 130, drop) - Math.sin(drop * Math.PI) * 170, width: 260, height: 130, transform: `scale(${right * lerp(1, 0.8, drop)})`, background: '#FFFDF3', border: '3px solid #D9CFAF', borderRadius: 8, boxShadow: '0 10px 18px rgba(0,0,0,0.22)', zIndex: 20}}>
							<Hand x={26} y={30} p={ease(f, tP + 4, tBox - 8)} size={66}>Goat 12</Hand>
						</div>
					) : null}
					<Abs x={1500} y={30} s={f < tTom - 4 ? 0 : 1} style={{fontSize: 130, lineHeight: 1}}>{night ? '🌙' : '☀️'}</Abs>
					<Tag x={850} y={330} mid text="✓ still there" color={colors.good} s={f < tStill ? 0 : pop(f, fps, tStill)} size={56} />
					<Abs x={1490} y={200} s={f < tApp ? 0 : pop(f, fps, tApp)} style={{fontSize: 190, lineHeight: 1}}>📱</Abs>
				</>
			) : null}
		</div>
	);
};

/* ---------- 1. the screen, and the tin -------------------------------------- */

const BuildHerd: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-05/BuildHerd', beat, beats);
	if (beat === 0) {
		const X = 560;
		const t = {spinner: cue('A Spinner'), tag: cue('boxes for tag'), age: cue('and age'), add: cue('a big green'), list: cue('and a List View')};
		const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
		const rows: [number, number, string, string, string][] = [
			[t.spinner, HY.spinner, 'Spinner', 'Spinner', 'choose the animal'],
			[t.tag, HY.tag, 'TextBox', 'TextBox', 'type the tag'],
			[t.age, HY.age, 'TextBox', 'TextBox', 'type the age'],
			[t.add, HY.add, 'Button', 'Button', 'press to add'],
			[t.list, HY.list, 'ListView', 'ListView', 'all your animals'],
		];
		const lines = f < t.list + 16 ? [] : HERD.slice(0, 1 + Math.floor((f - t.list - 16) / 9));
		return (
			<>
				<NotePage x={0} y={90} w={430} h={400} rot={-2}>
					<Hand x={84} y={4} p={1} size={50} color={colors.bad}>Herd book</Hand>
					{['Goat 12, 2 yrs', 'Cow Bella, 5 yrs', 'Goat 13, 1 yr'].map((l, i) => <Hand key={l} x={76} y={70 + i * 62} p={ease(f, 2 + i * 9, 16 + i * 9)} size={48}>{l}</Hand>)}
				</NotePage>
				<Arrow x1={446} y1={290} x2={540} y2={290} p={ease(f, 14, 30)} />
				<Phone x={X} y={2} bar="#5E7C3E" dy={(1 - pop(f, fps, 6)) * 100}>
					<HerdScreen tag="" rows={lines} s={{spinner: s(t.spinner), tag: s(t.tag), age: s(t.age), add: s(t.add), count: s(t.list), list: s(t.list)}} open={appear(f, t.spinner + 12, 6) * (1 - appear(f, t.tag - 8, 6))} glow={{spinner: f > t.spinner && f < t.tag ? 1 : 0, tag: f > t.tag && f < t.age ? 1 : 0, age: f > t.age && f < t.add ? 1 : 0, add: f > t.add && f < t.list ? 1 : 0, list: f > t.list ? 1 : 0}} />
				</Phone>
				{rows.map(([at, y, type, n, m], i) => (
					<React.Fragment key={i}>
						<Arrow x1={1010} y1={y} x2={X + 380} y2={y} p={ease(f, at + 4, at + 14)} w={7} color={colors.muted} />
						<Abs x={1024} y={y - 32} s={s(at)} origin="left center" style={{display: 'flex', alignItems: 'center', gap: 22, whiteSpace: 'nowrap', height: 52}}>
							<div style={{background: 'white', border: '4px solid #8DB05F', borderRadius: 12, padding: '0 16px', height: 52, boxSizing: 'border-box', fontSize: 34, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 10, width: 216}}><PartIcon type={type} size={30} />{n}</div>
							<div style={{fontSize: 42, fontWeight: 700}}>{m}</div>
						</Abs>
					</React.Fragment>
				))}
			</>
		);
	}
	const tV = cue('we make a variable');
	const tN = cue('called animals');
	const tE = cue('starting as') + 6;
	const tTin = cue('A variable is');
	const tIn = cue('Inside are');
	const X = 350;
	const name = f < tN ? 'name' : typed(f, tN, 16, 'animals') || ' ';
	const steps: AStep[] = [
		{at: tV - 14, len: 24, blocks: [{x: X, y: 200, b: B.initGlobal('v', 'name', null)}], from: {x: 330, y: 480}},
		{at: tN, len: 1, blocks: [{x: X, y: 200, b: B.initGlobal('v', name, null)}]},
		{at: tE, len: 26, blocks: [{x: X, y: 200, b: B.initGlobal('v', 'animals', B.emptyList('e'))}], from: {x: 420, y: 480}},
	];
	const pulse = 0.6 + 0.3 * Math.sin(f / 4);
	return (
		<AppInventor mode="blocks" project="LivestockRegister" parts={HERD_PARTS} drawer={f < tE - 10 ? 'Variables' : f < tE + 30 ? 'Lists' : undefined}>
			<AiBlocks f={f} steps={steps} fs={36} glow={{v: f > tTin ? pulse * 0.8 : 0}} />
			<Tag x={X + 10} y={330} text="variable = labelled tin" color={VAR} size={54} s={f < tTin ? 0 : pop(f, fps, tTin)} />
			<Abs x={X + 10} y={400} o={appear(f, tIn, 10)} style={{fontSize: 46, fontWeight: 700}}>The lines of the herd book go inside.</Abs>
			{f > tN - 4 ? <Tin x={1240} y={190} w={400} h={400} size={56} label="animals" s={pop(f, fps, tN - 4)} glow={f > tTin && f < tIn ? pulse : 0} lines={HERD.map((l, i) => <span key={l} style={{color: '#9AA39E', opacity: 0.85 * appear(f, tIn + 6 + i * 10, 8)}}>{l}</span>)} lineSize={38} /> : null}
			<Tag x={1440} y={350} mid text="empty" color={colors.muted} size={46} s={f > tE + 24 && f < tIn ? pop(f, fps, tE + 24) : 0} />
		</AppInventor>
	);
};

/* ---------- 2. add a line; the surprise -------------------------------------- */

const FS = 26;
const AX = 1325; // phone on the right

const AddLine: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-05/AddLine', beat, beats);
	if (beat === 0) {
		const tap1 = 26;
		const tIf = cue('if the tag');
		const tMsg = cue('show a message');
		const tNot = cue('If not');
		const tJ = [cue('animal, tag'), cue('tag and age'), cue('age into')];
		const tap2 = cue('into one line') + 16;
		const at = (b: ABlock) => [{x: 24, y: 20, b}];
		const steps: AStep[] = [
			{at: -90, len: 1, blocks: at(herdAdd({cond: false}))},
			{at: tIf - 14, len: 22, blocks: at(herdAdd({alert: false, add: false})), from: {x: 300, y: 420}},
			{at: tMsg - 14, len: 20, blocks: at(herdAdd({add: false})), from: {x: 400, y: 460}},
			{at: tNot - 12, len: 22, blocks: at(herdAdd({store: false, show: false})), from: {x: 300, y: 560}},
			{at: tJ[0] + 14, len: 20, blocks: at(herdAdd({store: false})), from: {x: 300, y: 640}},
		];
		const g = 0.55 + 0.25 * Math.sin(f / 4);
		const j = (i: number, end: number) => (f > tJ[i] && f < end ? 0.9 : 0);
		const alertOn = f > tMsg - 6 && f < tNot + 6;
		const inTin = f > tap2 + 30;
		const fly = ease(f, tap2 + 6, tap2 + 30);
		const tinS = f < tJ[1] ? 0 : pop(f, fps, tJ[1]);
		return (
			<>
				<Workspace x={0} y={0} w={1290} h={636} py={-6}>
					<AiBlocks f={f} steps={steps} fs={FS} glow={{when: f > 10 && f < tIf - 6 ? g : 0, emp: f > tIf && f < tMsg ? g : 0, al: alertOn ? g : 0, j1: j(0, tJ[1]), j3: j(1, tJ[2]), j5: j(2, tap2), add: f > tap2 ? g : 0}} />
				</Workspace>
				<Phone x={AX} y={2} bar="#5E7C3E">
					<HerdScreen tag={typed(f, tJ[0] - 14, 6, '12')} age={typed(f, tJ[1] - 8, 6, '2')} rows={inTin ? HERD.slice(0, 1) : []} push={Math.max(pushed(f, tap1), pushed(f, tap2))} glow={{tag: f > tIf && f < tMsg ? 1 : j(1, tJ[2]), spinner: j(0, tJ[1]), age: j(2, tap2), count: f > tap2 + 30 ? 1 : 0}} />
					<PToast text="Please type the tag or name" s={alertOn ? pop(f, fps, tMsg - 6) : 0} color="#3A4146" />
				</Phone>
				<Tap x={AX + 185} y={HY.add + 6} f={f} at={[tap1, tap2]} o={f < tMsg ? 1 : appear(f, tap2 - 18, 8) * (1 - appear(f, tap2 + 18, 8))} size={110} />
				<Tin x={1000} y={236} w={280} h={232} size={38} label="animals" lineSize={28} s={tinS} lines={inTin ? HERD.slice(0, 1) : []} glow={inTin ? 0.8 : 0} />
				<Slip a={[AX + 185, HY.add - 60]} b={[1140, 330]} p={fly} text={HERD[0]} />
				<Slip a={[AX + 185, HY.add - 60]} b={[AX + 185, HY.row(0)]} p={fly} text={HERD[0]} bend={0} />
			</>
		);
	}
	const n = [6, 16, 26];
	const tR = cue('Restart');
	const tG = cue('Gone');
	const tM = cue('only in memory');
	const tW = cue('like water');
	const cnt = f > tG - 4 ? 0 : n.filter((a) => f > a).length;
	const X = 130;
	const gone = f > tG - 4;
	const lit = f > tM;
	return (
		<>
			<Phone x={X} y={2} bar="#5E7C3E">
				<HerdScreen animal={FORM[Math.max(0, cnt - 1)][0]} tag={gone ? '' : FORM[Math.max(0, cnt - 1)][1]} age={gone ? '' : FORM[Math.max(0, cnt - 1)][2]} rows={HERD.slice(0, cnt)} glow={{list: gone ? 0.9 : 0}} />
				<Restarting f={f} o={f > tR && f < tG - 4 ? 1 : 0} />
			</Phone>
			<Tin x={640} y={100} w={400} h={360} size={54} label="animals" lines={HERD.slice(0, cnt)} lineSize={38} glow={lit && f < tW ? 0.8 : 0} />
			{gone ? HERD.map((l, i) => {
				const p = ease(f, tG - 4 + i * 4, tG + 26 + i * 4);
				return <div key={l} style={{position: 'absolute', left: 670, top: 180 + i * 57 - p * 190, fontSize: 38, fontWeight: 700, opacity: 0.9 * (1 - p), filter: `blur(${p * 6}px)`, color: '#1E86C2', zIndex: 20}}>{l}</div>;
			}) : null}
			<Tag x={840} y={530} mid text="only in memory" color={VAR} size={52} s={lit ? pop(f, fps, tM) : 0} />
			<Tag x={X + 185} y={524} mid text="✗ Gone!" color={colors.bad} size={68} s={gone ? pop(f, fps, tG) : 0} />
			<Abs x={1180} y={60} o={appear(f, tW - 10, 10)} style={{fontSize: 400, lineHeight: 1.2}}>🖐🏾</Abs>
			<div style={{position: 'absolute', left: 1308, top: 350, fontFamily: HAND, fontWeight: 700, fontSize: 82, lineHeight: 1.1, color: '#BFE9FF', textShadow: '0 0 10px #4DB3E8, 0 0 3px #1E86C2', whiteSpace: 'nowrap', opacity: appear(f, tW - 10, 10) * (1 - 0.85 * ease(f, tW + 6, tW + 40)), zIndex: 9}}>Goat 12</div>
		</>
	);
};

/* ---------- 3. TinyDB --------------------------------------------------------- */

const TinyLabel: React.FC = () => <>💾 animals</>;

const SaveLoad: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-05/SaveLoad', beat, beats);
	const g = 0.55 + 0.25 * Math.sin(f / 4);
	if (beat === 0) {
		const tB = cue('Every time');
		const tD = cue('D B means');
		if (f < tB - 4) {
			const y = paletteY('Storage', 'TinyDB', 150);
			const drop = Math.min(tD - 8, cue('from Storage') + 26);
			const pts: [number, number, number][] = [[0, 380, 400], [20, 130, y], [drop, 640, 590]];
			const m = mouseAt(f, pts, 26);
			return (
				<HerdDesigner open="Storage" scroll={150} hotItem={f > 8 && f < drop ? 'TinyDB' : undefined} tiny={f > drop ? pop(f, fps, drop) : 0}>
					{f > 20 && f < drop ? <DragGhost x={m.x + 20} y={m.y + 40} type="TinyDB" /> : null}
					<Tag x={850} y={330} mid text={<>💾 TinyDB · DB = <u>d</u>ata<u>b</u>ase</> as unknown as string} color={TINY} size={70} s={f > tD ? pop(f, fps, tD) : 0} />
					<Mouse f={f} pts={pts} kind={f > 20 && f < drop ? 'hand' : 'arrow'} travel={26} />
				</HerdDesigner>
			);
		}
		const tSt = cue('call Store') - 4;
		const tTag = cue('with the tag');
		const tLab = cue('The tag is');
		const at = (b: ABlock) => [{x: 24, y: 20, b}];
		const steps: AStep[] = [
			{at: -90, len: 1, blocks: at(herdAdd({store: false}))},
			{at: tSt - 22, len: 26, blocks: at(herdAdd()), from: {x: 380, y: 760}},
		];
		const tick = [tSt + 14, tSt + 44, tSt + 74];
		const cnt = tick.filter((a) => f > a + 22).length;
		const form = FORM[Math.min(2, tick.filter((a) => f > a + 24).length)];
		const k = tick.findIndex((a) => f > a && f < a + 24);
		return (
			<>
				<Workspace x={0} y={0} w={1290} h={636} py={-158}>
					<AiBlocks f={f} steps={steps} fs={FS} glow={{add: f < tSt - 10 ? g : 0, st: f > tSt + 4 && f < tTag ? g : 0, stt: f > tTag ? 0.9 : 0}} />
				</Workspace>
				<Tin x={985} y={112} w={296} h={284} color={TINY} label={<TinyLabel />} size={36} lineSize={28} s={f < tSt - 16 ? 0 : pop(f, fps, tSt - 16)} lines={HERD.slice(0, cnt)} glow={f > tTag ? g : 0} />
				<Phone x={AX} y={2} bar="#5E7C3E">
					<HerdScreen animal={form[0]} tag={form[1]} age={form[2]} rows={HERD.slice(0, cnt)} push={Math.max(...tick.map((a) => pushed(f, a)))} />
				</Phone>
				{f < tick[2] + 30 ? <Tap x={AX + 185} y={HY.add + 6} f={f} at={tick} size={110} o={appear(f, tSt - 6, 8) * (1 - appear(f, tick[2] + 16, 10))} /> : null}
				{k >= 0 ? <Slip a={[AX + 150, HY.list]} b={[1133, 220]} p={ease(f, tick[k], tick[k] + 24)} text={HERD[k]} /> : null}
				<Tag x={1002} y={428} text="tag = label" color={TINY} size={48} s={f > tLab ? pop(f, fps, tLab) : 0} />
				<Arrow x1={735} y1={380} x2={974} y2={362} p={ease(f, tLab + 4, tLab + 18)} color={TINY} />
			</>
		);
	}
	if (beat === 1) {
		const tG = cue('Get Value') - 4;
		const tR = cue('Restart now');
		const tB = cue('The animals come');
		const tI = cue('Written in');
		const at = (b: ABlock) => [{x: 24, y: 24, b}];
		const steps: AStep[] = [
			{at: -90, len: 1, blocks: at(herdInit(false, false))},
			{at: tG - 18, len: 24, blocks: at(herdInit(true, false)), from: {x: 300, y: 430}},
			{at: tG + 14, len: 22, blocks: at(herdInit(true, true)), from: {x: 300, y: 560}},
		];
		const on = tB - 8;
		const land = HERD.map((_, i) => on + 20 + i * 9);
		const cnt = land.filter((a) => f > a).length;
		return (
			<>
				<Workspace x={0} y={0} w={1290} h={636}>
					<AiBlocks f={f} steps={steps} fs={26.5} glow={{init: f < tG - 14 || (f > on - 8 && f < on + 12) ? g : 0, gv: f > tG + 6 && f < tR ? g : f >= on + 10 ? g : 0}} />
				</Workspace>
				<Tin x={965} y={346} w={318} h={284} color={TINY} label={<TinyLabel />} size={36} lineSize={29} lines={HERD} glow={f > tG && f < tR ? g : 0} lid={f < tG ? 1 : 1 - ease(f, tG, tG + 14)} />
				<Phone x={AX} y={2} bar="#5E7C3E">
					<HerdScreen rows={HERD.slice(0, cnt)} glow={{list: cnt === 3 ? 0.9 : 0}} />
					<Restarting f={f} o={f > tR && f < on ? 1 : 0} />
				</Phone>
				{HERD.map((l, i) => <Slip key={l} a={[1120, 460]} b={[AX + 185, HY.row(i)]} p={ease(f, land[i] - 20, land[i])} text={l} />)}
				<Tag x={AX + 185} y={265} mid text="✓ 3 animals" color={colors.good} size={52} s={cnt === 3 ? pop(f, fps, land[2]) : 0} />
				<Tag x={30} y={560} text="✒️ written in ink" color="#27408B" size={58} s={f > tI ? pop(f, fps, tI) : 0} />
			</>
		);
	}
	const tA = cue('Small a');
	const tBig = cue('and big A');
	const tD = cue('are two');
	const p = ease(f, tA + 4, tA + 26);
	const lid = 1 - ease(f, tBig + 6, tBig + 20);
	const name = (a: string) => <><span style={{fontSize: 92, color: '#FFE27A'}}>{a}</span>nimals</>;
	return (
		<>
			<Tin x={180} y={110} w={480} h={440} color={TINY} size={70} lineSize={48} label={name('a')} s={pop(f, fps, 0)} lines={p >= 1 ? HERD : []} />
			<Tin x={1040} y={110} w={480} h={440} color={TINY} size={70} lineSize={48} label={name('A')} s={pop(f, fps, 4)} lid={lid} />
			<Slip a={[60, 30]} b={[420, 160]} p={p} text="3 animals" size={48} />
			<Abs x={1330} y={-10} o={appear(f, tBig - 4, 8) * (1 - appear(f, tD + 10, 10))} style={{fontSize: 130, lineHeight: 1}} z={30}>✋🏾</Abs>
			<Tag x={1280} y={270} mid text="empty" color={colors.muted} size={64} s={f > tBig + 18 ? pop(f, fps, tBig + 18) : 0} />
			<Abs x={775} y={230} w={150} s={f < tD - 6 ? 0 : pop(f, fps, tD - 6)} style={{fontSize: 190, fontWeight: 900, color: colors.bad, textAlign: 'center', lineHeight: 1}}>≠</Abs>
			<Tag x={1280} y={590} mid text="✗ a different box" color={colors.bad} size={50} s={f < tD ? 0 : pop(f, fps, tD)} />
			<Tag x={420} y={590} mid text="✓ saved here" color={colors.good} size={50} s={p >= 1 ? pop(f, fps, tA + 26) : 0} />
		</>
	);
};

/* ---------- 4. where the data lives --------------------------------------------- */

export const GOAT_KEY = 'farms/0042/goat-12.jpg';
const Mini: React.FC<{x: number; y: number; w?: number; s?: number; hot?: number; children?: React.ReactNode}> = ({x, y, w = 110, s = 1, hot = 0, children}) => (
	<Abs x={x} y={y} w={w} h={w * 1.65} s={s} style={{background: '#26302B', borderRadius: w * 0.15, padding: w * 0.06, boxSizing: 'border-box', boxShadow: hot ? `0 0 0 ${8 * hot}px #F2B705` : '0 6px 10px rgba(0,0,0,0.2)'}}>
		<div style={{height: '100%', borderRadius: w * 0.1, background: 'white', overflow: 'hidden', textAlign: 'center'}}>
			<div style={{height: w * 0.2, background: '#6E8F4B'}} />
			{children}
		</div>
	</Abs>
);

const WhereLives: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-05/WhereLives', 0, beats);
	const tOnly = cue('Only this phone');
	const tCo = cue('For the whole');
	const tMany = cue('many phones');
	const tReg = cue('like the register');
	const tPh = cue("And a goat's");
	const tBu = cue('goes in a storage');
	const tKey = cue('The database keeps');
	const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
	const head = (x: number, w: number, at: number, t: string, sub: string, tSub: number) => (
		<>
			<Abs x={x} y={8} w={w} o={appear(f, at, 10)} style={{textAlign: 'center', fontSize: 46, fontWeight: 900, whiteSpace: 'nowrap'}}>{t}</Abs>
			<Abs x={x} y={572} w={w} o={appear(f, tSub, 10)} style={{textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted, whiteSpace: 'nowrap'}}>{sub}</Abs>
		</>
	);
	const drop = ease(f, tBu, tBu + 26);
	const kp = ease(f, tKey - 6, tKey + 24);
	const pulse = (i: number) => ((f - tMany) / 34 + i / 3) % 1;
	const hot = f > tKey + 20 ? 1 : 0;
	const PX = [435, 645, 855];
	const card = (x: number, w: number, at: number, on: boolean) => <Abs x={x} y={-6} w={w} h={644} o={appear(f, at, 10)} style={{background: 'white', borderRadius: 30, border: `5px solid ${on ? '#C86B1A' : colors.line}`, boxSizing: 'border-box'}} />;
	return (
		<>
			{[[380, 690, tCo], [1090, 610, tPh]].map(([x, w, at]) => <Abs key={x} x={x} y={-6} w={w} h={644} o={0.6 * (1 - appear(f, at, 10))} style={{borderRadius: 30, border: `5px dashed ${colors.line}`, boxSizing: 'border-box'}} />)}
			{card(0, 360, 0, f < tCo)}
			{card(380, 690, tCo, f >= tCo && f < tPh)}
			{card(1090, 610, tPh, f >= tPh)}
			{head(0, 360, 2, '📱 TinyDB', '🔒 only this phone', tOnly)}
			{head(380, 690, tCo, '🗄️ Shared database', 'like the co-op register book', tReg)}
			{head(1090, 610, tPh, '🪣 Storage bucket', 'photos and big files', tBu + 20)}
			{/* pocket */}
			<Mini x={90} y={80 + (1 - pop(f, fps, 2)) * -60} w={180}>
				<div style={{fontSize: 70, lineHeight: 1.1, marginTop: 14}}>📓</div>
				<div style={{fontSize: 32, fontWeight: 800}}>Goat 12</div>
			</Mini>
			<svg width={300} height={270} style={{position: 'absolute', left: 30, top: 300, zIndex: 9}}><path d="M10,10 Q150,46 290,10 V200 Q290,256 150,256 Q10,256 10,200 Z" fill="#4A6C94" stroke="#2F4A6B" strokeWidth={6} /><path d="M24,34 Q150,68 276,34" fill="none" stroke="#F0D9A0" strokeWidth={5} strokeDasharray="14 10" /></svg>
			<Abs x={30} y={420} w={300} z={10} style={{textAlign: 'center', color: 'white', fontSize: 44, fontWeight: 800}}>my pocket</Abs>
			{/* shared */}
			{PX.map((x, i) => (
				<React.Fragment key={x}>
					<Mini x={x} y={76} w={118} s={s(tMany + i * 7)}><div style={{fontSize: 62, marginTop: 24}}>{['👩🏾', '👨🏿', '👵🏾'][i]}</div></Mini>
					{f > tMany + 24 ? (
						<svg width={1} height={1} style={{position: 'absolute', left: x + 59, top: 282, overflow: 'visible', zIndex: 8}}>
							<path d="M0,0 V52" stroke="#C86B1A" strokeWidth={8} strokeLinecap="round" strokeDasharray="2 16" />
							<circle cx={0} cy={pulse(i) < 0.5 ? pulse(i) * 104 : (1 - pulse(i)) * 104} r={11} fill="#F2B705" stroke="#C86B1A" strokeWidth={3} />
						</svg>
					) : null}
				</React.Fragment>
			))}
			<DbTable x={396} y={340} title="animals" size={29} rowH={54} o={appear(f, tMany + 14, 12)} cols={[{name: 'tag', w: 104}, {name: 'type', w: 100}, {name: 'photo_key', w: 446}]} rows={[['12', 'goat', kp >= 1 ? GOAT_KEY : ''], ['Bella', 'cow', '']]} rowLit={(i) => (i === 0 ? hot * 0.8 : 0)} />
			{/* bucket */}
			{f > tPh ? (
				<>
					<Abs x={1210} y={250} w={370} h={310} o={appear(f, tPh, 10)}><Bucket x={0} y={0} w={370} h={310} name="farm-photos" size={34} /></Abs>
					<div style={{position: 'absolute', left: 1295, top: lerp(74, 306, drop) - Math.sin(drop * Math.PI) * 24, width: 200, transform: `scale(${s(tPh)})`, zIndex: 12}}>
						<div style={{background: '#BFE1F2', border: '8px solid white', borderRadius: 10, height: 140, boxSizing: 'border-box', textAlign: 'center', fontSize: 96, lineHeight: 1.25, boxShadow: '0 6px 12px rgba(0,0,0,0.25)'}}>🐐</div>
					</div>
					<div style={{position: 'absolute', left: 1395, top: lerp(238, 470, drop) - Math.sin(drop * Math.PI) * 24, transform: `translate(-50%,-50%) scale(${s(tPh + 10)})`, zIndex: 13}}><KeyTag text={GOAT_KEY} size={34} /></div>
				</>
			) : null}
			{kp > 0 && kp < 1 ? <div style={{position: 'absolute', left: lerp(1395, 840, kp), top: lerp(470, 476, kp) - Math.sin(kp * Math.PI) * 60, transform: 'translate(-50%,-50%)', zIndex: 30}}><KeyTag text={GOAT_KEY} size={31} glow={1} /></div> : null}
		</>
	);
};

/* ---------- try it ---------------------------------------------------------------- */

const TryThree: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cd = tryCountdown(lessonJson, beats[0].dur);
	const animals = ['🐐', '🐄', '🐐'];
	return (
		<div style={{position: 'relative', height: 300}}>
			{animals.map((a, i) => {
				const at = cd.from + cd.dur * (0.2 + i * 0.27);
				const on = f > at;
				return (
					<Abs key={i} x={i * 320} y={10} w={290} h={270} s={pop(f, fps, 24 + i * 10)} style={{background: 'white', borderRadius: 30, border: `6px solid ${on ? colors.good : colors.line}`, boxSizing: 'border-box', textAlign: 'center'}}>
						<div style={{fontSize: 110, lineHeight: 1.25}}>{a}</div>
						<div style={{width: 88, height: 88, borderRadius: 44, margin: '0 auto', border: `6px solid ${on ? colors.good : '#B5AE9F'}`, background: on ? colors.good : 'white', color: 'white', fontSize: 62, fontWeight: 900, lineHeight: '76px', boxSizing: 'border-box', transform: `scale(${on ? pop(f, fps, at) : 1})`}}>{on ? '✓' : ''}</div>
					</Abs>
				);
			})}
		</div>
	);
};

export const visuals: Record<string, Visual> = {WaterInk, BuildHerd, AddLine, SaveLoad, WhereLives, TryThree};
