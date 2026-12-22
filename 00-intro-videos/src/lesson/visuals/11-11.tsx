import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/11-11.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Keycap} from './1-05';
import {Mark} from './1-13';
import {BLUE, GrowthChart, RUNNERS, RunnerIcon, Stopwatch, linear, tween, type RunnerKey} from './11-01';
import {Badge, HiddenRing, wordBox} from './11-05';
import {CodeView, ShellPanel, codeMetrics, type CodeRow, type ShellRow} from './2-13';
import {hookCue, quizRevealAt, timeline} from './4-01';

/*
 * Lesson 11.11 "Measure first". Pieces to reuse (import from './11-11'):
 *   PartBars     one time bar per part of a program, all on the same scale
 *   Lorry        a side view of a lorry (engine, tyres and road can glow)
 */

const W = 1700;
const H = 640;
const card: React.CSSProperties = {background: 'white', borderRadius: 28, border: `5px solid ${colors.line}`, boxSizing: 'border-box'};

/* ------------------------------- hook --------------------------------- */

export const Lorry: React.FC<{w: number; engine?: number; tyres?: number; road?: number; flat?: boolean}> = ({w, engine = 0, tyres = 0, road = 0, flat}) => {
	const wheel = (x: number, low: boolean) => (
		<g key={x}>
			<ellipse cx={x} cy={low ? 215 : 210} rx={low ? 36 : 32} ry={low ? 25 : 32} fill="#2B2F2D" />
			<circle cx={x} cy={210} r={14} fill="#C9CDC9" />
			{tyres > 0 ? <circle cx={x} cy={210} r={42} fill="none" stroke="#FFC93C" strokeWidth={9} opacity={tyres} /> : null}
		</g>
	);
	return (
		<svg width={w} height={w * 0.54} viewBox="0 0 500 270" style={{overflow: 'visible', display: 'block'}}>
			<rect x={0} y={242} width={500} height={18} rx={9} fill="#8B7F6A" />
			{road > 0 ? <rect x={0} y={238} width={500} height={26} rx={12} fill="none" stroke="#FFC93C" strokeWidth={9} opacity={road} /> : null}
			<rect x={20} y={70} width={300} height={122} rx={8} fill="#A9713A" />
			{[95, 120, 145, 170].map((y) => <path key={y} d={`M20 ${y} H320`} stroke="#8B5A2B" strokeWidth={4} />)}
			{[50, 105, 160, 215, 270].map((x) => <ellipse key={x} cx={x + 10} cy={56} rx={32} ry={22} fill="#DDBB82" stroke="#A9713A" strokeWidth={3} />)}
			<path d="M330 192 V74 H410 L444 128 H484 V192 Z" fill="#2E7D4F" />
			<path d="M350 90 H402 L426 128 H350 Z" fill="#CFE6F5" />
			<rect x={16} y={186} width={470} height={16} fill="#4A4F4C" />
			{engine > 0 ? <rect x={432} y={120} width={60} height={76} rx={14} fill="none" stroke="#FFC93C" strokeWidth={9} opacity={engine} /> : null}
			{wheel(85, false)}
			{wheel(165, Boolean(flat))}
			{wheel(425, false)}
		</svg>
	);
};

const MechanicHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = hookCue(lesson)(beats);
	const ask = [c('the engine'), c('the tyres'), c('the road')];
	const checks = c('She checks');
	const tick = (i: number) => checks + i * 14;
	const now = (i: number) => (f >= ask[i] && f < (ask[i + 1] ?? ask[i] + 24) ? 1 : f >= tick(i) - 10 && f < tick(i) + 4 ? 1 : 0);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 0, top: 176, transform: `translateX(${(1 - tween(f, 0, 24)) * -300}px)`}}><Lorry w={480} engine={now(0)} tyres={now(1)} road={now(2)} flat={f >= tick(1)} /></div>
			<div style={{position: 'absolute', left: 150, top: 40, fontSize: 130, fontWeight: 800, color: colors.bad, lineHeight: 1, opacity: 1 - appear(f, checks - 10), transform: `scale(${pop(f, fps, ask[0])}) rotate(${Math.sin(f / 10) * 8}deg)`}}>?</div>
			<div style={{position: 'absolute', left: 330, top: 24, fontSize: 150, lineHeight: 1.1, transform: `scale(${pop(f, fps, c('A good mechanic'))})`}}>👩🏾‍🔧</div>
			<div style={{position: 'absolute', left: 510, top: 60, width: 250, height: 330, background: '#FFFDF4', border: '6px solid #8B5E34', borderRadius: 18, boxSizing: 'border-box', padding: '34px 18px'}}>
				<div style={{position: 'absolute', left: 74, top: -20, width: 90, height: 34, borderRadius: 10, background: '#5B6660'}} />
				{['Engine', 'Tyres', 'Road'].map((t, i) => (
					<div key={t} style={{display: 'flex', alignItems: 'center', gap: 14, height: 84, fontSize: 44, fontWeight: 800, background: now(i) ? '#FFE9A3' : undefined, borderRadius: 12, padding: '0 6px'}}>
						<div style={{width: 48, height: 48, border: `5px solid ${colors.ink}`, borderRadius: 10, boxSizing: 'border-box', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: i === 1 ? colors.bad : colors.good, fontSize: 48, lineHeight: 1}}><span style={{transform: `scale(${pop(f, fps, tick(i))})`}}>{i === 1 ? '✗' : '✓'}</span></div>
						{t}
					</div>
				))}
			</div>
			<div style={{position: 'absolute', left: 500, top: 400, width: 270, textAlign: 'center', fontSize: 44, fontWeight: 800, color: colors.bad, transform: `scale(${pop(f, fps, tick(1) + 22)})`}}>flat tyre!</div>
		</div>
	);
};

/* ----------------------------- three rules ---------------------------- */

const ThreeRules: Visual = (p) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const {F, at} = timeline(lesson, '11-11/ThreeRules')(p);
	const a = [at(0, 'Correct:'), at(0, 'Clear:'), at(0, 'Fast:')];
	const worthless = at(0, 'worthless');
	const another = at(0, 'so another');
	const only = at(0, 'and only the slow');
	const right = worthless + 14;
	const bars = [0.1, 0.06, 1, 0.14];
	const line = (t: string, good: boolean | null, y: number, s = 1): React.ReactNode => (
		<div style={{position: 'absolute', left: 24, right: 24, top: y, height: 92, borderRadius: 18, background: good === null ? '#F4EEE2' : good ? '#DDF1E5' : '#FBE3DF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: t.length > 18 ? 36 : 40, fontWeight: 700, whiteSpace: 'pre', transform: `scale(${s})`, color: good === false ? colors.bad : good ? colors.good : colors.ink}}>{t}</div>
	);
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			{['Correct', 'Clear', 'Fast'].map((t, i) => {
				const s = 0.94 + 0.06 * pop(F, fps, a[i]);
				const on = F >= a[i];
				return (
					<React.Fragment key={t}>
						{i ? <div style={{position: 'absolute', left: i * 580 - 45, top: 270, width: 60, textAlign: 'center', fontSize: 70, fontWeight: 800, color: topic.accent, opacity: on ? 1 : 0.2}}>→</div> : null}
						<div style={{...card, position: 'absolute', left: i * 580, top: 0, width: 520, height: 630, borderColor: on ? topic.accent : colors.line, opacity: on ? 1 : 0.45, transform: `scale(${s})`}}>
							<div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 26px', fontSize: 72, fontWeight: 800, color: topic.accent}}><span style={{width: 84, height: 84, borderRadius: 42, background: topic.accent, color: 'white', textAlign: 'center', lineHeight: '84px', fontSize: 54}}>{i + 1}</span>{t}</div>
							{on && i === 0 ? <>
								<div style={{position: 'absolute', left: 24, right: 24, top: 146, textAlign: 'center', fontSize: 40, fontWeight: 700}}>⚡ very fast:</div>
								{line('300 + 500 = 900', false, 204, pop(F, fps, a[0] + 8))}
								<Mark x={472} y={250} ok={false} s={pop(F, fps, worthless)} size={62} />
								<div style={{position: 'absolute', left: 24, right: 24, top: 346, textAlign: 'center', fontSize: 40, fontWeight: 700, opacity: appear(F, right)}}>🐢 slower, but right:</div>
								{line('300 + 500 = 800', true, 404, pop(F, fps, right))}
								<Mark x={472} y={450} ok s={pop(F, fps, right + 6)} size={62} />
							</> : null}
							{on && i === 1 ? <>
								{line('x = a + b', null, 160, pop(F, fps, a[1] + 6))}
								<div style={{position: 'absolute', left: 0, right: 0, top: 262, textAlign: 'center', fontSize: 64, fontWeight: 800, color: topic.accent, opacity: appear(F, another - 6)}}>↓</div>
								{line('total = maize + beans', true, 350, pop(F, fps, another))}
								<div style={{position: 'absolute', left: 0, right: 0, top: 462, textAlign: 'center', fontSize: 110, lineHeight: 1.15, transform: `scale(${pop(F, fps, another + 10)})`}}>👩🏾‍🦳👍🏾</div>
							</> : null}
							{on && i === 2 ? <>
								{bars.map((b, k) => <div key={k} style={{position: 'absolute', left: 90, top: 166 + k * 76, height: 48, width: 380 * b * (k === 2 ? 1 - 0.88 * tween(F, only + 18, only + 40) : 1) * tween(F, a[2] + 4, a[2] + 24), borderRadius: 12, background: k === 2 && F < only + 30 ? colors.bad : colors.good}} />)}
								{bars.map((_, k) => <div key={k} style={{position: 'absolute', left: 32, top: 164 + k * 76, fontSize: 40, fontWeight: 800, color: BLUE}}>{k + 1}</div>)}
								<div style={{position: 'absolute', left: 300, top: 306, fontSize: 90, lineHeight: 1, transform: `scale(${pop(F, fps, only)}) rotate(${Math.sin(F / 5) * 14}deg)`}}>🔧</div>
								<div style={{position: 'absolute', left: 0, right: 0, top: 484, textAlign: 'center', fontSize: 44, lineHeight: 1.25, fontWeight: 800}}>only if too slow,<br /><span style={{opacity: appear(F, only), color: colors.bad}}>only the slow part</span></div>
							</> : null}
						</div>
					</React.Fragment>
				);
			})}
		</div>
	);
};

/* --------------------------- measure each part ------------------------ */

export const PartBars: React.FC<{parts: {t: string; s: number; label: string}[]; w: number; rowH: number; grow: (i: number) => number; size?: number; labelW: number; hot?: number}> = ({parts, w, rowH, grow, size = 44, labelW, hot}) => {
	const max = Math.max(...parts.map((q) => q.s));
	const room = w - labelW - size * 4.2;
	return (
		<div style={{position: 'relative', width: w, height: rowH * parts.length}}>
			{parts.map((q, i) => {
				const g = grow(i);
				const len = Math.max(6, (q.s / max) * room) * g;
				const slow = q.s === max;
				return (
					<div key={q.t} style={{position: 'absolute', left: 0, top: i * rowH, height: rowH, width: w, display: 'flex', alignItems: 'center', fontSize: size, fontWeight: 800, whiteSpace: 'nowrap', background: hot === i ? '#FFF3C9' : undefined, borderRadius: 14}}>
						<div style={{width: labelW, paddingLeft: 12, boxSizing: 'border-box'}}>{q.t}</div>
						<div style={{width: len, height: rowH * 0.52, borderRadius: Math.min(12, len / 2), background: slow ? colors.bad : colors.good}} />
						<div style={{marginLeft: 16, color: slow ? colors.bad : colors.good, opacity: g}}>{q.label}</div>
					</div>
				);
			})}
		</div>
	);
};

const PARTS = [{t: '1 read file', s: 0.091, label: '0.091 s'}, {t: '2 tidy names', s: 0.005, label: '0.005 s'}, {t: '3 count villages', s: 0.004, label: '0.004 s'}, {t: '4 find duplicates', s: 1.73, label: '1.73 s'}];
const VILLAGES = "{'Lakeside': 2530, 'Lower Farm': 2482, 'Valley': 2424, 'Hillside': 2523, 'Borehole Corner': 2537, 'Upper Farm': 2489, 'Riverside': 2467, 'Market Town': 2548}";
const MeasureParts: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at} = timeline(lesson, '11-11/MeasureParts')(p);
	const names = [at(0, 'read the file'), at(0, 'tidy the names'), at(0, 'count villages'), at(0, 'find duplicates')];
	const run = at(0, 'We run it');
	const t = [at(0, 'reading, about'), at(0, 'Tidying'), at(0, 'and counting'), at(0, 'Finding duplicates')];
	const fin = at(0, 'one point seven');
	const b1 = p.beat === 1;
	const all = b1 ? at(1, 'than all the others') : 1e9;
	const day = b1 ? at(1, 'If we spent') : 1e9;
	const same = b1 ? at(1, 'would be just') : 1e9;
	const fix = b1 ? at(1, 'then fix only') : 1e9;
	const top = 236;
	const rowH = 98;
	const spY = F < fix ? top + rowH * 1.5 : interpolate(tween(F, fix, fix + 20), [0, 1], [top + rowH * 1.5, top + rowH * 3.5]);
	const rows: ShellRow[] = [
		{t: '$ ', input: 'cd speed-lab', typed: linear(F, run, run + 16), show: F >= run ? 1 : 0},
		{t: '$ ', input: 'python measure_parts.py', typed: linear(F, run + 20, run + 44), show: F >= run + 18 ? 1 : 0},
		...PARTS.map((q, i): ShellRow => ({t: ['1 read file      : 0.091 s', '2 tidy names     : 0.005 s', '3 count villages : 0.004 s', '4 find duplicates: 1.73 s'][i], show: appear(F, i === 3 ? fin : t[i] + 4, 5), kind: i === 3 ? 'err' : 'good'})),
		{t: VILLAGES, show: appear(F, fin + 4, 5), kind: 'dim'},
		{t: 'Duplicates: 75', show: appear(F, fin + 6, 5), kind: 'dim'},
	];
	const TW = 700;
	const X = TW + 30;
	const BW = W - X;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<ShellPanel width={TW} height={H} size={34} title="Terminal" rows={rows} />
			<div style={{...card, position: 'absolute', left: X, top: 0, width: BW, height: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, fontSize: 48, fontWeight: 800}}>
				{F < all ? <><Stopwatch size={130} turns={(F >= t[0] ? Math.min(F, fin + 6) - t[0] : 0) / 45} /><span>Time each part</span></> : F < fix ? (
					<div style={{textAlign: 'center', lineHeight: 1.25}}>
						{F < day ? <>1 + 2 + 3 together: <span style={{color: colors.good}}>0.1 s</span><br />part 4: <span style={{color: colors.bad}}>1.73 s</span></> : <>part 2 made instant: saves <span style={{color: colors.good}}>0.005 s</span><br /><span style={{color: colors.bad, opacity: appear(F, same)}}>the report is just as slow ✗</span></>}
					</div>
				) : <span style={{color: colors.good, transform: `scale(${pop(F, fps, fix)})`}}>Measure → fix part 4 ✓</span>}
			</div>
			<div style={{...card, position: 'absolute', left: X, top: top - 24, width: BW, height: rowH * 4 + 36}} />
			<div style={{position: 'absolute', left: X + 14, top: top - 6}}>
				{PARTS.map((_, i) => F < names[i] ? <div key={i} style={{position: 'absolute', left: 0, top: i * rowH, width: BW - 30, height: rowH, background: 'white', zIndex: 2}} /> : null)}
				<PartBars parts={PARTS} w={BW - 28} rowH={rowH} labelW={360} size={42} grow={(i) => (i === 3 ? linear(F, t[3], fin + 6) : tween(F, t[i], t[i] + 14))} hot={F < fix ? (F >= day ? 1 : F < run ? names.filter((n) => F >= n).length - 1 : undefined) : 3} />
			</div>
			{F >= day ? <div style={{position: 'absolute', left: X + (F < fix ? 640 : interpolate(tween(F, fix, fix + 20), [0, 1], [640, 560])), top: spY - 62, fontSize: 104, lineHeight: 1, transform: `scale(${pop(F, fps, day)}) rotate(${Math.sin(F / 5) * 14}deg)`, zIndex: 4}}>🔧</div> : null}
			{F >= same && F < fix ? <Mark x={X + 820} y={top + rowH * 1.5 - 6} ok={false} s={pop(F, fps, same)} size={84} /> : null}
			{F >= fix ? <Mark x={X + 450} y={top + rowH * 3.5 - 6} ok s={pop(F, fps, fix + 22)} size={70} /> : null}
		</div>
	);
};

/* ----------------------------- time the runs --------------------------- */

const RUNS = [
	{size: '5_000', n: '5,000', recs: 5000, dups: 4, five: "['M05664', 'M49831', 'M00623', 'M49786']", s: 0.174},
	{size: '10_000', n: '10,000', recs: 10000, dups: 17, five: "['M05664', 'M49831', 'M00623', 'M49786', 'M49978']", s: 0.852},
	{size: '20_000', n: '20,000', recs: 20000, dups: 75, five: "['M05664', 'M49831', 'M00623', 'M49786', 'M49978']", s: 3.55},
];
const TimeRuns: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at} = timeline(lesson, '11-11/TimeRuns')(p);
	const say = [at(0, 'Five thousand records'), at(0, 'Ten thousand'), at(0, 'Twenty thousand')];
	const res = [at(0, 'about seventeen'), at(0, 'about eighty five'), at(0, 'about three and a half')];
	const small = at(0, 'We start small');
	const up = at(0, 'press up arrow');
	const dbl = at(0, 'Double the data');
	const cmd = 'python find_duplicates_slow.py';
	const rows: ShellRow[] = [];
	RUNS.forEach((r, i) => {
		const c = i === 0 ? small : say[i] - 4;
		if (F < c) return;
		rows.push({t: '$ ', input: cmd, typed: i === 0 ? linear(F, c, c + 36) : 1});
		if (F >= res[i]) rows.push({t: `Records checked: ${r.recs}`}, {t: `Duplicates found: ${r.dups}`}, {t: `First 5: ${r.five}`}, {t: `Time: ${r.s} seconds`, kind: i === 2 ? 'err' : 'good'});
	});
	const cur = F >= say[2] - 14 ? 2 : F >= say[1] - 14 ? 1 : 0;
	const press = [up, say[1] - 6, say[2] - 6];
	const down = Math.max(...press.map((a) => (F >= a && F < a + 10 ? 1 : 0)));
	const TW = 1000;
	const X = TW + 30;
	const BW = W - X;
	const maxH = 330;
	const base = 520;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<div style={{...card, position: 'absolute', left: 0, top: 0, width: 640, height: 92, display: 'flex', alignItems: 'center', padding: '0 26px', fontFamily: mono, fontSize: 50, fontWeight: 700, whiteSpace: 'pre'}}>SIZE = <span style={{color: BLUE, background: F - (cur ? say[cur] - 14 : 0) < 26 ? '#FFE08A' : undefined, borderRadius: 10, padding: '0 8px'}}>{RUNS[cur].size}</span></div>
			<div style={{position: 'absolute', left: 670, top: 6, display: 'flex', alignItems: 'center', gap: 18, opacity: appear(F, up - 6), fontSize: 42, fontWeight: 800}}><Keycap label="↑" size={80} down={down} glow={down > 0} style={{fontSize: 56}} /> run again</div>
			<ShellPanel width={TW} height={H - 112} size={33} title="Terminal" rows={rows} caret={F < res[2]} style={{position: 'absolute', left: 0, top: 112}} />
			<div style={{...card, position: 'absolute', left: X, top: 0, width: BW, height: H}}>
				<div style={{position: 'absolute', left: 40, right: 40, top: base, height: 6, borderRadius: 3, background: colors.ink}} />
				{RUNS.map((r, i) => {
					const x = 44 + i * 206;
					const h = Math.max(8, (r.s / 3.55) * maxH) * tween(F, res[i], res[i] + 18);
					return (
						<React.Fragment key={r.n}>
							<div style={{position: 'absolute', left: x + 30, width: 120, top: base - h, height: h, borderRadius: '12px 12px 0 0', background: i === 2 ? colors.bad : '#D98E04'}} />
							<div style={{position: 'absolute', left: x - 12, width: 204, top: base - h - 64, textAlign: 'center', fontSize: 46, fontWeight: 800, color: i === 2 ? colors.bad : '#A86A00', opacity: appear(F, res[i] + 6)}}>{r.s} s</div>
							<div style={{position: 'absolute', left: x - 12, width: 204, top: base + 14, textAlign: 'center', fontSize: 46, fontWeight: 800, color: BLUE, opacity: 0.35 + 0.65 * appear(F, say[i])}}>{r.n}</div>
							{i ? <div style={{position: 'absolute', left: x - (i === 1 ? 118 : 156), width: 200, top: i === 1 ? 300 : 190, textAlign: 'center', transform: `scale(${pop(F, fps, res[i] + 14)})`}}><span style={{background: BLUE, color: 'white', borderRadius: 16, fontSize: 48, fontWeight: 800, padding: '2px 16px'}}>×{i === 1 ? '4.9' : '4.2'}</span><div style={{fontSize: 50, fontWeight: 800, lineHeight: 1.1, color: BLUE}}>→</div></div> : null}
						</React.Fragment>
					);
				})}
				<div style={{position: 'absolute', left: 0, right: 0, top: base + 66, textAlign: 'center', fontSize: 34, fontWeight: 700, color: colors.muted}}>records</div>
				<div style={{position: 'absolute', left: 20, right: 20, top: 18, textAlign: 'center', fontSize: 46, fontWeight: 800, lineHeight: 1.2, transform: `scale(${pop(F, fps, dbl)})`, color: '#8E3FB0'}}>data ×2 → time about ×4</div>
			</div>
		</div>
	);
};

/* --------------------------- the runner, the fix ----------------------- */

const SLOW = ['seen_phones = []', 'duplicates = []', 'for record in records:', '    if record["phone"] in seen_phones:', '        duplicates.append(record["member_no"])', '    else:', '        seen_phones.append(record["phone"])'];
const FixCode: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at, start} = timeline(lesson, '11-11/FixCode')(p);
	const S = 36;
	const m = codeMetrics(S);
	const CW = 1050;
	const ch = m.bar + m.pad * 2 + 7 * m.lh;
	const run = at(0, 'That is the running');
	const why = at(0, 'Why?');
	const walk = at(0, 'is a hidden walk');
	const inside = at(0, 'inside the for');
	const b1 = p.beat === 1;
	const toSet = b1 ? at(1, 'The list becomes') : 1e9;
	const toAdd = b1 ? at(1, 'Append becomes') : 1e9;
	const look = b1 ? at(1, 'Now each check') : 1e9;
	const fixedA = F >= toSet + 16;
	const fixedB = F >= toAdd + 16;
	const lines = SLOW.map((t, i) => (i === 0 && fixedA ? 'seen_phones = set()' : i === 6 && fixedB ? '        seen_phones.add(record["phone"])' : t));
	const rows: CodeRow[] = lines.map((t, i) => ({t, glow: b1 ? 0 : i === 3 ? appear(F, why) : i === 2 ? appear(F, inside) : 0, glowColor: i === 2 ? '#D5E6F8' : '#FBE3DF'}));
	const marks = {
		0: [{from: 14, to: fixedA ? 19 : 16, color: fixedA ? '#BFE6CD' : '#F8C9C2', p: appear(F, toSet)}],
		6: [{from: 20, to: fixedB ? 23 : 26, color: fixedB ? '#BFE6CD' : '#F8C9C2', p: appear(F, toAdd)}],
	};
	const ring = wordBox(S, 3, SLOW[3], 'in');
	const loopEnd = b1 ? look : 1e9;
	const X = CW + 40;
	const RW = W - X;
	const N = 8;
	const scanI = Math.floor(F / 4) % N;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<CodeView rows={rows} width={CW} height={ch} size={S} title={fixedA || fixedB ? 'find_duplicates_fast.py' : 'find_duplicates_slow.py'} marks={marks} />
			<HiddenRing cx={ring.cx} cy={ring.cy} rx={35} ry={30} width={6} p={tween(F, walk - 10, walk + 8)} turn={F / 40} opacity={1 - tween(F, loopEnd, loopEnd + 16)} />
			{/* what the "in" does, under the code */}
			<div style={{...card, position: 'absolute', left: 0, top: ch + 22, width: CW, height: H - ch - 24, opacity: appear(F, walk - 6)}}>
				<div style={{position: 'absolute', left: 26, top: 12, fontSize: 40, fontWeight: 800, color: F >= look ? colors.good : colors.bad, whiteSpace: 'nowrap'}}>{F >= look ? 'in on a set: one look' : 'in on a list: walk along it, every time'}</div>
				{Array.from({length: N}).map((_, i) => {
					const isSet = F >= toSet + 16;
					const hot = isSet ? F >= look && i === 5 : i === scanI;
					const past = !isSet && i < scanI;
					return <div key={i} style={{position: 'absolute', left: 30 + i * 125, top: 84, width: 108, height: 82, borderRadius: isSet ? 41 : 14, background: hot ? (isSet ? '#BFE6CD' : '#FFE08A') : past ? '#F8D5D0' : '#F4EEE2', border: `4px solid ${hot ? (isSet ? colors.good : '#C98A00') : '#D8CBB0'}`, boxSizing: 'border-box', fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>📱</div>;
				})}
				{F < toSet + 16 ? <div style={{position: 'absolute', left: 30 + scanI * 125 + 14, top: 158, fontSize: 60, lineHeight: 1}}>👆🏾</div> : F >= look ? <div style={{position: 'absolute', left: 30 + 5 * 125 + 14, top: 158, fontSize: 60, lineHeight: 1, transform: `scale(${pop(F, fps, look)})`}}>👆🏾</div> : null}
			</div>
			{!b1 ? (
				<div style={{position: 'absolute', left: X, top: 0}}>
					<GrowthChart keys={['log', 'n', 'n2', 'exp']} focus={F >= run ? 'n2' : null} p={linear(F, start(0) + 4, run + 10)} frame={F} width={RW} height={470} yMax={40} xMax={9} tagSize={34} xText="n →" />
					<div style={{display: 'flex', justifyContent: 'center', marginTop: 20}}><Badge text="O(n²)" p={pop(F, fps, at(0, 'n squared'))} size={84} /></div>
				</div>
			) : (
				<div style={{position: 'absolute', left: X, top: 0, width: RW, display: 'flex', flexDirection: 'column', gap: 26}}>
					{[{a: 'list', b: 'set', x: '[]', y: 'set()', t: toSet}, {a: 'append', b: 'add', x: '.append(', y: '.add(', t: toAdd}].map((q) => (
						<div key={q.a} style={{...card, height: 190, borderColor: F >= q.t + 16 ? colors.good : colors.line, opacity: 0.4 + 0.6 * appear(F, q.t - 6), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, fontFamily: mono, fontSize: 56, fontWeight: 700, whiteSpace: 'nowrap'}}>
							<span style={{color: colors.bad, textDecoration: F >= q.t + 12 ? 'line-through' : undefined}}>{q.x}</span><span>→</span><span style={{color: colors.good, transform: `scale(${pop(F, fps, q.t + 14)})`}}>{q.y}</span>
						</div>
					))}
					<div style={{...card, height: 200, borderColor: RUNNERS.n.color, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, transform: `scale(${pop(F, fps, look)})`}}><RunnerIcon k="n" size={120} frame={F} /><span style={{fontSize: 84, fontWeight: 800, color: RUNNERS.n.color}}>O(n)</span></div>
				</div>
			)}
		</div>
	);
};

/* ------------------------------- prove it ------------------------------ */

const FIVE = "First 5: ['M05664', 'M49831', 'M00623', 'M49786', 'M49978']";
const ProveIt: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at} = timeline(lesson, '11-11/ProveIt')(p);
	const four = at(0, 'the same four hundred');
	const nums = at(0, 'with the same');
	const slow = at(0, 'about thirty');
	const fast = at(0, 'about one hundredth');
	const dbl = at(0, 'Double the records');
	const walk = at(0, 'That is walking');
	const pane = (i: number, file: string, time: string, ta: number) => {
		const PW = 835;
		return (
			<div style={{position: 'absolute', left: i * 865, top: 0}}>
				<ShellPanel width={PW} height={356} size={35} title="Terminal" rows={[
					{t: '$ ', input: `python ${file}`, typed: linear(F, 4, 34)},
					{t: 'Records checked: 50000', show: appear(F, four - 14, 5)},
					{t: 'Duplicates found: 400', show: appear(F, four - 8, 5), kind: F >= four && F < nums ? 'good' : 'out'},
					{t: FIVE, show: appear(F, four - 4, 5), kind: F >= nums && F < slow ? 'good' : 'out'},
					{t: `Time: ${time} seconds`, show: appear(F, ta, 5), kind: i ? 'good' : 'err'},
				]} />
				<Mark x={PW - 70} y={F >= nums ? 294 : 170} ok s={pop(F, fps, F >= nums ? nums : four + 6)} size={62} />
			</div>
		);
	};
	const g = linear(F, slow, fast + 20);
	const fastRuns = [{n: '10,000', t: '0.002 s'}, {n: '20,000', t: '0.004 s'}];
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			{pane(0, 'find_duplicates_slow.py', '30.2', slow)}
			{pane(1, 'find_duplicates_fast.py', '0.011', fast)}
			<div style={{...card, position: 'absolute', left: 0, top: 380, width: 560, height: 254, borderColor: F >= four ? colors.good : colors.line, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
				<div style={{fontSize: 80, fontWeight: 800, color: BLUE, lineHeight: 1.15}}>{F >= four ? <>400 = 400 <span style={{color: colors.good}}>✓</span></> : '? = ?'}</div>
				<div style={{fontSize: 42, fontWeight: 800, color: colors.good, opacity: appear(F, nums)}}>same member numbers</div>
			</div>
			<div style={{position: 'absolute', left: 580, top: 376}}><GrowthChart keys={['n', 'n2'] as RunnerKey[]} p={g} frame={F} width={600} height={262} yMax={40} xMax={8} tagSize={36} labels={{n: 'set: n', n2: 'list: n²'}} focus={F >= walk ? 'n' : null} /></div>
			<div style={{...card, position: 'absolute', left: 1200, top: 380, width: 500, height: 254, padding: '14px 28px', opacity: 0.35 + 0.65 * appear(F, dbl - 6)}}>
				<div style={{fontSize: 40, fontWeight: 800}}>Set version, data ×2</div>
				{fastRuns.map((r, i) => (
					<div key={r.n} style={{display: 'flex', alignItems: 'center', gap: 14, height: 54, fontSize: 40, fontWeight: 800, whiteSpace: 'nowrap', opacity: appear(F, dbl + i * 14)}}>
						<span style={{color: BLUE, width: 130}}>{r.n}</span><div style={{width: 62 * (i + 1), flexShrink: 0, height: 30, borderRadius: 8, background: RUNNERS.n.color}} /><span>{r.t}</span>
					</div>
				))}
				<div style={{fontSize: 44, lineHeight: '58px', fontWeight: 800, color: RUNNERS.n.color, display: 'flex', alignItems: 'center', gap: 10, transform: `scale(${pop(F, fps, walk)})`}}><RunnerIcon k="n" size={54} frame={F} />time ×2: n</div>
			</div>
		</div>
	);
};

/* ----------------------------- fast enough ----------------------------- */

const FastEnough: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at} = timeline(lesson, '11-11/FastEnough')(p);
	const three = at(0, 'With three hundred');
	const slow = at(0, 'even the slow');
	const less = at(0, 'less than a');
	const dont = at(0, "Don't touch");
	const go = at(0, 'Go and help');
	const cards = Math.floor(300 * linear(F, 6, three + 24));
	const walk = tween(F, go, go + 50);
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<div style={{...card, position: 'absolute', left: 0, top: 0, width: 900, height: 420}}>
				<div style={{fontSize: 46, fontWeight: 800, padding: '12px 28px 4px'}}>Small co-op: <span style={{color: BLUE}}>{cards}</span> members</div>
				<div style={{display: 'flex', flexWrap: 'wrap', gap: 6, padding: '0 28px', width: 850, boxSizing: 'border-box'}}>
					{Array.from({length: cards}).map((_, i) => <div key={i} style={{width: 25.5, height: 22, borderRadius: 4, background: i % 7 === 3 ? '#E9B98C' : '#F7DFD2', border: '2px solid #C98A66', boxSizing: 'border-box'}} />)}
				</div>
			</div>
			<div style={{...card, position: 'absolute', left: 930, top: 0, width: 770, height: 420, borderColor: F >= less ? colors.good : colors.line}}>
				<div style={{textAlign: 'center', fontFamily: mono, fontSize: 40, fontWeight: 700, marginTop: 22, opacity: 0.4 + 0.6 * appear(F, slow)}}>find_duplicates_slow.py</div>
				<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36, marginTop: 30}}>
					<Stopwatch size={200} turns={0.012 * tween(F, less, less + 6)} />
					<div style={{fontSize: 50, fontWeight: 800, lineHeight: 1.25, transform: `scale(${pop(F, fps, less)})`}}>less than<br /><span style={{color: colors.good, fontSize: 78}}>0.001 s</span></div>
				</div>
				<Mark x={690} y={80} ok s={pop(F, fps, less + 14)} size={92} />
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 606, height: 16, borderRadius: 8, background: '#C9A56B'}} />
			<div style={{position: 'absolute', left: 60, top: 452, fontSize: 60, fontWeight: 800, color: '#9A3412', transform: `scale(${pop(F, fps, dont)})`, transformOrigin: '0 50%'}}>Fast enough. Leave it! ✋🏾</div>
			<div style={{position: 'absolute', left: 1545, top: 446, fontSize: 145, lineHeight: 1.1}}>🌽</div>
			<div style={{position: 'absolute', left: 1360, top: 464, fontSize: 120, lineHeight: 1.15, opacity: appear(F, go - 8)}}>👨🏿‍🌾</div>
			<div style={{position: 'absolute', left: 830 + walk * 360, top: 464 - (F >= go && walk < 1 ? Math.abs(Math.sin(F / 4)) * 8 : 0), fontSize: 120, lineHeight: 1.15, opacity: appear(F, dont), transform: 'scaleX(-1)'}}>🚶🏾‍♀️</div>
		</div>
	);
};

/* ------------------------------- predict ------------------------------- */

const PredictSquare: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at} = timeline(lesson, '11-11/PredictSquare')(p);
	const six = at(0, 'is six and');
	const mul = at(0, 'Three point five five');
	const tw = at(0, 'is about twenty two');
	const real = at(0, 'Our test laptop');
	const rv = at(0, 'thirty point two');
	const shape = at(0, 'Not exact');
	const u = 200;
	const g = 1 + 1.5 * tween(F, 10, six);
	const side = u * g;
	const y0 = 580;
	const bar = (t: string, v: number, max: number, a: number, color: string, y: number, lab: string) => (
		<div style={{position: 'absolute', left: 40, top: y, width: 900}}>
			<div style={{fontSize: 42, fontWeight: 800, opacity: appear(F, a - 10)}}>{t}</div>
			<div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 4}}><div style={{width: (v / max) * 560 * tween(F, a, a + 20), height: 56, borderRadius: 14, background: color}} /><span style={{fontSize: 60, lineHeight: '64px', fontWeight: 800, color, opacity: appear(F, a + 8), whiteSpace: 'nowrap'}}>{lab}</span></div>
		</div>
	);
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<div style={{...card, position: 'absolute', left: 0, top: 0, width: 650, height: H}}>
				<svg width={640} height={630} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
					<rect x={80} y={y0 - side} width={side} height={side} fill="#E9D8F2" stroke="#8E3FB0" strokeWidth={6} />
					{[1, 2].map((k) => (side > k * u ? <g key={k} stroke="#8E3FB0" strokeWidth={3} strokeDasharray="10 9"><path d={`M${80 + k * u} ${y0} V${y0 - side}`} /><path d={`M80 ${y0 - k * u} H${80 + side}`} /></g> : null))}
					<rect x={80} y={y0 - u} width={u} height={u} fill="#8E3FB0" />
					<text x={80 + u / 2} y={y0 - u / 2 - 2} textAnchor="middle" fontSize={44} fontWeight={800} fill="white">20,000</text>
					<text x={80 + u / 2} y={y0 - u / 2 + 48} textAnchor="middle" fontSize={44} fontWeight={800} fill="white">3.55 s</text>
					<text x={80 + side / 2} y={y0 + 42} textAnchor="middle" fontSize={40} fontWeight={800} fill={BLUE} opacity={appear(F, 14)}>× {g.toFixed(1)}</text>
					<text x={42} y={y0 - side / 2} textAnchor="middle" fontSize={40} fontWeight={800} fill={BLUE} opacity={appear(F, 14)} transform={`rotate(-90 42 ${y0 - side / 2})`}>× {g.toFixed(1)}</text>
				</svg>
				<div style={{position: 'absolute', left: 310, top: 236, fontSize: 70, fontWeight: 800, background: '#E9D8F2', padding: '0 10px', color: '#8E3FB0', transform: `scale(${pop(F, fps, six)})`}}>× 6.25</div>
			</div>
			<div style={{...card, position: 'absolute', left: 680, top: 0, width: 1020, height: H}}>
				<div style={{position: 'absolute', left: 40, top: 26, fontSize: 60, fontWeight: 800, whiteSpace: 'nowrap', opacity: appear(F, 8)}}><span style={{color: BLUE}}>2.5 × 2.5 = {F >= six ? '6.25' : '?'}</span></div>
				<div style={{position: 'absolute', left: 40, top: 106, fontSize: 60, fontWeight: 800, whiteSpace: 'nowrap', opacity: appear(F, mul)}}><span style={{color: BLUE}}>3.55 × 6.25 ≈ </span><span style={{color: colors.good, opacity: appear(F, tw)}}>22 s</span></div>
				{bar('Our prediction for 50,000', 22.2, 30.2, tw, colors.good, 216, '≈ 22 s')}
				{bar('Our test laptop', 30.2, 30.2, Math.max(real + 10, rv - 14), colors.bad, 356, '30.2 s')}
				<div style={{position: 'absolute', left: 40, top: 530, display: 'flex', alignItems: 'center', gap: 20, fontSize: 48, fontWeight: 800, color: '#8E3FB0', transform: `scale(${pop(F, fps, shape)})`, transformOrigin: '0 50%'}}>
					<svg width={150} height={84}><path d="M6 78 Q95 74 144 6" fill="none" stroke="#8E3FB0" strokeWidth={11} strokeLinecap="round" /></svg>the same mountain shape: n²
				</div>
			</div>
		</div>
	);
};

/* -------------------------------- quiz -------------------------------- */

const QuizParts: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const r = quizRevealAt(lesson, '11-11/QuizParts', beats[0].dur);
	return (
		<div style={{position: 'relative', width: 1700, height: 240}}>
			<div style={{...card, position: 'absolute', inset: 0, borderColor: f >= r ? colors.good : colors.line}} />
			<div style={{position: 'absolute', left: 20, top: 6}}>
				<PartBars parts={[{t: 'Part 1', s: 0.2, label: '0.20 s'}, {t: 'Part 2', s: 0.03, label: '0.03 s'}, {t: 'Part 3', s: 48.1, label: '48.10 s'}, {t: 'Part 4', s: 0.4, label: '0.40 s'}]} w={1650} rowH={57} labelW={170} size={40} grow={(i) => tween(f, 20 + i * 14, 40 + i * 14 + (i === 2 ? 40 : 0))} hot={f >= r ? 2 : undefined} />
			</div>
			<div style={{position: 'absolute', left: 1040, top: 112, fontSize: 70, lineHeight: 1.1, transform: `scale(${pop(f, fps, r)}) rotate(${Math.sin(f / 5) * 14}deg)`}}>🔧</div>
		</div>
	);
};

/* ----------------------------- finish line ---------------------------- */

const FinishLine: Visual = (p) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const {F, at} = timeline(lesson, '11-11/FinishLine')(p);
	const end = p.beats[0].dur;
	const cues = [at(0, 'measure it'), at(0, 'fix it'), at(0, 'and prove')];
	const lanes: {k: RunnerKey; at: number}[] = [{k: 'exp', at: 0.5}, {k: 'n2', at: 0.62}, {k: 'n', at: 0.74}, {k: 'log', at: 0.86}];
	const finish = 1230;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, display: 'flex', justifyContent: 'center', gap: 40}}>
				{['⏱️ Measure it', '🔧 Fix it', '✓ Prove it'].map((t, i) => <div key={t} style={{background: i === 2 ? colors.good : topic.accent, color: 'white', borderRadius: 24, fontSize: 60, fontWeight: 800, padding: '14px 40px', transform: `scale(${pop(F, fps, cues[i])})`}}>{t}</div>)}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 150, height: 490, background: '#EBDDBE', borderRadius: 30}} />
			{[1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 20, right: 20, top: 150 + i * 122, height: 0, borderTop: '5px dashed white'}} />)}
			<svg width={80} height={490} style={{position: 'absolute', left: finish, top: 150}}>
				{Array.from({length: 36}).map((_, i) => <rect key={i} x={(i % 2) * 40} y={Math.floor(i / 2) * 27.3} width={40} height={27.3} fill={(i + Math.floor(i / 2)) % 2 ? '#1F2A24' : 'white'} />)}
			</svg>
			{lanes.map((l, i) => {
				const q = tween(F, 0, end * l.at);
				const x = interpolate(q, [0, 1], [20, finish + 110]);
				const over = q > 0.93;
				return (
					<div key={l.k} style={{position: 'absolute', left: x, top: 156 + i * 122, height: 112, display: 'flex', alignItems: 'center', gap: 12}}>
						<RunnerIcon k={l.k} size={92} frame={q < 1 ? F : undefined} />
						<span style={{fontSize: 46, fontWeight: 800, color: RUNNERS[l.k].color, whiteSpace: 'nowrap'}}>{RUNNERS[l.k].name}</span>
						{over ? <span style={{fontSize: 62, transform: `scale(${pop(F, fps, end * l.at * 0.9)})`}}>🎉</span> : null}
					</div>
				);
			})}
		</div>
	);
};

export const visuals = {MechanicHook, ThreeRules, MeasureParts, TimeRuns, FixCode, ProveIt, FastEnough, PredictSquare, QuizParts, FinishLine};
