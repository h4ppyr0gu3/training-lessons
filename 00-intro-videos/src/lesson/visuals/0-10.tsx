import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const BLUE = '#1F5FA8';
const fmt = (v: number) => v.toLocaleString('en-US', {maximumFractionDigits: 1});

/* ================================================================== */
/* GrowthRace: built from data so Topic 11 can reuse it.              */
/*                                                                    */
/* props:                                                             */
/*   ns        n values for the table rows (default 1 2 4 8 16 32)    */
/*   series    which runners race, from 'log' 'n' 'nlogn' 'n2' 'exp'  */
/*             (default ['log','n','n2','exp']; 'nlogn' is off here)  */
/*   labels    per-series overrides {name, icon, desc, color}, e.g.   */
/*             {"log": {"name": "O(log n)"}} for Topic 11             */
/*   logScale  draw bars and lines on a log scale                     */
/*   steps     one entry per beat, see Step below                     */
/* ================================================================== */

export type SeriesKey = 'log' | 'n' | 'nlogn' | 'n2' | 'exp';

type SeriesDef = {f: (n: number) => number; icon: string; name: string; desc: string; color: string; tag: 'add' | 'times' | 'value'};

export const GROWTH_SERIES: Record<SeriesKey, SeriesDef> = {
	log: {f: (n) => Math.log2(n), icon: '🐢', name: 'log₂ n', desc: 'how many halvings', color: '#23867A', tag: 'add'},
	n: {f: (n) => n, icon: '🚶🏾', name: 'n', desc: 'n itself', color: '#3567C9', tag: 'times'},
	nlogn: {f: (n) => n * Math.log2(n), icon: '🚴🏾', name: 'n × log₂ n', desc: 'n times log n', color: '#B07A06', tag: 'times'},
	n2: {f: (n) => n * n, icon: '🏃🏾', name: 'n²', desc: 'n times n', color: '#8E3FB0', tag: 'times'},
	exp: {f: (n) => Math.pow(2, n), icon: '🚀', name: '2ⁿ', desc: 'doubling n times', color: '#E0550B', tag: 'value'},
};
const ORDER: SeriesKey[] = ['log', 'n', 'nlogn', 'n2', 'exp'];

export type GrowthStep = {
	/** intro: runner cards · bars: table + bar chart · compare: table + "double n" tags ·
	 *  lines: line chart race · pin: shrink to a pinned card with notes · answer: table fills green */
	view: 'intro' | 'bars' | 'compare' | 'lines' | 'pin' | 'answer';
	/** table rows shown at the start and end of the beat */
	from?: number;
	rows?: number;
	/** beat fractions: when each new row appears (bars/compare/answer) or each card/note (intro/pin) */
	at?: number[];
	/** bars: top of the scale, as keyframes at beat fractions yAt */
	yMax?: number[];
	yAt?: number[];
	/** compare: the two n values, and when each series' tag appears */
	compare?: [number, number];
	tagAt?: Partial<Record<SeriesKey, number>>;
	/** lines: x range end, y top, and the beat window in which the lines are drawn */
	xMax?: number;
	window?: [number, number];
	/** pin: notes beside the card */
	notes?: {icon?: string; text: string; tone?: 'good' | 'bad'}[];
	/** answer: which series' cells fill in green, a column at a time (others shown from the start) */
	fill?: SeriesKey[];
};

type Ctx = {
	defs: (SeriesDef & {key: SeriesKey})[];
	ns: number[];
	logScale: boolean;
};

const useSeries = (series: unknown, labels: unknown): (SeriesDef & {key: SeriesKey})[] => {
	const want = ((series as SeriesKey[]) ?? ['log', 'n', 'n2', 'exp']).filter((k) => k in GROWTH_SERIES);
	const L = (labels as Partial<Record<SeriesKey, Partial<SeriesDef>>>) ?? {};
	return ORDER.filter((k) => want.includes(k)).map((k) => ({...GROWTH_SERIES[k], ...(L[k] ?? {}), key: k}));
};

/* ---------------- the table ---------------- */

const GrowthTable: React.FC<{
	c: Ctx;
	rowStart: number[]; // frame each row appears (Infinity = hidden)
	frame: number;
	highlight?: number[];
	fill?: SeriesKey[];
	fillAt?: (row: number, key: SeriesKey) => number;
}> = ({c, rowStart, frame, highlight = [], fill = [], fillAt = () => 1e9}) => {
	const topic = useTopic();
	const {fps} = useVideoConfig();
	const cols = c.defs.filter((d) => d.key !== 'n');
	const walker = c.defs.find((d) => d.key === 'n');
	const w = (k: SeriesKey) => (k === 'exp' ? 330 : k === 'nlogn' ? 210 : k === 'log' ? 180 : 190);
	const rowH = 66;
	return (
		<div style={{display: 'inline-block', background: 'white', borderRadius: 26, border: `4px solid ${colors.line}`, overflow: 'hidden'}}>
			<div style={{display: 'flex', background: topic.soft, height: 84, alignItems: 'center'}}>
				<div style={{width: 150, textAlign: 'center', fontSize: 42, fontWeight: 800, color: walker?.color ?? colors.ink}}>
					{walker ? <span style={{fontSize: 36}}>{walker.icon} </span> : null}
					{walker?.name ?? 'n'}
				</div>
				{cols.map((d) => (
					<div key={d.key} style={{width: w(d.key), textAlign: 'center', fontSize: 40, fontWeight: 800, color: d.color, whiteSpace: 'nowrap'}}>
						<span style={{fontSize: 34}}>{d.icon} </span>
						{d.name}
					</div>
				))}
			</div>
			{c.ns.map((n, r) => {
				const a = appear(frame, rowStart[r], 10);
				const hl = highlight.includes(n);
				return (
					<div
						key={n}
						style={{
							display: 'flex',
							height: rowH,
							alignItems: 'center',
							borderTop: `2px solid ${colors.line}`,
							background: hl && a > 0 ? '#FFF6D6' : 'transparent',
						}}
					>
						<div style={{width: 150, textAlign: 'center', fontSize: 44, fontWeight: 800, color: BLUE, opacity: a}}>{fmt(n)}</div>
						{cols.map((d) => {
							const fi = fill.includes(d.key);
							const fa = fi ? appear(frame, fillAt(r, d.key), 8) : a;
							return (
								<div key={d.key} style={{width: w(d.key), textAlign: 'center', fontSize: 44, fontWeight: 800, color: fi ? colors.good : BLUE}}>
									{fi && fa === 0 ? (
										<span style={{display: 'inline-block', width: 90, height: 44, border: `3px dashed ${colors.line}`, borderRadius: 10, verticalAlign: 'middle'}} />
									) : (
										<span style={{opacity: fa, display: 'inline-block', transform: fi ? `scale(${pop(frame, fps, fillAt(r, d.key))})` : undefined}}>{fmt(d.f(n))}</span>
									)}
								</div>
							);
						})}
					</div>
				);
			})}
		</div>
	);
};

/* ---------------- bar chart for one n ---------------- */

const niceStep = (max: number) => {
	const raw = max / 4;
	const p = Math.pow(10, Math.floor(Math.log10(raw)));
	const m = raw / p;
	return (m < 1.5 ? 1 : m < 3.5 ? 2.5 : m < 7.5 ? 5 : 10) * p;
};

const Bars: React.FC<{c: Ctx; n: number | null; yMax: number; frame: number; nStart: number; width: number}> = ({c, n, yMax, frame, nStart, width}) => {
	const H = 400;
	const top = 70;
	const k = c.defs.length;
	const gap = 34;
	const bw = Math.min(120, (width - 90 - gap * (k - 1)) / k);
	const x0 = 90;
	const grow = interpolate(frame, [nStart, nStart + 18], [0, 1], clamp);
	const scale = (v: number) => (c.logScale ? Math.log10(1 + v) / Math.log10(1 + yMax) : v / yMax) * H;
	const step = niceStep(yMax);
	const grid = c.logScale
		? Array.from({length: Math.floor(Math.log10(yMax)) + 1}).map((_, i) => Math.pow(10, i))
		: Array.from({length: Math.floor(yMax / step)}).map((_, i) => (i + 1) * step);
	return (
		<div style={{position: 'relative', width, height: 600}}>
			{grid.map((g) => (
				<React.Fragment key={g}>
					<div style={{position: 'absolute', left: x0 - 10, right: 0, top: top + H - scale(g), borderTop: `2px dashed ${colors.line}`}} />
					<div style={{position: 'absolute', left: -40, width: x0 - 20 + 40, textAlign: 'right', top: top + H - scale(g) - 22, fontSize: 34, fontWeight: 700, color: colors.muted}}>
						{fmt(g)}
					</div>
				</React.Fragment>
			))}
			<div style={{position: 'absolute', left: x0 - 10, right: 0, top: top + H, height: 6, background: colors.ink, borderRadius: 3}} />
			{n !== null && (
				<div style={{position: 'absolute', left: x0, right: 0, top: 0, textAlign: 'center', fontSize: 44, fontWeight: 800, color: colors.muted}}>
					n = <span style={{color: BLUE}}>{fmt(n)}</span>
				</div>
			)}
			{c.defs.map((d, i) => {
				const v = n === null ? 0 : d.f(n);
				const full = scale(v);
				const off = full > H;
				const h = Math.min(full, H + 20) * grow;
				const x = x0 + i * (bw + gap);
				return (
					<React.Fragment key={d.key}>
						<div
							style={{
								position: 'absolute',
								left: x,
								top: top + H - h,
								width: bw,
								height: Math.max(0, h),
								background: d.color,
								borderRadius: off ? 0 : '12px 12px 0 0',
							}}
						/>
						{off && grow > 0.9 ? (
							<div style={{position: 'absolute', left: x - 70, width: bw + 140, top: top - 66, textAlign: 'center', fontSize: 40, fontWeight: 800, color: d.color}}>
								↑ {fmt(v)}
							</div>
						) : n !== null ? (
							<div style={{position: 'absolute', left: x - 60, width: bw + 120, top: top + H - h - 48, textAlign: 'center', fontSize: 38, fontWeight: 800, color: BLUE, opacity: grow}}>
								{fmt(v)}
							</div>
						) : null}
						<div style={{position: 'absolute', left: x - 30, width: bw + 60, top: top + H + 12, textAlign: 'center', fontSize: 50}}>{d.icon}</div>
					</React.Fragment>
				);
			})}
		</div>
	);
};

/* ---------------- line chart race ---------------- */

const Lines: React.FC<{c: Ctx; xMax: number; yMax: number; p: number; frame: number}> = ({c, xMax, yMax, p}) => {
	const W = 1440;
	const H = 470;
	const ox = 150;
	const oy = 30;
	const X = (n: number) => ox + ((n - 1) / (xMax - 1)) * W;
	const Y = (v: number) => oy + H - (c.logScale ? Math.log10(1 + v) / Math.log10(1 + yMax) : v / yMax) * H;
	const nNow = 1 + p * (xMax - 1);
	const samples = 160;
	return (
		<div style={{position: 'relative', height: 640}}>
			<svg width={1700} height={600} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
				<defs>
					<clipPath id="growthClip">
						<rect x={ox} y={oy - 4} width={W + 10} height={H + 8} />
					</clipPath>
				</defs>
				<line x1={ox} y1={oy + H} x2={ox + W} y2={oy + H} stroke={colors.ink} strokeWidth={5} />
				<line x1={ox} y1={oy} x2={ox} y2={oy + H} stroke={colors.ink} strokeWidth={5} />
				<g clipPath="url(#growthClip)">
					{c.defs.map((d) => {
						const pts = Array.from({length: samples + 1}).map((_, i) => {
							const n = 1 + ((nNow - 1) * i) / samples;
							return `${X(n).toFixed(1)},${Math.max(-2000, Y(d.f(n))).toFixed(1)}`;
						});
						return <polyline key={d.key} points={pts.join(' ')} fill="none" stroke={d.color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />;
					})}
				</g>
			</svg>
			<div style={{position: 'absolute', left: ox + W - 40, top: oy + H + 14, fontSize: 44, fontWeight: 800, color: colors.muted}}>n →</div>
			<div style={{position: 'absolute', left: ox - 60, top: oy + H + 14, fontSize: 38, fontWeight: 700, color: colors.muted}}>1</div>
			<div style={{position: 'absolute', left: ox + W - 140, top: oy + H + 14, fontSize: 38, fontWeight: 700, color: colors.muted}}>{xMax}</div>
			{/* legend, top left (the chart is empty there) */}
			<div style={{position: 'absolute', left: ox + 30, top: oy + 6, background: 'rgba(255,255,255,0.85)', borderRadius: 20, padding: '10px 24px'}}>
				{c.defs.map((d) => (
					<div key={d.key} style={{display: 'flex', alignItems: 'center', gap: 14, fontSize: 40, fontWeight: 800, color: d.color, height: 58}}>
						<span style={{display: 'inline-block', width: 40, height: 9, borderRadius: 5, background: d.color}} />
						<span style={{fontSize: 44}}>{d.icon}</span>
						{d.name}
					</div>
				))}
			</div>
			{/* riders: each icon rides the tip of its line */}
			{c.defs.map((d) => {
				const y = Y(d.f(nNow));
				const off = y < oy;
				let xr = X(nNow);
				if (off) {
					let lo = 1;
					let hi = nNow;
					for (let it = 0; it < 30; it++) {
						const m = (lo + hi) / 2;
						if (Y(d.f(m)) < oy) hi = m;
						else lo = m;
					}
					xr = X(lo);
				}
				const yy = off ? oy : y;
				return (
					<div key={d.key} style={{position: 'absolute', left: xr - 32, top: yy - 66, width: 64, textAlign: 'center', fontSize: 56, opacity: p > 0 ? 1 : 0}}>
						<span style={{display: 'inline-block', transform: d.key === 'exp' ? 'rotate(-45deg)' : d.key === 'log' ? undefined : 'scaleX(-1)'}}>{d.icon}</span>
					</div>
				);
			})}
		</div>
	);
};

/* ---------------- the visual ---------------- */

export const GrowthRace: Visual = ({beat, beatFrame, beats, ns = [1, 2, 4, 8, 16, 32], series, labels, logScale = false, steps = [], yTop = 80}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const N = ns as number[];
	const c: Ctx = {defs: useSeries(series, labels), ns: N, logScale: logScale as boolean};
	const S = steps as GrowthStep[];
	const step: GrowthStep = S[beat] ?? {view: 'intro'};
	const dur = beats[beat].dur;
	const F = (a: number) => a * dur;
	const from = step.from ?? 0;
	const rows = step.rows ?? from;
	const at = step.at ?? [];
	const rowStart = N.map((_, r) => (r < from ? -100 : r < rows ? F(at[r - from] ?? 0) : 1e9));
	let latest = -1;
	rowStart.forEach((s, r) => {
		if (beatFrame >= s) latest = r;
	});

	if (step.view === 'intro') {
		return (
			<div style={{position: 'relative', height: '100%'}}>
				<div style={{fontSize: 46, fontWeight: 700, textAlign: 'center', opacity: appear(beatFrame, 4)}}>
					📒 <span style={{fontWeight: 800}}>n</span> = the number of records
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 520, borderTop: `6px dashed ${colors.ink}`, opacity: 0.4}} />
				<div style={{display: 'flex', justifyContent: 'space-around', marginTop: 50}}>
					{c.defs.map((d, i) => {
						const t = F(at[i] ?? 0.2 + i * 0.15);
						return (
							<div
								key={d.key}
								style={{
									width: Math.min(380, 1640 / c.defs.length - 30),
									background: 'white',
									borderRadius: 30,
									border: `6px solid ${d.color}`,
									padding: '24px 10px',
									textAlign: 'center',
									transform: `scale(${pop(beatFrame, fps, t)})`,
									boxShadow: `0 12px 0 ${d.color}33`,
								}}
							>
								<div style={{fontSize: 120, lineHeight: 1.1}}>{d.icon}</div>
								<div style={{fontSize: 64, fontWeight: 800, color: d.color, marginTop: 8}}>{d.name}</div>
								<div style={{fontSize: 36, fontWeight: 700, color: colors.muted, marginTop: 6}}>{d.desc}</div>
							</div>
						);
					})}
				</div>
			</div>
		);
	}

	if (step.view === 'bars') {
		const yAt = (step.yAt ?? [0]).map(F);
		const yM = step.yMax ?? [100];
		const yMax = yAt.length > 1 ? Math.pow(10, interpolate(beatFrame, yAt, yM.map((v) => Math.log10(v)), clamp)) : yM[0];
		return (
			<div style={{display: 'flex', gap: 60, height: '100%', alignItems: 'flex-start'}}>
				<GrowthTable c={c} rowStart={rowStart} frame={beatFrame} highlight={latest >= 0 ? [N[latest]] : []} />
				<Bars c={c} n={latest >= 0 ? N[latest] : null} yMax={yMax} frame={beatFrame} nStart={latest >= 0 ? rowStart[latest] : 0} width={1700 - 900} />
			</div>
		);
	}

	if (step.view === 'compare') {
		const [a, b] = step.compare ?? [N[N.length - 2], N[N.length - 1]];
		const tagAt = step.tagAt ?? {};
		return (
			<div style={{display: 'flex', gap: 50, height: '100%', alignItems: 'flex-start'}}>
				<GrowthTable c={c} rowStart={rowStart} frame={beatFrame} highlight={[a, b]} />
				<div style={{flex: 1, paddingTop: 10}}>
					<div style={{fontSize: 46, fontWeight: 800, color: colors.muted, marginBottom: 18}}>
						n: <span style={{color: BLUE}}>{fmt(a)}</span> → <span style={{color: BLUE}}>{fmt(b)}</span>
					</div>
					{c.defs.map((d) => {
						const t = F(tagAt[d.key] ?? 0.5);
						const va = d.f(a);
						const vb = d.f(b);
						const tag = d.tag === 'add' ? `+ ${fmt(vb - va)}` : d.tag === 'times' ? `× ${fmt(vb / va)}` : `→ ${fmt(vb)}`;
						const on = beatFrame >= t;
						return (
							<div key={d.key} style={{display: 'flex', alignItems: 'center', gap: 18, height: 100, opacity: on ? 1 : 0.35}}>
								<div style={{fontSize: 60, width: 80, textAlign: 'center'}}>{d.icon}</div>
								<div style={{fontSize: 40, fontWeight: 800, color: d.color, width: 110}}>{d.name}</div>
								{on ? (
									<div
										style={{
											fontSize: 46,
											fontWeight: 800,
											color: 'white',
											background: d.color,
											borderRadius: 18,
											padding: '6px 22px',
											transform: `scale(${pop(beatFrame, fps, t)})`,
											whiteSpace: 'nowrap',
										}}
									>
										{tag}
									</div>
								) : null}
							</div>
						);
					})}
				</div>
			</div>
		);
	}

	if (step.view === 'lines') {
		const [wa, wb] = step.window ?? [0.05, 0.85];
		const p = interpolate(beatFrame, [F(wa), F(wb)], [0, 1], clamp);
		return <Lines c={c} xMax={step.xMax ?? 10} yMax={(step.yMax ?? [yTop as number])[0]} p={p} frame={beatFrame} />;
	}

	if (step.view === 'pin') {
		const shrink = spring01(beatFrame, fps, 4);
		const notes = step.notes ?? [];
		return (
			<div style={{position: 'relative', height: '100%'}}>
				<div
					style={{
						position: 'absolute',
						left: 40,
						top: 20,
						transformOrigin: 'left top',
						transform: `scale(${interpolate(shrink, [0, 1], [1, 0.68])}) rotate(${interpolate(shrink, [0, 1], [0, -3])}deg)`,
					}}
				>
					<div style={{background: 'white', borderRadius: 30, padding: '70px 30px 30px', boxShadow: `0 18px 0 ${topic.soft}`, border: `5px solid ${topic.accent}`, position: 'relative'}}>
						<div style={{position: 'absolute', left: 0, right: 0, top: 12, textAlign: 'center', fontSize: 46, fontWeight: 800, color: topic.accent}}>Growth Table</div>
						<div style={{position: 'absolute', left: -30, top: -50, fontSize: 90, transform: `scale(${pop(beatFrame, fps, 16)})`}}>📌</div>
						<GrowthTable c={c} rowStart={N.map(() => -100)} frame={beatFrame} />
					</div>
				</div>
				<div style={{position: 'absolute', left: 820, top: 40, width: 860}}>
					{notes.map((nt, i) => {
						const t = F(at[i] ?? 0.3 + i * 0.25);
						const col = nt.tone === 'bad' ? colors.bad : nt.tone === 'good' ? colors.good : colors.ink;
						return (
							<div
								key={i}
								style={{
									display: 'flex',
									alignItems: 'center',
									gap: 24,
									background: 'white',
									border: `5px solid ${col}`,
									borderRadius: 26,
									padding: '18px 28px',
									marginBottom: 26,
									fontSize: 46,
									fontWeight: 800,
									color: col,
									transform: `scale(${pop(beatFrame, fps, t)})`,
								}}
							>
								{nt.icon ? <span style={{fontSize: 70}}>{nt.icon}</span> : null}
								<span>{nt.text}</span>
							</div>
						);
					})}
				</div>
			</div>
		);
	}

	// answer: the table fills in green, one column at a time (at[i] = start of the i-th filled column)
	const fill = step.fill ?? ['log', 'n2', 'exp'];
	const fillOrder = c.defs.filter((d) => fill.includes(d.key)).map((d) => d.key);
	const fillAt = (r: number, k: SeriesKey) => F((at[fillOrder.indexOf(k)] ?? 1) + r * 0.04);
	return (
		<div style={{display: 'flex', justifyContent: 'center', height: '100%', alignItems: 'flex-start', paddingTop: 10}}>
			<GrowthTable c={{...c, ns: N.slice(0, rows)}} rowStart={N.map(() => -100)} frame={beatFrame} fill={fill} fillAt={fillAt} />
		</div>
	);
};

const spring01 = (frame: number, fps: number, delay: number) => pop(frame, fps, delay);

export const visuals = {GrowthRace};
