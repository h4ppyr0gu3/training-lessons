import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, pop} from '../../theme';
import type {Visual} from '../registry';
import {HiBox} from './2-05';
import {Abs, AppBar, Arrow, BLUE, PHONE_UI as UI, Phone, Tag, Tap, clamp, cueClock, ease, hookCue, lerp, pushed, typed} from './6-01';
import {AI, AiBlocks, AiProgram, AppInventor, B, BC, DragGhost, Mouse, PROJECT_MENU, PartIcon, aiState, blockItemY, menuAim, mouseAt, paletteY, partBox, compY} from './6-03';
import type {ABlock, AStep, AiPart, Placed} from './6-03';
import lessonJson from '../../lessons/6-04.json';

/* Exports for other lessons: <SpeechWaves>, <UsbStick>, <FileChip>. */

const GOLD = BC.event;

/* ---------- hook: when … do … ------------------------------------------ */

const WhenDo: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lessonJson, beats[0].dur);
	const pp = (at: number) => (f < at ? 0 : pop(f, fps, at));
	const t1 = cue('When the cock');
	const t2 = cue('the farmer');
	const wake = cue('wakes up');
	const t3 = cue('When the customer');
	const t4 = cue('the seller');
	const give = cue('gives the goods');
	const t5 = cue('When something');
	const t6 = cue('do something');
	const crow = f > t1 && f < t3 ? Math.sin((f - t1) / 3) * 6 : 0;
	const cell = (x: number, y: number, at: number, word: string, hot: boolean, kids: React.ReactNode) => (
		<Abs x={x} y={y} w={700} h={212} s={pp(at)} style={{background: 'white', borderRadius: 30, border: `6px solid ${hot ? GOLD : colors.line}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 26, padding: '0 28px'}}>
			<div style={{fontSize: 74, fontWeight: 900, color: GOLD, width: 222}}>{word}</div>
			{kids}
		</Abs>
	);
	const all = f >= t5;
	return (
		<div style={{position: 'relative', width: 1700, height: 460}}>
			{cell(60, 0, t1, 'WHEN', f < t2 || (all && f < t6), <>
				<div style={{fontSize: 140, transform: `rotate(${crow}deg)`}}>🐓</div>
				<div style={{fontSize: 90, opacity: 0.5 + 0.5 * Math.sin(f / 4)}}>🎵</div>
			</>)}
			{cell(940, 0, t2, 'DO', f >= t2 && f < t3, <div style={{fontSize: 150, transform: `scale(${f > wake ? 0.8 + 0.2 * pop(f, fps, wake) : 1})`}}>{f > wake ? '🧑🏾‍🌾☀️' : '🛌🏾'}</div>)}
			{cell(60, 240, t3, 'WHEN', f >= t3 && f < t4, <div style={{fontSize: 130, whiteSpace: 'nowrap'}}>🧑🏿<span style={{display: 'inline-block', transform: `translateX(${lerp(-40, 20, ease(f, t3 + 14, t3 + 34))}px)`}}>💵</span></div>)}
			{cell(940, 240, t4, 'DO', f >= t4 && f < give + 60, <div style={{fontSize: 130, whiteSpace: 'nowrap'}}>👩🏾‍💼<span style={{display: 'inline-block', transform: `translateX(${lerp(-60, 10, ease(f, give, give + 18))}px)`, opacity: appear(f, give - 4, 8)}}>🧺</span></div>)}
			<Arrow x1={776} y1={106} x2={924} y2={106} p={ease(f, t2 - 8, t2 + 6)} color={GOLD} w={14} />
			<Arrow x1={776} y1={346} x2={924} y2={346} p={ease(f, t4 - 8, t4 + 6)} color={GOLD} w={14} />
		</div>
	);
};

/* ---------- the Designer ------------------------------------------------ */

const P = {
	title: {type: 'Label', name: 'Label1', text: 'Welcome!'} as AiPart,
	box: {type: 'TextBox', name: 'TextBoxName', hint: 'Type your name'} as AiPart,
	btn: {type: 'Button', name: 'ButtonHello', text: 'Say hello', wide: true} as AiPart,
	ans: {type: 'Label', name: 'LabelAnswer', text: ''} as AiPart,
	tts: {type: 'TextToSpeech', name: 'TextToSpeech1'} as AiPart,
};
const FINAL = [P.title, P.box, P.btn, P.ans, P.tts];

/** Sound waves coming from (x, y); p runs with the frame. */
export const SpeechWaves: React.FC<{x: number; y: number; f: number; o?: number; color?: string; size?: number}> = ({x, y, f, o = 1, color = '#C86B1A', size = 1}) =>
	o <= 0.01 ? null : (
		<svg width={1} height={1} style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o, zIndex: 30}}>
			{[0, 1, 2].map((i) => {
				const p = ((f / 26 + i / 3) % 1 + 1) % 1;
				const r = (30 + p * 90) * size;
				return <path key={i} d={`M${r * 0.7},${-r * 0.7} A${r},${r} 0 0 1 ${r * 0.7},${r * 0.7}`} fill="none" stroke={color} strokeWidth={11 * size} strokeLinecap="round" opacity={1 - p} />;
			})}
		</svg>
	);

const BuildScreen: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-04/BuildScreen', beat, beats);
	if (beat === 0) {
		const t = [cue('A Label:'), cue('A Text Box'), cue('A Button'), cue('And an empty')];
		const kinds = ['Label', 'TextBox', 'Button', 'Label'];
		const raw = ['Text for Label1', '', 'Text for Button1', 'Text for Label2'];
		const text = ['Welcome!', '', 'Say hello', ''];
		const names = ['Label1', 'TextBox1', 'Button1', 'Label2'];
		const drop = t.map((a, i) => a + (i === 0 ? 6 : 10));
		const SC = 170;
		const scroll = SC * ease(f, drop[0] + 14, drop[0] + 28) * (1 - ease(f, drop[1] + 6, drop[1] + 20));
		const set = drop.map((d) => d + 16);
		const parts: AiPart[] = [];
		kinds.forEach((k, i) => {
			if (f < drop[i]) return;
			const done = f >= set[i];
			parts.push({type: k, name: names[i], s: pop(f, fps, drop[i]), wide: done, text: done ? typed(f, set[i], 14, text[i]) : raw[i], hint: k === 'TextBox' ? (done ? typed(f, set[i], 16, 'Type your name') : 'Hint for TextBox1') : undefined});
		});
		const cur = parts.length - 1;
		const plan: AiPart[] = kinds.map((k, i) => ({type: k, name: names[i]}));
		const pts: [number, number, number][] = [[0, 700, 520]];
		const grab = drop.map((d, i) => Math.max(i ? drop[i - 1] + 20 : 14, d - 24));
		drop.forEach((d, i) => {
			const b = partBox(plan, i);
			pts.push([grab[i], 110, paletteY('User Interface', kinds[i], i === 1 ? SC : 0)], [d, b.x + 120, b.y + 28]);
		});
		const m = mouseAt(f, pts, 22);
		const di = drop.findIndex((d, i) => f >= grab[i] && f < d);
		const last = parts[cur];
		return (
			<AppInventor parts={parts} selected={last?.name ?? 'Screen1'} scroll={scroll} hotItem={di >= 0 ? kinds[di] : undefined} props={last ? (last.type === 'TextBox' ? [['Hint', last.hint], ['Text', ''], ['FontSize', '14.0']] : [['Text', last.text || <span style={{color: '#9A9486'}}>(empty)</span>], ['FontSize', '14.0'], ['Width', last.type === 'Button' && last.wide ? 'Fill parent' : 'Automatic']]) : undefined}>
				{di >= 0 ? <DragGhost x={m.x + 20} y={m.y + 44} type={kinds[di]} /> : null}
				{last ? <HiBox x={AI.PROP.x + 8} y={AI.Y + 86} w={AI.PROP.w - 20} h={96} s={f > set[cur] && f < set[cur] + 40 ? 1 : 0} /> : null}
				<Mouse f={f} pts={pts} kind={di >= 0 ? 'hand' : 'arrow'} travel={22} />
			</AppInventor>
		);
	}
	if (beat === 1) {
		const rows: [string, string, string, number][] = [
			['TextBox', 'TextBox1', 'TextBoxName', cue('Text Box Name')],
			['Button', 'Button1', 'ButtonHello', cue('Button Hello')],
			['Label', 'Label2', 'LabelAnswer', cue('Label Answer')],
		];
		const parts: AiPart[] = [P.title, ...rows.map(([, o, n, at], i) => ({...[P.box, P.btn, P.ans][i], name: f > at + 14 ? n : o}))];
		let cur = 0;
		rows.forEach((r, i) => {
			if (f >= r[3] - 8) cur = i;
		});
		return (
			<AppInventor parts={parts} selected={parts[cur + 1].name}>
				<HiBox x={AI.COMP.x + 30} y={compY(cur + 2) - 26} w={AI.COMP.w - 36} h={52} s={1} />
				<Abs x={20} y={118} w={880} h={506} o={appear(f, 2, 10)} z={30} style={{background: 'white', border: '6px solid #C86B1A', borderRadius: 34, boxSizing: 'border-box', boxShadow: '0 14px 30px rgba(0,0,0,0.25)'}}>
					<div style={{fontSize: 46, fontWeight: 800, padding: '20px 36px 0'}}>Rename</div>
					{rows.map(([ty, o, n, at], i) => (
						<div key={n} style={{position: 'absolute', left: 30, right: 30, top: 108 + i * 124, height: 104, borderRadius: 20, background: cur === i ? '#F8E3CC' : '#F6F4EE', display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', fontSize: 44, fontWeight: 700}}>
							<PartIcon type={ty} size={46} />
							<span style={{width: 190, color: colors.muted, textDecoration: f > at ? 'line-through' : undefined}}>{o}</span>
							<span style={{color: '#C86B1A', opacity: appear(f, at - 4, 6)}}>→</span>
							<span style={{color: '#1F2A24', fontWeight: 900, fontSize: 48}}>{typed(f, at, 18, n)}</span>
							<span style={{marginLeft: 'auto', color: colors.good, fontWeight: 900, opacity: appear(f, at + 20, 6)}}>✓</span>
						</div>
					))}
				</Abs>
			</AppInventor>
		);
	}
	// beat 2: TextToSpeech
	const tD = cue('drag in');
	const tDrop = cue('It drops') + 10;
	const tN = cue('It has no');
	const tS = cue('It only');
	const c1 = Math.max(26, tD - 14);
	const SC = 330;
	const scroll = f < c1 ? SC * ease(f, 2, 16) : 0;
	const open = f < c1 ? 'User Interface' : 'Media';
	const grab = c1 + 24;
	const parts = f < tDrop ? FINAL.slice(0, 4) : [...FINAL.slice(0, 4), {...P.tts, s: pop(f, fps, tDrop)}];
	const pts: [number, number, number][] = [[0, 420, 560], [c1, 110, paletteY('User Interface', 'Media', SC)], [grab, 120, paletteY('Media', 'TextToSpeech')], [grab + 26, 600, 420], [tDrop, 560, 590]];
	const m = mouseAt(f, pts, 24);
	const drag = f >= grab && f < tDrop;
	return (
		<AppInventor parts={parts} open={open} scroll={scroll} selected={f < tDrop ? 'LabelAnswer' : 'TextToSpeech1'} hotItem={f < c1 + 6 ? 'Media' : drag || f < tDrop ? 'TextToSpeech' : undefined}>
			{drag ? <DragGhost x={m.x + 20} y={m.y + 40} type="TextToSpeech" /> : null}
			<HiBox x={AI.VIEW.x + 60} y={537} w={AI.VIEW.w - 120} h={102} s={f > tDrop ? pop(f, fps, tDrop) : 0} />
			<Tag x={AI.PROP.x + 210} y={490} mid text="🚫 no picture" size={46} color={colors.muted} s={f > tN ? pop(f, fps, tN) : 0} />
			<Tag x={AI.PROP.x + 180} y={576} mid text="🔊 it speaks" size={50} s={f > tS ? pop(f, fps, tS) : 0} />
			<SpeechWaves x={AI.PROP.x + 320} y={576} f={f} o={f > tS ? 1 : 0} size={0.55} />
			{f < tDrop + 30 ? <Mouse f={f} pts={pts} clicks={[c1]} kind={drag ? 'hand' : 'arrow'} travel={24} /> : null}
		</AppInventor>
	);
};

/* ---------- the Blocks -------------------------------------------------- */

/** The program after n of its six blocks. */
const program = (n: number, word = 'Hello, '): ABlock => {
	const join = B.join('join', [n >= 4 ? B.text('txt', word) : null, n >= 5 ? B.get('name', 'TextBoxName', 'Text') : null]);
	const set = B.set('set', 'LabelAnswer', 'Text', n >= 3 ? join : null);
	const call = B.call('call', 'TextToSpeech1', 'Speak', [['message', n >= 7 ? B.get('msg', 'LabelAnswer', 'Text') : null]]);
	return B.when('when', 'ButtonHello', 'Click', [...(n >= 2 ? [set] : []), ...(n >= 6 ? [call] : [])]);
};
const FS = 33;
const AT = {x: 352, y: 190};
const prog = (n: number, word?: string): Placed[] => [{...AT, b: program(n, word)}];
const FX = 340;
const fly = (...bs: ABlock[]): Placed[] => {
	let y = 178;
	return bs.map((b) => {
		const r = {x: FX, y, b};
		y += b.shape === 'event' ? 170 : b.rows.length > 1 ? 150 : 96;
		return r;
	});
};
type Pick = {click: number; at: number; len: number; drawer: string; from: {x: number; y: number}; list: Placed[]};

const SnapBlocks: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-04/SnapBlocks', beat, beats);
	const base = [0, 1, 5][beat];
	const steps: AStep[] = base ? [{at: -100, len: 1, blocks: prog(base)}] : [];
	const picks: Pick[] = [];
	let glow: Record<string, number> = {};
	const slots: Record<string, number> = {};
	const clicks: number[] = [];
	const pts: [number, number, number][] = [[0, 1000, 580]];
	const extra: React.ReactNode[] = [];
	let mode: 'designer' | 'blocks' = 'blocks';
	/** open a drawer, pick up a block, and snap it at frame `snap` */
	const pick = (drawer: string, list: Placed[], i: number, n: number, snap: number, word?: string, gap = 30) => {
		const at = snap - 26;
		const click = at - gap;
		picks.push({click, at, len: 26, drawer, from: {x: list[i].x, y: list[i].y}, list});
		steps.push({at, len: 26, blocks: prog(n, word), from: {x: list[i].x, y: list[i].y}});
		clicks.push(click);
		pts.push([click, 130, blockItemY(FINAL, drawer)]);
	};
	const pulse = 0.65 + 0.35 * Math.sin(f / 4);

	if (beat === 0) {
		const c = cue('click Blocks') + 16;
		mode = f > c + 4 ? 'blocks' : 'designer';
		clicks.push(c);
		pts.push([c, AI.blocks.x, AI.blocks.y]);
		const tW = cue('This is our when');
		pick('ButtonHello', fly(B.when('f1', 'ButtonHello', 'Click'), B.when('f2', 'ButtonHello', 'LongClick')), 0, 1, cue('drag out') + 52, undefined, 46);
		if (f > tW) {
			glow = {when: pulse * 0.8};
			extra.push(<Tag key="w" x={AT.x + 40} y={440} text="WHEN the button is pressed, DO …" color={BC.event} size={56} s={pop(f, fps, tW)} />);
		}
	}
	if (beat === 1) {
		const tSet = cue('put the green') + 44;
		const tJ = cue('Plug in') + 36;
		const tT = cue('In the top') + 40;
		const tSay = cue('Hello, comma');
		const tG = cue('In the bottom') + 40;
		const tEnd = cue('the name the person');
		const textFly = fly(B.text('f1', ''), B.join('f2', [null, null]));
		pick('LabelAnswer', fly(B.set('f1', 'LabelAnswer', 'Text'), B.get('f2', 'LabelAnswer', 'Text')), 0, 2, tSet);
		pick('Text', textFly, 1, 3, tJ);
		pick('Text', textFly, 0, 4, tT, '');
		const say = Math.max(tT + 6, tSay - 6);
		if (f >= say) steps.push({at: say, len: 1, blocks: prog(4, typed(f, say, 22, 'Hello, '))});
		pick('TextBoxName', fly(B.get('f1', 'TextBoxName', 'Text'), B.set('f2', 'TextBoxName', 'Text')), 0, 5, tG);
		if (f > 8 && f < tSet) slots['when.1'] = pulse;
		if (f > tSet + 2 && f < tJ) slots['set.0'] = pulse;
		if (f > tJ + 2 && f < tT) slots['join.0'] = pulse;
		if (f > say + 30 && f < tG) slots['join.1'] = pulse;
		if (f > say + 24 && f < tG - 58) extra.push(<Tag key="sp" x={AT.x + 40} y={490} text="“Hello, ” ends with a space" color={BC.text} size={48} s={pop(f, fps, say + 24)} />);
		if (f > tEnd) {
			glow = {name: pulse};
			extra.push(<Tag key="n" x={AT.x + 40} y={490} text="the name the person typed" color={BC.get} size={52} s={pop(f, fps, tEnd)} />);
		}
	}
	if (beat === 2) {
		const tC = cue('call Text') + 26;
		const tM = cue('plug in') + 44;
		const tNow = cue('Now the phone');
		pick('TextToSpeech1', fly(B.call('f1', 'TextToSpeech1', 'Speak', [['message', null]])), 0, 6, tC);
		pick('LabelAnswer', fly(B.set('f1', 'LabelAnswer', 'Text'), B.get('f2', 'LabelAnswer', 'Text')), 1, 7, tM);
		if (f > tC + 2 && f < tM) slots['call.1'] = pulse;
		if (f > tNow) {
			glow = Object.fromEntries(['when', 'set', 'join', 'txt', 'name', 'call', 'msg'].map((k) => [k, pulse * 0.55]));
			extra.push(<Tag key="s" x={AT.x + 40} y={572} text="🔊 It says what the label shows" size={52} s={pop(f, fps, tNow)} />);
		}
	}
	const cur = [...picks].reverse().find((p) => f >= p.click);
	const flyO = cur && f < cur.at ? appear(f, cur.click + 2, 8) : 0;
	const st = aiState(f, steps, FS);
	picks.forEach((p) => {
		const end = aiState(p.at + p.len - 0.01, steps, FS).hold;
		pts.push([p.at, p.from.x + FS * 1.1, p.from.y + FS * 1.1]);
		if (end) pts.push([p.at + p.len, end.x, end.y]);
	});
	const lastPick = picks[picks.length - 1];
	pts.push([lastPick.at + lastPick.len + 28, 1330, 590]);
	pts.sort((a, b) => a[0] - b[0]);
	const designerFlash = beat === 0 && f < clicks[0] + 14 && f > clicks[0] - 14;
	return (
		<AppInventor mode={mode} parts={FINAL} selected="ButtonHello" flash={designerFlash ? 'Blocks' : undefined} drawer={cur && f < cur.at + 10 ? cur.drawer : undefined} flyout={cur ? {o: flyO, w: 640, blocks: cur.list, fs: FS} : null}>
			{mode === 'blocks' ? <AiBlocks f={f} steps={steps} fs={FS} glow={glow} slots={slots} /> : null}
			{extra}
			<Mouse f={f} pts={pts} clicks={clicks} hold={st.hold} travel={18} kind={st.hold ? 'hand' : 'arrow'} />
		</AppInventor>
	);
};

/* ---------- test and save ----------------------------------------------- */

export const FileChip: React.FC<{x: number; y: number; name: string; s?: number; rot?: number; o?: number; z?: number}> = ({x, y, name, s = 1, rot = 0, o = 1, z = 20}) => (
	<div style={{position: 'absolute', left: x, top: y, opacity: o, zIndex: z, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, background: 'white', border: '5px solid #5E8A3C', borderRadius: 18, padding: '14px 28px', fontSize: 40, fontWeight: 800, whiteSpace: 'nowrap', boxShadow: '0 10px 18px rgba(0,0,0,0.25)'}}>🧩 {name}</div>
);
/** USB stick standing up, plug at the bottom; (x, y) = middle of its top. */
export const UsbStick: React.FC<{x: number; y: number; w?: number; label?: string; hot?: number}> = ({x, y, w = 260, label = 'USB', hot = 0}) => (
	<div style={{position: 'absolute', left: x - w / 2, top: y, width: w, zIndex: 25}}>
		<div style={{height: w * 0.92, borderRadius: 26, background: '#2F5D8C', border: `6px solid ${hot > 0.02 ? '#F2B705' : '#1F4468'}`, boxSizing: 'border-box', color: 'white', fontSize: w * 0.25, fontWeight: 900, textAlign: 'center', lineHeight: `${w * 0.88}px`}}>{label}</div>
		<div style={{width: w * 0.56, height: w * 0.4, margin: '0 auto', background: '#C9CFD4', border: '5px solid #8C959C', borderTop: 'none', boxSizing: 'border-box', display: 'flex', justifyContent: 'space-around', paddingTop: w * 0.1}}>
			<span style={{width: w * 0.12, height: w * 0.12, background: '#6D767D'}} /><span style={{width: w * 0.12, height: w * 0.12, background: '#6D767D'}} />
		</div>
	</div>
);

const TestAndSave: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-04/TestAndSave', beat, beats);
	if (beat === 0) {
		const tV = cue('Turn the volume');
		const tT = cue('Amina.');
		const tP = cue('Press Say') + 22;
		const tShow = Math.max(tP + 10, cue('The phone shows'));
		const tSay = cue('and says it');
		const vol = ease(f, tV + 8, tV + 34);
		const name = typed(f, tT - 6, 22, 'Amina');
		const g = (on: boolean) => (on ? 0.7 + 0.2 * Math.sin(f / 4) : 0);
		const wOn = f > tP && f < tShow;
		const sOn = f >= tShow && f < tSay;
		const cOn = f >= tSay;
		const glow = {when: g(wOn), set: g(sOn), join: g(sOn), txt: g(sOn), name: g(sOn), call: g(cOn), msg: g(cOn)};
		const X = 1290;
		return (
			<>
				<div style={{position: 'absolute', left: 0, top: 20, width: 1200, height: 420, borderRadius: 22, background: '#FDFDFB', backgroundImage: 'radial-gradient(#D5DACD 2px, transparent 2px)', backgroundSize: '34px 34px', border: '3px solid #C9D3BC', boxSizing: 'border-box'}} />
				<AiProgram blocks={[{x: 30, y: 70, b: program(7)}]} fs={29} glow={glow} />
				<Abs x={30} y={478} o={f < tP ? 1 : 0} style={{display: 'flex', alignItems: 'center', gap: 26, fontSize: 48, fontWeight: 800}}>
					<span style={{fontSize: 80}}>{vol < 0.2 ? '🔈' : '🔊'}</span>
					<span style={{width: 460, height: 34, borderRadius: 17, background: colors.line, overflow: 'hidden', display: 'inline-block'}}><span style={{display: 'block', width: `${15 + 80 * vol}%`, height: '100%', background: BLUE}} /></span>
					volume up
				</Abs>
				<Tag x={30} y={520} text="1. WHEN: button pressed" color={BC.event} size={52} s={wOn ? pop(f, fps, tP) : 0} />
				<Tag x={30} y={520} text="2. The label shows the words" color={BC.set} size={52} s={sOn ? pop(f, fps, tShow) : 0} />
				<Tag x={30} y={520} text="3. The phone speaks" color={BC.call} size={52} s={cOn ? pop(f, fps, tSay) : 0} />
				<Phone x={X} y={4} bar="#5E7C3E">
					<AppBar title="Greeting" color="#6E8F4B" />
					<div style={{padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 22}}>
						<div style={{fontSize: 44, fontWeight: 800}}>Welcome!</div>
						<div style={{height: 66, border: '3px solid #9A9F98', borderRadius: 6, fontSize: 34, fontWeight: 700, lineHeight: '60px', padding: '0 14px', whiteSpace: 'nowrap', color: name ? BLUE : '#9A9486'}}>{name || 'Type your name'}</div>
						<div style={{height: 88, borderRadius: 10, background: '#D9DAD7', fontSize: 38, fontWeight: 800, textAlign: 'center', lineHeight: '88px', transform: `scale(${1 - 0.07 * pushed(f, tP)})`}}>Say hello</div>
						<div style={{fontSize: 44, fontWeight: 900, color: '#C86B1A', height: 60, whiteSpace: 'nowrap', transform: `scale(${f < tShow ? 0.001 : pop(f, fps, tShow)})`, transformOrigin: 'left center'}}>Hello, Amina!</div>
					</div>
				</Phone>
				{f > tP - 26 && f < tShow + 24 ? <Tap x={X + 185} y={330} f={f} at={tP} o={appear(f, tP - 24, 10) * (1 - appear(f, tShow + 12, 10))} size={120} /> : null}
				{cOn ? (
					<>
						<Abs x={X + 60} y={490} s={pop(f, fps, tSay)} z={30} style={{fontSize: 90, lineHeight: 1}}>🗣️</Abs>
						<SpeechWaves x={X + 160} y={540} f={f} size={0.7} />
						<Abs x={690} y={468} s={pop(f, fps, tSay + 6)} style={{background: 'white', border: '6px solid #C86B1A', borderRadius: 36, padding: '16px 36px', fontSize: 58, fontWeight: 800, whiteSpace: 'nowrap'}}>Hello, Amina!</Abs>
					</>
				) : null}
			</>
		);
	}
	const c1 = cue('Projects,') + 8;
	const c2 = cue('to my computer') - 4;
	const tU = cue('Copy it');
	const it = menuAim(332, PROJECT_MENU, 4);
	const appearF = c2 + 8;
	const go = ease(f, tU + 14, tU + 44);
	const k = ease(f, tU - 14, tU + 6);
	return (
		<>
			<AppInventor mode="blocks" parts={FINAL} o={1 - k * 0.75} menu={f > c1 && f < c2 + 6 ? {at: 'projects', active: f > cue('Export') - 4 ? 4 : -1} : null}>
				<AiProgram blocks={[{...AT, b: program(7)}]} fs={FS} />
				{f < tU - 10 ? <Mouse f={f} pts={[[0, 900, 560], [c1, AI.projects.x, AI.projects.y], [Math.min(c2 - 2, cue('Export') + 14), it.x + 60, it.y], [c2, it.x + 60, it.y]]} clicks={[c1, c2]} /> : null}
			</AppInventor>
			{f > appearF ? <FileChip x={lerp(850, 850, go)} y={lerp(lerp(540, 150, k), 430, go)} name="Greeting_GroupA.aia" s={(f < appearF + 30 ? pop(f, fps, appearF) : 1) * lerp(lerp(1, 1.4, k), 0.45, go)} o={1 - ease(f, tU + 38, tU + 48)} /> : null}
			{k > 0 ? <Abs x={0} y={0} o={k}><UsbStick x={850} y={320} hot={go} w={220} /></Abs> : null}
			<Tag x={1010} y={430} text="✓ copy saved" color={colors.good} size={60} s={f > tU + 44 ? pop(f, fps, tU + 44) : 0} />
		</>
	);
};

/* ---------- try it: change the greeting --------------------------------- */

const TryGreeting: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const words = ['Hello, ', 'Habari, ', 'Mwaramutse, '];
	const k = Math.floor(f / 60) % 3;
	const local = f % 60;
	const w = f < 60 ? words[0] : typed(local, 0, 14, words[k]);
	const swap = f < 60 ? 0 : interpolate(local, [0, 16, 30], [1, 1, 0], clamp);
	return (
		<div style={{position: 'relative', height: 300, transform: `scale(${pop(f, fps, 16)})`, transformOrigin: 'left center', fontFamily: UI}}>
			<AiProgram blocks={[{x: 20, y: 30, b: B.join('j', [B.text('t', w || ' '), B.get('n', 'TextBoxName', 'Text')])}]} fs={48} glow={{t: swap * 0.6}} />
			<Abs x={20} y={224} style={{fontSize: 42, fontWeight: 700, whiteSpace: 'nowrap'}}>Click the pink text block. Type your word for hello.</Abs>
		</div>
	);
};

export const visuals: Record<string, Visual> = {WhenDo, BuildScreen, SnapBlocks, TestAndSave, TryGreeting};
