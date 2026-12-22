import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-06.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, kf} from './1-13';
import {CalcWindow} from './3-13';
import type {Cells} from './3-13';
import {At, BROWN, Canvas, GREEN_SOFT, MEMBERS, PAYS, RED_SOFT, SqlEditor, Tag, Tick, YELLOW, clamp, hookCue, quizAnswer, sceneCue, type01} from './4-05';
import type {Pay} from './4-05';

/*
 * Lesson 4.6 "Counting and totals".
 * PaySlip and Basket (exported) draw one payment and one group; BasketFloor
 * plays GROUP BY, the missing member and HAVING.
 */

const ORANGE = '#D98E04';
const sumOf = (ps: Pay[]) => ps.reduce((n, p) => n + p.amt, 0);
const fly = (a: number, b: number, p: number) => a + (b - a) * p;

export const PaySlip: React.FC<{x: number; y: number; w?: number; h?: number; fs?: number; top?: string; amt: number; o?: number; s?: number; z?: number; hot?: string; r?: number}> = ({x, y, w = 104, h = 92, fs = 34, top, amt, o, s, z, hot, r}) => (
	<At x={x} y={y} w={w} h={h} o={o} s={s} z={z} r={r} style={{background: hot ?? '#FFFDF3', border: `3px solid ${hot ? ORANGE : '#CDBB97'}`, borderRadius: 10, textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', lineHeight: 1.1, boxShadow: '0 4px 8px rgba(0,0,0,0.12)'}}>
		{top ? <div style={{fontSize: fs, fontWeight: 700, color: BROWN, whiteSpace: 'nowrap'}}>{top}</div> : null}
		<div style={{fontSize: fs + 2, fontWeight: 800, color: BLUE}}>{amt}</div>
	</At>
);

export const Basket: React.FC<{x: number; y: number; w: number; h: number; label: string; fs?: number; o?: number; ring?: string; ghost?: boolean; s?: number}> = ({x, y, w, h, label, fs = 36, o, ring, ghost, s}) => (
	<At x={x} y={y} w={w} h={h} o={o} s={s}>
		<svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
			<path d={`M3 6 H${w - 3} L${w * 0.88} ${h - 3} H${w * 0.12} Z`} fill={ghost ? 'rgba(255,255,255,0.6)' : '#D9A45B'} stroke={ring ?? (ghost ? '#A9A08E' : '#8E5E22')} strokeWidth={ring ? 8 : 5} strokeDasharray={ghost ? '14 10' : undefined} strokeLinejoin="round" />
			{ghost ? null : [0.36, 0.68].map((k) => <path key={k} d={`M${w * 0.12 * k + 6} ${h * k} H${w - w * 0.12 * k - 6}`} stroke="#8E5E22" strokeWidth={3} strokeDasharray="12 9" opacity={0.6} />)}
		</svg>
		<div style={{position: 'absolute', left: 0, right: 0, top: h / 2 - fs * 0.7, textAlign: 'center'}}>
			<span style={{fontSize: fs, fontWeight: 800, background: 'rgba(255,253,243,0.95)', borderRadius: 8, padding: '0 8px', color: BROWN}}>{label}</span>
		</div>
	</At>
);

/* ---------------- hook ---------------- */

const BasketsHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = hookCue(lesson)(beats);
	const tPut = c('Put each slip');
	const tAdd = c('Then add up');
	const tAddE = c('each basket.', true);
	const step = (tAdd - tPut - 24) / 15;
	const seen: Record<string, number> = {};
	return (
		<Canvas w={760} h={460}>
			{MEMBERS.map((m, i) => <Basket key={m.no} x={i * 95} y={300} w={91} h={96} fs={31} label={m.no} s={pop(f, fps, 4 + i * 2)} />)}
			{PAYS.map((p, i) => {
				const k = Number(p.no[3]) - 1;
				const slot = (seen[p.no] = (seen[p.no] ?? -1) + 1);
				const t = kf(f, [[tPut + i * step, 0], [tPut + i * step + 22, 1]]);
				const x0 = (i % 8) * 95 + (i > 7 ? 48 : 0);
				const y0 = i > 7 ? 84 : 6;
				return <PaySlip key={p.id} amt={p.amt} x={fly(x0, k * 95 + 5, t)} y={fly(y0, 252 - slot * 50, t) - Math.sin(t * Math.PI) * 30} w={82} h={56} fs={34} s={pop(f, fps, 6 + i * 2)} z={3 - (t > 0.5 ? slot : 0)} />;
			})}
			{MEMBERS.map((m, i) => {
				const tot = sumOf(PAYS.filter((p) => p.no === m.no));
				const t = fly(tAdd, tAddE, i / 8);
				return <At key={m.no} x={i * 95} y={404} w={91} s={pop(f, fps, t)} o={appear(f, t, 6)} style={{textAlign: 'center', fontSize: 38, fontWeight: 800, color: tot ? BLUE : colors.muted}}>{tot || '–'}</At>;
			})}
		</Canvas>
	);
};

/* ---------------- beat 1: five words ---------------- */

const FiveWords: Visual = ({beat, beatFrame: f, beats}) => {
	const c = sceneCue(lesson, '4-06/FiveWords')(beats, beat);
	const topic = useTopic();
	const t = [c('COUNT:'), c('SUM:'), c('AVG:'), c('MIN and'), c('the biggest') - 14];
	const res = [c('Fifteen'), c('Six thousand'), c('the average'), c('the smallest'), c('the biggest') + 4];
	const fn = ['COUNT(*)', 'SUM(amount)', 'AVG(amount)', 'MIN(amount)', 'MAX(amount)'];
	const ans = ['15', '6500', '433.33…', '200', '1000'];
	const mean = ['how many rows', 'add them up', 'the average', 'the smallest', 'the biggest'];
	let cur = -1;
	t.forEach((x, i) => f >= x && (cur = i));
	const run = kf(f, [[t[1], 0], [res[1] + 20, 15]]);
	return (
		<Canvas>
			<At x={0} y={0} w={660} style={{fontSize: 38, fontWeight: 800, color: topic.accent}}>contributions: 15 payments</At>
			{PAYS.map((p, i) => {
				const lit = cur === 0 ? f > fly(t[0], res[0], i / 15) : cur === 1 ? i < run : cur === 2 ? true : cur === 3 ? p.amt === 200 : cur === 4 ? p.amt === 1000 : false;
				const x = (i % 5) * 130;
				const y = 66 + Math.floor(i / 5) * 140;
				return (
					<React.Fragment key={p.id}>
						<PaySlip x={x} y={y} w={118} h={122} fs={36} top={p.no} amt={p.amt} hot={lit ? YELLOW : undefined} s={lit ? 1.04 : 1} o={cur >= 3 && !lit ? 0.4 : 1} />
						{cur === 0 && lit ? <At x={x + 74} y={y - 18} w={56} h={50} z={4} style={{background: BLUE, color: 'white', borderRadius: 25, fontSize: 34, fontWeight: 800, textAlign: 'center', lineHeight: '48px'}}>{i + 1}</At> : null}
					</React.Fragment>
				);
			})}
			<At x={0} y={505} w={640} style={{textAlign: 'center', fontSize: 60, fontWeight: 800, color: BLUE}}>
				{cur === 1 ? sumOf(PAYS.slice(0, Math.floor(run))) : cur === 2 ? <span style={{fontSize: 50}}>6500 ÷ 15 = 433.33…</span> : ''}
			</At>
			{fn.map((n, i) => {
				const o = appear(f, t[i] - 4, 10);
				const r = appear(f, res[i], 10);
				return (
					<At key={n} x={720} y={i * 118} w={980} h={104} o={0.25 + 0.75 * o} style={{background: 'white', border: `5px solid ${cur === i ? topic.accent : colors.line}`, borderRadius: 20, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 18}}>
						<span style={{fontFamily: mono, fontWeight: 700, fontSize: 48, width: 350, whiteSpace: 'pre'}}><span style={{color: '#7B3FA0'}}>{n.split('(')[0]}</span>({n.split('(')[1]}</span>
						<span style={{fontSize: 38, color: colors.muted, fontWeight: 700, width: 280, opacity: o}}>{mean[i]}</span>
						<span style={{fontSize: 60, fontWeight: 800, color: BLUE, marginLeft: 'auto', opacity: r, transform: `scale(${0.6 + 0.4 * r})`}}>{ans[i]}</span>
					</At>
				);
			})}
		</Canvas>
	);
};

/* ---------------- beat 2: SUMIF ---------------- */

const LikeSumif: Visual = ({beat, beatFrame: f, beats}) => {
	const c = sceneCue(lesson, '4-06/LikeSumif')(beats, beat);
	const tS = c('you wrote');
	const tH = c('Here you write');
	const tW = c('WHERE');
	const tA = c("Amina's");
	const tR = c('fifteen hundred');
	const cells: Cells = {A1: 'id', B1: 'member_no', D1: 'amount'};
	const lit = appear(f, tS + 20);
	PAYS.slice(0, 10).forEach((p, i) => {
		const hot = p.no === 'M001' && lit > 0.5;
		cells[`A${i + 2}`] = p.id;
		cells[`B${i + 2}`] = {v: p.no, bg: hot ? YELLOW : undefined};
		cells[`D${i + 2}`] = {v: p.amt, bg: hot ? YELLOW : undefined, bold: hot};
	});
	const done = appear(f, tR);
	cells.G2 = {v: done ? 1500 : '', o: done, bold: true};
	const form = '=SUMIF(B2:B16,"M001",D2:D16)';
	const q = [`SELECT SUM(amount)`, 'FROM contributions', "WHERE member_no = 'M001';"];
	return (
		<Canvas>
			<At x={0} y={0} w={780}><span style={{fontSize: 42, fontWeight: 800, color: colors.good}}>Spreadsheet</span></At>
			<div style={{position: 'absolute', left: 0, top: 62}}>
				<CalcWindow w={770} h={560} cols={[['A', 80], ['B', 200], ['D', 170], ['G', 262]]} rows={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]} rowH={42} fs={32} cells={cells} sel="G2" formula={form.slice(0, Math.round(type01(f, 8, tS + 34) * form.length))} formulaGlow={appear(f, tS) * (1 - appear(f, tH))} />
			</div>
			<At x={860} y={0} w={840} o={appear(f, tH - 8)}><span style={{fontSize: 42, fontWeight: 800, color: '#2F7F79'}}>Database</span></At>
			<SqlEditor x={860} y={62} w={840} fs={52} f={f} o={appear(f, tH - 8)} run={tA} lines={[
				{t: q[0], p: type01(f, tH, tW - 24)},
				{t: q[1], p: type01(f, tW - 22, tW - 4)},
				{t: q[2], p: type01(f, tW, tA - 14)},
			]} />
			{PAYS.filter((p) => p.no === 'M001').map((p, i) => <PaySlip key={p.id} x={900 + i * 180} y={330} w={140} h={116} fs={42} top={p.no} amt={p.amt} hot={YELLOW} o={appear(f, tA - 10 + i * 8)} />)}
			{[0, 1].map((i) => <At key={i} x={1040 + i * 180} y={352} w={40} o={appear(f, tA + i * 8)} style={{textAlign: 'center', fontSize: 52, fontWeight: 800}}>+</At>)}
			<At x={1420} y={330} w={280} o={done} style={{textAlign: 'center', fontSize: 96, fontWeight: 800, color: BLUE, whiteSpace: 'nowrap', lineHeight: '116px'}} s={0.7 + 0.3 * done}>1500</At>
			<At x={860} y={510} w={840} o={appear(f, tR + 12)} style={{textAlign: 'center'}}><Tag bg={GREEN_SOFT} color={colors.good} border={colors.good} size={42}>same question, same answer</Tag></At>
		</Canvas>
	);
};

/* ---------------- beats 3-5: baskets ---------------- */

const SW = 212;
const BasketFloor: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = sceneCue(lesson, '4-06/BasketFloor')(beats, beat);
	const by = 455;
	const slots: Record<string, number> = {};
	const place = (p: Pay) => {
		const k = Number(p.no[3]) - 1;
		const s = (slots[p.no] = (slots[p.no] ?? -1) + 1);
		return {x: k * SW + 46, y: by - 74 - s * 70};
	};
	const q1 = 'SELECT member_no, SUM(amount) AS total';
	const totals = MEMBERS.slice(0, 7).map((m) => sumOf(PAYS.filter((p) => p.no === m.no)));

	const tMakes = beat === 0 ? c('makes one basket') : 0;
	const tSum = beat === 0 ? c('SUM adds up') : 0;
	const tLine = beat === 0 ? c('and one line') : 0;
	const tThree = beat === 0 ? c('Three members') : 0;
	const three = beat === 0 ? [c('M zero zero one'), 0, 0, 0] : [];
	if (beat === 0) {
		three[1] = c('M zero zero two');
		three[3] = c('M zero zero four');
	}
	const tNo = beat === 1 ? c('He has no payments') : 0;
	const tNb = beat === 1 ? c('no basket here') : 0;
	const tMem = beat === 1 ? c('To see him') : 0;

	const tHav = beat === 2 ? c('HAVING chooses') : 0;
	const tQ = beat === 2 ? c('HAVING sum') : 0;
	const tKeep = beat === 2 ? c('keeps only') : 0;
	const tFif = beat === 2 ? c('fifteen hundred') : 0;
	// beat 2 replays the sorting: slips first sit in a row, then drop, then baskets are judged
	const replay = beat === 2;
	const start = replay ? c('before they') : tMakes;
	const end = replay ? tHav - 20 : tSum - 6;
	const step = Math.max(1, (end - start - 20) / 15);
	const totT = (i: number) => (beat === 0 ? fly(tSum, tLine, i / 7) : beat === 1 ? -50 : tHav - 16 + i * 5);
	const lines = replay
		? [{t: q1}, {t: 'FROM contributions GROUP BY member_no'}, {t: 'HAVING SUM(amount) >= 1000;', p: type01(f, tQ - 4, tKeep - 6), hl: appear(f, tQ), o: f > tQ - 6 ? 1 : 0}]
		: [{t: q1, p: beat === 0 ? type01(f, 0, 26) : 1}, {t: 'FROM contributions GROUP BY member_no;', p: beat === 0 ? type01(f, 26, 56) : 1}];
	const gone = beat === 2 ? kf(f, [[tKeep, 0], [tKeep + 26, 1]]) : 0;
	return (
		<Canvas>
			<SqlEditor x={beat === 2 ? 0 : 300} y={0} w={replay ? 1000 : 1100} fs={replay ? 40 : 48} f={f} lines={lines} run={beat === 0 ? tLine : beat === 2 ? tKeep : undefined} />
			{replay ? (
				<>
					<At x={1130} y={2} w={570} o={appear(f, 4) * (f < tHav - 6 ? 1 : 0.45)}><Tag size={40} border={ORANGE} color={ORANGE} bg="white">1  WHERE: picks slips</Tag></At>
					<At x={1130} y={88} w={570} o={appear(f, tHav - 6)}><Tag size={40} border="#7B3FA0" color="#7B3FA0" bg="white">2  HAVING: picks baskets</Tag></At>
				</>
			) : null}
			{MEMBERS.slice(0, 7).map((m, i) => {
				const tot = totals[i];
				const small = tot < 1000;
				const o = small ? 1 - gone : 1;
				const dy = small ? gone * 90 : 0;
				const win = (beat === 0 && three[i] && f >= three[i]) || (beat === 2 && !small && f >= tKeep + 10);
				const tt = totT(i);
				return (
					<React.Fragment key={m.no}>
						<Basket x={i * SW + 6} y={by + dy} w={200} h={104} label={m.no} o={o * (beat === 1 ? 0.45 : 1)} s={beat === 0 ? pop(f, fps, tMakes - 14 + i * 3) : 1} ring={win ? colors.good : undefined} />
						<At x={i * SW + 6} y={by + 110 + dy} w={200} o={appear(f, tt, 8) * o * (beat === 1 ? 0.45 : 1)} s={pop(f, fps, tt) * (win ? 1.12 : 1)} style={{textAlign: 'center', fontSize: 54, fontWeight: 800, color: BLUE, lineHeight: 1.15}}>{tot}</At>
						{beat === 2 && !small ? <At x={i * SW + 166} y={by - 24} z={9} o={appear(f, tFif - 10)}><Tick ok size={62} s={pop(f, fps, tFif - 10 + i * 4)} /></At> : null}
					</React.Fragment>
				);
			})}
			{PAYS.map((p, i) => {
				const b = place(p);
				const t = beat === 1 ? 1 : kf(f, [[start + i * step, 0], [start + i * step + 20, 1]]);
				const x0 = i * 113 + 2;
				const small = totals[Number(p.no[3]) - 1] < 1000;
				const h = t > 0.5 ? 64 : 92;
				return <PaySlip key={p.id} x={fly(x0, b.x, t)} y={fly(replay ? 215 : 190, b.y, t) + (small ? gone * 90 : 0)} w={fly(106, 120, t)} h={h} top={t > 0.5 ? undefined : p.no} amt={p.amt} fs={35} s={beat === 0 ? pop(f, fps, 4 + i) : 1} o={(beat === 1 ? 0.45 : 1) * (small ? 1 - gone : 1) * (replay ? appear(f, 0, 10) : 1)} hot={replay && t === 0 && f > 10 && f > 14 + i * 3 ? YELLOW : undefined} />;
			})}
			{/* one line back per basket */}
			{beat === 0 ? <At x={6} y={by + 108} w={7 * SW - 12} h={66} o={appear(f, tLine) * (1 - appear(f, tThree))} style={{border: `5px dashed ${topic.accent}`, borderRadius: 16}} /> : null}
			{beat === 1 ? (
				<>
					<Basket x={7 * SW + 6} y={by} w={200} h={104} label="M008" ghost s={pop(f, fps, 4)} />
					<At x={7 * SW + 6} y={by - 172} w={200} s={1 + 0.06 * Math.sin(f / 6)} style={{textAlign: 'center', fontSize: 130, fontWeight: 800, color: colors.bad, lineHeight: 1.1}}>?</At>
					<At x={7 * SW - 50} y={by + 112} w={270} o={appear(f, tNo) * (1 - appear(f, tMem + 26))} style={{textAlign: 'center', fontSize: 40, fontWeight: 800, color: colors.bad, lineHeight: 1.1}}>{f > tNb ? 'no basket' : '0 payments'}</At>
					<At x={900 + (1 - appear(f, tMem)) * 300} y={206} w={570} o={appear(f, tMem)} z={9} style={{background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 18, overflow: 'hidden', boxShadow: '0 10px 24px rgba(0,0,0,0.2)'}}>
						<div style={{background: topic.accent, color: 'white', fontSize: 38, fontWeight: 800, padding: '8px 22px'}}>members</div>
						<div style={{fontSize: 42, fontWeight: 700, padding: '16px 22px', color: BROWN}}>M008 · Samuel Mensah</div>
					</At>
					<At x={7 * SW + 6} y={by + 110} w={200} o={appear(f, tMem + 30)} style={{textAlign: 'center', fontSize: 54, fontWeight: 800, color: BLUE, lineHeight: 1.15}}>0</At>
				</>
			) : null}
		</Canvas>
	);
};

/* ---------------- beat 6: dividing ---------------- */

const Coin: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 24, o}) => (
	<At x={x - r} y={y - r} w={r * 2} h={r * 2} o={o} style={{borderRadius: r, background: '#F2C230', border: '4px solid #B8860B', boxShadow: 'inset 0 0 0 4px #F9DB74'}} />
);

const WholeDivide: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = sceneCue(lesson, '4-06/WholeDivide')(beats, beat);
	const t1 = c('SQLite says');
	const t1w = c('whole numbers');
	const t2 = c('The percent');
	const t2r = c('four.');
	const t3 = c('Multiply');
	const t3r = c('eight hundred and twelve point');
	const share = kf(f, [[18, 0], [t1 + 40, 1]]);
	const n = Math.floor(812 * share);
	const rest = 6500 - 8 * n;
	const dec = appear(f, t3r - 4);
	const rows = [
		{t: 'SELECT 6500 / 8;', a: '812', at: t1 - 30, r: t1 + 34, note: 'whole answer', nt: t1w},
		{t: 'SELECT 6500 % 8;', a: '4', at: t2, r: t2r - 4, note: 'left over', nt: t2r},
		{t: 'SELECT 6500 * 1.0 / 8;', a: '812.5', at: t3, r: t3r + 6, note: 'with decimals', nt: t3r + 20},
	];
	return (
		<Canvas>
			<At x={0} y={2} w={440} style={{fontSize: 48, fontWeight: 800, color: BLUE, whiteSpace: 'nowrap'}}>{dec > 0.5 ? 'nothing left over' : rest === 4 ? '4 left over' : `${rest} to share`}</At>
			{Array.from({length: Math.max(4, Math.ceil(rest / 260))}).map((_, i) => {
				const left = i < 4;
				const glow = left && f > t2 && f < t3 ? 1 + 0.15 * Math.sin((f - t2) / 5) : 1;
				return <Coin key={i} x={480 + i * 47} y={34} r={21 * glow} o={left ? 1 - dec : 1} />;
			})}
			{MEMBERS.map((m, i) => {
				const x = i * 212 + 6;
				const layers = Math.round(7 * share);
				return (
					<React.Fragment key={m.no}>
						<At x={x + 40} y={92} w={120} s={pop(f, fps, 4 + i * 2)} style={{textAlign: 'center', fontSize: 78, lineHeight: 1.1}}>{['👩🏾', '👨🏾', '👩🏿', '👨🏿', '👩🏾', '👨🏾', '👩🏿', '👨🏿'][i]}</At>
						{Array.from({length: layers}).map((_, k) => <At key={k} x={x + 55} y={246 - k * 9} w={90} h={22} style={{borderRadius: '50%', background: '#F2C230', border: '3px solid #B8860B'}} />)}
						{dec ? <At x={x + 62} y={246 - 7 * 9 - 4} w={76} h={14} o={dec} style={{borderRadius: '50%', background: '#7FC7A0', border: '3px solid #2E8B57'}} /> : null}
						<At x={x} y={270} w={200} style={{textAlign: 'center', fontSize: 46, fontWeight: 800, color: BLUE}}>{dec > 0.5 ? '812.5' : n}</At>
					</React.Fragment>
				);
			})}
			{rows.map((r, i) => (
				<React.Fragment key={r.t}>
					<SqlEditor x={60} y={348 + i * 100} w={860} fs={44} f={f} o={appear(f, r.at - 6)} lines={[{t: r.t, p: type01(f, r.at, r.r - 8)}]} run={r.r - 4} />
					<At x={950} y={352 + i * 100} w={230} o={appear(f, r.r)} s={pop(f, fps, r.r)} style={{fontSize: 66, fontWeight: 800, color: BLUE, textAlign: 'center', lineHeight: 1.15}}>{r.a}</At>
					<At x={1210} y={358 + i * 100} o={appear(f, r.nt)}><Tag size={40} bg={i === 0 ? YELLOW : i === 1 ? RED_SOFT : GREEN_SOFT} color={i === 0 ? '#8A5A00' : i === 1 ? colors.bad : colors.good}>{r.note}</Tag></At>
				</React.Fragment>
			))}
		</Canvas>
	);
};

/* ---------------- try answer ---------------- */

const MethodAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = sceneCue(lesson, '4-06/MethodAnswer')(beats, beat);
	const tM = c('Mobile money');
	const tot = [c('two thousand'), c('three thousand')];
	const seen = [0, 0];
	return (
		<Canvas>
			<SqlEditor x={0} y={0} w={940} fs={44} f={f} run={14} lines={[{t: 'SELECT method, SUM(amount) AS total'}, {t: 'FROM contributions'}, {t: 'GROUP BY method;', hl: 1}]} />
			{(['cash', 'mobile money'] as const).map((m, k) => (
				<React.Fragment key={m}>
					<Basket x={60 + k * 830} y={500} w={740} h={130} label={m} fs={48} ring={(k ? f > tM : f < tM && f > 8) ? colors.good : undefined} />
					<At x={960} y={24 + k * 104} w={740} h={92} o={appear(f, tot[k] - 4)} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', border: `4px solid ${colors.line}`, borderRadius: 18, padding: '0 34px'}}>
						<span style={{fontSize: 46, fontWeight: 700, color: BROWN}}>{m}</span>
						<span style={{fontSize: 64, fontWeight: 800, color: BLUE, transform: `scale(${pop(f, fps, tot[k])})`}}>{k ? 3700 : 2800}</span>
					</At>
				</React.Fragment>
			))}
			{PAYS.map((p, i) => {
				const k = p.method === 'cash' ? 0 : 1;
				const s = seen[k]++;
				const t = kf(f, [[k ? tM - 26 + s * 6 : s * 4, 0], [k ? tM - 4 + s * 6 : 18 + s * 4, 1]]);
				const perRow = 5;
				const row = Math.floor(s / perRow);
				return <PaySlip key={p.id} amt={p.amt} fs={38} x={fly(i * 113 + 2, 100 + k * 830 + (s % perRow) * 134 + row * 60, t)} y={fly(290, 420 - row * 78, t)} w={fly(104, 122, t)} h={70} s={1} o={interpolate(f, [0, 8], [0, 1], clamp)} />;
			})}
		</Canvas>
	);
};

/* ---------------- quiz picture ---------------- */

const QuizBaskets: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = quizAnswer(lesson, beats[0].dur) + 10;
	return (
		<Canvas w={1700} h={240}>
			{['M003', 'M004', 'M006'].map((no, i) => {
				const ps = PAYS.filter((p) => p.no === no);
				const tot = sumOf(ps);
				const ok = tot >= 1000;
				const x = i * 570;
				const r = appear(f, t + i * 8);
				return (
					<React.Fragment key={no}>
						{ps.map((p, k) => <PaySlip key={p.id} amt={p.amt} fs={38} w={116} h={70} x={x + 20 + (ps.length === 1 ? 62 : k * 124)} y={36 - (1 - pop(f, fps, 14 + i * 6 + k * 4)) * 40} o={appear(f, 14 + i * 6 + k * 4)} />)}
						<Basket x={x} y={110} w={280} h={112} label={no} fs={42} ring={r > 0.5 && ok ? colors.good : undefined} o={r > 0.5 && !ok ? 0.5 : 1} />
						<At x={x + 296} y={122} w={190} style={{fontSize: 54, fontWeight: 800, color: BLUE, lineHeight: 1.4, whiteSpace: 'nowrap'}}>= {r > 0.3 ? tot : '?'}</At>
						<At x={x + 476} y={128} o={r}><Tick ok={ok} size={62} s={r} /></At>
					</React.Fragment>
				);
			})}
		</Canvas>
	);
};

export const visuals = {QuizBaskets, BasketsHook, FiveWords, LikeSumif, BasketFloor, WholeDivide, MethodAnswer};
