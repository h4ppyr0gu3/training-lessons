import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-11.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Mark, kf} from './1-13';
import {Kw, MONO_W, Slip, Stage, Strings, Table, cuesFor, fit, geom} from './4-09';
import type {Str, TableSpec} from './4-09';

/*
 * Lesson 4.11 "Normalisation: one fact, one place".
 * NormaliseSplit: the 16 columns of coop-flat.csv; the member columns lift out
 * into their own table, double rows melt together, and member_no stays behind
 * as the string. Data (FLAT, MEMBER_CROPS, CROPS) is exported for later lessons.
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const FLAT_COLS = ['contribution_id', 'member_no', 'full_name', 'village', 'district', 'phone', 'joined', 'crop1', 'acres1', 'crop2', 'acres2', 'crop3', 'acres3', 'paid_on', 'amount', 'method'];
export const FLAT: string[][] = `1,M001,Amina Okello,Riverside,North,0700000101,2024-01-15,maize,2,beans,1,,,2026-01-10,500,cash
2,M002,John Banda,Hillside,North,0700000102,2024-01-15,maize,3,,,,,2026-01-12,500,mobile money
3,M003,Grace Mwangi,Valley,South,0700000103,2024-02-03,tomatoes,0.5,beans,1,maize,1,2026-01-15,300,cash
4,M004,Peter Phiri,Riverside,North,0700000104,2024-03-10,maize,4,cassava,1,,,2026-02-05,500,mobile money
5,M001,Amina Okello,Riverside,North,0700000101,2024-01-15,maize,2,beans,1,,,2026-02-10,500,cash
6,M005,Mary Achieng,Hillside,North,0700000105,2024-03-10,beans,1.5,,,,,2026-02-20,200,cash
7,M002,John Banda,Hillside,North,0700000112,2024-01-15,maize,3,,,,,2026-03-08,500,mobile money
8,M006,Joseph Tembo,Valley,South,0700000106,2024-05-21,cassava,2,maize,1,,,2026-03-15,400,mobile money`
	.split('\n')
	.map((l) => l.split(','));
/** The six members, in order, as rows of the flat sheet. */
const M_ROWS = [0, 1, 2, 3, 5, 7];
/** The members row that payment r belongs to. */
const OWNER = FLAT.map((r) => M_ROWS.findIndex((m) => FLAT[m][1] === r[1]));
export const MEMBER_CROPS = M_ROWS.flatMap((m, mi) => [0, 1, 2].filter((k) => FLAT[m][7 + 2 * k]).map((k) => ({mi, k, no: FLAT[m][1], crop: FLAT[m][7 + 2 * k], acres: FLAT[m][8 + 2 * k]})));
export const CROPS = ['maize', 'beans', 'tomatoes', 'cassava'];

export const TINT = {pay: '#CFE1F5', mem: '#F8D9A8', vil: '#E2D3F0', crop: '#CDEBD8', key: '#F6DC8B'};
const GROUP: (keyof typeof TINT)[] = ['pay', 'mem', 'mem', 'mem', 'vil', 'mem', 'mem', 'crop', 'crop', 'crop', 'crop', 'crop', 'crop', 'pay', 'pay', 'pay'];
const NUM = [0, 8, 10, 12, 14];

/* ---------------- hook ---------------- */

const hookCue = cuesFor(lesson, '4-11/CardAndSlips');
const CardAndSlips: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = hookCue(beats);
	const tCard = c('once, on a member');
	const tSlips = c('Payment slips');
	const tNo = c('only the member');
	const slips = [
		{x: 0, y: 6, a: '500'},
		{x: 24, y: 160, a: '500'},
		{x: 0, y: 314, a: '500'},
	];
	return (
		<Stage w={760} h={460}>
			<div style={{position: 'absolute', left: 390, top: 90, transform: `scale(${pop(f, fps, 4)})`}}>
				<Slip x={0} y={0} w={370} fs={31} labelW={106} title="🪪 Member card" rows={[{k: 'no', v: 'M002', good: f > tNo}, ...[['name', 'John Banda'], ['village', 'Hillside'], ['phone', '0700000102']].map(([k, v], i) => ({k, v: f > tCard - 40 + i * 14 ? v : ' '}))]} />
			</div>
			{slips.map((s, i) => (
				<div key={i} style={{position: 'absolute', left: s.x, top: s.y, transform: `translateX(${(1 - appear(f, tSlips + i * 9)) * -420}px)`}}>
					<Slip x={0} y={0} w={270} fs={34} labelW={90} rows={[{k: 'no', v: f > tNo ? 'M002' : ' ', good: f > tNo}, {k: 'paid', v: s.a}]} />
				</div>
			))}
			<Strings w={760} h={460} list={slips.map((s, i) => ({x1: s.x + 264, y1: s.y + 38, x2: 394, y2: 178, p: kf(f, [[tNo + 12 + i * 8, 0], [tNo + 34 + i * 8, 1]])}))} />
		</Stage>
	);
};

/* ---------------- the split ---------------- */

type Box = {x: number; y: number; w: number; h: number; fs: number};
const mix = (a: Box, b: Box, p: number): Box => ({x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, w: a.w + (b.w - a.w) * p, h: a.h + (b.h - a.h) * p, fs: a.fs + (b.fs - a.fs) * p});

const FFS = 25;
const flatW = FLAT_COLS.map((_, i) => Math.max(42, Math.max(...FLAT.map((r) => r[i].length)) * FFS * MONO_W + 13));
const flatX = flatW.map((_, i) => flatW.slice(0, i).reduce((a, b) => a + b, (1700 - flatW.reduce((a, b) => a + b, 0)) / 2));
const HEAD_H = 262;
const FRH = 39;
const flatCell = (r: number, c: number): Box => ({x: flatX[c], y: HEAD_H + r * FRH, w: flatW[c], h: FRH, fs: FFS});

const TFS = 26;
const RH = 44;
const NAME_H = 48;
const PAY = [0, 1, 13, 14, 15];
const MEM = [1, 2, 3, 5, 6];
const wOf = (c: number) => Math.max(FLAT_COLS[c].length, ...FLAT.map((r) => r[c].length)) * TFS * MONO_W + 15;
const layout = (cols: number[], x: number) => {
	const xs: Record<number, number> = {};
	let at = x;
	cols.forEach((c) => {
		xs[c] = at;
		at += wOf(c);
	});
	return {xs, right: at, w: at - x, x};
};
const payL = layout(PAY, 6);
const memL = layout(MEM, 1694 - layout(MEM, 0).w);
const cellIn = (l: ReturnType<typeof layout>, r: number, c: number): Box => ({x: l.xs[c], y: NAME_H + RH * (r + 1), w: wOf(c), h: RH, fs: TFS});

const Cell: React.FC<{b: Box; v: string; bg: string; num?: boolean; o?: number; lift?: number; z?: number; color?: string; bold?: boolean}> = ({b, v, bg, num, o = 1, lift = 0, z = 1, color, bold}) => (
	<div style={{position: 'absolute', left: b.x, top: b.y - lift * 26, width: b.w + 0.5, height: b.h, boxSizing: 'border-box', background: bg, borderBottom: '1px solid rgba(120,100,70,0.28)', fontFamily: mono, fontSize: b.fs, fontWeight: bold ? 800 : 500, lineHeight: `${b.h - 1}px`, paddingLeft: 7, whiteSpace: 'pre', color: color ?? (num ? BLUE : colors.ink), opacity: o, zIndex: z}}>{v}</div>
);

/** A heading that stands upright in the flat sheet and lies down in its new table. */
const Head: React.FC<{c: number; p: number; to: {x: number; y: number; w: number; h: number}; bg: string; lift?: number; z?: number; o?: number}> = ({c, p, to, bg, lift = 0, z = 1, o = 1}) => {
	const fs = interpolate(p, [0, 1], [30, TFS]);
	const from = {x: flatX[c], y: 0, w: flatW[c], h: HEAD_H};
	const x = interpolate(p, [0, 1], [from.x, to.x]);
	const y = interpolate(p, [0, 1], [from.y, to.y]) - lift * 26;
	const w = interpolate(p, [0, 1], [from.w, to.w]);
	const h = interpolate(p, [0, 1], [from.h, to.h]);
	const tw = FLAT_COLS[c].length * fs * MONO_W;
	const cx = interpolate(p, [0, 1], [w / 2, 7 + tw / 2]);
	const cy = interpolate(p, [0, 1], [h - 10 - tw / 2, h / 2]);
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w + 0.5, height: h, background: bg, borderBottom: '3px solid rgba(90,60,30,0.45)', boxSizing: 'border-box', zIndex: z, opacity: o, boxShadow: lift > 0.02 ? `0 ${lift * 26}px ${lift * 16}px rgba(0,0,0,0.13)` : undefined}}>
			<div style={{position: 'absolute', left: cx, top: cy, transform: `translate(-50%, -50%) rotate(${-90 * (1 - p)}deg)`, fontFamily: mono, fontWeight: 700, fontSize: fs, whiteSpace: 'pre', lineHeight: 1}}>{FLAT_COLS[c]}</div>
		</div>
	);
};

const splitCue = cuesFor(lesson, '4-11/NormaliseSplit');
const NormaliseSplit: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = splitCue(beats, beat);

	/* beat 0: light up the columns */
	const lit = FLAT_COLS.map(() => 1);
	let tagPay = 1;
	let tagMem = 1;
	if (beat === 0) {
		const about = c('are about a payment');
		const about2 = c('are about a member');
		const at: Record<number, number> = {13: c('Paid on'), 14: c('amount'), 15: c('method'), 0: about, 2: c('Name'), 5: c('phone'), 6: c('joined'), 1: about2, 3: about2 + 6, 4: about2 + 16};
		for (let i = 7; i < 13; i++) at[i] = about2 + 22 + (i - 7) * 2;
		lit.forEach((_, i) => (lit[i] = appear(f, at[i], 10)));
		tagPay = pop(f, fps, about);
		tagMem = pop(f, fps, about2);
	}
	/* beat 1: lift, fly, melt */
	let lift = 0;
	let fly = beat > 1 ? 1 : 0;
	let melt = beat > 1 ? 1 : 0;
	let tAmina = 1e9;
	if (beat === 1) {
		const t2 = c('lift out', true);
		const t3 = c('Each member');
		tAmina = c('Amina had');
		lift = kf(f, [[4, 0], [22, 1], [t2 + 4, 1], [t2 + 56, 0]]);
		fly = kf(f, [[t2, 0], [t2 + 58, 1]]);
		melt = kf(f, [[t3 + 4, 0], [t3 + 44, 1]]);
	}
	const tMembers = beat === 1 ? Math.max(c('members.'), c('lift out', true) + 56) : 0;
	const gather = fly;
	const tag = (x: number, w: number, y: number, t: string, bg: string, s: number) => (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: 62, lineHeight: '60px', textAlign: 'center', background: bg, borderRadius: 16, fontSize: 38, fontWeight: 800, transform: `scale(${s})`, opacity: 1 - kf(fly, [[0, 0], [0.4, 1]]), whiteSpace: 'nowrap'}}>{t}</div>
	);
	const bgOf = (i: number) => {
		const t = TINT[GROUP[i]];
		const a = Math.round(lit[i] * 255).toString(16).padStart(2, '0');
		return {backgroundColor: 'white', bg: `linear-gradient(${t}${a}, ${t}${a}), white`};
	};
	const park = kf(fly, [[0, 0], [1, 1]]);
	const items: React.ReactNode[] = [];
	FLAT_COLS.forEach((name, i) => {
		const g = GROUP[i];
		const bg = bgOf(i).bg;
		if (g === 'crop' || g === 'vil') {
			// parked: the cells fold away, the heading waits below
			const k = i === 4 ? 0 : i - 7;
			const to = i === 4 ? {x: 1206, y: 574, w: 136, h: 54} : {x: 890 + k * 116 - (k > 2 ? 0 : 0), y: 498, w: 110, h: 54};
			items.push(<Head key={`h${i}`} c={i} p={park} to={to} bg={bg} z={2} />);
			FLAT.forEach((r, ri) => items.push(<Cell key={`${ri}-${i}`} b={mix(flatCell(ri, i), {...to, y: to.y + 10, h: 6, fs: 6}, park)} v={r[i]} bg={bg} num={NUM.includes(i)} o={1 - kf(park, [[0.1, 0], [0.6, 1]])} />));
			return;
		}
		if (PAY.includes(i)) {
			const key = i === 1 && beat === 2;
			const hb = key ? TINT.key : bg;
			items.push(<Head key={`h${i}`} c={i} p={gather} to={{x: payL.xs[i], y: NAME_H, w: wOf(i), h: RH}} bg={hb} z={3} />);
			FLAT.forEach((r, ri) => items.push(<Cell key={`${ri}-${i}`} b={mix(flatCell(ri, i), cellIn(payL, ri, i), gather)} v={r[i]} bg={key ? '#FFF3CF' : fly > 0.98 ? 'white' : bg} num={NUM.includes(i)} z={2} bold={key} />));
		}
		if (MEM.includes(i) && (i !== 1 || lift > 0 || fly > 0)) {
			items.push(<Head key={`mh${i}`} c={i} p={fly} lift={lift} to={{x: memL.xs[i], y: NAME_H, w: wOf(i), h: RH}} bg={i === 1 && fly > 0.9 ? TINT.key : bg} z={8} />);
			FLAT.forEach((r, ri) => {
				const own = OWNER[ri];
				const dup = M_ROWS[own] !== ri;
				const a = cellIn(memL, ri, i);
				const b = cellIn(memL, own, i);
				const pos = mix(mix(flatCell(ri, i), a, fly), b, melt);
				const clash = i === 5 && ri === 6;
				const am = own === 0 && f > tAmina;
				const hot = dup && fly > 0.95 && melt < 1;
				items.push(<Cell key={`m${ri}-${i}`} b={pos} v={r[i]} lift={lift} bg={clash && fly > 0.5 ? '#FBE0DC' : hot ? '#FFE9A8' : am ? '#CDEBD8' : fly > 0.98 ? 'white' : bg} o={dup ? 1 - kf(melt, [[0.75, 0], [1, 1]]) : 1} z={dup ? 9 : 8} color={clash && fly > 0.5 ? colors.bad : undefined} bold={i === 1} />);
			});
		}
	});

	/* beat 2: the strings */
	const tStr = beat === 2 ? c('It is the string') : 1e9;
	const tOnly = beat === 2 ? c('Only the member') : 1e9;
	const rowMid = (r: number) => NAME_H + RH * (r + 1.5);
	const mx = payL.xs[1] + wOf(1);
	const nameTag = (x: number, t: string, s: number) => (
		<div style={{position: 'absolute', left: x - 3, top: 0, height: NAME_H, lineHeight: `${NAME_H - 2}px`, background: topic.accent, color: 'white', borderRadius: '12px 12px 0 0', padding: '0 20px', fontFamily: mono, fontWeight: 700, fontSize: 32, transform: `scale(${s})`, transformOrigin: '0 100%', zIndex: 10}}>{t}</div>
	);
	const memRows = 8 - 2 * melt;
	return (
		<Stage>
			{/* the empty place the member columns leave behind */}
			{fly > 0.98 || lift > 0 ? <div style={{position: 'absolute', left: memL.x - 3, top: NAME_H - 3, width: memL.w + 6, height: RH * (memRows + 1) + 6, border: `3px solid ${topic.accent}`, boxSizing: 'border-box', borderRadius: 8, opacity: fly > 0.98 ? 1 : 0, zIndex: 11}} /> : null}
			{fly > 0.98 ? <div style={{position: 'absolute', left: 3, top: NAME_H - 3, width: payL.w + 6, height: RH * 9 + 6, border: `3px solid ${topic.accent}`, boxSizing: 'border-box', borderRadius: 8, zIndex: 11}} /> : null}
			{items}
			{beat === 0 || fly < 0.5 ? (
				<>
					{tag(flatX[1], flatX[3] - flatX[1] + 60, 586, 'a member', TINT.mem, tagMem)}
					{tag(flatX[3] + 110, 200, 586, 'a village', TINT.vil, beat === 0 ? pop(f, fps, c('are about a member') + 16) : 1)}
					{tag(flatX[7], flatX[13] - flatX[7] - 16, 586, 'crops', TINT.crop, beat === 0 ? pop(f, fps, c('are about a member') + 26) : 1)}
					{tag(flatX[13] + 10, 1690 - flatX[13], 586, 'a payment', TINT.pay, tagPay)}
				</>
			) : null}
			{fly > 0.6 ? nameTag(memL.x, 'members', beat === 1 ? pop(f, fps, tMembers) : 1) : null}
			{beat === 2 ? nameTag(6, 'contributions', pop(f, fps, 4)) : null}
			{/* John's two numbers */}
			{melt > 0.9 ? (
				<div style={{position: 'absolute', left: memL.x, top: NAME_H + RH * 7 + 14, fontSize: 34, fontWeight: 700, whiteSpace: 'nowrap', opacity: appear(melt, 0.9, 0.1), color: colors.ink}}>
					John had 2 numbers. Ask him: <span style={{fontFamily: mono, color: colors.good, fontWeight: 800}}>0700000102 ✓</span>
				</div>
			) : null}
			{fly > 0.9 ? (
				<>
					<div style={{position: 'absolute', left: 890, top: 446, width: 690, fontSize: 36, fontWeight: 800, color: colors.muted}}>Waiting for the next steps:</div>
					<div style={{position: 'absolute', left: 890, top: 576, fontSize: 36, fontWeight: 800, color: colors.muted, whiteSpace: 'nowrap'}}>In the next video:</div>
				</>
			) : null}
			{beat === 1 ? (
				<div style={{position: 'absolute', left: 6, top: 478, width: 800, fontSize: 48, fontWeight: 800, opacity: appear(f, tAmina), lineHeight: 1.25}}>
					Amina: <span style={{color: BLUE}}>2</span> payment rows<br />→ <span style={{color: BLUE}}>1</span> member row <span style={{color: colors.good}}>✓</span>
				</div>
			) : null}
			{beat === 2 ? (
				<>
					<svg width={1700} height={650} style={{position: 'absolute', left: 0, top: 0, zIndex: 22}}>
						{FLAT.map((_, r) => {
							const p = kf(f, [[tStr + r * 5, 0], [tStr + 30 + r * 5, 1]]);
							if (p < 0.01) return null;
							const y = rowMid(r) + 18;
							const ty = rowMid(OWNER[r]) + 4;
							const col = OWNER[r] === 0 ? '#C0561B' : OWNER[r] === 1 ? BLUE : '#C98A1B';
							return (
								<g key={r}>
									<path d={`M${mx - 60} ${y} H${payL.right} C${payL.right + 40} ${y} ${memL.x - 40} ${ty} ${memL.x + 4} ${ty}`} fill="none" stroke={col} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
									<circle cx={mx - 60} cy={y} r={7} fill={col} />
									{p > 0.97 ? <circle cx={memL.x + 4} cy={ty} r={7} fill={col} /> : null}
								</g>
							);
						})}
					</svg>
					<div style={{position: 'absolute', left: payL.xs[1] - 4, top: NAME_H - 4, width: wOf(1) + 8, height: RH * 9 + 8, border: `6px solid #C98A1B`, borderRadius: 12, boxSizing: 'border-box', zIndex: 23, opacity: appear(f, tOnly), transform: `scale(${1 + 0.02 * Math.sin(f / 6)})`}} />
					<div style={{position: 'absolute', left: 6, top: 478, width: 830, fontSize: 46, fontWeight: 800, lineHeight: 1.25, opacity: appear(f, tOnly)}}>
						<span style={{fontFamily: mono, background: TINT.key, borderRadius: 10, padding: '0 12px'}}>member_no</span> stays:<br />the string to the member
					</div>
				</>
			) : null}
		</Stage>
	);
};

/* ---------------- crops into rows ---------------- */

const wideCols = [{k: 'member_no', key: true}, {k: 'full_name'}, {k: 'crop1'}, {k: 'acres1', num: true}, {k: 'crop2'}, {k: 'acres2', num: true}, {k: 'crop3'}, {k: 'acres3', num: true}];
const wideRows = M_ROWS.map((m) => [FLAT[m][1], FLAT[m][2], ...FLAT[m].slice(7, 13)]);
const wideSpec: TableSpec = {x: 6, y: 20, fs: 30, rowH: 56, cols: fit(wideCols, wideRows, 30, 20)};
const longRows = MEMBER_CROPS.map((m) => [m.no, m.crop, m.acres]);
const longW = fit([{k: 'member_no', key: true}, {k: 'crop'}, {k: 'acres', num: true}], longRows, 32, 22);
const longSpec: TableSpec = {x: 1694 - longW.reduce((n, k) => n + k.w, 0), y: 0, name: 'member_crops', fs: 32, rowH: 48, cols: longW};

const unfoldCue = cuesFor(lesson, '4-11/UnfoldCrops');
const UnfoldCrops: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = unfoldCue(beats, beat);
	const tHead = [c('crop one'), c('crop two'), c('crop three')];
	const tBreak = c('Repeating columns');
	const tGrace = c('What if');
	const tNo = c('There is no column');
	const tUn = c('So the crops');
	const tAll = c('One row for each');
	const g = geom(wideSpec);
	const lg = geom(longSpec);
	const ghost = appear(f, tGrace + 14) * (1 - appear(f, tUn - 14));
	const startOf = (i: number) => {
		const m = MEMBER_CROPS[i];
		return m.no === 'M003' ? tUn + m.k * 22 : tAll - 14 + i * 5;
	};
	const landed = MEMBER_CROPS.map((_, i) => f > startOf(i) + 26);
	const count = landed.filter(Boolean).length;
	return (
		<Stage>
			<Table
				{...wideSpec}
				rows={wideRows}
				o={appear(f, 0)}
				head={(i) => {
					if (i < 2) return {};
					const k = Math.floor((i - 2) / 2);
					return f > tHead[k] ? {background: f > tBreak && f < tUn ? '#F4B9B0' : TINT.crop} : {};
				}}
				row={(r) => (r === 2 && f > tGrace ? {background: '#FFE9A8'} : {})}
				cell={(r, i) => {
					if (i < 2) return {};
					const k = Math.floor((i - 2) / 2);
					const idx = MEMBER_CROPS.findIndex((m) => m.mi === r && m.k === k);
					return {background: f > tHead[k] && (r !== 2 || f < tGrace) ? 'rgba(205,235,216,0.5)' : undefined, opacity: idx >= 0 && f > startOf(idx) ? 0.22 : 1};
				}}
			/>
			{/* a fourth crop has no column */}
			<div style={{position: 'absolute', left: g.right + 8, top: g.top, width: 170, height: 56 * 7, border: `5px dashed ${colors.bad}`, borderRadius: 12, boxSizing: 'border-box', opacity: ghost}}>
				<div style={{fontFamily: mono, fontWeight: 700, fontSize: 34, color: colors.bad, textAlign: 'center', lineHeight: '50px'}}>crop4 ?</div>
			</div>
			<div style={{position: 'absolute', left: g.right + 50, top: g.rowY(2) - 14, fontSize: 64, opacity: ghost}}>🥜</div>
			<Mark x={g.right + 92} y={g.rowY(5)} ok={false} s={f > tNo ? pop(f, fps, tNo) * ghost : 0} size={90} />
			<div style={{position: 'absolute', left: 6, top: 470, width: 1100, fontSize: 46, fontWeight: 800, color: colors.bad, opacity: appear(f, tBreak) * (1 - appear(f, tUn - 10))}}>
				✗ Repeating columns<div style={{color: colors.ink, fontSize: 42, opacity: appear(f, c('one value'))}}>Rule 1: one value per box, no repeating columns</div>
			</div>
			{/* the new table */}
			{f > tUn - 10 ? <Table {...longSpec} rows={longRows} o={appear(f, tUn - 10)} row={(r) => ({opacity: landed[r] ? 1 : 0, background: MEMBER_CROPS[r].no === 'M003' ? '#FFE9A8' : undefined})} /> : null}
			{MEMBER_CROPS.map((m, i) => {
				const s = startOf(i);
				const p = kf(f, [[s, 0], [s + 27, 1]]);
				if (f < s || landed[i]) return null;
				const x = interpolate(p, [0, 1], [g.colX(2 + 2 * m.k), lg.colX(1)]);
				const y = interpolate(p, [0, 1], [g.rowY(m.mi), lg.rowY(i)]) - Math.sin(p * Math.PI) * 50;
				return (
					<div key={i} style={{position: 'absolute', left: x, top: y, height: 50, lineHeight: '48px', background: TINT.crop, border: `3px solid ${colors.good}`, borderRadius: 10, padding: '0 12px', fontFamily: mono, fontSize: 32, fontWeight: 800, whiteSpace: 'pre', zIndex: 30}}>
						{m.crop} <span style={{color: BLUE}}>{m.acres}</span>
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 60, top: 460, width: 1000, display: 'flex', alignItems: 'center', gap: 30, opacity: appear(f, tUn)}}>
				<span style={{fontSize: 170, fontWeight: 800, color: BLUE, lineHeight: 1, width: 210, textAlign: 'right'}}>{count}</span>
				<span style={{fontSize: 50, fontWeight: 800, lineHeight: 1.2}}>rows<br />1 row = 1 member + 1 crop</span>
			</div>
		</Stage>
	);
};

/* ---------------- many to many ---------------- */

const mmRows = M_ROWS.map((m) => [FLAT[m][1], FLAT[m][2]]);
const mmMem: TableSpec = {x: 6, y: 90, name: 'members', fs: 33, rowH: 60, cols: fit([{k: 'member_no', key: true}, {k: 'full_name'}], mmRows, 33)};
const mmLink: TableSpec = {x: 655, y: 0, name: 'member_crops', fs: 33, rowH: 49, cols: fit([{k: 'member_no', key: true}, {k: 'crop_id', key: true}, {k: 'acres', num: true}], longRows.map((r) => [r[0], '1', r[2]]), 33)};
const mmCrop: TableSpec = {x: 1335, y: 130, name: 'crops', fs: 33, rowH: 70, cols: fit([{k: 'crop_id', key: true}, {k: 'crop_name'}], CROPS.map((x) => ['1', x]), 33)};
const mmCue = cuesFor(lesson, '4-11/ManyToMany');
const ManyToMany: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = mmCue(beats, beat);
	const tGrace = c('grows many');
	const tMaize = c('is grown by');
	const tMM = c('That is many-to-many');
	const tLink = c('is a linking table');
	const tTwo = c('Each row has');
	const tM = c('one to the member');
	const tC = c('one to the crop');
	const gm = geom(mmMem);
	const gl = geom(mmLink);
	const gc = geom(mmCrop);
	// at the start the crop words walk to their own table and leave the number
	const wordGo = (i: number) => kf(f, [[2 + i * 1.5, 0], [26 + i * 1.5, 1]]);
	const list: Str[] = [];
	MEMBER_CROPS.forEach((m, i) => {
		const cid = CROPS.indexOf(m.crop);
		const grace = m.no === 'M003';
		const maize = cid === 0;
		const focusM = f < tMaize - 6 ? 1 : f < tTwo ? 0.25 : 1;
		list.push({x1: gm.right, y1: gm.midY(m.mi), x2: mmLink.x, y2: gl.midY(i), p: kf(f, grace ? [[tGrace + i * 3 - 6, 0], [tGrace + i * 3 + 18, 1]] : [[tM + i * 2, 0], [tM + 18 + i * 2, 1]]), color: grace ? '#C0561B' : '#C98A1B', w: grace ? 7 : 4, o: grace ? focusM : 0.75});
		list.push({x1: gl.right, y1: gl.midY(i), x2: mmCrop.x, y2: gc.midY(cid), p: kf(f, maize ? [[tMaize + i * 2, 0], [tMaize + 22 + i * 2, 1]] : [[tC + i * 2, 0], [tC + 18 + i * 2, 1]]), color: maize ? '#2E8B57' : '#7FB593', w: maize ? 7 : 4, o: maize ? 1 : 0.85});
	});
	const badge = (x: number, y: number, n: number, at: number, col: string) => (
		<div style={{position: 'absolute', left: x, top: y, width: 70, height: 70, borderRadius: 35, background: col, color: 'white', textAlign: 'center', lineHeight: '68px', fontSize: 44, fontWeight: 900, zIndex: 40, transform: `scale(${f > at ? pop(f, fps, at) : 0})`}}>{n}</div>
	);
	return (
		<Stage>
			<Table {...mmMem} rows={mmRows} row={(r) => (r === 2 && f > tGrace - 8 && (f < tMaize || f > tTwo) ? {background: '#FFE0B8'} : {})} />
			<Table
				{...mmLink}
				rows={MEMBER_CROPS.map((m, i) => [m.no, wordGo(i) > 0.3 ? String(CROPS.indexOf(m.crop) + 1) : m.crop, m.acres])}
				row={(r) => {
					const m = MEMBER_CROPS[r];
					if (f > tMaize - 6 && f < tMM + 10) return m.crop === 'maize' ? {background: '#CDEBD8'} : {};
					if (f > tGrace - 8 && f < tMaize - 6) return m.no === 'M003' ? {background: '#FFE0B8'} : {};
					return {};
				}}
			/>
			<Table {...mmCrop} rows={CROPS.map((x, i) => [String(i + 1), x])} o={appear(f, 2)} row={(r) => (r === 0 && f > tMaize - 6 ? {background: '#CDEBD8'} : {})} />
			{MEMBER_CROPS.map((m, i) => {
				const p = wordGo(i);
				if (p >= 0.99 || p < 0.02) return null;
				return <div key={i} style={{position: 'absolute', left: interpolate(p, [0, 1], [gl.colX(1), gc.colX(1)]), top: interpolate(p, [0, 1], [gl.rowY(i), gc.rowY(CROPS.indexOf(m.crop)) + 8]), fontFamily: mono, fontSize: 34, fontWeight: 800, color: colors.good, zIndex: 30, background: 'rgba(255,255,255,0.85)', borderRadius: 8, padding: '0 8px'}}>{m.crop}</div>;
			})}
			<Strings list={list} />
			{badge(gm.right + 14, gm.midY(2) - 112, 3, tGrace + 20, '#C0561B')}
			{badge(gc.right - 60, gc.midY(0) - 35, 5, tMaize + 28, colors.good)}
			<div style={{position: 'absolute', left: 6, top: 6, width: 560, fontSize: 46, fontWeight: 800, opacity: appear(f, tMM)}}>many-to-many</div>
			<div style={{position: 'absolute', left: 1140, top: 566, width: 560, textAlign: 'center', fontSize: 44, fontWeight: 800, opacity: appear(f, tLink)}}>← the linking table</div>
			<div style={{position: 'absolute', left: 6, top: 588, width: 600, fontSize: 44, fontWeight: 800, opacity: appear(f, tTwo)}}>2 strings on each row →</div>
		</Stage>
	);
};

/* ---------------- join ---------------- */

const jcRows = FLAT.map((r) => [r[1], r[13], r[14], r[15]]);
const jcCols = fit([{k: 'member_no', key: true}, {k: 'paid_on'}, {k: 'amount', num: true}, {k: 'method'}], jcRows, 31, 20);
const jmRows = M_ROWS.map((m) => [FLAT[m][1], FLAT[m][2], FLAT[m][5]]);
const jmCols = fit([{k: 'member_no', key: true}, {k: 'full_name'}, {k: 'phone'}], jmRows, 31, 20);
const jcSpec: TableSpec = {x: 6, y: 0, name: 'contributions', fs: 31, rowH: 46, cols: jcCols};
const jmSpec: TableSpec = {x: 1694 - jmCols.reduce((n, k) => n + k.w, 0), y: 0, name: 'members', fs: 31, rowH: 46, cols: jmCols};
const joinCue = cuesFor(lesson, '4-11/JoinBack');
const JoinBack: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = joinCue(beats, beat);
	const tJoin = c('A join');
	const tGlue = c('glues');
	const tOne = c('in one question');
	const tSplit = c('Split for');
	const tRead = c('Join for');
	const gc = geom(jcSpec);
	const gm = geom(jmSpec);
	const outX = gc.right + 3;
	const fullW = jmCols[1].w;
	const phoneW = jmCols[2].w;
	const all = kf(f, [[tGlue + 60, 0], [tGlue + 80, 1]]);
	const fade = kf(f, [[tGlue + 40, 0], [tGlue + 62, 1]]);
	const sqlA = 'SELECT c.member_no, c.paid_on, c.amount, c.method, m.full_name, m.phone';
	const shown = Math.floor(interpolate(f, [tJoin - 30, tJoin + 4], [0, sqlA.length], clamp));
	return (
		<Stage>
			{f < tJoin ? (
				<div style={{position: 'absolute', left: 6, top: 496, display: 'flex', alignItems: 'center', gap: 24, opacity: appear(f, 6) * (1 - appear(f, tJoin - 36, 10))}}>
					<span style={{fontSize: 120, lineHeight: 1}}>👩🏾‍💼</span>
					<span style={{fontSize: 48, fontWeight: 800, background: 'white', border: `4px solid ${topic.accent}`, borderRadius: 24, padding: '14px 30px'}}>“I want one long sheet, please.”</span>
				</div>
			) : null}
			<Table {...jcSpec} name={all > 0.5 ? 'the long sheet' : 'contributions'} color={all > 0.5 ? colors.good : undefined} rows={jcRows} row={(r) => ((r === 1 || r === 6) && all > 0.9 ? {background: '#E3F3EA'} : {})} />
			<Table {...jmSpec} rows={jmRows} o={1 - fade} />
			<Strings list={FLAT.map((_, r) => ({x1: gc.right, y1: gc.midY(r), x2: jmSpec.x, y2: gm.midY(OWNER[r]), p: kf(f, [[tJoin + r * 3 - 8, 0], [tJoin + 12 + r * 3, 1]]), o: 1 - fade}))} />
			{/* headings and cells glide over and stick on */}
			{[1, 2].map((k) => {
				const p = kf(f, [[tGlue, 0], [tGlue + 40, 1]]);
				if (f < tGlue) return null;
				const tx = outX + (k === 1 ? 0 : fullW);
				const w = k === 1 ? fullW : phoneW;
				return (
					<React.Fragment key={k}>
						<div style={{position: 'absolute', left: interpolate(p, [0, 1], [gm.colX(k), tx]), top: gc.top, width: w, height: 46, background: '#CDEBD8', fontFamily: mono, fontWeight: 700, fontSize: 31, lineHeight: '46px', paddingLeft: 10, boxSizing: 'border-box', zIndex: 26, opacity: appear(f, tGlue, 6)}}>{jmCols[k].k}</div>
						{FLAT.map((_, r) => {
							const q = kf(f, [[tGlue + r * 3, 0], [tGlue + 34 + r * 3, 1]]);
							const john = OWNER[r] === 1;
							return (
								<div key={r} style={{position: 'absolute', left: interpolate(q, [0, 1], [gm.colX(k), tx]), top: interpolate(q, [0, 1], [gm.rowY(OWNER[r]), gc.rowY(r)]), width: w, height: 46, background: john && all > 0.9 ? '#CDEBD8' : '#F2FAF5', borderTop: `1px solid ${colors.line}`, boxSizing: 'border-box', fontFamily: mono, fontWeight: john && k === 2 && all > 0.9 ? 800 : 500, fontSize: 31, lineHeight: '44px', paddingLeft: 10, whiteSpace: 'pre', zIndex: 25, opacity: appear(f, tGlue + r * 3, 5), color: john && k === 2 && all > 0.9 ? colors.good : colors.ink}}>
									{jmRows[OWNER[r]][k]}
								</div>
							);
						})}
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: outX - 1, top: gc.top - 3, width: fullW + phoneW + 4, height: 46 * 9 + 6, border: `3px solid ${colors.good}`, borderLeft: 'none', borderRadius: '0 10px 10px 0', boxSizing: 'border-box', zIndex: 27, opacity: all}} />
			{[1, 6].map((r) => <Mark key={r} x={outX + fullW + phoneW + 34} y={gc.midY(r)} ok s={all > 0.9 ? pop(f, fps, tGlue + 84 + r * 2) : 0} size={48} />)}
			{f > tJoin - 32 ? (
				<div style={{position: 'absolute', left: 6, top: 500, width: 1360, background: '#1E2420', color: '#E8EDE9', borderRadius: 18, padding: '16px 24px', boxSizing: 'border-box', fontFamily: mono, fontSize: 32, fontWeight: 600, lineHeight: 1.45, whiteSpace: 'pre', border: `5px solid ${f > tOne && f < tOne + 40 ? '#FFD479' : '#1E2420'}`, opacity: appear(f, tJoin - 32, 8)}}>
					<div>{sqlA.slice(0, shown)}</div>
					<div style={{opacity: appear(f, tJoin - 2, 8)}}>FROM contributions AS c <Kw hot>JOIN members AS m</Kw> ON c.member_no = m.member_no;</div>
				</div>
			) : null}
			{[
				{at: tSplit, t: 'Split', s: 'for storing', e: '🗃️', y: 60},
				{at: tRead, t: 'Join', s: 'for reading', e: '📄', y: 270},
			].map((b) => (
				<div key={b.t} style={{position: 'absolute', left: 1300, top: b.y, width: 390, height: 180, borderRadius: 26, background: 'white', border: `5px solid ${topic.accent}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 16, paddingLeft: 20, transform: `scale(${f > b.at ? pop(f, fps, b.at) : 0})`}}>
					<span style={{fontSize: 90}}>{b.e}</span>
					<span style={{fontSize: 56, fontWeight: 900, lineHeight: 1.1, color: topic.accent}}>{b.t}<br /><span style={{fontSize: 38, color: colors.ink}}>{b.s}</span></span>
				</div>
			))}
		</Stage>
	);
};

/* ---------------- try and answer ---------------- */

const triCols = (fs: number, pad: number) => fit([{k: 'member_no'}, {k: 'crop'}, {k: 'acres', num: true}], [['M001', 'maize  ', '2']], fs, pad);
const AminaEmpty: Visual = ({beatFrame: f}) => (
	<Stage w={1000} h={300}>
		<Table x={6} y={8} name="member_crops" fs={42} rowH={64} cols={triCols(42, 60)} rows={[['', '', ''], ['', '', '']]} />
		<div style={{position: 'absolute', left: 745, top: 60, fontSize: 40, fontWeight: 700, lineHeight: 1.35, opacity: appear(f, 40)}}>
			👩🏾 M001<br />🌽 maize <span style={{color: BLUE}}>2</span><br />🫘 beans <span style={{color: BLUE}}>1</span>
		</div>
	</Stage>
);
const amCue = cuesFor(lesson, '4-11/AminaAnswer');
const amSpec: TableSpec = {x: 330, y: 70, name: 'member_crops', fs: 66, rowH: 112, cols: triCols(66, 80)};
const AminaAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = amCue(beats, beat);
	const at = [[c('M zero'), c('maize'), c('two.')], [c('beans') - 26, c('beans'), c('one.', true) - 14]];
	const vals = [['M001', 'maize', '2'], ['M001', 'beans', '1']];
	const g = geom(amSpec);
	return (
		<Stage>
			<Table {...amSpec} rows={vals.map((r, ri) => r.map((v, i) => <span key={i} style={{display: 'inline-block', opacity: appear(f, at[ri][i], 8), transform: `scale(${pop(f, fps, at[ri][i])})`, transformOrigin: '0 50%'}}>{v}</span>))} />
			{[0, 1].map((r) => <div key={r} style={{position: 'absolute', left: 170, top: g.rowY(r) + 4, fontSize: 88, lineHeight: '104px', opacity: appear(f, at[r][1])}}>{r ? '🫘' : '🌽'}</div>)}
			{[0, 1].map((r) => <Mark key={r} x={g.right + 90} y={g.midY(r)} ok s={f > at[r][2] ? pop(f, fps, at[r][2] + 8) : 0} size={90} />)}
		</Stage>
	);
};

export const visuals = {CardAndSlips, NormaliseSplit, UnfoldCrops, ManyToMany, JoinBack, AminaEmpty, AminaAnswer};
