import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Chat, Mark} from './10-08';
import {Code, CodeView, ShellPanel, type CodeRow, type ShellRow} from './2-13';
import {Abs, Arrow, BLUE, Hand, Panel, Tag, cueClock, ease, hookCue, lerp, typed} from './6-01';
import lessonJson from '../../lessons/10-09.json';

/* Code and output are the ones in Session 11, run with Python 3.12. */

const ORANGE = '#D9730D';
const FN = [
	'def share_harvest(bags, members):',
	'    """Share bags of maize equally among co-op members.',
	'    Returns the bags for each member and the bags left over."""',
	'    each = bags // members',
	'    left = bags % members',
	'    return each, left',
];
const FIX = [
	'    if members <= 0:',
	'        print("Nobody to share with. All bags stay in the store.")',
	'        return 0, bags',
	'    if bags < 0:',
	'        print("Bags cannot be less than 0. Check the number.")',
	'        return 0, 0',
];

/* The docstring has two lines; the second one is inside quotes. CodeView colours it with `str`. */
const row = (t: string, i: number, extra: Partial<CodeRow> = {}): CodeRow => ({t, str: i === 2, ...extra});

/* ---------- hook ------------------------------------------------------------ */

const CodePaper: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: x, top: y, width: 230, height: 280, background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 14, transform: `rotate(${r}deg) scale(${s})`, padding: '22px 20px', boxSizing: 'border-box'}}>
			<div style={{fontFamily: mono, fontSize: 40, fontWeight: 700, color: topic.accent, lineHeight: 1}}>def …</div>
			{[150, 110, 170, 90, 130].map((w, i) => <div key={i} style={{marginTop: 20, marginLeft: i ? 24 : 0, width: Math.min(w, 158), height: 14, borderRadius: 7, background: i % 2 ? '#A9C3E3' : '#D8CBE8'}} />)}
		</div>
	);
};

const FastHelper: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = hookCue(lessonJson, beats[0].dur);
	const go = cue('in seconds') - 8;
	const looks = cue('It usually');
	const but = cue('But it');
	const you = cue('So you are');
	const p = ease(f, go, go + 16);
	const scan = f >= you ? ease(f, you, you + 14) : 0;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<Abs x={0} y={120} s={pop(f, fps, 4)} style={{fontSize: 210, lineHeight: 1.2}}>🤖</Abs>
			{p > 0.05 && p < 0.95 ? [0, 1, 2].map((i) => <Abs key={i} x={lerp(150, 230, p)} y={170 + i * 60} w={90} h={12} style={{background: topic.accent, borderRadius: 6, opacity: 0.5}} />) : null}
			{f >= go ? <CodePaper x={lerp(120, 285, p)} y={110} r={(1 - p) * -12} /> : null}
			<Abs x={530} y={120} s={pop(f, fps, 10)} style={{fontSize: 210, lineHeight: 1.2}}>👩🏾‍🌾</Abs>
			{f >= looks && f < but ? <Tag x={400} y={62} mid text="Looks right 👍🏾" size={46} color={colors.good} s={pop(f, fps, looks)} /> : null}
			{f >= but && f < you ? <Tag x={400} y={62} mid text="Not checked!" size={46} color={colors.bad} s={pop(f, fps, but)} /> : null}
			{f >= you ? <Tag x={400} y={62} mid text="Is it right?" size={46} s={pop(f, fps, you)} /> : null}
			<Abs x={lerp(560, 330 + Math.sin((f - you) / 11) * 45, scan)} y={lerp(330, 190 + Math.cos((f - you) / 17) * 50, scan)} o={appear(f, you - 14)} z={9} style={{fontSize: 150, lineHeight: 1.2}}>🔍</Abs>
		</div>
	);
};

/* ---------- beats 1-2: ask, read ---------------------------------------------- */

const AskAndRead: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-09/AskAndRead', beat, beats);
	if (beat === 0) {
		const ask = cue('write a short');
		const start = cue('and says how') - 10;
		const each = (beats[0].dur - start - 8) / 6;
		return (
			<>
				<Chat x={0} y={0} w={1700} h={636} f={f} size={36} msgs={[{me: true, at: ask - 8, type: Math.max(30, start - ask - 6), width: '90%', text: 'Write a short Python function for a farmers’ co-op. It shares bags of maize equally among the members, and says how many each gets and how many are left.'}]} />
				{f >= start - 20 ? <Abs x={40} y={236} s={pop(f, fps, start - 20)} style={{fontSize: 96, lineHeight: 1.2}}>🤖</Abs> : null}
				{f >= start - 6 ? (
					<CodeView rows={FN.map((t, i) => row(t, i, {typed: ease(f, start + i * each, start + (i + 0.95) * each)}))} width={1360} height={360} size={34} title="Chatbot's answer" style={{position: 'absolute', left: 180, top: 236, opacity: appear(f, start - 6)}} />
				) : null}
			</>
		);
	}
	const c = [cue('The function is'), cue('It needs'), cue('Each is'), cue('Left is'), cue('Then it hands')];
	const lines = [0, 0, 3, 4, 5];
	let k = -1;
	c.forEach((a, i) => { if (f >= a) k = i; });
	const cur = k < 0 ? null : lines[k];
	const steps: [React.ReactNode, number][] = [
		[<>📖 A recipe with a name</>, c[0]],
		[<>🌽 Needs: bags, members</>, c[1]],
		[<><Mono>//</Mono> whole bags for each</>, c[2]],
		[<><Mono>%</Mono> bags left over</>, c[3]],
		[<>🤲🏾 Hands back both</>, c[4]],
	];
	const marks: Record<number, {from: number; to: number; color: string}[]> = k === 0 ? {0: [{from: 4, to: 17, color: '#FFD76A'}]} : k === 1 ? {0: [{from: 18, to: 31, color: '#FFD76A'}]} : {};
	const box = (x: number, y: number, t: string, at: number, color: string) =>
		f < at ? null : <Abs x={x} y={y} w={220} s={pop(f, fps, at)} style={{boxSizing: 'border-box', background: 'white', border: `5px solid ${color}`, borderRadius: 20, textAlign: 'center', fontFamily: mono, fontSize: 44, fontWeight: 700, padding: '12px 0', color}}>{t}</Abs>;
	return (
		<>
			<CodeView rows={FN.map((t, i) => row(t, i, {dim: i === 1 || i === 2 ? 0.8 : 0}))} width={1160} height={340} size={31} title="harvest.py" current={cur} marks={marks} style={{position: 'absolute', left: 0, top: 0}} />
			{steps.map(([t, at], i) => (
				<Abs key={i} x={1180 + (1 - appear(f, at, 10)) * 60} y={i * 128} w={520} h={112} o={appear(f, at, 8)} style={{boxSizing: 'border-box', background: 'white', border: `5px solid ${k === i ? topic.accent : colors.line}`, borderRadius: 24, boxShadow: `0 0 0 ${k === i ? 8 : 0}px ${topic.soft}`, display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 38, fontWeight: 800, whiteSpace: 'nowrap', gap: 12}}>{t}</Abs>
			))}
			{/* the recipe as a machine */}
			{box(20, 396, 'bags', c[1], BLUE)}
			{box(20, 520, 'members', c[1] + 14, BLUE)}
			<Arrow x1={256} y1={430} x2={350} y2={484} p={ease(f, c[1] + 10, c[1] + 24)} />
			<Arrow x1={256} y1={556} x2={350} y2={514} p={ease(f, c[1] + 24, c[1] + 38)} />
			{f >= c[0] ? (
				<Abs x={370} y={404} w={400} h={190} s={pop(f, fps, c[0])} style={{boxSizing: 'border-box', background: topic.accent, borderRadius: 30, color: 'white', textAlign: 'center', fontFamily: mono, fontSize: 44, fontWeight: 700, paddingTop: 24}}>
					share_harvest
					<div style={{fontSize: 70, lineHeight: 1.2, transform: `rotate(${k >= 2 && k < 4 ? Math.sin(f / 5) * 10 : 0}deg)`}}>🧮</div>
				</Abs>
			) : null}
			<Arrow x1={790} y1={484} x2={880} y2={430} p={ease(f, c[4], c[4] + 14)} color={colors.good} />
			<Arrow x1={790} y1={514} x2={880} y2={556} p={ease(f, c[4] + 6, c[4] + 20)} color={colors.good} />
			{box(900, 396, 'each', c[4] + 8, colors.good)}
			{box(900, 520, 'left', c[4] + 16, colors.good)}
		</>
	);
};
const Mono: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{fontFamily: mono, color: BLUE, fontSize: 48, fontWeight: 700}}>{children}</span>;

/* ---------- beats 3-4: the paper test table --------------------------------------- */

const TESTS = [
	{kind: 'Normal', bags: '50', mem: '4', exp: '12 each, 2 left', got: '(12, 2)'},
	{kind: 'Shares exactly', bags: '10', mem: '5', exp: '2 each, 0 left', got: '(2, 0)'},
	{kind: 'Empty harvest', bags: '0', mem: '4', exp: '0 each, 0 left', got: '(0, 0)'},
	{kind: 'Minus members', bags: '50', mem: '-4', exp: 'a warning', got: '(-13, -2)'},
	{kind: 'No members', bags: '50', mem: '0', exp: 'a warning', got: 'crash!'},
];

const Sack: React.FC<{size?: number}> = ({size = 40}) => (
	<svg width={size} height={size * 1.15} viewBox="0 0 40 46" style={{display: 'inline-block'}}>
		<path d="M12 10 Q20 14 28 10 L31 3 Q20 7 9 3 Z" fill="#A9713A" />
		<path d="M12 10 Q2 24 5 42 Q20 47 35 42 Q38 24 28 10 Q20 14 12 10 Z" fill="#D2A063" stroke="#8A5A2E" strokeWidth={2} />
	</svg>
);

const PaperTests: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '10-09/PaperTests', beat, beats);
	const COLS = [0, 370, 510, 710, 1040];
	const H = 96;
	const T = 82;
	const first = beat === 0 ? cue('twelve each') : -99;
	const check = beat === 0 ? cue('Twelve times') : -99;
	const others = beat === 0 ? cue('Good.') - 14 : -99;
	const normal = beat === 1 ? cue('Normal tests') : 1e9;
	const edge = beat === 1 ? cue('Edge tests') : 1e9;
	const ev = beat === 1 ? [cue('Zero.'), cue('Empty.'), cue('Minus.')] : [];
	const bug = beat === 1 ? cue('Bugs hide') : 1e9;
	const glow = (i: number) => {
		if (beat === 0) return f >= cue('Fifty bags') && i === 0 ? ['#FFF1C2', '#D98E04'] : null;
		if (i < 2) return f >= normal && f < edge ? ['#DDF1E5', colors.good] : null;
		if (f < edge) return null;
		const hot = (i === 4 && f >= ev[0] && f < ev[1]) || (i === 2 && f >= ev[1] && f < ev[2]) || (i === 3 && f >= ev[2] && f < bug);
		return [hot ? '#FFCB94' : '#FFE8CF', ORANGE];
	};
	const deal = ease(f, first - 10, first + 26);
	const cell = (x: number, y: number, t: React.ReactNode, st: React.CSSProperties = {}) => <div style={{position: 'absolute', left: x + 20, top: y, height: H, lineHeight: `${H}px`, fontSize: 43, fontWeight: 700, whiteSpace: 'nowrap', ...st}}>{t}</div>;
	return (
		<>
			<div style={{position: 'absolute', left: 0, top: 6, width: 1180, height: T + 5 * H + 4, background: '#FFFBEA', borderRadius: 12, boxShadow: '0 0 0 2px #E1D6B4, 10px 12px 0 #EADFC0', overflow: 'hidden'}}>
				{['Test', 'Bags', 'Members', 'Expected', 'Got'].map((t, i) => cell(COLS[i], -6, t, {color: colors.muted, fontWeight: 900, fontSize: 38}))}
				{TESTS.map((t, i) => {
					const g = glow(i);
					const y = T + i * H;
					const s = beat === 0 ? appear(f, 4 + i * 5, 10) : 1;
					const at = i === 0 ? first : others + i * 6;
					return (
						<div key={t.kind} style={{opacity: s}}>
							<div style={{position: 'absolute', left: 0, right: 0, top: y, height: H, background: g?.[0], borderLeft: `14px solid ${g?.[1] ?? 'transparent'}`, boxSizing: 'border-box'}} />
							<div style={{position: 'absolute', left: 0, right: 0, top: y, height: 3, background: '#B9D3E6'}} />
							{cell(COLS[0], y, t.kind)}
							{cell(COLS[1], y, t.bags, {color: BLUE, fontWeight: 900})}
							{cell(COLS[2], y, t.mem, {color: BLUE, fontWeight: 900, left: COLS[2] + 60})}
							<Hand x={COLS[3] + 20} y={y + 22} size={50} p={ease(f, at, at + 16)}>{t.exp}</Hand>
						</div>
					);
				})}
				{[1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: COLS[i], top: 0, bottom: 0, width: 3, background: '#D9CBA0'}} />)}
			</div>
			{beat === 0 ? (
				<Panel x={1230} y={6} w={470} h={592}>
					<div style={{textAlign: 'center', fontSize: 44, fontWeight: 800, paddingTop: 12}}><span style={{color: BLUE}}>50</span> bags, <span style={{color: BLUE}}>4</span> members</div>
					{['👩🏾', '👨🏿', '🧓🏾', '👩🏿‍🦱'].map((e, i) => (
						<div key={e} style={{position: 'absolute', left: 24, top: 78 + i * 82, display: 'flex', alignItems: 'center', gap: 14, height: 80}}>
							<span style={{fontSize: 62}}>{e}</span>
							<div style={{width: 224, display: 'flex', flexWrap: 'wrap'}}>
								{Array.from({length: 12}).map((_, j) => <span key={j} style={{width: 36, height: 38, opacity: deal * 48 > j * 4 + i ? 1 : 0}}><Sack size={33} /></span>)}
							</div>
							<span style={{fontSize: 50, fontWeight: 900, color: BLUE, opacity: appear(f, first + 26)}}>12</span>
						</div>
					))}
					<div style={{position: 'absolute', left: 24, top: 414, display: 'flex', alignItems: 'center', gap: 16, fontSize: 44, fontWeight: 800, opacity: appear(f, first + 30)}}>Left: <Sack size={46} /><Sack size={46} /> <span style={{color: BLUE, fontWeight: 900}}>2</span></div>
					<div style={{position: 'absolute', left: 12, right: 12, bottom: 16, height: 82, borderRadius: 18, background: '#E3F3EA', textAlign: 'center', lineHeight: '82px', fontSize: 45, fontWeight: 900, color: BLUE, opacity: appear(f, check), whiteSpace: 'nowrap'}}>12 × 4 + 2 = 50 {f >= cue('Good.') - 4 ? <span style={{color: colors.good}}>✓</span> : null}</div>
				</Panel>
			) : (
				<>
					{f >= normal ? (
						<Abs x={1230} y={6} w={470} h={150} s={pop(f, fps, normal)} style={{boxSizing: 'border-box', background: 'white', border: `5px solid ${colors.good}`, borderRadius: 28, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', fontSize: 48, fontWeight: 800}}><span style={{fontSize: 90}}>☀️</span>A good day</Abs>
					) : null}
					{f >= edge ? (
						<Abs x={1230} y={176} w={470} h={150} s={pop(f, fps, edge)} style={{boxSizing: 'border-box', background: 'white', border: `5px solid ${ORANGE}`, borderRadius: 28, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', fontSize: 45, fontWeight: 800, whiteSpace: 'nowrap'}}><span style={{fontSize: 90}}>⛈️</span>Strange days</Abs>
					) : null}
					{([['0', 'zero'], ['🧺', 'empty'], ['−', 'minus']] as const).map(([e, t], i) =>
						f >= ev[i] ? (
							<Abs key={t} x={1230 + i * 160} y={346} w={150} h={190} s={pop(f, fps, ev[i])} style={{boxSizing: 'border-box', background: '#FFE8CF', border: `5px solid ${ORANGE}`, borderRadius: 24, textAlign: 'center'}}>
								<div style={{fontSize: 92, fontWeight: 900, lineHeight: '122px', color: BLUE}}>{e}</div>
								<div style={{fontSize: 40, fontWeight: 800}}>{t}</div>
							</Abs>
						) : null,
					)}
					{f >= bug ? [0, 1, 2].map((i) => <Abs key={i} x={1120 + Math.sin((f - bug) / 12 + i) * 10} y={T + (i + 2) * H + 18} s={pop(f, fps, bug + i * 6)} z={9} style={{fontSize: 74, lineHeight: 1.1, transform: `rotate(${Math.sin(f / 4 + i) * 12}deg)`}}>🐛</Abs>) : null}
					{f >= bug ? <Abs x={1250} y={552} o={appear(f, bug)} style={{fontSize: 44, fontWeight: 800, color: ORANGE, whiteSpace: 'nowrap'}}>← Bugs hide here</Abs> : null}
				</>
			)}
		</>
	);
};

/* ---------- a small results table ---------------------------------------------------- */

type Res = {test: string; exp?: string; got: string; at: number; ok: boolean; glow?: string};
const Results: React.FC<{x: number; w: number; rows: Res[]; f: number; fps: number; h?: number; cols: number[]}> = ({x, w, rows, f, fps, h = 100, cols}) => {
	const withExp = rows.some((r) => r.exp);
	const heads = withExp ? ['Test', 'Expected', 'Got'] : ['Test', 'Got'];
	return (
		<div style={{position: 'absolute', left: x, top: 0, width: w, height: 70 + rows.length * h + 6, boxSizing: 'border-box', background: '#FFFBEA', borderRadius: 14, boxShadow: '0 0 0 3px #E1D6B4, 0 10px 0 #EADFC0'}}>
			{heads.map((t, i) => <div key={t} style={{position: 'absolute', left: cols[i], top: 10, fontSize: 38, fontWeight: 900, color: colors.muted}}>{t}</div>)}
			{rows.map((r, i) => {
				const y = 70 + i * h;
				const s: React.CSSProperties = {position: 'absolute', top: y, height: h, lineHeight: `${h}px`, whiteSpace: 'nowrap', fontSize: 41, fontWeight: 700};
				return (
					<React.Fragment key={r.test}>
						<div style={{position: 'absolute', left: 0, right: 0, top: y, height: h, background: r.glow, borderTop: '3px solid #D9CBA0', boxSizing: 'border-box'}} />
						<div style={{...s, left: cols[0], color: BLUE, fontWeight: 900}}>{r.test}</div>
						{withExp ? <div style={{...s, left: cols[1]}}>{r.exp}</div> : null}
						<div style={{...s, left: cols[withExp ? 2 : 1], fontFamily: /^\(/.test(r.got) ? mono : undefined, color: r.ok ? colors.ink : colors.bad, opacity: appear(f, r.at, 8)}}>{r.got}</div>
						{f >= r.at + 8 ? <Mark ok={r.ok} x={w - 46} y={y + h / 2} s={pop(f, fps, r.at + 8)} size={62} /> : null}
					</React.Fragment>
				);
			})}
		</div>
	);
};

/* ---------- beats 5-7: run ------------------------------------------------------------- */

const TRACE = [
	'Traceback (most recent call last):',
	'  File "harvest.py", line 13, in <module>',
	'    print(share_harvest(50, 0))    # zero members: expect a warning',
	'          ^^^^^^^^^^^^^^^^^^^^',
	'  File "harvest.py", line 4, in share_harvest',
	'    each = bags // members',
	'           ~~~~~^^~~~~~~~~',
	'ZeroDivisionError: integer division or modulo by zero',
];

const RunTests: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '10-09/RunTests', beat, beats);
	if (beat < 2) {
		const g = beat === 0 ? [cue('twelve and two'), cue('two and zero'), cue('zero and zero')] : [-60, -60, -60];
		const minus = beat === 1 ? cue('minus thirteen and') : 1e9;
		const nobody = beat === 1 ? cue('Nobody can') : 1e9;
		const quiet = beat === 1 ? cue('It did not crash') : 1e9;
		const name = beat === 1 ? cue('A quiet bug') : 1e9;
		const cmd = '$ python harvest.py';
		const rows: ShellRow[] = [{t: beat === 0 ? typed(f, 2, Math.max(10, cue('Fifty and four') - 6), cmd) : cmd, kind: 'good'}];
		['(12, 2)', '(2, 0)', '(0, 0)'].forEach((t, i) => f >= g[i] && rows.push({t, show: appear(f, g[i], 6)}));
		if (f >= minus) rows.push({t: '(-13, -2)', kind: 'err', show: appear(f, minus, 6)});
		return (
			<>
				<ShellPanel rows={rows} width={690} height={630} size={52} title="Terminal" style={{position: 'absolute', left: 0, top: 0}} caret={beat === 0 && f < g[0]} />
				<Results x={730} w={970} f={f} fps={fps} cols={[28, 210, 560]} rows={TESTS.map((t, i) => ({test: `${t.bags}, ${t.mem}`, exp: t.exp, got: i === 4 ? '' : t.got, at: i < 3 ? g[i] + 6 : i === 3 ? minus + 6 : 1e9, ok: i < 3, glow: (i < 3 && f >= g[i] - 30 && f < (g[i + 1] ?? 1e8) - 30 && beat === 0) || (beat === 1 && i === 3) ? '#FFF1C2' : undefined}))} />
				{f >= nobody ? <Abs x={36} y={410} s={pop(f, fps, nobody)} style={{fontSize: 110, lineHeight: 1.2}}>🤔</Abs> : null}
				{f >= nobody ? <Abs x={180} y={436} s={pop(f, fps, nobody + 4)} origin="0% 50%" style={{background: 'white', borderRadius: 26, fontSize: 48, fontWeight: 800, padding: '12px 28px', whiteSpace: 'nowrap'}}><span style={{color: colors.bad}}>−13</span> bags each?</Abs> : null}
				{f >= quiet && f < name ? <Tag x={345} y={580} mid text="No crash, no noise" size={46} color="#59635E" s={pop(f, fps, quiet)} /> : null}
				{f >= name ? <Tag x={345} y={580} mid text="🤫 🐛 A quiet bug" size={54} color={colors.bad} s={pop(f, fps, name)} /> : null}
			</>
		);
	}
	const crash = cue('It crashes');
	const last = cue('Read the last');
	const find = cue('Then find');
	const l4 = cue('line four');
	const none = cue('You cannot');
	const LH = 45;
	const y0 = 62;
	const hl = (i: number, a: number, b: number) => (f >= a && f < b ? {background: '#FFD76A', color: '#1E2420'} : {});
	const shown = f >= crash ? Math.floor((f - crash) / 2) + 1 : 0;
	const mid = (i: number) => y0 + i * LH + LH / 2;
	const p = ease(f, find, find + 20);
	return (
		<>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1700, height: 436, background: '#1E2420', borderRadius: 22, overflow: 'hidden', transform: `translateX(${f >= crash && f < crash + 14 ? Math.sin(f * 2.2) * 9 : 0}px)`}}>
				<div style={{height: 50, background: '#2C3430', color: '#AEB8B1', fontFamily: mono, fontSize: 30, lineHeight: '50px', paddingLeft: 24}}>Terminal</div>
				{f < crash ? <div style={{position: 'absolute', left: 28, top: 80, fontFamily: mono, fontSize: 60, color: '#E8EDE9'}}>50 bags, <span style={{color: '#FFD76A'}}>0</span> members …</div> : null}
				{TRACE.slice(0, shown).map((t, i) => (
					<div key={i} style={{position: 'absolute', left: 28, top: y0 + i * LH, height: LH, lineHeight: `${LH}px`, fontFamily: mono, fontSize: 34, whiteSpace: 'pre', color: i === 7 ? '#FF8A80' : '#E8EDE9', fontWeight: i === 7 ? 700 : 500}}>
						{t.slice(0, t.length - t.trimStart().length)}<span style={{borderRadius: 8, ...(i === 7 ? hl(7, last, find) : i === 4 ? hl(4, find, l4) : i === 5 ? hl(5, l4, 1e9) : {})}}>{t.trimStart()}</span>
					</div>
				))}
				{f >= last ? (
					<svg width={1700} height={436} style={{position: 'absolute', left: 0, top: 0}}>
						<path d={`M1070 ${mid(7)} H1240 Q1290 ${mid(7)} 1290 ${mid(7) - 50} V${mid(4) + 50} Q1290 ${mid(4)} 1240 ${mid(4)} H930`} fill="none" stroke="#FFD76A" strokeWidth={9} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} strokeLinecap="round" opacity={p > 0 ? 1 : 0} />
						{p >= 1 ? <path d={`M958 ${mid(4) - 22} L926 ${mid(4)} L958 ${mid(4) + 22}`} fill="none" stroke="#FFD76A" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /> : null}
					</svg>
				) : null}
				{f >= last ? <Tag x={1330} y={mid(7)} text="1. Last line" size={42} color="#FFD76A" ink="#1E2420" s={pop(f, fps, last)} /> : null}
				{f >= find ? <Tag x={1330} y={mid(4)} text="2. Find the line" size={42} color="#FFD76A" ink="#1E2420" s={pop(f, fps, find)} /> : null}
			</div>
			{f >= l4 ? (
				<Abs x={0} y={464} w={840} h={166} s={pop(f, fps, l4)} style={{boxSizing: 'border-box', background: 'white', border: `5px solid ${colors.bad}`, borderRadius: 22, overflow: 'hidden'}}>
					<div style={{background: '#FBE3DF', color: colors.bad, fontFamily: mono, fontSize: 34, fontWeight: 700, padding: '6px 24px'}}>harvest.py · line 4</div>
					<div style={{fontFamily: mono, fontSize: 52, whiteSpace: 'pre', padding: '14px 24px'}}><Code t="each = bags // members" /></div>
				</Abs>
			) : null}
			{f >= none ? (
				<Abs x={880} y={464} w={820} h={166} s={pop(f, fps, none)} style={{boxSizing: 'border-box', background: 'white', border: `5px solid ${colors.line}`, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontSize: 58, fontWeight: 900}}>
					<Sack size={76} /><span style={{color: BLUE}}>50</span> ÷ <span style={{color: BLUE}}>0</span>
					<span style={{fontSize: 44, fontWeight: 800, color: colors.bad}}>Nobody to share with!</span>
				</Abs>
			) : null}
		</>
	);
};

/* ---------- beats 8-9: fix and test again -------------------------------------------------- */

const FINAL: [string, ShellRow['kind']][] = [
	['(12, 2)', 'out'], ['(2, 0)', 'out'], ['(0, 0)', 'out'],
	['Nobody to share with. All bags stay in the store.', 'good'], ['(0, 50)', 'out'],
	['Nobody to share with. All bags stay in the store.', 'good'], ['(0, 50)', 'out'],
	['Bags cannot be less than 0. Check the number.', 'good'], ['(0, 0)', 'out'],
];

const FixAndRetest: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-09/FixAndRetest', beat, beats);
	if (beat === 0) {
		const chk = cue('Check before');
		const iff = cue('If members');
		const say = cue('nobody to');
		const stay = cue('all bags stay') + 20;
		const also = cue('Also check');
		const at = [iff, say, stay, also, also + 22, also + 48];
		const len = [30, 40, 16, 18, 24, 12];
		const rows: CodeRow[] = [
			...FN.slice(0, 3).map((t, i) => row(t, i, {dim: i > 0 ? 0.8 : 0})),
			...FIX.map((t, i): CodeRow => ({t, grow: ease(f, at[i] - 10, at[i]), typed: ease(f, at[i], at[i] + len[i]), glow: ease(f, at[i] + len[i] * 0.4, at[i] + len[i]), glowColor: '#CFEBDA'})),
			...FN.slice(3).map((t) => ({t})),
		];
		return (
			<>
				<CodeView rows={rows} width={1390} height={636} size={34} title="harvest.py" style={{position: 'absolute', left: 0, top: 0}} />
				{f >= chk ? <Tag x={1430} y={50} text="🚧 Check" size={50} color={colors.good} s={pop(f, fps, chk)} /> : null}
				<Arrow x1={1545} y1={110} x2={1545} y2={190} p={ease(f, chk + 8, chk + 20)} />
				{f >= chk ? <Tag x={1430} y={240} text="÷ Divide" size={50} s={pop(f, fps, chk + 14)} /> : null}
				{f >= iff ? (
					<Abs x={1420} y={330} w={280} h={130} s={pop(f, fps, iff)} style={{boxSizing: 'border-box', background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 24, textAlign: 'center', fontSize: 40, fontWeight: 800, lineHeight: 1.25, paddingTop: 10}}><span style={{color: BLUE}}>0</span> members<br />💬 message</Abs>
				) : null}
				{f >= also ? (
					<Abs x={1420} y={484} w={280} h={130} s={pop(f, fps, also)} style={{boxSizing: 'border-box', background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 24, textAlign: 'center', fontSize: 40, fontWeight: 800, lineHeight: 1.25, paddingTop: 10}}><span style={{color: BLUE}}>-5</span> bags<br />💬 message</Abs>
				) : null}
			</>
		);
	}
	const start = cue('all the tests');
	const end = cue('A fix can') + 10;
	const normal = cue('Normal tests');
	const edges = cue('The edges');
	const t = (i: number) => lerp(start, end, i / 9);
	const rows: ShellRow[] = [{t: typed(f, 2, start - 6, '$ python harvest.py'), kind: 'good'}];
	FINAL.forEach(([s, kind], i) => f >= t(i) && rows.push({t: s, kind: kind === 'good' ? 'err' : 'out', show: appear(f, t(i), 5)}));
	const warn = rows.map((r) => (r.kind === 'err' ? {...r, kind: 'out' as const} : r));
	const res: Res[] = [['50, 4', '(12, 2)', 0], ['10, 5', '(2, 0)', 1], ['0, 4', '(0, 0)', 2], ['50, -4', 'message', 4], ['50, 0', 'message', 6], ['-5, 4', 'message', 8]].map(([a, b, k], i) => ({
		test: a as string, got: b as string, ok: true, at: t(k as number) + 4,
		glow: i < 2 && f >= normal && f < edges ? '#CFEBDA' : i >= 2 && f >= edges ? '#FFE8CF' : undefined,
	}));
	return (
		<>
			<ShellPanel rows={warn} width={1040} height={630} size={36} title="Terminal" style={{position: 'absolute', left: 0, top: 0}} />
			<Results x={1080} w={620} f={f} fps={fps} h={84} cols={[28, 240]} rows={res} />
			{f >= edges ? <Tag x={520} y={594} mid text="💬 A message, not a crash" size={44} color={colors.good} s={pop(f, fps, edges)} /> : null}
		</>
	);
};

/* ---------- beat 10: the rule ----------------------------------------------------------------- */

const SafetyRule: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-09/SafetyRule', beat, beats);
	const never = cue('Never run');
	const items: [string, string, number][] = [['🗑️', 'Deletes', cue('deletes')], ['✉️', 'Sends', cue('sends')], ['📥', 'Downloads', cue('downloads')], ['🔑', 'Asks for PIN', cue('asks for')]];
	const stop = cue('stop.');
	return (
		<>
			<Abs x={0} y={0} w={1700} h={210} s={f < never ? 0 : pop(f, fps, never)} style={{boxSizing: 'border-box', background: 'white', border: `7px solid ${topic.accent}`, borderRadius: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, fontWeight: 900, color: '#7A4A1E'}}>Never run code you don’t understand.</Abs>
			{items.map(([e, t, at], i) =>
				f >= at ? (
					<React.Fragment key={t}>
						<Panel x={i * 330} y={260} w={300} h={350} color={f >= at + 12 ? colors.bad : undefined} style={{transform: `scale(${pop(f, fps, at)})`, textAlign: 'center'}}>
							<div style={{fontSize: 170, lineHeight: 1.35}}>{e}</div>
							<div style={{fontSize: 44, fontWeight: 800, whiteSpace: 'nowrap'}}>{t}</div>
						</Panel>
						<Mark x={i * 330 + 250} y={300} s={pop(f, fps, at + 12)} size={96} />
					</React.Fragment>
				) : null,
			)}
			{f >= stop - 6 ? (
				<svg width={370} height={370} viewBox="-100 -100 200 200" style={{position: 'absolute', left: 1330, top: 250, transform: `scale(${pop(f, fps, stop - 6)})`}}>
					<path d="M-38 -92 H38 L92 -38 V38 L38 92 H-38 L-92 38 V-38 Z" fill={colors.bad} stroke="white" strokeWidth={8} />
					<text y={20} textAnchor="middle" fontSize={58} fontWeight={900} fill="white">STOP</text>
				</svg>
			) : null}
		</>
	);
};

/* ---------- try and answer ------------------------------------------------------------------------ */

const FEE = ['def mobile_money_fee(amount):', '    """Work out a 3% fee on a payment."""', '    return amount * 0.3'];

const FeeCode: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	return (
		<>
			<CodeView rows={FEE.map((t, i) => row(t, 0, {typed: ease(f, 26 + i * 14, 40 + i * 14)}))} width={990} height={236} size={38} title="fee.py" style={{position: 'absolute', left: 0, top: 0}} />
			<Abs x={0} y={250} s={pop(f, fps, 80)} origin="0 50%" style={{fontSize: 48, fontWeight: 900, whiteSpace: 'nowrap'}}><span style={{color: BLUE}}>1000</span> → expected <span style={{color: BLUE}}>?</span> · code gives <span style={{color: BLUE}}>?</span></Abs>
		</>
	);
};

const FeeAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '10-09/FeeAnswer', beat, beats);
	const got = cue('three hundred');
	const exp = cue('not thirty');
	const runs = cue('It runs');
	const only = cue('Only your');
	const fix = cue('Three percent is');
	const done = fix + 44;
	const fixed = f >= fix + 14;
	const card = (x: number, head: string, at: number, color: string, body: React.ReactNode) => (
		<Panel x={x} y={278} w={530} h={346} color={f >= at ? color : undefined}>
			<div style={{fontSize: 44, fontWeight: 800, color: colors.muted, textAlign: 'center', paddingTop: 14}}>{head}</div>
			<div style={{opacity: appear(f, at, 8), textAlign: 'center'}}>{body}</div>
		</Panel>
	);
	const line = f < fix + 14 ? '    return amount * 0.3' : '    return amount * 0.03';
	return (
		<>
			<CodeView rows={[...FEE.slice(0, 2).map((t) => ({t})), {t: line}]} width={1115} height={246} size={40} title="fee.py" current={2} tone={fixed ? 'good' : 'bad'} marks={{2: [{from: 20, to: fixed ? 24 : 23, color: fixed ? '#A5DDBB' : '#F2AFA6'}]}} style={{position: 'absolute', left: 0, top: 0}} />
			{f >= fix ? (
				<Abs x={1170} y={6} w={530} s={pop(f, fps, fix)} style={{fontSize: 52, fontWeight: 800, lineHeight: 1.4, whiteSpace: 'nowrap'}}>
					<div><span style={{color: BLUE}}>3%</span> = 3 ÷ 100 = <span style={{color: colors.good, fontWeight: 900}}>0.03</span></div>
					<div style={{color: colors.muted, opacity: appear(f, fix + 30)}}>0.3 is <span style={{color: colors.bad}}>30%</span></div>
				</Abs>
			) : null}
			{card(0, '✏️ Expected', exp, colors.good, <><div style={{fontSize: 130, fontWeight: 900, color: BLUE, lineHeight: 1.25}}>30</div><div style={{fontSize: 42, fontWeight: 700}}>1000 × 3 ÷ 100</div></>)}
			{card(585, '🖥️ Code gives', got, colors.bad, <><div style={{fontSize: 130, fontWeight: 900, color: colors.bad, lineHeight: 1.25}}>300.0</div><div style={{fontSize: 42, fontWeight: 700, opacity: appear(f, runs)}}>No crash!</div></>)}
			{f >= only ? <Mark x={557} y={440} s={pop(f, fps, only)} size={120} /> : null}
			{card(1170, '🔧 After the fix', done, colors.good, <><div style={{fontSize: 130, fontWeight: 900, color: colors.good, lineHeight: 1.25}}>30.0</div><div style={{fontSize: 42, fontWeight: 700}}>Same as expected ✓</div></>)}
		</>
	);
};

export const visuals: Record<string, Visual> = {FastHelper, AskAndRead, PaperTests, RunTests, FixAndRetest, SafetyRule, FeeCode, FeeAnswer};
