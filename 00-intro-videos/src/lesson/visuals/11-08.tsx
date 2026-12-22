import React from 'react';
import {interpolate, random, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, RUNNERS, RunnerIcon, StepCounter, Stopwatch, cueAt, linear, tween} from './11-01';
import {Badge, HiddenRing, PhoneSlip, TARGET, phone, wordBox} from './11-05';
import {CodeView, ShellPanel, codeMetrics, type CodeRow} from './2-13';

/*
 * Hashing pieces (import from './11-08'):
 *   Bin    one labelled bin; papers stick out of the top
 *   Bins   ten bins, 0 to 9
 */

const WOOD = '#A9713A';

export const Bin: React.FC<{label: React.ReactNode; w?: number; h?: number; papers?: string[]; hot?: number; good?: boolean; labelSize?: number; rise?: number}> = ({label, w = 150, h = 160, papers = [], hot = 0, good, labelSize, rise = 0}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'relative', width: w, height: h, transform: `scale(${1 + 0.05 * hot})`, transformOrigin: '50% 100%'}}>
			<div style={{position: 'absolute', left: 4, right: 4, top: -8, height: 26, background: '#6E4A22', borderRadius: 6}} />
			{papers.map((t, j) => (
				<div key={j} style={{position: 'absolute', left: t.length > 4 ? w * 0.05 : w * 0.1 + (j % 2) * w * 0.05, width: t.length > 4 ? w * 0.9 : w * 0.76, whiteSpace: 'nowrap', top: -h * (0.36 + j * 0.24) - rise, height: h * 0.6, boxSizing: 'border-box', zIndex: 0, background: good ? '#CFEBDA' : '#FFFDF6', border: `3px solid ${good ? colors.good : '#CFC4AE'}`, borderRadius: 8, textAlign: 'center', fontSize: Math.min(42, h * 0.25, t.length > 9 ? w * 0.155 : 99), lineHeight: 1.2, fontWeight: 800, color: good ? colors.good : BLUE, transform: `rotate(${(j % 2 ? 3 : -3)}deg)`}}>{t}</div>
			))}
			<div style={{position: 'absolute', inset: 0, boxSizing: 'border-box', background: hot > 0.5 ? topic.accent : '#C98B4E', border: `5px solid ${hot > 0.5 ? topic.accent : WOOD}`, borderRadius: '8px 8px 20px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
				<div style={{background: 'white', borderRadius: 14, minWidth: w * 0.5, padding: `0 ${w * 0.08}px`, textAlign: 'center', fontSize: labelSize ?? h * 0.42, lineHeight: 1.3, fontWeight: 800, color: hot > 0.5 ? topic.accent : colors.ink}}>{label}</div>
			</div>
		</div>
	);
};

export const Bins: React.FC<{pitch?: number; h?: number; papers?: (d: number) => string[]; hot?: number; hotP?: number; good?: number; rise?: number; show?: (d: number) => number}> = ({pitch = 170, h = 160, papers = () => [], hot = -1, hotP = 1, good = -1, rise = 0, show = () => 1}) => (
	<div style={{position: 'relative', width: pitch * 10, height: h}}>
		{Array.from({length: 10}).map((_, d) => (
			<div key={d} style={{position: 'absolute', left: d * pitch + pitch * 0.06, transform: `scale(${show(d)})`, transformOrigin: '50% 100%'}}><Bin label={d} w={pitch * 0.88} h={h} papers={papers(d)} hot={d === hot ? hotP : 0} good={d === good} rise={d === good ? rise : 0} /></div>
		))}
	</div>
);

/** Phone numbers with a chosen last digit. */
const DIGITS = [3, 1, 7, 0, 5, 2, 9, 4, 6, 1, 5, 3, 0, 9];
const SLIPS = DIGITS.map((d, i) => phone(200 + i).slice(0, -1) + d);

/* --------------- hook --------------- */

export const PileOrBins: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const go = tween(f, at(1) - 8, at(1) + 14);
	const walk = f >= at(0) && f < at(1) ? Math.floor((f - at(0)) / 9) : -1;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 760, height: 460, transform: `translateX(${-go * 60}px) scale(${1 - go * 0.5})`, transformOrigin: '0 100%'}}>
				<div style={{position: 'absolute', left: 90, width: 560, bottom: 4, height: 16, background: '#8B5E34', borderRadius: 8}} />
				{Array.from({length: 40}).map((_, i) => {
					const lift = i / 40;
					const top = i >= 40 - walk - 1 && walk >= 0 ? 1 : 0;
					const x = 240 + (random(`hx${i}`) - 0.5) * 400 * (1 - lift * 0.7) + top * 60;
					return <div key={i} style={{position: 'absolute', left: x, top: 372 - lift * 290 - top * 10, opacity: appear(f, 2 + i, 8), transform: `rotate(${(random(`hr${i}`) - 0.5) * 50}deg)`}}><PhoneSlip n={phone(300 + i)} size={34} tone={i === 39 - (walk % 40) && walk >= 0 ? 'ask' : 'plain'} /></div>;
				})}
				{walk >= 0 ? <div style={{position: 'absolute', left: 500, top: 130 + (walk % 5) * 40, fontSize: 90}}>👆🏾</div> : null}
			</div>
			{go > 0 ? [0, 1].map((r) => (
				<div key={r} style={{position: 'absolute', left: 345, top: 130 + r * 178, display: 'flex', gap: 8}}>
					{[0, 1, 2, 3, 4].map((c) => <div key={c} style={{transform: `scale(${pop(f, fps, at(1) + (r * 5 + c) * 3)})`}}><Bin label={r * 5 + c} w={76} h={118} labelSize={54} papers={['']} /></div>)}
				</div>
			)) : null}
		</div>
	);
};

/* --------------- slips go into bins by their last digit --------------- */

const BIN_Y = 470;

export const HashBins: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const P = 170;
	const gap = beat === 0 ? (at(1) - 12 - at(0)) / SLIPS.length : 1;
	const start = (i: number) => at(0) + i * gap;
	const FLY = 20;
	const landed = (i: number) => beat > 0 || f >= start(i) + FLY - 2;
	const fly8 = beat === 0 ? tween(f, at(3) - 4, at(3) + 20) : 1;
	const papers = (d: number) => [...SLIPS.filter((s, i) => Number(s.slice(-1)) === d && landed(i)).map((s) => s.slice(-3)), ...(d === 8 && fly8 >= 1 ? ['678'] : [])];
	const formula = (on: number) => (
		<div style={{fontSize: 76, fontWeight: 800, background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 28, padding: '6px 38px', whiteSpace: 'nowrap', transform: `scale(${pop(f, fps, on)})`}}><span style={{color: BLUE}}>678</span> mod <span style={{color: BLUE}}>10</span> = <span style={{color: BLUE}}>8</span></div>
	);
	if (beat === 0) {
		const left = SLIPS.filter((_, i) => f < start(i)).length;
		const x8 = interpolate(fly8, [0, 1], [560, 8 * P - 35]);
		const y8 = interpolate(fly8, [0, 1], [60, BIN_Y - 40]) - Math.sin(fly8 * Math.PI) * 60;
		return (
			<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
				{SLIPS.map((s, i) => {
					const u = tween(f, start(i), start(i) + FLY);
					if (u >= 1) return null;
					const d = Number(s.slice(-1));
					const x = interpolate(u, [0, 1], [30 + (random(`bx${i}`)) * 130, d * P - 20]);
					const y = interpolate(u, [0, 1], [70 + (i * 11) % 90, BIN_Y - 50]) - Math.sin(u * Math.PI) * 120;
					return <div key={s} style={{position: 'absolute', left: x, top: y, zIndex: u > 0 ? 6 : SLIPS.length - i > 9 ? 2 : 1, transform: `rotate(${(1 - u) * (random(`br${i}`) - 0.5) * 34}deg) scale(${1 - 0.35 * u})`}}><PhoneSlip n={s} size={42} hotLast={u > 0} /></div>;
				})}
				{left > 0 ? <div style={{position: 'absolute', left: 60, top: 0, fontSize: 40, fontWeight: 800, color: colors.muted}}>the pile</div> : null}
				{f >= at(1) - 6 && fly8 < 1 ? <div style={{position: 'absolute', left: x8, top: y8, zIndex: 7, transform: `scale(${pop(f, fps, at(1) - 6) * (1 - 0.6 * fly8)})`, transformOrigin: '0 0'}}><PhoneSlip n={TARGET} size={84} tone="ask" hotLast={f >= at(2)} /></div> : null}
				{f >= at(4) ? <div style={{position: 'absolute', left: 0, right: 0, top: 70, display: 'flex', justifyContent: 'center'}}>{formula(at(4))}</div> : null}
				{f >= at(3) + 18 && f < at(4) ? <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', fontSize: 84, fontWeight: 800, color: topic.accent}}>Bin 8</div> : null}
				<div style={{position: 'absolute', left: 0, top: BIN_Y}}><Bins papers={papers} hot={f >= at(2) ? 8 : -1} hotP={pop(f, fps, at(2))} show={(d) => pop(f, fps, d * 2)} /></div>
			</div>
		);
	}
	const line = tween(f, at(2), at(2) + 16);
	const open = tween(f, at(3), at(3) + 14);
	const from = [700, 130];
	const to = [8 * P + 86, BIN_Y - 84 - open * 60];
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 60, top: 0, transform: `scale(${pop(f, fps, at(0) - 8)})`, transformOrigin: '0 50%'}}><PhoneSlip n={`${TARGET} ?`} size={74} tone="ask" /></div>
			<div style={{position: 'absolute', left: 60, top: 156}}>{f >= at(1) ? formula(at(1)) : null}</div>
			<svg width={1700} height={640} style={{position: 'absolute', overflow: 'visible', zIndex: 5}}>
				{line > 0 && open < 1 ? <>
					<line x1={from[0]} y1={from[1]} x2={interpolate(line, [0, 1], [from[0], to[0] - 40])} y2={interpolate(line, [0, 1], [from[1], to[1] - 14])} stroke={topic.accent} strokeWidth={14} strokeLinecap="round" />
					{line >= 1 ? <path d="M -34 -26 L 14 0 L -34 26 Z" fill={topic.accent} transform={`translate(${to[0] - 32} ${to[1] - 11}) rotate(${(Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI})`} /> : null}
				</> : null}
			</svg>
			<div style={{position: 'absolute', left: 0, top: BIN_Y}}><Bins papers={papers} hot={f >= at(1) ? 8 : -1} hotP={pop(f, fps, at(1))} good={open > 0.5 ? 8 : -1} rise={open * 40} /></div>
			{open > 0.5 ? <div style={{position: 'absolute', left: 1180, top: 250, width: 520, textAlign: 'center', fontSize: 60, fontWeight: 800, color: colors.good, transform: `scale(${pop(f, fps, at(3) + 10)})`}}>It is here ✓</div> : null}
			<StepCounter value={f >= at(3) + 8 ? 1 : 0} label={f >= at(4) - 10 ? 'look (about)' : f >= at(3) + 8 ? 'look' : 'looks'} width={400} height={230} style={{position: 'absolute', left: 1250, top: 0}} />
		</div>
	);
};

/* --------------- sets and dictionaries in Python --------------- */

export const SetAndDict: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const set = beat === 0;
	const t = set ? [at(0) * 0.1, at(0) * 0.5, at(0) + 4] : [4, at(1) + 6];
	const cmd = set ? ['seen = set()', 'seen.add("0712345678")', '"0712345678" in seen'] : ['price_of = {"maize": 450, "beans": 900}', 'price_of["maize"]'];
	const out = set ? 'True' : '450';
	const outAt = set ? t[2] + 24 : at(2) - 4;
	const rows = [
		...cmd.map((c, i) => ({t: '>>> ', input: c, typed: linear(f, t[i], t[i] + (i === 2 ? 18 : 24)), show: appear(f, t[i] - 4, 6)})),
		{t: out, kind: 'good' as const, show: appear(f, outAt, 6)},
	];
	const lookDone = f >= outAt;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<ShellPanel rows={rows} width={1700} height={336} size={50} title="Python" />
			<div style={{position: 'absolute', left: 0, top: 356, width: 1700, height: 284}}>
				{set ? (
					<>
						<div style={{position: 'absolute', left: 0, top: 130, width: 330, fontSize: 48, fontWeight: 800, textAlign: 'center', opacity: appear(f, at(0))}}><span style={{fontFamily: mono, color: topic.accent}}>seen</span><br />bins of values</div>
						{[0, 1, 2, 3, 4].map((i) => (
							<div key={i} style={{position: 'absolute', left: 370 + i * 262, top: 124, transform: `scale(${pop(f, fps, at(0) * 0.1 + 20 + i * 3)})`}}><Bin label={<span style={{opacity: 0}}>8</span>} w={236} h={156} papers={i === 3 && f >= t[1] + 22 ? ['0712345678'] : []} good={i === 3 && lookDone} hot={i === 3 && lookDone ? 1 : 0} /></div>
						))}
						{lookDone ? <div style={{position: 'absolute', left: 1200, top: 176, width: 150, textAlign: 'center', fontSize: 84, lineHeight: 1, fontWeight: 800, color: colors.good, zIndex: 6}}>✓</div> : null}
					</>
				) : (
					<>
						<div style={{position: 'absolute', left: 0, top: 130, width: 330, fontSize: 48, fontWeight: 800, textAlign: 'center'}}><span style={{fontFamily: mono, color: topic.accent}}>price_of</span><br />label → value</div>
						{[['🌽 maize', '450'], ['🫘 beans', '900']].map(([l, v], i) => {
							const hot = i === 0 && f >= at(1);
							return <div key={l} style={{position: 'absolute', left: 390 + i * 420, top: 124, transform: `scale(${pop(f, fps, at(0) + i * 8)})`}}><Bin label={l} labelSize={52} w={370} h={156} papers={[v]} hot={hot ? 1 : 0} good={i === 0 && lookDone} rise={i === 0 && lookDone ? 10 : 0} /></div>;
						})}
						<div style={{position: 'absolute', left: 1240, top: 60, width: 430, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, transform: `scale(${pop(f, fps, at(3))})`}}>
							<RunnerIcon k="one" size={150} />
							<div><Badge text="O(1)" p={1} color={RUNNERS.one.color} size={76} /><div style={{fontSize: 42, fontWeight: 800, textAlign: 'center', whiteSpace: 'nowrap', marginTop: 8}}>about 1 look</div></div>
						</div>
					</>
				)}
			</div>
		</div>
	);
};

/* --------------- set() is not {} --------------- */

export const Brackets: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const warn = f >= at(2);
	const side = (code: string, name: string, tag: string, type: string, cls: string, on: number, left: number, color: string) => (
		<div style={{position: 'absolute', left, top: 10, width: 760, height: 560, boxSizing: 'border-box', borderRadius: 34, background: 'white', border: `7px solid ${color}`, textAlign: 'center', transform: `scale(${pop(f, fps, on)}) rotate(${warn ? Math.sin((f - at(2)) / 3) * 1.6 * Math.max(0, 1 - (f - at(2)) / 24) : 0}deg)`}}>
			<div style={{fontFamily: mono, fontSize: 170, lineHeight: 1.25, fontWeight: 700, color}}>{code}</div>
			<div style={{fontSize: 64, fontWeight: 800}}>{tag} {name}</div>
			<div style={{margin: '36px 36px 0', background: '#1E2420', borderRadius: 20, padding: '16px 26px', fontFamily: mono, fontSize: 46, textAlign: 'left', lineHeight: 1.4, opacity: appear(f, on + 22)}}>
				<div style={{color: '#E8EDE9'}}><span style={{color: '#7FD18B'}}>&gt;&gt;&gt; </span>{type}</div>
				<div style={{color: '#8EC5FF'}}>{cls}</div>
			</div>
		</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{side('set()', 'empty set', '🗃️', 'type(set())', "<class 'set'>", at(0) - 6, 0, BLUE)}
			{side('{}', 'empty dictionary', '🏷️', 'type({})', "<class 'dict'>", at(1) - 6, 940, topic.accent)}
			<div style={{position: 'absolute', left: 775, width: 150, top: 200, textAlign: 'center', fontSize: 150, lineHeight: 1, fontWeight: 800, color: colors.bad, transform: `scale(${pop(f, fps, at(2))})`}}>≠</div>
		</div>
	);
};

/* --------------- timeit: a list against a set --------------- */

export const TimeitDemo: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const L = linear(f, at(1), at(2) - 10);
	const S = f >= at(2);
	const rows = [
		{t: '$ ', input: 'python timeit_demo.py', typed: linear(f, 2, at(0))},
		{t: '100 looks in a list of 100,000: 161.002 ms', show: appear(f, at(1), 6), kind: (f >= at(1) && f < at(2) ? 'err' : 'out') as 'err' | 'out'},
		{t: '100 looks in a set  of 100,000: 0.004 ms', show: appear(f, at(2), 6), kind: 'good' as const},
		{t: 'The set was about 39971 times faster', show: appear(f, at(3), 6)},
	];
	const lap = (L * 6) % 1;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<ShellPanel rows={rows} width={1240} height={320} size={47} title="Terminal" />
			<div style={{position: 'absolute', left: 1270, top: 0, width: 430, height: 320, boxSizing: 'border-box', borderRadius: 26, background: '#FCE9A8', textAlign: 'center', padding: '24px 10px', transform: `scale(${pop(f, fps, at(0))})`}}>
				<div style={{fontSize: 42, fontWeight: 800}}>Is it there?</div>
				<div style={{fontSize: 58, fontWeight: 800, color: BLUE, margin: '14px 0'}}>999999999</div>
				<div style={{fontSize: 42, fontWeight: 800}}>No. Ask <span style={{color: BLUE}}>100</span> times</div>
				<div style={{fontSize: 38, fontWeight: 700, color: colors.muted, marginTop: 14}}>💻 our test laptop</div>
			</div>
			<div style={{position: 'absolute', left: 0, top: 380, fontSize: 52, fontWeight: 800, opacity: appear(f, at(1) - 10)}}>list</div>
			{Array.from({length: 22}).map((_, i) => <div key={i} style={{position: 'absolute', left: 150 + i * 57, top: 372, width: 46, height: 72, boxSizing: 'border-box', borderRadius: 8, background: L > 0 && L < 1 && Math.floor(lap * 22) === i ? '#FFE9A3' : 'white', border: `4px solid ${L > 0 && L < 1 && Math.floor(lap * 22) === i ? '#D98E04' : '#CFC4AE'}`, opacity: appear(f, at(1) - 14 + i * 0.5)}} />)}
			{L > 0 && L < 1 ? <div style={{position: 'absolute', left: 140 + lap * 22 * 57, top: 424, fontSize: 66, lineHeight: 1.1, zIndex: 3}}>👆🏾</div> : null}
			<div style={{position: 'absolute', left: 1430, top: 372, fontSize: 60, fontWeight: 800, color: colors.bad, opacity: L >= 1 ? 1 : 0}}>161 ms</div>
			<div style={{position: 'absolute', left: 0, top: 540, fontSize: 52, fontWeight: 800, opacity: appear(f, at(2) - 8)}}>set</div>
			{Array.from({length: 10}).map((_, i) => <div key={i} style={{position: 'absolute', left: 150 + i * 125.4, top: 530, opacity: appear(f, at(2) - 10 + i * 0.5)}}><Bin label={<span style={{opacity: 0}}>0</span>} w={112} h={90} hot={S && i === 6 ? 1 : 0} /></div>)}
			{S ? <div style={{position: 'absolute', left: 150 + 6 * 125.4 + 16, top: interpolate(tween(f, at(2), at(2) + 8), [0, 1], [440, 556]), fontSize: 66, lineHeight: 1.1, zIndex: 3, opacity: 1}}>👆🏾</div> : null}
			<div style={{position: 'absolute', left: 1430, top: 542, fontSize: 60, fontWeight: 800, color: colors.good, transform: `scale(${pop(f, fps, at(2) + 10)})`}}>0.004 ms</div>
		</div>
	);
};

/* --------------- the hidden loop becomes a set --------------- */

export const LoopFixed: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const S = 44;
	const m = codeMetrics(S);
	const fix = beat === 1;
	const grow = fix ? tween(f, at(0) - 6, at(0) + 8) : 0;
	const named = fix && f >= at(0) + 30;
	const swap = fix && f >= at(1);
	const flash = (t: number) => Math.max(0, 1 - Math.max(0, f - t) / 50) * (f >= t ? 1 : 0);
	const rows: CodeRow[] = [
		{t: `def ${named ? 'both_set' : 'both_hidden'}(maize, goats):`, glow: named ? flash(at(0) + 30) * 0.8 : 0},
		{t: '    goat_set = set(goats)', grow, typed: fix ? linear(f, at(0), at(0) + 26) : 0, glow: fix ? flash(at(0)) : 0, glowColor: '#CFEBDA'},
		{t: '    found = []'},
		{t: '    for m in maize:'},
		{t: `        if m in ${swap ? 'goat_set' : 'goats'}:`, glow: swap ? flash(at(1)) : 0, glowColor: '#CFEBDA'},
		{t: '            found.append(m)'},
		{t: '    return found'},
	];
	const H = m.bar + m.pad * 2 + 7 * m.lh + 8;
	const w = wordBox(S, 4, rows[4].t, 'in');
	const ringP = beat === 0 ? tween(f, at(0), at(0) + 20) : 1;
	const ringO = fix ? 1 - tween(f, at(1), at(1) + 20) : f >= at(1) ? 1 : 0.6;
	const card = (title: string, time: string, on: number, foundOn: number, good: boolean, top: number) => (
		<div style={{position: 'absolute', left: 1080, top, width: 620, height: 210, boxSizing: 'border-box', borderRadius: 28, background: 'white', border: `6px solid ${good ? colors.good : '#DDB1AA'}`, padding: '14px 30px', transform: `scale(${pop(f, fps, Math.min(on, foundOn))})`}}>
			<div style={{fontFamily: mono, fontSize: 42, fontWeight: 700, color: good ? colors.good : colors.bad}}>{title}</div>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 14}}>
				<span style={{fontSize: 76, fontWeight: 800, color: BLUE, opacity: appear(f, on)}}>{time}</span>
				<span style={{fontSize: 42, fontWeight: 800, color: colors.good, opacity: appear(f, foundOn), whiteSpace: 'nowrap'}}>405 found ✓</span>
			</div>
		</div>
	);
	const k = Math.floor(f / 5) % 7;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 30}}>
				<CodeView rows={rows} width={1040} height={H} size={S} title="nested_and_hidden.py" current={beat === 0 && f >= at(0) ? 4 : null} />
				<div style={{position: 'absolute', left: 0, top: -(1 - grow) * m.lh}}><HiddenRing cx={w.cx} cy={w.cy} rx={w.w * 0.5 + 18} ry={33} p={ringP} turn={f / 36} width={8} opacity={ringO} /></div>
			</div>
			{beat === 0 ? (
				<div style={{position: 'absolute', left: 1080, top: 30, width: 620}}>
					<div style={{display: 'flex', gap: 24, fontSize: 52, fontWeight: 800, justifyContent: 'center', whiteSpace: 'nowrap'}}>
						<div style={{background: 'white', border: `5px solid ${colors.line}`, borderRadius: 24, padding: '14px 26px', transform: `scale(${pop(f, fps, 6)})`}}>🌽 maize</div>
						<div style={{background: 'white', border: `5px solid ${colors.line}`, borderRadius: 24, padding: '14px 26px', transform: `scale(${pop(f, fps, 16)})`}}>🐐 goats</div>
					</div>
					<div style={{marginTop: 56, opacity: appear(f, at(0) + 6), position: 'relative', height: 260}}>
						<div style={{fontSize: 44, fontWeight: 800, textAlign: 'center'}}>walks the whole goat list</div>
						{Array.from({length: 7}).map((_, i) => <div key={i} style={{position: 'absolute', left: i * 89, top: 86, width: 78, height: 78, boxSizing: 'border-box', borderRadius: 14, background: i === k ? '#FFE9A3' : 'white', border: `5px solid ${i === k ? '#D98E04' : '#CFC4AE'}`, textAlign: 'center', fontSize: 46, lineHeight: '66px'}}>🐐</div>)}
						<div style={{position: 'absolute', left: k * 89 + 8, top: 168, fontSize: 66, lineHeight: 1.1}}>👆🏾</div>
					</div>
					<div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}><Badge text="a hidden loop" p={pop(f, fps, at(1))} color={colors.bad} size={54} /></div>
				</div>
			) : (
				<>
					<div style={{position: 'absolute', left: 1080, width: 620, top: -4, textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted, opacity: appear(f, at(2))}}>4,000 on each list, our test laptop</div>
					{card('in goat_set', '0.0004 s', at(3), at(2), true, 60)}
					{card('in goats', '0.1448 s', at(4), at(2), false, 300)}
					{f < at(2) ? <div style={{position: 'absolute', left: 1080, top: 60, width: 620, height: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40, opacity: 1 - tween(f, at(2) - 8, at(2))}}>
						<div style={{transform: `scale(${pop(f, fps, at(0) + 20)})`}}><Bin label="goat_set" labelSize={54} w={420} h={190} papers={['🐐 🐐 🐐']} hot={swap ? 1 : 0} /></div>
						<div style={{fontSize: 54, fontWeight: 800, color: topic.accent, opacity: appear(f, at(1))}}>one look each time</div>
					</div> : null}
				</>
			)}
		</div>
	);
};

/* --------------- memory for time --------------- */

export const MemoryScale: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	/* areas in proportion to 0.8 and 4.2 */
	const side = (mb: number) => Math.sqrt(mb) * 150;
	const box = (name: string, mb: number, left: number, on: number, color: string) => {
		const s = side(mb);
		return (
			<div style={{position: 'absolute', left, bottom: 70, width: s, transform: `scale(${pop(f, fps, on)})`, transformOrigin: '50% 100%'}}>
				<div style={{position: 'absolute', left: -60, right: -60, bottom: s + 8, textAlign: 'center', fontSize: 58, fontWeight: 800, color: BLUE, whiteSpace: 'nowrap'}}>{mb} MB</div>
				<div style={{width: s, height: s, boxSizing: 'border-box', background: color, borderRadius: 18, border: '6px solid rgba(0,0,0,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 58, fontWeight: 800}}>{name}</div>
			</div>
		);
	};
	const show = pop(f, fps, at(2) - 6);
	const settle = Math.max(0, f - at(2));
	const tilt = 11 * Math.exp(-settle / 45) * Math.cos(settle / 13);
	const rad = (tilt * Math.PI) / 180;
	const arm = 260;
	const pan = (s: 1 | -1) => ({x: 330 + s * arm * Math.cos(rad), y: 90 + s * arm * Math.sin(rad)});
	const l = pan(-1);
	const r = pan(1);
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0, fontSize: 46, fontWeight: 800}}><span style={{color: BLUE}}>100,000</span> phones in memory</div>
			<div style={{position: 'absolute', left: 0, width: 780, bottom: 56, height: 14, borderRadius: 7, background: '#8B5E34'}} />
			<div style={{position: 'absolute', left: 0, bottom: 70, opacity: 1 - tween(f, at(0) - 16, at(0))}}><Bins pitch={78} h={110} papers={() => ['']} show={(d) => pop(f, fps, d * 3)} /></div>
			{box('list', 0.8, 110, at(0), '#D98E04')}
			{box('set', 4.2, 400, at(1), topic.accent)}
			<div style={{position: 'absolute', left: 960, top: 20, width: 660, height: 620, opacity: Math.min(1, show)}}>
				<svg width={660} height={560} style={{position: 'absolute', overflow: 'visible'}}>
					<path d="M330 90 V500" stroke={WOOD} strokeWidth={22} strokeLinecap="round" />
					<path d="M200 520 H460" stroke={WOOD} strokeWidth={26} strokeLinecap="round" />
					<line x1={l.x} y1={l.y} x2={r.x} y2={r.y} stroke="#8B5E34" strokeWidth={18} strokeLinecap="round" />
					<circle cx={330} cy={90} r={20} fill={topic.accent} />
					{[l, r].map((p, i) => (
						<g key={i}>
							<path d={`M${p.x} ${p.y} L${p.x - 110} ${p.y + 250} M${p.x} ${p.y} L${p.x + 110} ${p.y + 250}`} stroke="#8B5E34" strokeWidth={5} />
							<path d={`M${p.x - 125} ${p.y + 250} H${p.x + 125} Q${p.x + 90} ${p.y + 290} ${p.x} ${p.y + 290} Q${p.x - 90} ${p.y + 290} ${p.x - 125} ${p.y + 250} Z`} fill="#C98B4E" stroke={WOOD} strokeWidth={5} />
						</g>
					))}
				</svg>
				<div style={{position: 'absolute', left: l.x - 70, top: l.y + 108, width: 140, height: 140, boxSizing: 'border-box', borderRadius: 16, background: topic.accent, color: 'white', fontSize: 50, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>set</div>
				<div style={{position: 'absolute', left: r.x - 60, top: r.y + 114}}><Stopwatch size={120} turns={f / 60} /></div>
				<div style={{position: 'absolute', left: l.x - 160, width: 320, top: 408, textAlign: 'center', fontSize: 44, lineHeight: 1.15, fontWeight: 800, color: topic.accent}}>more<br />memory</div>
				<div style={{position: 'absolute', left: r.x - 160, width: 320, top: 408, textAlign: 'center', fontSize: 44, lineHeight: 1.15, fontWeight: 800, color: colors.good}}>less<br />time</div>
			</div>
			<div style={{position: 'absolute', left: 960, width: 660, top: 556, display: 'flex', justifyContent: 'center'}}><Badge text="a trade" p={pop(f, fps, at(3))} color={BLUE} size={56} /></div>
		</div>
	);
};

/* --------------- try it and its answer --------------- */

const TRY = '0712 345 673';

export const BinTry: Visual = ({beatFrame: f}) => (
	<div style={{position: 'relative', width: 1000, height: 290}}>
		<div style={{position: 'absolute', left: 230, top: 0, transform: `translateY(${Math.sin(f / 14) * 6}px)`}}><PhoneSlip n={TRY} size={66} tone="ask" /></div>
		<div style={{position: 'absolute', left: 0, top: 160}}><Bins pitch={100} h={110} /></div>
	</div>
);

export const BinAnswer: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, beat, beats[beat].dur);
	const u = tween(f, at(1), at(1) + 24);
	const x = interpolate(u, [0, 1], [520, 3 * 170 - 20]);
	const y = interpolate(u, [0, 1], [70, BIN_Y - 50]) - Math.sin(u * Math.PI) * 50;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{u < 1 ? <div style={{position: 'absolute', left: x, top: y, zIndex: 5, transform: `scale(${1 - 0.6 * u})`, transformOrigin: '0 0'}}><PhoneSlip n={TRY} size={92} tone="ask" hotLast={f >= at(0) + 8} /></div>
				: <div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center', fontSize: 92, fontWeight: 800, color: colors.good, transform: `scale(${pop(f, fps, at(1) + 24)})`}}><span style={{color: BLUE}}>673</span> mod 10 = 3 ✓</div>}
			<div style={{position: 'absolute', left: 0, top: BIN_Y}}><Bins papers={(d) => (d === 3 && u >= 1 ? ['673'] : [])} hot={f >= at(1) ? 3 : -1} hotP={pop(f, fps, at(1))} good={u >= 1 ? 3 : -1} rise={u >= 1 ? 10 : 0} /></div>
		</div>
	);
};

/* --------------- quiz: the second 5 bounces off --------------- */

export const QuizSet: Visual = ({beatFrame: f, beats, cues}) => {
	const at = cueAt(cues, 0, beats[0].dur);
	const rev = at(3, 0.7) + 14;
	const in1 = tween(f, at(1), at(1) + 16);
	const hover = tween(f, at(2), at(2) + 14);
	const hit = linear(f, rev, rev + 10);
	const off = linear(f, rev + 10, rev + 36);
	const ball = (x: number, y: number, o: number, bad = false) => <div style={{position: 'absolute', left: x - 38, top: y - 38, width: 76, height: 76, borderRadius: 38, boxSizing: 'border-box', background: bad ? '#FAD9D3' : 'white', border: `5px solid ${bad ? colors.bad : BLUE}`, color: BLUE, fontSize: 50, lineHeight: '64px', fontWeight: 800, textAlign: 'center', opacity: o}}>5</div>;
	const line = f >= at(2) ? 2 : f >= at(1) ? 1 : f >= at(0) ? 0 : null;
	return (
		<div style={{position: 'relative', height: 240}}>
			<CodeView rows={['s = set()', 's.add(5)', 's.add(5)'].map((t) => ({t}))} width={620} height={240} size={38} title="Python" current={f < rev ? line : null} />
			<svg width={600} height={240} style={{position: 'absolute', left: 760, top: 0, overflow: 'visible'}}>
				<path d="M60 90 L90 232 H330 L360 90" fill="#F4E3CC" stroke={WOOD} strokeWidth={10} strokeLinejoin="round" />
				<path d="M60 90 H360" stroke={WOOD} strokeWidth={6} strokeDasharray="14 12" />
				<text x={400} y={190} fontSize={56} fontWeight={800} fill={colors.ink}>s</text>
			</svg>
			{in1 > 0 ? ball(760 + 210, interpolate(in1, [0, 1], [-10, 170]), 1) : null}
			{hover > 0 && off < 1 ? ball(760 + 210 + off * 330, off > 0 ? 50 - Math.sin(off * Math.PI) * 70 + off * 120 : interpolate(hit, [0, 1], [24, 50]), hover * (1 - Math.max(0, off - 0.8) * 5), hit >= 1) : null}
			{off >= 1 ? <div style={{position: 'absolute', left: 1230, top: 80, fontFamily: mono, fontSize: 66, fontWeight: 700, whiteSpace: 'nowrap', color: colors.good}}>len(s) → 1</div> : null}
		</div>
	);
};

export const visuals = {PileOrBins, HashBins, SetAndDict, Brackets, TimeitDemo, LoopFixed, MemoryScale, BinTry, BinAnswer, QuizSet};
