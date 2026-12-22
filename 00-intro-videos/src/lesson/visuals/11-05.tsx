import React from 'react';
import {interpolate, random, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, StepCounter, cueAt, fmt, linear, tween} from './11-01';
import {PairGrid} from './11-04';
import {CodeView, ShellPanel, codeMetrics, type CodeRow} from './2-13';

/*
 * Pieces for hidden loops (import from './11-05'):
 *   HiddenRing     a turning loop arrow round a word of code; `p` draws it, `turn` spins it
 *   wordBox        where a word of a CodeView row is, to put a ring on it
 *   PhoneSlip      a paper slip with a phone number
 *   Badge          a coloured label, e.g. O(n²)
 */

export const TARGET = '0712 345 678';

/** Made-up numbers; none of them is TARGET. */
export const phone = (i: number) => {
	const d = (k: number, n: number) => String(Math.floor(random(`p${i}-${k}`) * n)).padStart(String(n - 1).length, '0');
	return `07${d(1, 100)} ${d(2, 1000)} ${d(3, 1000)}`;
};

/** Centre and size of a word in row `row` of a CodeView drawn at left/top 0. */
export const wordBox = (size: number, row: number, text: string, word: string) => {
	const m = codeMetrics(size);
	const col = text.search(new RegExp(word.startsWith('.') ? `\\${word}\\b` : `\\b${word}\\b`));
	return {cx: 4 + m.gutter + (col + word.length / 2) * m.ch, cy: 4 + m.bar + m.pad + (row + 0.5) * m.lh, w: word.length * m.ch, h: m.lh};
};

export const HiddenRing: React.FC<{cx: number; cy: number; rx: number; ry: number; p: number; turn?: number; color?: string; width?: number; opacity?: number}> = ({cx, cy, rx, ry, p, turn = 0, color = colors.bad, width = 9, opacity = 1}) => {
	if (p <= 0) return null;
	const head = width * 2;
	return (
		<svg style={{position: 'absolute', left: 0, top: 0, width: 10, height: 10, overflow: 'visible', zIndex: 4, opacity}}>
			<path d={`M ${cx} ${cy - ry} A ${rx} ${ry} 0 1 1 ${cx - 0.01} ${cy - ry}`} fill="none" stroke={color} strokeWidth={width} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, p)} />
			{p >= 1 ? [0.25, 0.75].map((h) => {
				const t = (h + turn) * Math.PI * 2;
				const deg = (Math.atan2(ry * Math.cos(t), -rx * Math.sin(t)) * 180) / Math.PI;
				return <path key={h} d={`M ${-head} ${-head * 1.1} L ${head * 1.1} 0 L ${-head} ${head * 1.1} Z`} fill={color} transform={`translate(${cx + rx * Math.cos(t)} ${cy + ry * Math.sin(t)}) rotate(${deg})`} />;
			}) : null}
		</svg>
	);
};

export const PhoneSlip: React.FC<{n: string; size?: number; tone?: 'plain' | 'good' | 'bad' | 'ask'; style?: React.CSSProperties; hotLast?: boolean}> = ({n, size = 40, tone = 'plain', style, hotLast}) => (
	<div style={{fontSize: size, fontWeight: 800, color: BLUE, whiteSpace: 'nowrap', background: tone === 'ask' ? '#FCE9A8' : '#FFFDF6', border: `${Math.max(3, size * 0.09)}px solid ${tone === 'good' ? colors.good : tone === 'bad' ? colors.bad : '#CFC4AE'}`, borderRadius: size * 0.25, padding: `${size * 0.12}px ${size * 0.45}px`, boxShadow: '0 5px 0 rgba(0,0,0,.06)', ...style}}>
		{hotLast ? <>{n.slice(0, -1)}<span style={{background: '#FFD76A', color: colors.ink, borderRadius: size * 0.15, padding: `0 ${size * 0.1}px`}}>{n.slice(-1)}</span></> : n}
	</div>
);

export const Badge: React.FC<{text: string; p: number; color?: string; size?: number; style?: React.CSSProperties}> = ({text, p, color = '#8E3FB0', size = 60, style}) => (
	<div style={{background: color, color: 'white', fontSize: size, fontWeight: 800, borderRadius: size * 0.34, padding: `${size * 0.1}px ${size * 0.45}px`, whiteSpace: 'nowrap', transform: `scale(${p})`, ...style}}>{text}</div>
);

/* --------------- hook: an untidy pile, one number to find --------------- */

export const PileHook: Visual = ({beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const at = cueAt(cues, 0, beats[0].dur);
	const N = 46;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 30, right: 30, bottom: 4, height: 16, background: '#8B5E34', borderRadius: 8}} />
			{Array.from({length: N}).map((_, i) => {
				const a = appear(f, 2 + i * 1.1, 10);
				const lift = i / N;
				const spread = 1 - lift * 0.72;
				const x = 235 + (random(`x${i}`) - 0.5) * 420 * spread;
				const y = 372 - lift * 210 - random(`y${i}`) * 14;
				return <div key={i} style={{position: 'absolute', left: x, top: y - (1 - a) * 160, opacity: a, transform: `rotate(${(random(`r${i}`) - 0.5) * 50}deg)`}}><PhoneSlip n={phone(i)} size={34} /></div>;
			})}
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, display: 'flex', justifyContent: 'center'}}>
				<PhoneSlip n={`${TARGET} ?`} size={58} tone="ask" style={{transform: `scale(${pop(f, fps, at(0, 0.3))}) rotate(-2deg)`}} />
			</div>
			<div style={{position: 'absolute', right: 0, top: 120, fontSize: 110, transform: `scale(${pop(f, fps, at(1, 0.7))}) rotate(${Math.sin(f / 12) * 6}deg)`}}>🤔</div>
		</div>
	);
};

/* --------------- slip after slip --------------- */

export const SlipWalk: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const topic = useTopic();
	const dur = beats[beat].dur;
	const at = cueAt(cues, beat, dur);
	const times = [at(0) - 6, at(1) - 4];
	for (let t = at(2) - 4, gap = 20; t < dur + 40; t += gap, gap = Math.max(9, gap - 1.6)) times.push(t);
	const n = times.filter((t) => f >= t).length;
	const loop = tween(f, at(3) - 10, at(3) + 14);
	const base = 500;
	const left = Math.max(6, 200 - n);
	const cards = [n - 2, n - 1].filter((k) => k >= 0);
	const px = 60;
	const stack = (x: number, count: number) => (
		<div style={{position: 'absolute', left: x, top: base - count * 1.25 - 10, width: 280, height: count * 1.25 + 10, borderRadius: 8, border: '3px solid #B9AE97', boxSizing: 'border-box', background: 'repeating-linear-gradient(180deg, #FFFDF6 0 5px, #CFC4AE 5px 7px)'}} />
	);
	const spin = (f / 40) % 1;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0, display: 'flex', alignItems: 'center', gap: 24, fontSize: 48, fontWeight: 800}}>Looking for <PhoneSlip n={TARGET} size={54} tone="ask" /></div>
			<div style={{position: 'absolute', left: 0, width: 1180, top: base, height: 12, background: '#8B5E34', borderRadius: 6}} />
			{stack(px, left)}
			{n > 1 ? stack(840, n - 1) : null}
			<div style={{position: 'absolute', left: px, width: 280, top: base + 18, textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted}}>the pile</div>
			<div style={{position: 'absolute', left: 840, width: 280, top: base + 18, textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted, opacity: appear(f, times[1])}}>looked at</div>
			{cards.map((k) => {
				const t0 = times[k];
				const t1 = times[k + 1] ?? 1e9;
				const quick = Math.min(12, (t1 - t0) * 0.45);
				const come = tween(f, t0, t0 + quick);
				const go = tween(f, t1 - 2, t1 + 8);
				if (go >= 1) return null;
				const x = interpolate(go, [0, 1], [interpolate(come, [0, 1], [px, 400]), 840]);
				const y = interpolate(go, [0, 1], [interpolate(come, [0, 1], [base - left * 1.25 - 90, 260]), base - 90]);
				const cross = appear(f, t0 + quick + (k < 2 ? 14 : 0), 5);
				return (
					<div key={k} style={{position: 'absolute', left: x, top: y, zIndex: 3}}>
						<PhoneSlip n={phone(k)} size={go > 0 ? 52 : 56} tone={cross > 0.5 ? 'bad' : 'plain'} />
						<div style={{position: 'absolute', left: 0, right: 0, top: 104, textAlign: 'center', fontSize: 52, fontWeight: 800, color: colors.bad, opacity: cross * (1 - go)}}>✗ not it</div>
						<div style={{position: 'absolute', right: -40, top: 62, fontSize: 80, opacity: 1 - go}}>👆🏾</div>
					</div>
				);
			})}
			<svg width={1180} height={640} style={{position: 'absolute', overflow: 'visible', zIndex: 2}}>
				<path d="M 980 215 C 940 100 340 100 215 210" fill="none" stroke={topic.accent} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - loop} opacity={loop > 0 ? 1 : 0} />
				{loop >= 1 ? <path d="M 190 238 L 206 182 L 250 222 Z" fill={topic.accent} stroke={topic.accent} strokeWidth={8} strokeLinejoin="round" /> : null}
				{loop >= 1 ? <circle cx={interpolate(spin, [0, 0.5, 1], [975, 590, 220])} cy={interpolate(spin, [0, 0.25, 0.5, 0.75, 1], [205, 143, 129, 143, 200])} r={13} fill="#FFD76A" stroke={topic.accent} strokeWidth={5} /> : null}
			</svg>
			<div style={{position: 'absolute', left: 440, width: 300, top: 144, textAlign: 'center', fontSize: 60, fontWeight: 800, color: topic.accent, opacity: loop}}>a loop</div>
			<StepCounter value={n} label="slips looked at" width={440} height={260} tick={n > 0 ? 1 - linear(f, times[n - 1], times[n - 1] + 8) : 0} style={{position: 'absolute', left: 1240, top: 120}} />
		</div>
	);
};

/* --------------- `in` on a list, then inside a for loop --------------- */

const SEEN = Array.from({length: 8}).map((_, i) => phone(100 + i));

export const HiddenLoop: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const LINE = 'if phone in seen_phones:';
	if (beat === 0) {
		const S = 62;
		const m = codeMetrics(S);
		const H = m.bar + m.pad * 2 + m.lh + 8;
		const w = wordBox(S, 0, LINE, 'in');
		const pts = [at(2), at(3) + 10];
		const steps = Math.min(8, f < pts[0] ? 0 : 1 + Math.floor(linear(f, pts[0], pts[1]) * 7.99));
		const cur = f >= pts[0] ? steps - 1 : -1;
		const ring = tween(f, at(1), at(1) + 22);
		const lit = f >= at(3) ? 1 : 0.4;
		return (
			<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
				<div style={{position: 'absolute', left: 0, top: 0, width: 1180, height: H}}>
					<CodeView rows={[{t: LINE, typed: linear(f, 0, at(0) + 12)}]} width={1180} height={H} size={S} title="Python" current={f >= at(2) ? 0 : null} />
					<HiddenRing cx={w.cx} cy={w.cy} rx={w.w * 0.5 + 27} ry={50} p={ring} turn={f / 45} opacity={lit} width={f >= at(3) ? 12 : 8} />
				</div>
				<StepCounter value={steps} label="looks" tick={cur >= 0 && steps < 8 ? 0.5 : 0} width={440} height={240} style={{position: 'absolute', left: 1240, top: 0}} />
				<div style={{position: 'absolute', left: 0, top: 268, fontFamily: mono, fontSize: 42, fontWeight: 700, opacity: appear(f, at(0) + 20)}}>seen_phones <span style={{color: colors.muted}}>= a list</span></div>
				{SEEN.map((s, i) => {
					const hot = i === cur;
					const seen = i < steps;
					return (
						<div key={s} style={{position: 'absolute', left: i * 212.5, top: 336, width: 200, height: 150, boxSizing: 'border-box', borderRadius: 16, background: hot ? '#FFE9A3' : 'white', border: `5px solid ${hot ? '#D98E04' : seen ? '#DDB1AA' : '#CFC4AE'}`, transform: `scale(${pop(f, fps, at(0) + 16 + i * 3)})`, textAlign: 'center', fontSize: 42, fontWeight: 800, color: BLUE, lineHeight: 1.25, paddingTop: 16}}>
							{s.slice(0, 4)}<br />{s.slice(5)}
						</div>
					);
				})}
				{SEEN.map((s, i) => i < steps ? <div key={s} style={{position: 'absolute', left: i * 212.5, width: 200, top: 556, textAlign: 'center', fontSize: 60, lineHeight: 1, fontWeight: 800, color: colors.bad, opacity: i < cur || f >= pts[1] ? 1 : 0}}>✗</div> : null)}
				{cur >= 0 && f < pts[1] ? <div style={{position: 'absolute', left: cur * 212.5 + 60, top: 490, fontSize: 90, lineHeight: 1.1}}>👆🏾</div> : null}
				<div style={{position: 'absolute', right: 0, top: 268, fontSize: 42, fontWeight: 800, color: topic.accent, opacity: appear(f, at(3) + 12)}}>8 looks, one small word</div>
			</div>
		);
	}
	const S = 52;
	const m = codeMetrics(S);
	const g = tween(f, at(0) - 6, at(0) + 14);
	const rows: CodeRow[] = [{t: 'for phone in member_phones:', grow: g, typed: linear(f, at(0), at(0) + 26)}, {t: `    ${LINE}`}];
	const H = m.bar + m.pad * 2 + 2 * m.lh + 8;
	const w1 = wordBox(S, 0, rows[0].t, 'for');
	const w2 = wordBox(S, 1, rows[1].t, 'in');
	const u = linear(f, at(1), at(3) - 4);
	const done = u < 0.35 ? Math.floor((u / 0.35) * 8) : 8 + Math.floor(((u - 0.35) / 0.65) * 56);
	const run = f >= at(1) && done < 64;
	const outer = tween(f, at(0) + 14, at(0) + 34);
	const wink = f >= at(4);
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: H}}>
				<CodeView rows={rows} width={1080} height={H} size={S} title="Python" current={run ? (done % 8 === 0 ? 0 : 1) : null} />
				<HiddenRing cx={w1.cx} cy={w1.cy} rx={w1.w * 0.5 + 16} ry={34} p={outer} turn={done / 64} color={topic.accent} width={7} />
				<HiddenRing cx={w2.cx} cy={w2.cy - (1 - g) * m.lh} rx={w2.w * 0.5 + 21} ry={36} p={1} turn={run ? done / 8 : f / 60} width={8} opacity={wink ? 0.5 + 0.5 * Math.sin(f / 5) : 1} />
			</div>
			<div style={{position: 'absolute', left: 1190, top: -6, width: 460, textAlign: 'center', fontSize: 40, fontWeight: 800, color: BLUE, opacity: appear(f, at(1) - 16)}}>8 phones in the list</div>
			<div style={{position: 'absolute', left: 1190, top: 54, opacity: appear(f, at(1) - 16)}}><PairGrid n={8} done={done} size={460} row={run ? Math.floor(done / 8) : -1} col={run ? done % 8 : -1} /></div>
			<div style={{position: 'absolute', left: 1190, top: 530, width: 460, textAlign: 'center', fontSize: 40, fontWeight: 800, color: topic.accent, opacity: appear(f, at(1) - 16)}}>1 row = 1 member</div>
			<StepCounter value={done} label="looks" sum={done >= 64 ? '8 × 8 looks' : undefined} width={480} height={250} style={{position: 'absolute', left: 0, top: 340}} />
			<Badge text="O(n²)" p={pop(f, fps, at(3))} size={110} style={{position: 'absolute', left: 580, top: 378}} />
		</div>
	);
};

/* --------------- crops.index(crop) --------------- */

const CROPS: [string, string][] = [['🌽', 'maize'], ['🫘', 'beans'], ['🍅', 'tomatoes'], ['🧅', 'onions'], ['🥔', 'potatoes'], ['🥜', 'nuts'], ['🌾', 'rice'], ['🍌', 'bananas']];

export const IndexWalk: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	if (beat === 0) {
		const S = 62;
		const m = codeMetrics(S);
		const H = m.bar + m.pad * 2 + m.lh + 8;
		const LINE = 'crops.index("rice")';
		const w = wordBox(S, 0, LINE, '.index');
		const u = linear(f, at(1), beats[0].dur - 26);
		const steps = f < at(1) ? 0 : Math.min(7, 1 + Math.floor(u * 7));
		const found = u >= 1;
		return (
			<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
				<div style={{position: 'absolute', left: 0, top: 0}}>
					<CodeView rows={[{t: LINE, typed: linear(f, 0, at(0) + 20)}]} width={1000} height={H} size={S} title="Python" />
					<HiddenRing cx={w.cx} cy={w.cy} rx={w.w * 0.5 + 2} ry={46} p={tween(f, at(1), at(1) + 18)} turn={f / 45} />
				</div>
				<div style={{position: 'absolute', left: 1030, top: 44, fontSize: 80, fontWeight: 800, color: colors.good, transform: `scale(${found ? pop(f, fps, beats[0].dur - 26) : 0})`}}>→ 6</div>
				<StepCounter value={steps} label="looks" width={400} height={230} style={{position: 'absolute', left: 1280, top: 0}} />
				{CROPS.map(([e, n], i) => {
					const hot = i === steps - 1;
					const good = found && i === 6;
					return (
						<div key={n} style={{position: 'absolute', left: i * 212.5, top: 270, width: 200, textAlign: 'center', transform: `scale(${pop(f, fps, 4 + i * 3)})`}}>
							<div style={{fontSize: 48, fontWeight: 800, color: good ? colors.good : BLUE}}>{i}</div>
							<div style={{height: 180, boxSizing: 'border-box', borderRadius: 18, background: good ? '#CFEBDA' : hot ? '#FFE9A3' : 'white', border: `5px solid ${good ? colors.good : hot ? '#D98E04' : i < steps ? '#DDB1AA' : '#CFC4AE'}`, paddingTop: 12}}>
								<div style={{fontSize: 76, lineHeight: 1.15}}>{e}</div>
								<div style={{fontSize: 40, fontWeight: 700}}>{n}</div>
							</div>
						</div>
					);
				})}
				{steps > 0 ? <div style={{position: 'absolute', left: (steps - 1) * 212.5 + 55, top: 520, fontSize: 90, lineHeight: 1.1}}>👆🏾</div> : null}
			</div>
		);
	}
	const S = 42;
	const m = codeMetrics(S);
	const rows = ['for crop in sales:', '    place = crops.index(crop)', '    total = total + prices[place]'];
	const H = m.bar + m.pad * 2 + 3 * m.lh + 8;
	const w = wordBox(S, 1, rows[1], '.index');
	const slow = linear(f, at(1), at(1) + 44);
	const same = f >= at(3);
	const line = (label: string, time: string, on: number) => ({t: `${label} 5990000 ${time} s`, show: appear(f, on, 6), kind: (same ? 'good' : 'out') as 'good' | 'out'});
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<CodeView rows={rows.map((t) => ({t}))} width={960} height={H} size={S} title="hidden_index.py" current={f >= at(0) && f < at(2) ? Math.floor(f / 8) % 3 : null} />
			<HiddenRing cx={w.cx} cy={w.cy} rx={w.w * 0.5 + 2} ry={32} p={1} turn={f / 24} width={7} />
			<div style={{position: 'absolute', left: 1000, top: 0, width: 700, height: H, boxSizing: 'border-box', borderRadius: 24, background: 'white', border: `4px solid ${colors.line}`, padding: '20px 28px'}}>
				<div style={{fontSize: 40, fontWeight: 800}}><span style={{color: BLUE}}>20,000</span> sales, our test laptop</div>
				{[['index', 1.437 * slow, '1.437 s', at(1), '#D98E04'], ['dictionary', 0.0013, '0.0013 s', at(2), colors.good]].map(([n, v, t, c, col], i) => (
					<div key={i} style={{marginTop: 16, opacity: appear(f, c as number)}}>
						<div style={{display: 'flex', justifyContent: 'space-between', fontSize: 38, fontWeight: 800}}><span>{n}</span><span style={{color: BLUE}}>{t}</span></div>
						<div style={{height: 22, borderRadius: 6, background: col as string, width: Math.max(4, ((v as number) / 1.437) * 630)}} />
					</div>
				))}
			</div>
			<ShellPanel width={1700} height={304} size={54} title="Terminal" style={{position: 'absolute', left: 0, top: H + 30}} rows={[
				{t: '$ ', input: 'python hidden_index.py', typed: linear(f, 2, at(0) + 10)},
				line('with list.index():', '1.437', at(1)),
				line('with a dictionary:', '0.0013', at(2)),
			]} />
			<Badge text="Same total ✓" p={pop(f, fps, at(3))} color={colors.good} size={52} style={{position: 'absolute', right: 40, top: H + 226}} />
		</div>
	);
};

/* --------------- the clerk walks to the records office --------------- */

const Walker: React.FC<{x: number; y: number; right: boolean; f: number; size?: number; ghost?: number; sheet?: boolean}> = ({x, y, right, f, size = 150, ghost = 1, sheet}) => (
	<div style={{position: 'absolute', left: x - size / 2, top: y - size - Math.abs(Math.sin(f / 4)) * 9, fontSize: size, lineHeight: 1.1, opacity: ghost}}>
		<span style={{display: 'inline-block', transform: right ? 'scaleX(-1)' : undefined}}>🚶🏾‍♀️</span>
		{sheet ? <span style={{position: 'absolute', left: right ? size * 0.7 : -size * 0.1, top: size * 0.35, fontSize: size * 0.45}}>📄</span> : null}
	</div>
);

/** 0 → 1 → 0: there and back */
const trip = (u: number) => (u < 0.5 ? u * 2 : 2 - u * 2);

export const OfficeWalk: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	/* start and end of each of the ten walks */
	const w2 = at(3) + 28;
	const step = (at(4) + 26 - w2) / 8;
	const starts = [at(2), at(3) - 2, ...Array.from({length: 8}).map((_, i) => w2 + i * step)];
	const ends = [at(3) - 6, w2, ...Array.from({length: 8}).map((_, i) => w2 + (i + 1) * step)];
	const done = ends.filter((e) => f >= e).length;
	const now = starts.findIndex((s, i) => f >= s && f < ends[i]);
	const plus = f >= at(5);
	const p1 = linear(f, at(5), at(5) + 50);
	const u = now >= 0 ? trip(linear(f, starts[now], ends[now])) : plus ? trip(p1) : 0;
	const back = now >= 0 ? linear(f, starts[now], ends[now]) > 0.5 : plus && p1 > 0.5;
	const fast = now > 1;
	const X = (v: number) => 250 + v * 1120;
	const floor = 560;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: floor, height: 16, borderRadius: 8, background: '#B9AE97'}} />
			<div style={{position: 'absolute', left: 230, top: floor + 26, width: 1130, borderTop: `6px dashed ${colors.line}`, opacity: appear(f, at(1))}} />
			{/* desk */}
			<div style={{position: 'absolute', left: 0, top: floor - 96, width: 190, height: 96, background: '#A9713A', borderRadius: '10px 10px 0 0'}}><div style={{height: 18, background: '#8B5E34', borderRadius: '10px 10px 0 0'}} /></div>
			<div style={{position: 'absolute', left: 50, top: floor - 166, fontSize: 72, lineHeight: 1}}>📒</div>
			<div style={{position: 'absolute', left: 0, top: floor + 24, fontSize: 40, fontWeight: 800}}>desk</div>
			{/* office */}
			<div style={{position: 'absolute', left: 1430, top: floor - 270, width: 270, height: 270, background: topic.soft, border: `8px solid ${topic.accent}`, borderBottom: 'none', borderRadius: '18px 18px 0 0', boxSizing: 'border-box', textAlign: 'center', transform: `scale(${pop(f, fps, at(1) - 4)})`, transformOrigin: '50% 100%'}}>
				<div style={{background: topic.accent, color: 'white', fontSize: 38, fontWeight: 800, padding: '6px 0'}}>Records office</div>
				<div style={{fontSize: 120, lineHeight: 1.3}}>🗄️</div>
			</div>
			{fast && now >= 0 ? [0.1, 0.2, 0.3].map((d, i) => <Walker key={d} x={X(Math.max(0, Math.min(1, u + (back ? d : -d))))} y={floor + 6} right={!back} f={f} ghost={0.35 - i * 0.1} />) : null}
			<Walker x={X(u)} y={floor + 6} right={!back} f={now >= 0 || (plus && p1 < 1) ? f : 0} sheet={back} />
			{/* ten members */}
			<div style={{position: 'absolute', left: 0, top: 0, fontSize: 44, fontWeight: 800, opacity: appear(f, at(0))}}>Total paid by each member</div>
			{Array.from({length: 10}).map((_, i) => {
				const ok = i < done;
				const hot = i === now;
				return <div key={i} style={{position: 'absolute', left: i * 116, top: 74, width: 104, height: 104, boxSizing: 'border-box', borderRadius: 20, background: ok ? '#CFEBDA' : hot ? '#FFE9A3' : 'white', border: `5px solid ${ok ? colors.good : hot ? '#D98E04' : '#CFC4AE'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, fontWeight: 800, color: ok ? colors.good : BLUE, transform: `scale(${pop(f, fps, at(0) + i * 3)})`}}>{ok ? '✓' : i + 1}</div>;
			})}
			<div style={{position: 'absolute', left: 230, top: 210, fontSize: 60, fontWeight: 800, whiteSpace: 'nowrap', opacity: appear(f, at(5))}}><span style={{color: BLUE}}>10</span> + <span style={{color: BLUE}}>1</span> <span style={{fontSize: 44, color: colors.muted}}>(to get the list)</span></div>
			<Badge text="N + 1" p={pop(f, fps, at(6))} color={topic.accent} size={72} style={{position: 'absolute', left: 860, top: 200}} />
			<StepCounter value={done + (p1 >= 1 ? 1 : 0)} label="walks" width={420} height={230} style={{position: 'absolute', left: 1280, top: 0}} tick={now >= 0 ? 0.3 : 0} />
		</div>
	);
};

/* --------------- a query in a loop, then one GROUP BY --------------- */

const Db: React.FC<{size?: number}> = ({size = 210}) => (
	<svg width={size} height={size * 1.15} viewBox="0 0 100 115" style={{display: 'block'}}>
		<path d="M6 18 V97 A44 14 0 0 0 94 97 V18" fill="#DCE9F7" stroke={BLUE} strokeWidth={5} />
		<ellipse cx={50} cy={18} rx={44} ry={14} fill="#F2F7FD" stroke={BLUE} strokeWidth={5} />
		<path d="M6 44 A44 14 0 0 0 94 44 M6 70 A44 14 0 0 0 94 70" fill="none" stroke={BLUE} strokeWidth={5} />
	</svg>
);

/* real totals: index_demo.py on the co-op data (random.seed(11)) */
const TOTALS: [string, number][] = [['M00001', 6100], ['M00002', 5900], ['M00003', 5500], ['M00004', 6000]];

export const DbOffice: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = cueAt(cues, beat, beats[beat].dur);
	const bad = beat === 0;
	const from = 330;
	const to = 1240;
	const y = 420;
	const sql = (t: string) => t.split(/(\b(?:SELECT|SUM|FROM|WHERE|GROUP BY)\b|'[^']*')/).map((s, i) => <span key={i} style={{color: /^'/.test(s) ? '#2B7A4B' : i % 2 ? topic.accent : colors.ink, fontWeight: i % 2 ? 700 : 500}}>{s}</span>);
	const p = linear(f, at(0), at(0) + 40);
	const many = linear(f, at(1), at(3) - 6);
	const trips = !bad ? (f >= at(1) + 60 ? 1 : 0) : f < at(1) ? (p >= 1 ? 1 : 0) : Math.max(1, Math.round(1 + 49999 * many * many));
	const member = `M${String(Math.max(1, Math.min(50000, trips || 1))).padStart(5, '0')}`;
	const good = trip(linear(f, at(1), at(1) + 60));
	const home = linear(f, at(1), at(1) + 60) > 0.5;
	const blur = bad && f >= at(1) && many < 1;
	const note = (x: number, back: boolean, o = 1, k = 0) => <div key={k} style={{position: 'absolute', left: x - 60, top: y - 60 + (back ? 100 : 0), fontSize: 100, lineHeight: 1, opacity: o}}>{back ? '📄' : '✉️'}</div>;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1700, height: 190, boxSizing: 'border-box', background: 'white', border: `5px solid ${bad ? '#DDB1AA' : colors.good}`, borderRadius: 24, padding: '18px 32px', fontFamily: mono, fontSize: 48, lineHeight: 1.35, whiteSpace: 'pre', overflow: 'hidden'}}>
				{blur ? <div style={{position: 'absolute', left: 32, top: 18 - 14 - (f % 3) * 6, opacity: 0.18}}>{sql(`SELECT SUM(amount) FROM contributions\nWHERE member_no = '${member}'`)}</div> : null}
				{bad ? sql(`SELECT SUM(amount) FROM contributions\nWHERE member_no = '${member}'`) : <div style={{opacity: appear(f, 4)}}>{sql('SELECT member_no, SUM(amount)\nFROM contributions GROUP BY member_no')}</div>}
				<div style={{position: 'absolute', right: 30, top: 56, fontSize: 60, fontWeight: 800, fontFamily: 'inherit', color: bad ? colors.bad : colors.good, opacity: bad ? appear(f, at(1)) : appear(f, at(1))}}>{bad ? '× 50,000' : '× 1'}</div>
			</div>
			<div style={{position: 'absolute', left: 40, top: 280, fontSize: 210, lineHeight: 1.1}}>💻</div>
			<div style={{position: 'absolute', left: 0, width: 290, top: 540, textAlign: 'center', fontSize: 42, fontWeight: 800}}>the program</div>
			<div style={{position: 'absolute', left: 1350, top: 280}}><Db /></div>
			<div style={{position: 'absolute', left: 1310, width: 290, top: 540, textAlign: 'center', fontSize: 42, fontWeight: 800}}>the database</div>
			<div style={{position: 'absolute', left: from - 20, width: to - from + 80, top: y - 78, borderTop: `7px dashed ${colors.line}`}} />
			{bad ? (blur ? [0, 1, 2, 3, 4, 5].map((i) => {
				const t = ((f / 9 + i / 6) % 1);
				return note(from + t * (to - from), i % 2 === 1 ? true : false, 0.75, i);
			}) : p > 0 && f < at(1) ? note(from + trip(p) * (to - from), p > 0.5) : null) : good > 0 || !home ? (f >= at(1) - 20 ? note(from + good * (to - from), home) : null) : null}
			{bad ? (
				<div style={{position: 'absolute', left: 330, width: 990, top: 552, textAlign: 'center', fontSize: 60, fontWeight: 800, whiteSpace: 'nowrap', opacity: appear(f, at(2))}}>
					<span style={{color: BLUE}}>50,000 × 0.002 s</span> <span style={{color: colors.bad, opacity: appear(f, at(3))}}>= 100 s of waiting</span>
				</div>
			) : (
				<div style={{position: 'absolute', left: 560, top: 260, width: 560, background: 'white', border: `5px solid ${colors.good}`, borderRadius: 22, overflow: 'hidden', transform: `scale(${pop(f, fps, at(1) + 58)})`, zIndex: 5}}>
					<div style={{display: 'flex', fontFamily: mono, fontSize: 36, fontWeight: 700, background: '#CFEBDA', padding: '8px 26px', justifyContent: 'space-between'}}><span>member_no</span><span>SUM(amount)</span></div>
					{TOTALS.map(([a, b]) => <div key={a} style={{display: 'flex', fontFamily: mono, fontSize: 40, padding: '3px 26px', justifyContent: 'space-between'}}><span>{a}</span><span style={{color: BLUE, fontWeight: 700}}>{b}</span></div>)}
					<div style={{fontSize: 38, fontWeight: 800, color: colors.good, textAlign: 'center', padding: '4px 0 12px'}}>… all the totals ✓</div>
				</div>
			)}
			{bad ? <div style={{position: 'absolute', left: 560, top: 218, width: 480, textAlign: 'center', fontSize: 64, fontWeight: 800, color: BLUE}}>{fmt(trips)} <span style={{fontSize: 46, color: colors.muted}}>{trips === 1 ? 'trip' : 'trips'}</span></div> : <div style={{position: 'absolute', left: 560, top: 196, width: 560, textAlign: 'center', fontSize: 46, fontWeight: 800, color: BLUE, opacity: appear(f, at(1) + 58)}}>1 trip</div>}
		</div>
	);
};

/* --------------- try it, and its answer --------------- */

const FIND = ['for p in new_phones:', '    if p in old_phones_list:', '        print(p)'];

export const FindLoop: Visual = ({beatFrame: f}) => (
	<div style={{transform: `scale(${appear(f, 24)})`, transformOrigin: '0 50%'}}><CodeView rows={FIND.map((t) => ({t}))} width={980} height={284} size={50} title="Python" /></div>
);

export const FoundLoop: Visual = ({beat, beatFrame: f, beats, cues}) => {
	const at = cueAt(cues, beat, beats[beat].dur);
	const S = 66;
	const m = codeMetrics(S);
	const H = m.bar + m.pad * 2 + 3 * m.lh + 8;
	const w = wordBox(S, 1, FIND[1], 'in');
	const u = linear(f, at(1), beats[beat].dur);
	const k = f < at(1) ? -1 : Math.min(31, Math.floor(u * 32));
	return (
		<div style={{position: 'relative', width: 1300, height: 640, margin: '0 auto'}}>
			<CodeView rows={FIND.map((t) => ({t}))} width={1300} height={H} size={S} title="Python" current={f >= at(1) && k < 31 ? (k % 8 === 0 ? 0 : 1) : null} />
			<HiddenRing cx={w.cx} cy={w.cy} rx={w.w * 0.5 + 28} ry={48} p={tween(f, at(0), at(0) + 20)} turn={f / 36} width={12} />
			<div style={{position: 'absolute', left: 0, top: H + 34, fontFamily: mono, fontSize: 42, fontWeight: 700, opacity: appear(f, at(1))}}>old_phones_list</div>
			{Array.from({length: 8}).map((_, i) => (
				<div key={i} style={{position: 'absolute', left: i * 163, top: H + 100, width: 150, height: 74, borderRadius: 14, boxSizing: 'border-box', background: k >= 0 && k % 8 === i ? '#FFE9A3' : 'white', border: `5px solid ${k >= 0 && k % 8 === i ? '#D98E04' : '#CFC4AE'}`, opacity: appear(f, at(1) - 6 + i), textAlign: 'center', fontSize: 36, whiteSpace: 'nowrap', fontWeight: 800, color: BLUE, lineHeight: '62px'}}>{phone(100 + i).slice(5)}</div>
			))}
			{k >= 0 ? <div style={{position: 'absolute', left: (k % 8) * 163 + 38, top: H + 176, fontSize: 70, lineHeight: 1.1}}>👆🏾</div> : null}
		</div>
	);
};

export const QuizIndex: Visual = ({beatFrame: f, beats, cues}) => {
	const at = cueAt(cues, 0, beats[0].dur);
	const S = 55;
	const rows = ['for x in sales:', '    place = names.index(x)'];
	const w = wordBox(S, 1, rows[1], '.index');
	const rev = at(0, 0.7);
	return (
		<div style={{position: 'relative'}}>
			<CodeView rows={rows.map((t) => ({t}))} width={1040} height={236} size={S} title="Python" current={f < rev ? Math.floor(f / 24) % 2 : null} />
			<HiddenRing cx={w.cx} cy={w.cy} rx={w.w * 0.5 + 2} ry={38} p={tween(f, rev, rev + 18)} turn={f / 36} color={colors.good} width={10} />
		</div>
	);
};

export const visuals = {PileHook, SlipWalk, HiddenLoop, IndexWalk, OfficeWalk, DbOffice, FindLoop, FoundLoop, QuizIndex};
