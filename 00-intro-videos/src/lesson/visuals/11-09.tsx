import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/11-09.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, RUNNERS, RunnerIcon, StepCounter, linear, tween} from './11-01';
import {Badge} from './11-05';
import {Mark} from './1-13';
import {ShellPanel} from './2-13';
import {DbTable, DbWindow, HOT, SqlPanel, SqlText, Strings, dbGeom, hookCue, quizRevealAt, timeline, typeSql, type Row} from './4-01';

/*
 * Lesson 11.9 "Database indexes". Pieces to reuse (import from './11-09'):
 *   OpenBook       an open book; left/right page content, a leaf that turns (flip 0..1), pages read
 *   INDEX_WORDS    15 sorted index entries; "maize stalk borer" is found in 3 binary-search looks
 *   RowStrip       many thin rows: read one by one (scan) or jumped to (search)
 *   IndexedTable   contributions table with a sorted member_no strip and strings to the rows
 */

const W = 1700;
const H = 640;
const PURPLE = RUNNERS.log.color;
const PLAN_SCAN = 'SCAN contributions';
const PLAN_SEARCH = 'SEARCH contributions USING INDEX idx_contrib_member (member_no=?)';

/* ------------------------------ the book ------------------------------ */

const TextLines: React.FC<{seed: number; n?: number; w: number}> = ({seed, n = 9, w}) => (
	<svg width={w} height={n * 40} style={{display: 'block'}}>
		{Array.from({length: n}).map((_, i) => (
			<rect key={i} x={0} y={i * 40 + 8} width={w * (i % 4 === 3 ? 0.55 : 0.86 + (((seed * 7 + i * 5) % 9) / 9) * 0.14)} height={12} rx={6} fill="#D8CBB0" />
		))}
	</svg>
);

export const OpenBook: React.FC<{w: number; h: number; left: React.ReactNode; right: React.ReactNode; /** 0..1 a leaf turning from right to left */ flip?: number; /** share of the pages lying on the left */ read?: number; style?: React.CSSProperties}> = ({w, h, left, right, flip = 0, read = 0.5, style}) => {
	const cover = 18;
	const pw = w / 2 - cover;
	const stack = (side: 'l' | 'r', share: number) =>
		Array.from({length: 1 + Math.round(share * 7)}).map((_, i) => (
			<div key={i} style={{position: 'absolute', top: cover + i * 2, bottom: cover - 4 - i * 2, width: pw, [side === 'l' ? 'left' : 'right']: cover - 3 - i * 2.2, background: '#FBF3DC', border: '2px solid #D9CBA6', borderRadius: 10}} />
		)).reverse();
	const page = (side: 'l' | 'r', node: React.ReactNode, extra?: React.CSSProperties) => (
		<div style={{position: 'absolute', top: cover, bottom: cover, width: pw, [side === 'l' ? 'left' : 'right']: cover, boxSizing: 'border-box', background: side === 'l' ? 'linear-gradient(90deg,#FFFBEF 82%,#EBDDBB)' : 'linear-gradient(270deg,#FFFBEF 82%,#EBDDBB)', borderRadius: side === 'l' ? '12px 0 0 12px' : '0 12px 12px 0', padding: '26px 34px', overflow: 'hidden', ...extra}}>{node}</div>
	);
	const c = Math.cos(flip * Math.PI);
	return (
		<div style={{position: 'relative', width: w, height: h, ...style}}>
			<div style={{position: 'absolute', inset: 0, background: '#6B3517', borderRadius: 22}} />
			{stack('l', read)}
			{stack('r', 1 - read)}
			{page('l', left)}
			{page('r', right)}
			{flip > 0.01 && flip < 0.99 ? (
				<div style={{position: 'absolute', top: cover - 4, bottom: cover - 4, left: c > 0 ? w / 2 : w / 2 - pw * -c, width: pw * Math.abs(c), background: c > 0 ? 'linear-gradient(90deg,#E8D9B3,#FFFBEF)' : 'linear-gradient(270deg,#E8D9B3,#FFFBEF)', border: '2px solid #D9CBA6', borderRadius: 10, boxSizing: 'border-box'}} />
			) : null}
		</div>
	);
};

const PageNo: React.FC<{n: number; side: 'l' | 'r'; hot?: boolean}> = ({n, side, hot}) => (
	<div style={{position: 'absolute', bottom: 16, [side === 'l' ? 'left' : 'right']: 34, fontSize: 46, fontWeight: 800, color: BLUE, background: hot ? HOT : undefined, borderRadius: 12, padding: '0 12px'}}>{n}</div>
);
const PlainPage: React.FC<{n: number; side: 'l' | 'r'}> = ({n, side}) => (
	<>
		<div style={{width: 250, height: 20, borderRadius: 10, background: '#B99B6B', marginBottom: 16}} />
		<TextLines seed={n} w={430} n={10} />
		<PageNo n={n} side={side} />
	</>
);
const BorerPage: React.FC<{hot?: boolean}> = ({hot}) => (
	<>
		<div style={{fontSize: 42, fontWeight: 800, color: colors.good, whiteSpace: 'nowrap'}}>Maize stalk borer</div>
		<div style={{display: 'flex', gap: 14, alignItems: 'center', margin: '10px 0'}}><span style={{fontSize: 150, lineHeight: 1.1}}>🌽</span><span style={{fontSize: 96, transform: 'rotate(-20deg)'}}>🐛</span></div>
		<TextLines seed={4} w={430} n={5} />
		<PageNo n={212} side="l" hot={hot} />
	</>
);

export const INDEX_WORDS: [string, number][] = [
	['Aphids', 88], ['Beans', 131], ['Cassava', 164], ['Compost', 41], ['Drip lines', 57], ['Fertiliser', 35], ['Goats', 302], ['Groundnuts', 149],
	['Maize seed', 205], ['Maize stalk borer', 212], ['Mangoes', 246], ['Okra', 187], ['Soil tests', 22], ['Termites', 97], ['Weeding', 66],
];
const LOOKS = [7, 11, 9]; // binary search for entry 9 in 0..14

const IndexPage: React.FC<{from: number; to: number; look: number; found: boolean; dim: (i: number) => boolean; title?: string}> = ({from, to, look, found, dim, title}) => (
	<>
		<div style={{fontSize: 40, fontWeight: 800, height: 54, color: '#6B3517'}}>{title}</div>
		{INDEX_WORDS.slice(from, to).map(([t, p], k) => {
			const i = from + k;
			const hot = i === look;
			return (
				<div key={t} style={{display: 'flex', alignItems: 'center', height: 54, margin: '0 -14px', padding: '0 14px', borderRadius: 12, fontSize: 37, fontWeight: hot ? 800 : 600, background: hot ? (found ? '#CFEBDA' : HOT) : undefined, opacity: dim(i) ? 0.3 : 1, whiteSpace: 'nowrap'}}>
					<span>{t}</span>
					<span style={{flex: 1, borderBottom: '4px dotted #C9B68F', margin: '14px 10px 0'}} />
					<span style={{color: BLUE, fontWeight: 800}}>{p}</span>
				</div>
			);
		})}
	</>
);

const FarmBookHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = hookCue(lesson)(beats);
	const q = c('maize stalk');
	const a = c('page one');
	const b = c('turn to the back');
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<svg width={760} height={460} viewBox="0 0 760 460" style={{position: 'absolute', transform: `scale(${pop(f, fps, 4)})`}}>
				<path d="M150 400 L150 90 Q150 50 190 50 L560 50 L560 350 L190 350 Q150 352 150 400 Q150 440 190 440 L570 440 L570 350" fill="#6B3517" />
				<path d="M192 356 H560 V432 H192 Q166 428 166 396 Q166 360 192 356 Z" fill="#FBF3DC" />
				{[368, 380, 392, 404, 416].map((y) => <path key={y} d={`M178 ${y} H560`} stroke="#D9CBA6" strokeWidth={3} />)}
				<path d="M150 90 Q150 50 190 50 H572 V350 H190 Q150 354 150 400 Z" fill="#2E7D4F" />
				<path d="M196 50 V350" stroke="#1F5C39" strokeWidth={8} />
				<rect x={236} y={90} width={290} height={84} rx={12} fill="#FBF3DC" />
				<text x={381} y={146} textAnchor="middle" fontSize={48} fontWeight={800} fill="#1F5C39">FARMING</text>
			</svg>
			<div style={{position: 'absolute', left: 310, top: 190, fontSize: 130, lineHeight: 1.1}}>🌽</div>
			<div style={{position: 'absolute', left: 200, top: 366, width: 350, textAlign: 'center', fontSize: 46, fontWeight: 800, color: BLUE, opacity: appear(f, c('four hundred')) }}><span style={{background: '#FBF3DC', padding: '0 14px'}}>400 pages</span></div>
			<div style={{position: 'absolute', left: 590, top: 10, fontSize: 90, transform: `scale(${pop(f, fps, q)})`}}>🐛</div>
			<div style={{position: 'absolute', left: 590, top: 120, fontSize: 200, fontWeight: 800, lineHeight: 1, color: colors.bad, transform: `scale(${pop(f, fps, q + 6)}) rotate(${Math.sin(f / 12) * 8}deg)`}}>?</div>
			{[{t: 'front?', at: a, x: 0, y: 150}, {t: 'back?', at: b, x: 590, y: 350}].map((o) => (
				<div key={o.t} style={{position: 'absolute', left: o.x, top: o.y, fontSize: 44, fontWeight: 800, background: 'white', border: `5px solid ${BLUE}`, borderRadius: 18, padding: '4px 16px', transform: `scale(${pop(f, fps, o.at)})`}}>{o.t}</div>
			))}
		</div>
	);
};

const BookIndex: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at, start} = timeline(lesson, '11-09/BookIndex')(p);
	const s0 = at(0, 'Start at page one');
	const s1 = at(0, 'Up to four', false);
	const second = p.beat === 1;
	const t1 = start(1);
	const BW = 1160;
	const BH = 620;
	const side = BW + 50;
	if (!second) {
		// slow first pages, then faster; stops at page 212
		const u = linear(F, s0, s1);
		const pages = 1 + 211 * Math.pow(u, 1.8);
		const spread = Math.floor(pages / 2) * 2; // even page on the left
		const read = Math.min(212, Math.floor(pages));
		const found = u >= 1;
		const moving = u > 0 && !found;
		const flip = !moving ? 0 : u < 0.3 ? (pages % 2) / 2 : (F % 6) / 6;
		return (
			<div style={{position: 'relative', width: W, height: H}}>
				<OpenBook
					w={BW} h={BH} read={read / 400} flip={flip}
					left={found ? <BorerPage hot /> : spread < 2 ? <div style={{fontSize: 60, fontWeight: 800, color: '#6B3517', textAlign: 'center', marginTop: 160}}>FARMING<br />400 pages</div> : <PlainPage n={spread} side="l" />}
					right={<PlainPage n={found ? 213 : spread + 1} side="r" />}
				/>
				{found ? <Mark x={470} y={330} ok s={pop(F, fps, s1)} size={110} /> : null}
				<StepCounter value={F < s0 ? 0 : read} label="pages read" width={W - side} height={230} tick={moving && F % 4 < 2 ? 1 : 0} style={{position: 'absolute', left: side, top: 0}} />
				<div style={{position: 'absolute', left: side, width: W - side, top: 262, textAlign: 'center', fontSize: 46, fontWeight: 800, color: colors.bad, transform: `scale(${pop(F, fps, s1 + 10)})`}}>worst case: 400</div>
				<div style={{position: 'absolute', left: side, width: W - side, top: 350, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
					<Badge text="SCAN" p={pop(F, fps, at(0, 'That is a scan'))} color={colors.bad} size={64} />
					<div style={{display: 'flex', alignItems: 'center', gap: 16, transform: `scale(${pop(F, fps, at(0, 'Big O'))})`, fontSize: 76, fontWeight: 800, color: RUNNERS.n.color}}><RunnerIcon k="n" size={100} frame={F} />O(n)</div>
				</div>
			</div>
		);
	}
	const f = F - t1;
	const open = tween(f, 4, at(1, 'Turn to the index') - t1 + 26);
	const looksAt = [at(1, 'so you find'), at(1, 'in a few looks'), at(1, 'like binary')];
	const k = looksAt.filter((x) => F >= x).length;
	const say = at(1, 'It says page');
	const jump = at(1, 'Jump straight');
	const look = k ? LOOKS[k - 1] : -1;
	const found = k === 3;
	const lo = k >= 2 ? (k >= 2 ? 8 : 0) : 0;
	const hi = k >= 3 ? 10 : 14;
	const dim = (i: number) => k > 1 && (i < lo || i > hi);
	const jp = tween(F, jump, jump + 22);
	const back = jp >= 0.5;
	const rows = 54;
	const fy = 18 + 26 + 54 + (look < 8 ? look : look - 8) * rows + rows / 2;
	const fx = look < 8 ? 350 : 936;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<OpenBook
				w={BW} h={BH} read={back ? 212 / 400 : 0.45 + 0.5 * open} flip={jp > 0 && jp < 1 ? 1 - jp : open < 1 ? (f % 7) / 7 : 0}
				left={back ? <BorerPage hot /> : open < 0.75 ? <PlainPage n={212 + Math.floor(open * 90) * 2} side="l" /> : <IndexPage title="INDEX  A → Z" from={0} to={8} look={look} found={found} dim={dim} />}
				right={back ? <PlainPage n={213} side="r" /> : open < 0.75 ? <PlainPage n={213 + Math.floor(open * 90) * 2} side="r" /> : <IndexPage from={8} to={15} look={look} found={found} dim={dim} />}
			/>
			{look >= 0 && !back ? <div style={{position: 'absolute', left: fx - 26, top: fy - 6, fontSize: 84, lineHeight: 1, zIndex: 5, transform: `scale(${pop(F, fps, looksAt[k - 1])})`}}>👆🏾</div> : null}
			{back ? <Mark x={470} y={330} ok s={pop(F, fps, jump + 18)} size={110} /> : null}
			<StepCounter value={k} label="looks in the index" width={W - side} height={230} tick={k && F - looksAt[k - 1] < 6 ? 1 : 0} style={{position: 'absolute', left: side, top: 0}} />
			<div style={{position: 'absolute', left: side, width: W - side, top: 268, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
				<div style={{fontSize: 60, fontWeight: 800, whiteSpace: 'nowrap', transform: `scale(${pop(F, fps, say + 8)})`}}>→ page <span style={{color: BLUE}}>212</span></div>
				<Badge text="SEARCH" p={pop(F, fps, jump)} color={colors.good} size={64} />
				<div style={{display: 'flex', alignItems: 'center', gap: 14, transform: `scale(${pop(F, fps, at(1, 'like binary') + 8)})`, fontSize: 60, fontWeight: 800, color: PURPLE}}><RunnerIcon k="log" size={90} frame={F} />O(log n)</div>
			</div>
		</div>
	);
};

/* ------------------------ the database index ------------------------- */

/** The first 8 rows that index_demo.py really makes (seed 11). */
export const BIG_ROWS: Row[] = ([
	['M29648', '2026-09-28', 500, 'mobile money'], ['M33282', '2026-10-07', 200, 'mobile money'], ['M41280', '2026-10-26', 200, 'cash'], ['M29268', '2026-05-05', 100, 'cash'],
	['M39023', '2026-07-15', 1000, 'cash'], ['M40838', '2026-01-27', 1000, 'cash'], ['M03903', '2026-01-07', 200, 'cash'], ['M30405', '2026-06-15', 1000, 'cash'],
] as [string, string, number, string][]).map(([member_no, paid_on, amount, method], i) => ({contribution_id: i + 1, member_no, paid_on, amount, method}));
const ORDER = BIG_ROWS.map((_, i) => i).sort((a, b) => (String(BIG_ROWS[a].member_no) < String(BIG_ROWS[b].member_no) ? -1 : 1));

const STRIP_X = 20;
const TG = dbGeom({x: 560, y: 0, name: 'contributions', nameH: 48, headH: 50, rowH: 47, fs: 33, cols: [
	{k: 'contribution_id', w: 290, align: 'r'}, {k: 'member_no', w: 200}, {k: 'paid_on', w: 220}, {k: 'amount', w: 150}, {k: 'method', w: 260},
]});
const SG = dbGeom({x: STRIP_X, y: 0, name: 'index', nameH: 48, headH: 50, rowH: 47, fs: 33, cols: [{k: 'member_no', w: 210}, {k: 'row', w: 110}]});

/** build 0..1: strip entries fly out of the table and sort; ties 0..1: strings; pick: entry of the strip in use. */
export const IndexedTable: React.FC<{f: number; build: (i: number) => number; ties: (i: number) => number; strip: number; pick?: number; pickP?: number; colHot?: Record<string, number>; tableRow?: (i: number) => {hot?: number; tint?: string} | undefined; scan?: number}> = ({build, ties, strip, pick, pickP = 0, colHot, tableRow, scan}) => (
	<>
		<DbTable g={TG} rows={BIG_ROWS} colHot={colHot} scan={scan} scanColor={colors.bad} row={(i) => tableRow?.(i) ?? (pick !== undefined && ORDER[pick] === i ? {hot: pickP, tint: '#BFE6CD'} : undefined)} />
		{strip > 0 ? <DbTable g={SG} rows={[]} slots={8} o={strip} /> : null}
		{ORDER.map((r, s) => {
			const b = build(s);
			if (b <= 0) return null;
			const from = TG.cell(r, 'member_no');
			const to = SG.cell(s, 'member_no');
			return (
				<div key={r} style={{position: 'absolute', left: interpolate(b, [0, 1], [from.x, to.x]), top: interpolate(b, [0, 1], [from.y, to.y]), width: 210, height: 45, lineHeight: '45px', paddingLeft: 11, boxSizing: 'border-box', fontSize: 33, fontWeight: 700, color: '#7A4A1E', zIndex: b < 1 ? 20 : 3, background: b < 1 ? HOT : pick === s ? `rgba(191,230,205,${pickP})` : undefined, borderRadius: 8}}>
					{String(BIG_ROWS[r].member_no)}
					<span style={{position: 'absolute', left: 210, width: 110, textAlign: 'center', color: BLUE, opacity: b >= 1 ? 1 : 0}}>{r + 1}</span>
				</div>
			);
		})}
		<Strings lines={ORDER.map((r, s) => ({from: [SG.x + SG.w + 6, SG.row(s).cy] as [number, number], to: [TG.x - 8, TG.row(r).cy] as [number, number], p: ties(s), sag: 0, w: pick === s ? 10 : 5, color: pick === s ? colors.good : '#B98A6A', o: pick !== undefined && pick !== s ? 1 - 0.65 * pickP : 1}))} />
	</>
);

const CREATE = 'CREATE INDEX idx_contrib_member ON contributions(member_no);';
const ASK = "SELECT SUM(amount) FROM contributions WHERE member_no = 'M39023';";
const IndexStrip: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '11-09/IndexStrip')(p);
	const extra = at(0, 'An extra');
	const ptr = at(0, 'pointing to');
	const make = at(0, 'We make it');
	const use = at(0, 'After that');
	const same = at(0, "We don't change");
	const pick = 5; // M39023 → row 5
	const shown = typeSql(F, [CREATE, ASK], [[make, make + 50], [use - 6, use + 34]]);
	const search = tween(F, use + 36, use + 56);
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<IndexedTable
				f={F} strip={on(extra)} build={(s) => tween(F, extra + 8 + s * 5, extra + 30 + s * 5)} ties={(s) => tween(F, ptr + s * 4, ptr + 16 + s * 4)}
				pick={F > use + 36 ? pick : undefined} pickP={search} colHot={{member_no: F < extra ? on(at(0, 'A database')) * 0.7 : on(extra) * 0.7 * (1 - on(use))}}
			/>
			<div style={{position: 'absolute', right: 30, top: 0, fontSize: 38, fontWeight: 800, color: colors.muted}}>first 8 of <span style={{color: BLUE}}>500,000</span> rows</div>
			<SqlPanel x={6} y={496} w={1688} h={136} fs={36} lines={[CREATE, ASK]} shown={shown} f={F > make && F < use + 34 ? F : undefined} o={on(make - 12)} marks={[{line: 1, text: ASK, p: on(same) * 0.9}]} />
			<div style={{position: 'absolute', right: 26, top: 530, zIndex: 30, background: colors.good, color: 'white', fontSize: 36, fontWeight: 800, borderRadius: 16, padding: '6px 20px', transform: `scale(${pop(F, fps, same + 8)})`}}>unchanged ✓</div>
		</div>
	);
};

/* ---------------------------- the plan ------------------------------- */

export const RowStrip: React.FC<{w: number; h: number; /** 0..1 rows read by a scan */ scan?: number; /** 0..1 jump to one row */ jump?: number; n?: number}> = ({w, h, scan = 0, jump = 0, n = 100}) => {
	const c = w / n;
	const hits = [21, 62, 84]; // one member has a few payments, spread over the table
	return (
		<svg width={w} height={h} style={{overflow: 'visible', display: 'block'}}>
			{Array.from({length: n}).map((_, i) => (
				<rect key={i} x={i * c + 1} y={0} width={c - 2.5} height={h} rx={2} fill={jump > 0.9 && hits.includes(i) ? colors.good : scan > 0 && i < scan * n ? '#D9806F' : '#DDD2BC'} />
			))}
			{scan > 0 && scan < 1 ? <rect x={scan * w - 7} y={-8} width={14} height={h + 16} rx={6} fill="none" stroke={colors.bad} strokeWidth={6} /> : null}
			{jump > 0 ? hits.map((hit) => {
				const x = (hit + 0.5) * c;
				return (
					<g key={hit}>
						<path d={`M 10 -8 Q ${x / 2} -62 ${x} -10`} fill="none" stroke={colors.good} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - jump} />
						{jump >= 1 ? <path d={`M ${x - 15} -24 L ${x + 3} -2 L ${x + 11} -30 Z`} fill={colors.good} /> : null}
					</g>
				);
			}) : null}
		</svg>
	);
};

const PLAN_SQL = ['EXPLAIN QUERY PLAN', 'SELECT SUM(amount) FROM contributions', "WHERE member_no = 'M00001';"];
const PlanWindow: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '11-09/PlanWindow')(p);
	const before = at(0, 'Before the index');
	const scan = at(0, 'scan contributions');
	const readAll = at(0, 'read every row');
	const after = at(0, 'After the index');
	const search = at(0, 'search contributions');
	const jump = at(0, 'Jump straight');
	const isAfter = F >= after;
	const shown = typeSql(F, PLAN_SQL, [[4, 22], [14, 40], [30, 52]]);
	const plan = F >= search ? PLAN_SEARCH : F >= scan && !isAfter ? PLAN_SCAN : '';
	const good = F >= search;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<DbWindow w={W} h={H} file="coop_big.db" tab="Execute SQL">
				<SqlPanel w={1130} h={196} x={0} y={0} bare fs={40} lines={PLAN_SQL} shown={shown} f={F < 60 ? F : undefined} marks={[{line: 0, text: PLAN_SQL[0], p: on(8)}]} />
				<div style={{position: 'absolute', left: 1160, top: 26, width: 500, textAlign: 'center', transform: `scale(${pop(F, fps, isAfter ? after : before)})`}}>
					<div style={{fontSize: 50, fontWeight: 800, color: 'white', background: isAfter ? colors.good : colors.bad, borderRadius: 18, padding: '8px 0'}}>{isAfter ? 'AFTER the index' : 'BEFORE the index'}</div>
					<div style={{fontSize: 36, fontWeight: 700, color: colors.muted, marginTop: 10}}>same question</div>
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 196, height: 52, background: '#E6E4DE', borderTop: '2px solid #CFCBC3', fontSize: 34, fontWeight: 700, lineHeight: '50px', paddingLeft: 24}}>detail</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 248, height: 78, borderBottom: '2px solid #CFCBC3', background: plan ? (good ? '#DDF1E5' : '#FBE3DF') : 'white', fontFamily: mono, fontSize: 44, fontWeight: 700, lineHeight: '76px', paddingLeft: 24, whiteSpace: 'pre', color: good ? colors.good : colors.bad, opacity: plan ? appear(F, good ? search : scan, 8) : 1}}>{plan}</div>
				<div style={{position: 'absolute', left: 24, top: 380}}><RowStrip w={1340} h={58} scan={isAfter ? 0 : linear(F, readAll, after - 14)} jump={isAfter ? tween(F, jump, jump + 18) : 0} /></div>
				<div style={{position: 'absolute', left: 1392, top: 366, fontSize: 40, fontWeight: 800, lineHeight: 1.1, color: isAfter ? colors.good : colors.bad, opacity: isAfter ? on(jump) : on(readAll)}}>{isAfter ? <>straight to<br />the rows</> : <>500,000<br />rows read</>}</div>
			</DbWindow>
		</div>
	);
};

/* ---------------------------- the times ------------------------------ */

const IndexTimes: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at} = timeline(lesson, '11-09/IndexTimes')(p);
	const run = 8;
	const t1 = at(0, 'about two and a half seconds');
	const t2 = at(0, 'about two and a half thousandths');
	const fast = at(0, 'Hundreds');
	const same = at(0, 'the same answers');
	const b = at(0, 'before the index');
	const a = at(0, 'After:');
	const PW = 1180;
	const s = (x: number) => appear(F, x, 6);
	const x = PW + 40;
	const card = (top: number, bad: boolean, start: number, end: number, time: string) => (
		<div style={{position: 'absolute', left: x, top, width: W - x, height: 210, boxSizing: 'border-box', background: 'white', borderRadius: 28, border: `5px solid ${F >= end ? (bad ? colors.bad : colors.good) : colors.line}`, padding: '16px 26px', opacity: 0.35 + 0.65 * appear(F, start)}}>
			<div style={{fontSize: 40, fontWeight: 800}}>{bad ? 'Before' : 'After'}</div>
			<div style={{height: 40, borderRadius: bad ? 20 : 0, background: '#EFE8DA', overflow: 'hidden', margin: '8px 0'}}><div style={{height: '100%', width: bad ? `${100 * linear(F, start, end)}%` : F >= end ? 3 : 0, background: bad ? colors.bad : colors.good}} /></div>
			<div style={{fontSize: 68, lineHeight: 1.1, fontWeight: 800, color: bad ? colors.bad : colors.good, transform: `scale(${pop(F, fps, end)})`, transformOrigin: '0 50%'}}>{time}</div>
		</div>
	);
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<ShellPanel width={PW} height={H} size={38} title="Terminal" rows={[
				{t: '$ ', input: 'python index_demo.py', typed: linear(F, run, run + 30)},
				{t: 'Rows in contributions: 500000', show: s(at(0, 'half a million'))},
				{t: 'BEFORE the index', kind: 'err', show: s(b)},
				{t: '   plan: SCAN contributions', show: s(b + 4)},
				{t: '   100 member totals took 2.41 s', kind: 'err', show: s(t1)},
				{t: 'AFTER the index', kind: 'good', show: s(a)},
				{t: '   plan: SEARCH contributions USING INDEX idx_contrib_member (member_no=?)', show: s(a + 4)},
				{t: '   100 member totals took 0.0025 s', kind: 'good', show: s(t2)},
			]} />
			{card(0, true, b, t1, '2.41 s')}
			{card(230, false, a, t2, '0.0025 s')}
			<div style={{position: 'absolute', left: x, width: W - x, top: 458, textAlign: 'center', fontSize: 46, lineHeight: 1.25, fontWeight: 800}}>
				<div style={{color: BLUE, transform: `scale(${pop(F, fps, fast)})`}}>⚡ hundreds of times faster</div>
				<div style={{color: colors.good, transform: `scale(${pop(F, fps, same)})`}}>✓ same answers</div>
			</div>
		</div>
	);
};

/* ---------------------------- the price ------------------------------ */

const IndexPrice: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '11-09/IndexPrice')(p);
	const pages = tween(F, at(0, 'extra pages'), at(0, 'extra pages') + 30);
	const mb = tween(F, at(0, 'grew by'), at(0, 'grew by') + 40);
	const row = at(0, 'every new row');
	const upd = at(0, 'update the index');
	const cols = at(0, 'So we index');
	const mem = at(0, 'like member');
	const not = at(0, 'Not every');
	const size = 19 + 7.6 * mb;
	const bw = 700;
	const y0 = 64;
	const extra = 92 * pages;
	const fly = (a: number) => tween(F, a, a + 18);
	const panel: React.CSSProperties = {position: 'absolute', background: 'white', borderRadius: 28, border: `5px solid ${colors.line}`, boxSizing: 'border-box'};
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			{/* the closed book, lying flat, seen from the side */}
			<div style={{...panel, left: 0, top: 0, width: 800, height: 390}}>
				<svg width={790} height={380} viewBox="0 0 790 380">
					<g transform={`translate(0 ${-extra * 0.5})`}>
						<rect x={70} y={y0 + 40} width={460} height={24} rx={8} fill="#2E7D4F" />
						<rect x={84} y={y0 + 64} width={440} height={140} fill="#FBF3DC" />
						{Array.from({length: 11}).map((_, i) => <path key={i} d={`M84 ${y0 + 76 + i * 12} H524`} stroke="#D9CBA6" strokeWidth={3} />)}
						{extra > 1 ? <rect x={84} y={y0 + 204} width={440} height={extra} fill={HOT} stroke="#C98A00" strokeWidth={3} /> : null}
						{Array.from({length: Math.floor(extra / 12)}).map((_, i) => <path key={i} d={`M84 ${y0 + 216 + i * 12} H524`} stroke="#D9A92A" strokeWidth={3} />)}
						<rect x={70} y={y0 + 204 + extra} width={460} height={24} rx={8} fill="#2E7D4F" />
						<rect x={52} y={y0 + 40} width={34} height={188 + extra} rx={14} fill="#1F5C39" />
						<text x={550} y={y0 + 146} fontSize={42} fontWeight={800} fill={colors.ink}>rows</text>
						<text x={550} y={y0 + 214 + extra / 2} fontSize={42} fontWeight={800} fill="#A86A00" opacity={pages}>index</text>
					</g>
				</svg>
			</div>
			<div style={{...panel, left: 0, top: 412, width: 800, height: 222, padding: '16px 34px'}}>
				<div style={{display: 'flex', justifyContent: 'space-between', fontSize: 44, fontWeight: 800}}><span>coop_big.db</span><span style={{color: BLUE}}>about {size.toFixed(1).replace('.0', '')} MB</span></div>
				<div style={{position: 'relative', height: 62, marginTop: 12, width: bw, borderRadius: 14, background: '#EFE8DA', overflow: 'hidden'}}>
					<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: (19 / 28) * bw, background: '#2E7D4F'}} />
					<div style={{position: 'absolute', left: (19 / 28) * bw, top: 0, bottom: 0, width: ((7.6 * mb) / 28) * bw, background: '#E0A100'}} />
				</div>
				<div style={{fontSize: 40, fontWeight: 800, color: '#A86A00', marginTop: 8, textAlign: 'right', opacity: on(at(0, 'grew by') + 34)}}>+ about 7.5 MB</div>
			</div>
			{/* every new row: two writes */}
			<div style={{...panel, left: 830, top: 0, width: 870, height: 390}}>
				<div style={{position: 'absolute', left: 30, top: 18, fontSize: 44, fontWeight: 800}}>One new row, two jobs</div>
				{[{t: 'table', x: 40, w: 440, a: row + 12, c: '#2E7D4F'}, {t: 'index', x: 560, w: 260, a: upd, c: '#E0A100'}].map((b) => (
					<div key={b.t} style={{position: 'absolute', left: b.x, top: 180, width: b.w, height: 180, borderRadius: 18, border: `6px solid ${b.c}`, boxSizing: 'border-box', background: '#FFFDF6'}}>
						<div style={{fontSize: 38, fontWeight: 800, padding: '2px 18px', background: b.c, color: 'white'}}>{b.t}</div>
						{[0, 1].map((i) => <div key={i} style={{height: 12, borderRadius: 6, background: '#D8CBB0', margin: '14px 18px 0'}} />)}
						<div style={{fontSize: 36, fontWeight: 800, color: '#7A4A1E', margin: '4px 12px', padding: '0 6px', borderRadius: 8, background: HOT, opacity: fly(b.a) >= 1 ? 1 : 0, whiteSpace: 'nowrap', lineHeight: '46px'}}>{b.t === 'table' ? 'M00007 · 500 · cash' : 'M00007'}</div>
						<Mark x={b.w - 16} y={10} ok s={pop(F, fps, b.a + 18)} size={64} />
					</div>
				))}
				{[{x: 46, y: 312, a: row + 12, t: 'M00007 · 500 · cash'}, {x: 566, y: 312, a: upd, t: 'M00007'}].map((b) => {
					const q = fly(b.a);
					return F >= row && q < 1 && (b.x < 100 || F >= upd - 4) ? <div key={b.x} style={{position: 'absolute', left: interpolate(q, [0, 1], [b.x < 100 ? 260 : 46, b.x + 6]), top: interpolate(q, [0, 1], [b.x < 100 ? 96 : 312, b.y]), fontSize: 36, fontWeight: 800, color: '#7A4A1E', background: HOT, borderRadius: 8, padding: '0 8px', lineHeight: '46px', whiteSpace: 'nowrap', opacity: on(row)}}>{b.t}</div> : null;
				})}
			</div>
			<div style={{...panel, left: 830, top: 412, width: 870, height: 222, opacity: 0.45 + 0.55 * on(cols - 6)}}>
				<div style={{fontSize: 44, fontWeight: 800, padding: '16px 30px 0'}}>Which column gets an index?</div>
				<div style={{display: 'flex', gap: 14, padding: '26px 28px'}}>
					{['member_no', 'paid_on', 'amount', 'method'].map((c, i) => {
						const yes = i === 0;
						const a = yes ? on(mem) : on(not);
						return <div key={c} style={{position: 'relative', fontFamily: mono, fontSize: 36, fontWeight: 700, borderRadius: 14, padding: '14px 16px', background: yes && a ? '#CFEBDA' : '#F4EEE2', border: `4px solid ${yes && a ? colors.good : '#D8CBB0'}`, opacity: yes ? 1 : 1 - 0.55 * a, whiteSpace: 'nowrap'}}>{c}{yes ? <Mark x={196} y={2} ok s={pop(F, fps, mem)} size={54} /> : null}</div>;
					})}
				</div>
			</div>
		</div>
	);
};

/* --------------------- the answer: the wrong column ------------------- */

const WrongColumn: Visual = (p) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '11-09/WrongColumn')(p);
	const plan = at(0, 'scan contributions');
	const not = at(0, 'not on amount');
	const read = at(0, 'the database must');
	const end = p.beats[0].dur - 16;
	const scan = F >= read ? linear(F, read, end) * 7 : undefined;
	return (
		<div style={{position: 'relative', width: W, height: H}}>
			<IndexedTable
				f={F} strip={1} build={() => 1} ties={() => 1 - 0.999 * on(not)} colHot={{amount: on(not)}} scan={scan}
				tableRow={(i) => (scan !== undefined && i <= scan + 0.2 && BIG_ROWS[i].amount === 500 ? {hot: 1, tint: '#BFE6CD'} : undefined)}
			/>
			<div style={{position: 'absolute', left: 0, top: 40, width: 360, height: 440, borderRadius: 22, border: `8px solid ${colors.bad}`, boxSizing: 'border-box', opacity: on(not), zIndex: 21}} />
			<Mark x={180} y={270} ok={false} s={pop(F, fps, not + 6)} size={120} />
			<div style={{position: 'absolute', right: 30, top: 0, fontSize: 38, fontWeight: 800, color: colors.muted}}>first 8 of <span style={{color: BLUE}}>500,000</span> rows</div>
			<div style={{position: 'absolute', left: 6, top: 500, width: 1688, height: 132, background: 'white', borderRadius: 22, border: `5px solid ${colors.line}`, boxSizing: 'border-box', padding: '4px 28px', fontFamily: mono, fontSize: 42, lineHeight: '58px', whiteSpace: 'pre'}}>
				<div><SqlText t="SELECT COUNT(*) FROM contributions WHERE amount = 500;" /></div>
				<div style={{color: colors.bad, fontWeight: 700, opacity: on(plan)}}>plan: SCAN contributions</div>
			</div>
			<div style={{position: 'absolute', right: 40, top: 566, fontSize: 40, fontWeight: 800, color: colors.bad, transform: `scale(${pop(F, fps, read + 4)})`}}>reads every row ✗</div>
		</div>
	);
};

const QuizPlan: Visual = ({beatFrame: f, beats}) => {
	const r = quizRevealAt(lesson, '11-09/QuizPlan', beats[0].dur);
	const g = appear(f, r);
	const swap = f >= 60;
	return (
		<div style={{position: 'relative', height: 240, width: 1700}}>
			{[0, 1].map((i) => (
				<div key={i} style={{position: 'absolute', left: i * 870, top: 0, width: 830, height: 232, background: 'white', borderRadius: 24, border: `5px solid ${i ? colors.good : colors.bad}`, boxSizing: 'border-box', padding: '12px 24px', opacity: i ? (swap ? appear(f, 60) : 0) : appear(f, 16)}}>
					<div style={{fontSize: 36, fontWeight: 800, color: i ? colors.good : colors.bad}}>{i ? 'After CREATE INDEX' : 'Before'}</div>
					<div style={{fontFamily: mono, fontSize: 35, lineHeight: '46px', whiteSpace: 'pre', background: `rgba(255,224,138,${g * (0.75 + 0.25 * Math.sin(f / 6))})`, borderRadius: 10, padding: '0 8px', margin: '4px -8px'}}>
						<div><SqlText t="SELECT SUM(amount) FROM contributions" /></div><div><SqlText t="WHERE member_no = 'M00001';" /></div>
					</div>
					<div style={{fontFamily: mono, fontSize: 36, fontWeight: 700, color: i ? colors.good : colors.bad, whiteSpace: 'nowrap'}}>plan: {i ? 'SEARCH … USING INDEX …' : 'SCAN contributions'}</div>
				</div>
			))}
		</div>
	);
};

export const visuals = {FarmBookHook, BookIndex, IndexStrip, PlanWindow, IndexTimes, IndexPrice, WrongColumn, QuizPlan};
