import React from 'react';
import {interpolate, random} from 'remotion';
import {colors, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Emo, GREEN_SOFT, Stage, Txt, Verdict, clamp, ez} from './2-01';
import {cueClock, hookCue, lerp} from './6-01';
import {G, Pill, popAt, quizAnswerAt, tryCue} from './7-01';
import lessonJson from '../../lessons/10-03.json';

/* ==================================================================== */
/* AI KIT (exported; for all AI lessons). SVG; (x, y) = centre.           */
/*  <Leaf kind seed/>        healthy or sick leaf, about 150 x 210        */
/*  <PhotoCard item/>        photo of 'healthy' | 'sick' | any emoji,     */
/*                           150 x 170; shade = 0..1 darkness             */
/*  <Basket label count/>    woven basket for one class, 300 x 190        */
/*  <ModelBox fill/>         the model, 420 x 400; features light up      */
/*  <ConfBars rows p/>       confidence bars; (x, y) = TOP LEFT           */
/*  <FlowLine/>              arrow with moving dashes                     */
/*  ModelFlow (visual)       "examples go in, a guess comes out", all by  */
/*                           props; see the comment above it              */
/* ==================================================================== */

export const LEAF = '#4E9A4B';
export const AMBER = '#E09F1F';

export type Item = string;

export const Leaf: React.FC<{x?: number; y?: number; s?: number; r?: number; kind?: 'healthy' | 'sick'; seed?: number; hole?: string}> = ({x = 0, y = 0, s = 1, r = 0, kind = 'healthy', seed = 0, hole = '#EAF3FA'}) => {
	const sick = kind === 'sick';
	const k = (n: string) => random(`leaf${seed}${n}`);
	const w = 0.86 + k('w') * 0.26;
	const fill = sick ? ['#A9B24A', '#B9B650', '#9CAA48'][seed % 3] : ['#4E9A4B', '#58A653', '#438C46'][seed % 3];
	const spots = [
		[-26, -34, 13],
		[24, -8, 16],
		[-20, 28, 14],
		[20, -56, 9],
		[14, 44, 10],
	];
	return (
		<g transform={`translate(${x} ${y}) rotate(${r + (k('r') - 0.5) * 24}) scale(${s * w} ${s})`}>
			<path d="M0 78 V110" stroke={sick ? '#8C8A3A' : '#3B7A3C'} strokeWidth={9} strokeLinecap="round" />
			<path d="M0 84 C-72 52 -70 -46 0 -100 C70 -46 72 52 0 84 Z" fill={fill} stroke={sick ? '#8C8A3A' : '#3B7A3C'} strokeWidth={5} />
			<path d="M0 84 V-84 M0 48 L-40 22 M0 48 L40 22 M0 8 L-46 -20 M0 8 L46 -20 M0 -32 L-30 -54 M0 -32 L30 -54" stroke={sick ? '#D9D98C' : '#9CCB93'} strokeWidth={5} fill="none" strokeLinecap="round" />
			{sick
				? spots.map(([sx, sy, sr], i) => (
						<g key={i}>
							<circle cx={sx + (k(`x${i}`) - 0.5) * 14} cy={sy + (k(`y${i}`) - 0.5) * 14} r={sr} fill="#7A4A1E" stroke="#D8A23A" strokeWidth={4} />
						</g>
					))
				: null}
			{sick ? <ellipse cx={34} cy={24} rx={11} ry={14} fill={hole} stroke="#8C8A3A" strokeWidth={3} /> : null}
		</g>
	);
};

const isLeaf = (item: Item): item is 'healthy' | 'sick' => item === 'healthy' || item === 'sick';

export const PhotoCard: React.FC<{x?: number; y?: number; s?: number; r?: number; o?: number; item?: Item; seed?: number; shade?: number; edge?: string}> = ({x = 0, y = 0, s = 1, r = 0, o = 1, item = 'healthy', seed = 0, shade = 0, edge = '#C9C2B2'}) => (
	<G x={x} y={y} s={s} r={r} o={o}>
		<rect x={-75} y={-85} width={150} height={170} rx={10} fill="white" stroke={edge} strokeWidth={4} />
		<rect x={-64} y={-74} width={128} height={136} rx={5} fill="#EAF3FA" />
		{isLeaf(item) ? <Leaf y={-10} s={0.58} kind={item} seed={seed} /> : <Emo x={0} y={-6} size={92}>{item}</Emo>}
		{shade > 0 ? <rect x={-64} y={-74} width={128} height={136} rx={5} fill="#14202B" opacity={0.62 * shade} /> : null}
	</G>
);

export const Basket: React.FC<{x: number; y: number; s?: number; o?: number; w?: number; label?: string; color?: string; glow?: number; labelSize?: number; children?: React.ReactNode}> = ({x, y, s = 1, o = 1, w = 300, label, color, glow = 0, labelSize = 40, children}) => {
	const topic = useTopic();
	const c = color ?? topic.accent;
	const h = w / 2;
	return (
		<G x={x} y={y} s={s} o={o}>
			{glow > 0.01 ? <ellipse cx={0} cy={0} rx={h + 44} ry={118} fill="#F2B705" opacity={0.34 * glow} /> : null}
			<ellipse cx={0} cy={-52} rx={h} ry={22} fill="#7A5228" />
			{children}
			<path d={`M${-h} -52 Q0 -12 ${h} -52 L${h - 28} 82 Q0 104 ${-h + 28} 82 Z`} fill="#C99A5B" />
			{[-24, 8, 40, 70].map((yy, i) => (
				<path key={yy} d={`M${-h + 8 + i * 6} ${yy - 8} Q0 ${yy + 30} ${h - 8 - i * 6} ${yy - 8}`} stroke="#A8783C" strokeWidth={6} fill="none" strokeDasharray="22 12" strokeDashoffset={i % 2 ? 17 : 0} />
			))}
			<path d={`M${-h} -52 Q0 -12 ${h} -52`} stroke="#8A5E2C" strokeWidth={14} fill="none" strokeLinecap="round" />
			{label ? <Pill x={0} y={42} size={labelSize} bg={c}>{label}</Pill> : null}
		</G>
	);
};

export type Feature = {icon: 'colour' | 'spots' | 'hole' | 'shape' | string; label: string};

const FeatureIcon: React.FC<{icon: string}> = ({icon}) =>
	icon === 'colour' ? (
		<g>
			<path d="M0 -24 A24 24 0 0 0 0 24 Z" fill="#4E9A4B" />
			<path d="M0 -24 A24 24 0 0 1 0 24 Z" fill="#D2C23F" />
		</g>
	) : icon === 'spots' ? (
		<g fill="#7A4A1E">
			<circle cx={-12} cy={-9} r={11} />
			<circle cx={13} cy={-4} r={8} />
			<circle cx={-1} cy={15} r={9} />
		</g>
	) : icon === 'hole' ? (
		<g>
			<circle r={24} fill="#4E9A4B" />
			<ellipse rx={11} ry={13} fill="white" />
		</g>
	) : icon === 'shape' ? (
		<path d="M0 26 C-24 14 -24 -12 0 -26 C24 -12 24 14 0 26 Z" fill="none" stroke="#3B7A3C" strokeWidth={6} />
	) : (
		<Emo x={0} y={0} size={46}>{icon}</Emo>
	);

/** 420 x 400. shown[i] = 0..1 for each feature; busy = 0..1 lamp and moving dials. */
export const ModelBox: React.FC<{x: number; y: number; s?: number; o?: number; f?: number; busy?: number; features?: Feature[]; shown?: number[]; label?: string}> = ({x, y, s = 1, o = 1, f = 0, busy = 0, features = [], shown = [], label = 'MODEL'}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s * (1 + Math.sin(f / 4) * 0.008 * busy)} o={o}>
			<rect x={-196} y={-186} width={400} height={384} rx={42} fill="#000" opacity={0.1} />
			<path d="M-210 -60 h-26 v120 h26 Z M210 -60 h26 v120 h-26 Z" fill="#3E2C5C" />
			<rect x={-210} y={-200} width={420} height={390} rx={42} fill={topic.accent} />
			<Txt x={0} y={-154} size={54} fill="white">{label}</Txt>
			<rect x={-182} y={-114} width={364} height={208} rx={24} fill="white" />
			{features.map((ft, i) => {
				const p = shown[i] ?? 1;
				const cx = -92 + (i % 2) * 180;
				const cy = -62 + Math.floor(i / 2) * 104;
				return (
					<g key={i}>
						<rect x={cx - 82} y={cy - 46} width={164} height={92} rx={16} fill={topic.soft} opacity={0.35 + 0.65 * p} />
						<G x={cx} y={cy - 14} s={p}><FeatureIcon icon={ft.icon} /></G>
						<Txt x={cx} y={cy + 29} size={26} o={Math.min(1, p)}>{ft.label}</Txt>
					</g>
				);
			})}
			{[-108, -36, 36, 108].map((dx, i) => (
				<g key={dx} transform={`translate(${dx} 142) rotate(${-40 + i * 34 + busy * Math.sin(f / 9 + i * 1.7) * 60})`}>
					<circle r={27} fill="#F7F2E8" stroke="#3E2C5C" strokeWidth={5} />
					<path d="M0 -4 V-22" stroke={colors.ink} strokeWidth={7} strokeLinecap="round" />
				</g>
			))}
		</G>
	);
};

/** Confidence bars. (x, y) = top left; each row is 150 high. p = 0..1 growth. */
export const ConfBars: React.FC<{x: number; y: number; w?: number; rows: {label: string; pct: number; color?: string}[]; p?: number; size?: number; gap?: number}> = ({x, y, w = 560, rows, p = 1, size = 48, gap = 150}) => {
	const topic = useTopic();
	const best = Math.max(...rows.map((r) => r.pct));
	return (
		<g transform={`translate(${x} ${y})`}>
			{rows.map((r, i) => (
				<g key={r.label} transform={`translate(0 ${i * gap})`}>
					<Txt x={0} y={size * 0.5} size={size} anchor="start">{r.label}</Txt>
					<Txt x={w} y={size * 0.5} size={r.pct === best ? size * 1.35 : size} fill={BLUE} anchor="end">{Math.round(r.pct * p)}%</Txt>
					<rect x={0} y={size * 1.25} width={w} height={46} rx={23} fill="white" stroke={colors.line} strokeWidth={4} />
					{p > 0.01 ? <rect x={4} y={size * 1.25 + 4} width={Math.max(38, (w - 8) * (r.pct / 100) * p)} height={38} rx={19} fill={r.color ?? topic.accent} /> : null}
				</g>
			))}
		</g>
	);
};

/** Curved arrow from a to b that draws itself, then its dashes run. */
export const FlowLine: React.FC<{a: [number, number]; b: [number, number]; p?: number; f?: number; run?: number; color?: string; w?: number}> = ({a, b, p = 1, f = 0, run = 0, color, w = 12}) => {
	const topic = useTopic();
	if (p <= 0.01) return null;
	const c = color ?? topic.accent;
	const at = (t: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t * t * (3 - 2 * t))];
	const pts = Array.from({length: 25}, (_, i) => at((i / 24) * p));
	const end = pts[24];
	const dir = b[0] < a[0] ? -1 : 1;
	return (
		<g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round" strokeWidth={w}>
			<path d={'M' + pts.map((q) => q.join(' ')).join(' L')} strokeDasharray={run ? `${w * 1.6} ${w * 1.8}` : undefined} strokeDashoffset={-f * 2.4 * run} />
			<path d={`M${end[0] - 26 * dir} ${end[1] - 24} L${end[0]} ${end[1]} L${end[0] - 26 * dir} ${end[1] + 24}`} />
		</g>
	);
};

const curve = (a: [number, number], b: [number, number], t: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t * t * (3 - 2 * t))];

/* ------------------------------------------------------------------ */
/* ModelFlow: "examples go in, a guess comes out". 1700 x 640.          */
/* props:                                                              */
/*  classes: [{label, item, color, count}]   2 or 3; item = 'healthy' | */
/*           'sick' | emoji, or items: [..] for a mix; count = "photos" */
/*           counted beside the basket (default 100)                    */
/*  features: [{icon, label}]  up to 4, seen inside the model            */
/*  unit: word after the count (default "photos")                       */
/*  steps[beat]: {mode, at: {...}, ...}; at = fractions 0..1 of the beat */
/*   examples  at.class[k] photos fly in, at.data tag "Data"            */
/*   classes   at.tag all glow, "1 basket = 1 class"; at.class[k] names  */
/*   train     at.go, at.feature[i], at.model tag                       */
/*   guess     item, shade, pct: [per class], at.in, at.out;             */
/*             truth: class index + at.truth → ✗ or ✓; note + at.note    */
/* ------------------------------------------------------------------ */

type FlowClass = {label: string; item?: Item; items?: Item[]; color?: string; count?: number};
type FlowStep = {
	mode: 'examples' | 'classes' | 'train' | 'guess';
	at?: {class?: number[]; data?: number; tag?: number; go?: number; feature?: number[]; model?: number; in?: number; out?: number; truth?: number; note?: number};
	item?: Item;
	shade?: number;
	seed?: number;
	newTag?: string;
	pct?: number[];
	truth?: number;
	truthText?: string;
	note?: string;
};

export const ModelFlow: Visual = ({beat, beatFrame: f, beats, classes = [], features = [], steps = [], unit = 'photos'}) => {
	const topic = useTopic();
	const K = classes as FlowClass[];
	const FT = features as Feature[];
	const st = (steps as FlowStep[])[beat] ?? {mode: 'examples'};
	const at = st.at ?? {};
	const D = beats[beat].dur;
	const T = (p: number) => p * D;
	const n = K.length;
	const by = (k: number) => 640 * ((k + 0.5) / n) + 24;
	const bs = n > 2 ? 0.82 : 1.05;
	const bx = 220;
	const col = (k: number) => K[k].color ?? [colors.good, '#B5651D', '#1F7A8C'][k % 3];
	const itemOf = (k: number, i: number) => (K[k].items ? K[k].items![i % K[k].items!.length] : (K[k].item ?? 'healthy'));

	if (st.mode === 'guess') {
		const pct = st.pct ?? K.map((_, i) => (i ? 10 : 90));
		const tIn = T(at.in ?? 0.08);
		const tOut = T(at.out ?? 0.5);
		const go = ez(f, tIn + 34, tIn + 62);
		const busy = ez(f, tIn + 55, tIn + 66) * (1 - ez(f, tOut, tOut + 14));
		const grow = ez(f, tOut, tOut + 30);
		const best = pct.indexOf(Math.max(...pct));
		const tr = at.truth !== undefined && st.truth !== undefined ? popAt(f, T(at.truth)) : 0;
		const right = st.truth === best;
		const wob = busy * Math.sin(f / 2) * 2;
		return (
			<Stage>
				<PhotoCard x={lerp(-160, 215, popAt(f, tIn))} y={250} s={2.1} item={st.item ?? 'healthy'} shade={st.shade} seed={st.seed ?? 4} r={-3} edge={topic.accent} />
				<Pill x={215} y={488} s={popAt(f, tIn + 14)} size={38} bg={topic.accent}>{st.newTag ?? 'NEW: never seen'}</Pill>
				<FlowLine a={[400, 280]} b={[528, 280]} p={ez(f, tIn + 22, tIn + 36)} f={f} run={go < 1 ? 1 : 0} />
				{go > 0 && go < 1 ? <PhotoCard x={lerp(330, 760, go)} y={270} s={lerp(1, 0.3, go)} o={1 - ez(go, 0.75, 1)} item={st.item ?? 'healthy'} shade={st.shade} seed={st.seed ?? 4} /> : null}
				<ModelBox x={785 + wob} y={280} f={f} busy={busy} features={FT} shown={FT.map((_, i) => 0.75 + 0.35 * Math.max(0, Math.sin((f / 7 - i * 1.4)) * busy) + 0.25 * (1 - busy))} />
				<FlowLine a={[1036, 280]} b={[1130, 280]} p={ez(f, tOut - 14, tOut)} f={f} />
				<G x={0} y={0} o={ez(f, tOut - 8, tOut + 4)}>
					<rect x={1150} y={56} width={540} height={30 + n * 160} rx={30} fill="white" stroke={topic.accent} strokeWidth={5} />
					<ConfBars x={1184} y={94} w={472} rows={K.map((c, i) => ({label: c.label, pct: pct[i], color: col(i)}))} p={grow} />
				</G>
				{tr > 0 ? (
					<>
						<Verdict x={1676} y={66 + best * 150} ok={right} s={tr} r={48} />
						<Pill x={215} y={566} s={tr} size={44} bg="white" ink={col(st.truth!)} border={col(st.truth!)}>{st.truthText ?? `Really: ${K[st.truth!].label}`}</Pill>
					</>
				) : null}
				{st.note ? <Txt x={tr > 0 || st.truth !== undefined ? 1060 : 1060} y={572} size={60} fill={topic.accent} o={ez(f, T(at.note ?? 0.7), T(at.note ?? 0.7) + 14)}>{st.note}</Txt> : null}
			</Stage>
		);
	}

	const FLY = 9;
	const cAt = (k: number) => T(at.class?.[k] ?? 0.2 + (k * 0.5) / n);
	const inBasket = (k: number) => {
		// photos sticking out of a full basket
		const land = (i: number) => (st.mode === 'examples' ? cAt(k) + 24 + i * 7 : -1);
		return Array.from({length: 5}, (_, i) => (f >= land(i + 1) ? <PhotoCard key={i} x={(i - 2) * 46} y={-84 - (i % 2) * 14} s={0.62} r={(i - 2) * 8} item={itemOf(k, i)} seed={i + k * 3} /> : null));
	};
	const arrows = st.mode === 'train' ? ez(f, T(at.go ?? 0.02), T(at.go ?? 0.02) + 22) : 0;
	const model = st.mode === 'train' ? popAt(f, T(at.go ?? 0.02)) : 0;
	const mTag = st.mode === 'train' ? popAt(f, T(at.model ?? 0.8)) : 0;
	const busy = st.mode === 'train' ? ez(f, T(at.go ?? 0.02) + 24, T(at.go ?? 0.02) + 34) * (1 - ez(f, T(at.model ?? 0.8) - 6, T(at.model ?? 0.8) + 8)) : 0;
	const from = (k: number): [number, number] => [bx + 190 * bs, by(k)];
	const to = (k: number): [number, number] => [706, 300 + (k - (n - 1) / 2) * 60];

	return (
		<Stage>
			{K.map((c, k) => {
				const age = f - cAt(k);
				const show = st.mode === 'examples' ? popAt(f, 4 + k * 6) : 1;
				const both = st.mode === 'classes' && at.tag !== undefined && f >= T(at.tag) && f < cAt(0);
				const glow = (st.mode === 'classes' && age > 0) || both ? 0.65 + 0.35 * Math.sin(f / 7) : 0;
				const count = Math.round((c.count ?? 100) * (st.mode === 'examples' ? interpolate(age, [24, 24 + FLY * 8], [0, 1], clamp) : 1));
				return (
					<React.Fragment key={k}>
						<Basket x={bx} y={by(k)} s={bs * show} label={c.label} color={col(k)} glow={glow}>{inBasket(k)}</Basket>
						{st.mode !== 'train' ? (
							<G x={bx + 200} y={by(k) + 6} o={st.mode === 'examples' ? ez(age, 10, 24) : 1}>
								<Txt x={0} y={0} size={76} fill={BLUE} anchor="start">{count}</Txt>
								<Txt x={0} y={58} size={40} fill={colors.muted} anchor="start">{unit as string}</Txt>
							</G>
						) : null}
						{st.mode === 'examples'
							? Array.from({length: FLY}, (_, i) => {
									const t = ez(age, i * 8 - 6, i * 8 + 24);
									if (t >= 1) return null;
									const sx = 760 + (i % 5) * 190;
									const sy = by(k) - 60 + Math.floor(i / 5) * 130;
									const a = ez(age, -26 + i * 2, -12 + i * 2);
									return <PhotoCard key={i} x={lerp(sx, bx, t)} y={lerp(sy, by(k) - 70, t) - Math.sin(t * Math.PI) * 90} s={lerp(0.82, 0.55, t)} r={(i % 3) * 6 - 6 + t * 30} o={a} item={itemOf(k, i)} seed={i + k * 3} />;
								})
							: null}
						{st.mode === 'classes' && age > 0 ? (
							<G x={1010} y={by(k)} s={popAt(f, cAt(k))}>
								<FlowLine a={[-150, 0]} b={[-350, 0]} color={col(k)} />
								<Pill x={150} y={0} size={70} bg={col(k)}>Class: {c.label}</Pill>
							</G>
						) : null}
					</React.Fragment>
				);
			})}
			{st.mode === 'classes' && at.tag !== undefined && f < cAt(0) ? <Pill x={1130} y={330} s={popAt(f, T(at.tag))} size={70}>1 basket = 1 class</Pill> : null}
			{st.mode === 'examples' && f >= T(at.data ?? 0.8) ? (
				<G x={0} y={0}>
					<path d="M660 60 Q710 60 710 120 V270 Q710 320 760 320 Q710 320 710 370 V520 Q710 580 660 580" fill="none" stroke={topic.accent} strokeWidth={12} strokeLinecap="round" opacity={ez(f, T(at.data ?? 0.8), T(at.data ?? 0.8) + 10)} />
					<G x={1190} y={320} s={popAt(f, T(at.data ?? 0.8))}>
						<rect x={-370} y={-120} width={740} height={240} rx={40} fill={topic.accent} />
						<Txt x={0} y={-36} size={92} fill="white">Data</Txt>
						<Txt x={0} y={56} size={52} fill="white">= all the examples</Txt>
					</G>
				</G>
			) : null}
			{st.mode === 'train' ? (
				<>
					{K.map((_, k) => <FlowLine key={k} a={from(k)} b={to(k)} p={arrows} color={col(k)} />)}
					{busy > 0
						? K.map((_, k) =>
								[0, 1, 2].map((i) => {
									const t = ((f * 0.022 + i / 3 + k * 0.17) % 1 + 1) % 1;
									const q = curve(from(k), to(k), t);
									return <PhotoCard key={`${k}${i}`} x={q[0]} y={q[1]} s={0.5} o={busy * Math.sin(t * Math.PI)} item={itemOf(k, i + 2)} seed={i + k * 3} />;
								}),
							)
						: null}
					<ModelBox x={960} y={300} s={model * 1.12} f={f} busy={busy} features={FT} shown={FT.map((_, i) => popAt(f, T(at.feature?.[i] ?? 0.35 + i * 0.1)))} />
					{mTag > 0 ? (
						<>
							<G x={1460} y={300} s={mTag}>
								<rect x={-210} y={-118} width={420} height={236} rx={36} fill="white" stroke={topic.accent} strokeWidth={6} />
								<Txt x={0} y={-56} size={62} fill={topic.accent}>Model</Txt>
								<Txt x={0} y={12} size={44}>= what it</Txt>
								<Txt x={0} y={66} size={44}>learned</Txt>
							</G>
						</>
					) : (
						<Txt x={1470} y={300} size={58} fill={topic.accent} o={busy}>{`Training${'.'.repeat(1 + (Math.floor(f / 10) % 3))}`}</Txt>
					)}
				</>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* RainHook (hook picture, 760 x 460)                                   */
/* ------------------------------------------------------------------ */

const RainHook: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const c = ez(f, 0, cue('says'));
	const rain = ez(f, cue('Often'), cue('Often') + 20);
	const cx = lerp(740, 520, c);
	return (
		<Stage w={760} h={460}>
			<defs>
				<linearGradient id="sky3" x1="0" x2="1" y1="0" y2="0">
					<stop offset="0" stopColor="#CBE3F2" />
					<stop offset="1" stopColor={rain > 0.5 ? '#8194A5' : '#9FB1C0'} />
				</linearGradient>
				<clipPath id="fr3"><rect width={760} height={460} rx={36} /></clipPath>
			</defs>
			<g clipPath="url(#fr3)">
				<rect width={760} height={460} fill="url(#sky3)" />
				<path d="M0 330 Q200 296 420 326 T760 310 V460 H0 Z" fill="#B79A62" />
				{rain > 0
					? Array.from({length: 34}, (_, i) => {
							const y = (random(`d${i}`) * 260 + f * 11) % 260;
							const x = cx - 230 + ((i * 53) % 460);
							return <path key={i} d={`M${x} ${130 + y} l-7 24`} stroke="#3E79A8" strokeWidth={5} strokeLinecap="round" opacity={rain * 0.85} />;
						})
					: null}
				{[[-150, 20, 78], [-60, -20, 100], [60, -10, 108], [160, 26, 76], [0, 36, 90]].map(([dx, dy, r], i) => (
					<ellipse key={i} cx={cx + dx} cy={86 + dy} rx={r * 1.15} ry={r * 0.72} fill={i % 2 ? '#4C5A68' : '#5D6C7B'} />
				))}
				<Emo x={160} y={290} size={210}>👵🏾</Emo>
				{Array.from({length: 7}, (_, i) => {
					const x = 720 - ((f * 1.3 + i * 62) % 460);
					return <Emo key={i} x={x} y={420 + Math.sin(f / 3 + i) * 3} size={40}>🐜</Emo>;
				})}
			</g>
			<G x={290} y={150} s={popAt(f, cue('rain tomorrow'))}>
				<rect x={-150} y={-104} width={330} height={84} rx={28} fill="white" stroke={colors.ink} strokeWidth={5} />
				<path d="M-106 -24 L-72 30 L-52 -24" fill="white" stroke={colors.ink} strokeWidth={5} strokeLinejoin="round" />
				<rect x={-104} y={-32} width={50} height={10} fill="white" />
				<Txt x={15} y={-60} size={42}>Rain tomorrow.</Txt>
			</G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* OneSentence: many examples → find the pattern → guess something new  */
/* ------------------------------------------------------------------ */

const OneSentence: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-03/OneSentence', beat, beats);
	const t = [cue('Many examples'), cue('Find the pattern'), cue('Guess about')];
	const xs = [250, 850, 1450];
	const names = ['Many examples', 'Find the pattern', 'Guess something new'];
	const scan = ((f - t[1]) / 50) % 2;
	const sx = scan < 1 ? scan : 2 - scan;
	return (
		<Stage>
			{xs.map((x, i) => {
				const s = popAt(f, t[i]);
				const on = f >= t[i] && (i === 2 || f < t[i + 1]);
				return (
					<React.Fragment key={i}>
						{i ? <FlowLine a={[xs[i - 1] + 238, 250]} b={[x - 244, 250]} p={ez(f, t[i] - 14, t[i])} w={16} /> : null}
						<G x={x} y={250} s={s}>
							<rect x={-225} y={-215} width={450} height={430} rx={40} fill="white" stroke={topic.accent} strokeWidth={on ? 10 : 5} />
							{i === 0
								? Array.from({length: 12}, (_, k) => <PhotoCard key={k} x={-156 + (k % 4) * 104} y={-132 + Math.floor(k / 4) * 132} s={0.62 * popAt(f, t[0] + 4 + k * 3)} r={(random(`p${k}`) - 0.5) * 14} item={k % 2 ? 'sick' : 'healthy'} seed={k} />)
								: null}
							{i === 1 ? (
								<>
									{[0, 1, 2, 3].map((k) => (
										<g key={k}>
											<PhotoCard x={-100 + (k % 2) * 200} y={-98 + Math.floor(k / 2) * 196} s={0.98} item={k % 2 ? 'sick' : 'healthy'} seed={k + 1} edge={k % 2 ? '#B5651D' : colors.good} />
										</g>
									))}
									<g transform={`translate(${lerp(-110, 110, Math.max(0, sx))} ${Math.sin(f / 13) * 80})`}>
										<path d="M44 44 L92 92" stroke="#5A3A20" strokeWidth={22} strokeLinecap="round" />
										<circle r={62} fill="#CFE8FA" opacity={0.35} />
										<circle r={62} fill="none" stroke={colors.ink} strokeWidth={13} />
									</g>
								</>
							) : null}
							{i === 2 ? (
								<>
									<PhotoCard x={-70} y={36} s={1.7} item="sick" seed={7} r={-4} edge={topic.accent} />
									<G x={122} y={-120} s={popAt(f, t[2] + 26)}>
										<circle r={74} fill={topic.accent} />
										<Txt x={0} y={4} size={104} fill="white">?</Txt>
									</G>
									<Pill x={122} y={140} s={popAt(f, t[2] + 42)} size={48} bg="#B5651D">Sick?</Pill>
								</>
							) : null}
						</G>
						<Txt x={x} y={530} size={50} o={Math.min(1, s)}>{names[i]}</Txt>
					</React.Fragment>
				);
			})}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* PhoneApps: four apps that learned from examples                      */
/* ------------------------------------------------------------------ */

const KeyRows: React.FC<{y: number; w: number; k?: number}> = ({y, w, k = 26}) => (
	<g>
		{['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((row, r) =>
			row.split('').map((c, i) => {
				const cw = w / 10;
				const x = (i - (row.length - 1) / 2) * cw;
				return (
					<g key={c}>
						<rect x={x - cw / 2 + 2} y={y + r * k * 1.75} width={cw - 4} height={k * 1.5} rx={5} fill="white" stroke="#C6CBD2" strokeWidth={2} />
						<Txt x={x} y={y + r * k * 1.75 + k * 0.78} size={k * 0.82} w={600}>{c}</Txt>
					</g>
				);
			}),
		)}
	</g>
);

const PhoneApps: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-03/PhoneApps', beat, beats);
	const names = ['Keyboard', 'Photo gallery', 'Translation', 'Photo search'];
	const t = [cue('phone keyboard'), cue('photo gallery'), cue('Translation apps'), cue('photo search')];
	const learned = cue('learned from');
	const wrong = cue('Each one can');
	const tapped = Math.floor(ez(f, t[0] + 20, t[0] + 40) * 3);
	return (
		<Stage>
			{names.map((name, i) => {
				const p = popAt(f, 2 + i * 6);
				const x = 215 + i * 423;
				const a = f - t[i];
				const on = a >= 0 && f < (t[i + 1] ?? learned);
				return (
					<G key={name} x={lerp(x + 260, x, Math.min(1, p))} y={0} o={Math.min(1, p * 1.5)}>
						<rect x={-158} y={2} width={316} height={466} rx={40} fill="#26302B" stroke={on ? topic.accent : 'none'} strokeWidth={10} />
						<rect x={-143} y={18} width={286} height={434} rx={28} fill={a < 0 ? '#C9CFD6' : '#F6F9FF'} />
						<g opacity={ez(a, 0, 8)}>
						{i === 0 ? (
							<>
								<rect x={-122} y={64} width={244} height={92} rx={22} fill="#D9F2DF" />
								<Txt x={0} y={110} size={34} w={600}>{`See you ${tapped >= 3 ? 'later' : '|'}`}</Txt>
								{['soon', 'later', 'all'].map((w, k) => (
									<g key={w} opacity={ez(a, 10, 20)}>
										<rect x={[-138, -58, 66][k]} y={212} width={[76, 120, 72][k]} height={50} rx={12} fill={k === 1 ? topic.accent : 'white'} stroke={topic.accent} strokeWidth={3} />
										<Txt x={[-100, 2, 102][k]} y={238} size={29} fill={k === 1 ? 'white' : colors.ink}>{w}</Txt>
									</g>
								))}
								<KeyRows y={286} w={274} k={28} />
							</>
						) : null}
						{i === 1
							? [['Faces', '👩🏾', '👨🏿', '👵🏾'], ['Plants', '🌽', '🌻', '🌴']].map((g, r) => (
									<g key={g[0]} transform={`translate(0 ${70 + r * 188})`}>
										<Txt x={-122} y={0} size={34} anchor="start">{g[0]}</Txt>
										{g.slice(1).map((e, k) => {
											// photos start mixed, then slide into their group
											const m = ez(a, 14 + k * 4, 40 + k * 4);
											const tx = -90 + k * 90;
											const my = lerp(r ? -110 : 110, 0, m);
											return (
												<g key={e} transform={`translate(${tx} ${76 + my})`}>
													<rect x={-41} y={-48} width={82} height={96} rx={8} fill={r ? '#DDEFD9' : '#F3E2CF'} stroke="white" strokeWidth={3} />
													<Emo x={0} y={2} size={60}>{e}</Emo>
												</g>
											);
										})}
									</g>
								))
							: null}
						{i === 2 ? (
							<>
								<rect x={-122} y={62} width={244} height={132} rx={18} fill="white" stroke="#C6CBD2" strokeWidth={3} />
								<Txt x={-104} y={90} size={26} fill={colors.muted} anchor="start">English</Txt>
								<Txt x={0} y={142} size={34}>Good morning</Txt>
								<path d="M0 206 V246 M-15 232 L0 248 L15 232" stroke={topic.accent} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
								<rect x={-122} y={264} width={244} height={156} rx={18} fill={topic.soft} stroke={topic.accent} strokeWidth={3} />
								<Txt x={-104} y={292} size={26} fill={colors.muted} anchor="start">Kiswahili</Txt>
								<Txt x={0} y={340} size={36} o={ez(a, 20, 32)}>Habari za</Txt>
								<Txt x={0} y={382} size={36} o={ez(a, 24, 36)}>asubuhi</Txt>
							</>
						) : null}
						{i === 3 ? (
							<>
								<rect x={-122} y={56} width={244} height={230} rx={18} fill="#CBE3F2" />
								<Emo x={0} y={170} size={160}>🌻</Emo>
								<path d="M-96 110 V82 H-68 M68 82 H96 V110 M96 232 V260 H68 M-68 260 H-96 V232" stroke="white" strokeWidth={9} fill="none" strokeLinecap="round" />
								<path d={`M-92 ${170 + Math.sin(f / 8) * 78} H92`} stroke="#F2B705" strokeWidth={6} opacity={ez(a, 6, 12)} />
								<G x={0} y={362} s={popAt(f, t[3] + 14)}>
									<rect x={-122} y={-52} width={244} height={104} rx={18} fill="white" stroke={topic.accent} strokeWidth={4} />
									<Txt x={0} y={2} size={38}>Sunflower</Txt>
								</G>
							</>
						) : null}
						</g>
						<Txt x={0} y={506} size={44} o={ez(a, 0, 8)}>{name}</Txt>
						<Pill x={0} y={580} s={popAt(f, learned + i * 5) * 0.999} size={33} bg={topic.accent}>learned from examples</Pill>
						<G x={136} y={34} s={popAt(f, wrong + i * 5)}>
							<circle r={44} fill={AMBER} stroke="white" strokeWidth={6} />
							<Txt x={0} y={3} size={62} fill="white">?</Txt>
						</G>
					</G>
				);
			})}
		</Stage>
	);
};

/* ---------------- Try and Quiz pictures ---------------- */

const KeyboardTry: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = tryCue(lessonJson, beats[0].dur);
	const text = 'I am going to the';
	const n = Math.floor(interpolate(f, [cue('I am going'), cue('Look at')], [0, text.length], clamp));
	const look = cue('Look at');
	return (
		<Stage w={1000} h={300}>
			<rect x={0} y={4} width={940} height={292} rx={30} fill="#E8EBF0" stroke="#26302B" strokeWidth={9} />
			<rect x={26} y={26} width={888} height={76} rx={20} fill="white" />
			<Txt x={50} y={65} size={46} anchor="start" w={600}>{text.slice(0, n) + (Math.floor(f / 10) % 2 ? '|' : '')}</Txt>
			{['market', 'shop', 'farm'].map((w, i) => (
				<G key={i} x={172 + i * 298} y={152} s={f > look ? popAt(f, look + i * 6) : 0}>
					<rect x={-140} y={-34} width={280} height={68} rx={18} fill={topic.accent} />
					<Txt x={0} y={2} size={48} fill="white">{w}</Txt>
				</G>
			))}
			<g transform="translate(470 0)"><KeyRows y={192} w={880} k={19} /></g>
		</Stage>
	);
};

const QuizFlow: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const ans = quizAnswerAt(lessonJson, beats[0].dur);
	const on = f >= ans;
	const names = ['Data', 'Class', 'Model', 'Guess'];
	const xs = [230, 650, 1070, 1470];
	return (
		<Stage w={1700} h={240}>
			{xs.map((x, i) => (
				<React.Fragment key={i}>
					{i ? <FlowLine a={[xs[i - 1] + (i === 1 ? 186 : 150), 90]} b={[x - 140, 90]} w={10} p={ez(f, 16 + i * 8, 28 + i * 8)} /> : null}
					<G x={x} y={90} s={popAt(f, 12 + i * 8)} o={on && i ? 0.55 : 1}>
						{on && i === 0 ? <rect x={-170} y={-92} width={340} height={184} rx={30} fill={GREEN_SOFT} stroke={colors.good} strokeWidth={7} /> : null}
						{i === 0 ? [0, 1, 2, 3].map((k) => <PhotoCard key={k} x={-102 + k * 68} y={0} s={0.72} r={k * 6 - 9} item={k % 2 ? 'sick' : 'healthy'} seed={k} />) : null}
						{i === 1 ? <Basket x={0} y={6} s={0.74} label="Sick" color="#B5651D"><PhotoCard x={-40} y={-84} s={0.6} item="sick" seed={3} /><PhotoCard x={44} y={-84} s={0.6} item="sick" seed={5} /></Basket> : null}
						{i === 2 ? <ModelBox x={0} y={0} s={0.42} f={f} features={[]} /> : null}
						{i === 3 ? <Pill x={0} y={0} size={48} bg="white" ink={BLUE} border={topic.accent}>Sick 92%</Pill> : null}
					</G>
					<G x={x} y={218} s={popAt(f, ans + i * 6)}><Txt x={0} y={0} size={44} fill={i ? colors.muted : colors.good}>{names[i]}</Txt></G>
				</React.Fragment>
			))}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {ModelFlow, RainHook, OneSentence, PhoneApps, KeyboardTry, QuizFlow};
