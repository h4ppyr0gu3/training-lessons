import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-12.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Mark, kf} from './1-13';
import {DbIcon} from './3-15';
import {Stage, Strings, Table, cuesFor, fit, geom, quizReveal} from './4-09';
import type {TableSpec} from './4-09';
import {TINT} from './4-11';

/*
 * Lesson 4.12 "The normal forms in plain words".
 * Exports: Arch (a gate with a name), GateStrip (which gate are we at),
 * Arc (an arrow that bends over a table: "this column depends on that one"),
 * TableCard (table name, its columns, number of rows).
 */

const STONE = '#8C7B68';

export const Arch: React.FC<{x: number; y: number; w: number; h: number; label: string; tone?: string; o?: number; s?: number}> = ({x, y, w, h, label, tone = STONE, o = 1, s = 1}) => {
	const t = w * 0.15;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `scale(${s})`, transformOrigin: '50% 100%'}}>
			<svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>
				<path d={`M0 ${h} V${w * 0.42} A${w / 2} ${w * 0.42} 0 0 1 ${w} ${w * 0.42} V${h} H${w - t} V${w * 0.5} A${w / 2 - t} ${w * 0.3} 0 0 0 ${t} ${w * 0.5} V${h} Z`} fill={tone} stroke="rgba(0,0,0,0.25)" strokeWidth={3} />
			</svg>
			<div style={{position: 'absolute', left: '50%', top: w * 0.05, transform: 'translateX(-50%)', background: 'white', border: `4px solid ${tone}`, borderRadius: 12, padding: `0 ${w * 0.06}px`, fontSize: w * 0.2, fontWeight: 900, color: tone === STONE ? colors.ink : tone, whiteSpace: 'nowrap', lineHeight: 1.25}}>{label}</div>
		</div>
	);
};

export const GateStrip: React.FC<{now: number; f: number}> = ({now, f}) => {
	const topic = useTopic();
	return (
		<>
			{['1NF', '2NF', '3NF'].map((g, i) => (
				<Arch key={g} x={0} y={10 + i * 208} w={150} h={180} label={g} tone={i < now ? colors.good : i === now ? topic.accent : '#CFC4B2'} s={i === now ? 1 + 0.03 * Math.sin(f / 9) : 1} />
			))}
		</>
	);
};

/** An arrow that bends over (or under) a table, from column centre x1 to x2. */
export const Arc: React.FC<{x1: number; x2: number; y: number; h: number; p: number; color?: string; o?: number; w?: number}> = ({x1, x2, y, h, p, color = colors.good, o = 1, w = 8}) => {
	if (p < 0.01) return null;
	const top = y - h * 1.33;
	const d = `M${x1} ${y} C${x1 + (x2 - x1) * 0.15} ${top} ${x2 - (x2 - x1) * 0.15} ${top} ${x2} ${y}`;
	const dir = h > 0 ? 1 : -1;
	return (
		<svg width={1700} height={650} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 30, opacity: o}}>
			<path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
			{p > 0.96 ? <path d={`M${x2 - 17} ${y - 20 * dir} L${x2 + 1} ${y + 6 * dir} L${x2 + 17} ${y - 22 * dir}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /> : null}
		</svg>
	);
};

const Chip: React.FC<{x: number; y: number; t: string; bg: string; s?: number; o?: number; fs?: number; bad?: boolean; z?: number; rot?: number}> = ({x, y, t, bg, s = 1, o = 1, fs = 34, bad, z = 20, rot = 0}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${s})`, background: bg, border: `4px solid ${bad ? colors.bad : 'rgba(90,60,30,0.45)'}`, borderRadius: 12, padding: '6px 16px', fontFamily: mono, fontWeight: 800, fontSize: fs, whiteSpace: 'pre', opacity: o, zIndex: z}}>{t}</div>
);

/* ---------------- hook ---------------- */

const hookCue = cuesFor(lesson, '4-12/Promise');
const Promise_: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = hookCue(beats);
	const truth = [c('the truth,'), c('the whole truth'), c('nothing but the truth')];
	const tTable = c('A good table');
	const key = [c('the key,'), c('the whole key'), c('nothing but the key')];
	const pre = ['the ', 'the whole ', 'nothing but the '];
	return (
		<Stage w={760} h={460}>
			<div style={{position: 'absolute', left: 0, top: 150, fontSize: 210, lineHeight: 1, transform: `scale(${pop(f, fps, 2)})`}}>{f < tTable ? '📖' : '📒'}</div>
			<div style={{position: 'absolute', left: 48, top: interpolate(appear(f, 14, 20), [0, 1], [-40, 60]), fontSize: 140, lineHeight: 1}}>🤚🏾</div>
			{pre.map((p, i) => {
				const flip = kf(f, [[key[i] - 4, 0], [key[i] + 12, 1]]);
				return (
					<div key={p} style={{position: 'absolute', left: 250, top: 50 + i * 126, width: 490, height: 104, borderRadius: 22, background: flip > 0.5 ? '#FFF3CF' : 'white', border: `5px solid ${flip > 0.5 ? '#C98A1B' : topic.accent}`, boxSizing: 'border-box', lineHeight: '92px', paddingLeft: 24, fontSize: 41, fontWeight: 800, whiteSpace: 'pre', opacity: appear(f, truth[i]), transform: `translateX(${(1 - appear(f, truth[i])) * 40}px)`}}>
						{p}
						<span style={{display: 'inline-block', color: flip > 0.5 ? '#A86C08' : BLUE, transform: `scaleY(${Math.max(0.03, Math.abs(Math.cos(Math.PI * flip)))})`}}>{flip > 0.5 ? 'key 🔑' : 'truth'}</span>
					</div>
				);
			})}
		</Stage>
	);
};

/* ---------------- three gates ---------------- */

const MessySheet: React.FC<{x: number; y: number; w?: number; rot?: number}> = ({x, y, w = 260, rot = 0}) => {
	const cols = [TINT.pay, TINT.mem, TINT.mem, TINT.vil, TINT.crop, TINT.crop, TINT.crop];
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `rotate(${rot}deg)`, zIndex: 15}}>
			<div style={{fontSize: w * 0.13, fontWeight: 800, textAlign: 'center'}}>the flat sheet</div>
			<div style={{border: `4px solid ${colors.ink}`, borderRadius: 10, overflow: 'hidden', background: 'white'}}>
				{Array.from({length: 6}, (_, r) => (
					<div key={r} style={{display: 'flex', height: w * 0.115, borderBottom: '2px solid rgba(80,60,40,0.3)'}}>
						{cols.map((b, i) => (
							<div key={i} style={{flex: 1, background: b, opacity: r === 0 ? 1 : 0.55, borderRight: '2px solid rgba(80,60,40,0.25)'}} />
						))}
					</div>
				))}
			</div>
		</div>
	);
};
const gatesCue = cuesFor(lesson, '4-12/ThreeGates');
const ThreeGates: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = gatesCue(beats, beat);
	const tG = c('three gates');
	const tEach = c('At each gate');
	const end = beats[beat].dur;
	const gx = [470, 890, 1310];
	const step = (end - tEach - 10) / 3;
	const x = kf(f, [[4, -300], [tG + 20, 110], [tEach + 4, 110]]);
	const mess = [
		{t: 'crop1 crop2 crop3', bg: TINT.crop, p: 'one value per box'},
		{t: 'full_name', bg: TINT.mem, p: 'the whole key'},
		{t: 'district', bg: TINT.vil, p: 'nothing but the key'},
	];
	return (
		<Stage>
			<div style={{position: 'absolute', left: 0, right: 0, top: 470, height: 14, background: '#D9C7A6', borderRadius: 7}} />
			{gx.map((g, i) => (
				<Arch key={g} x={g} y={70} w={330} h={402} label={['1NF', '2NF', '3NF'][i]} tone={f > tEach + i * step ? topic.accent : STONE} s={pop(f, fps, tG - 12 + i * 9)} />
			))}
			<MessySheet x={x} y={250 - (x < 108 ? Math.abs(Math.sin(f / 4)) * 14 : 0)} rot={x < 108 ? Math.sin(f / 4) * 3 : 0} />
			{mess.map((m, i) => {
				const at = tEach + i * step + 2;
				const p = kf(f, [[at, 0], [at + 20, 1]]);
				return (
					<React.Fragment key={m.t}>
						<Chip x={gx[i] + 165} y={interpolate(p, [0, 1], [330, 536])} t={m.t} bg={m.bg} o={p} fs={36} bad />
						<div style={{position: 'absolute', left: gx[i] - 40, width: 410, top: 580, textAlign: 'center', fontSize: 38, fontWeight: 800, opacity: appear(f, at + 14)}}>{m.p}</div>
					</React.Fragment>
				);
			})}
		</Stage>
	);
};

/* ---------------- gate 1 ---------------- */

const oneA: TableSpec = {x: 215, y: 20, fs: 40, rowH: 68, cols: fit([{k: 'member_no', key: true}, {k: 'crops'}], [['M001', 'maize, beans']], 40, 30)};
const oneB: TableSpec = {x: 215, y: 320, fs: 40, rowH: 68, cols: fit([{k: 'member_no', key: true}, {k: 'crop1'}, {k: 'crop2'}, {k: 'crop3'}], [['M001', 'maize', 'beans', '']], 40, 30)};
const oneC: TableSpec = {x: 1170, y: 160, name: 'member_crops', fs: 40, rowH: 76, cols: fit([{k: 'member_no', key: true}, {k: 'crop'}, {k: 'acres', num: true}], [['M001', 'maize', '2']], 40, 34)};
const oneCue = cuesFor(lesson, '4-12/GateOne');
const GateOne: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = oneCue(beats, beat);
	const tVal = c('One value');
	const tNoRep = c('no repeating');
	const tMB = c('Maize comma');
	const tX1 = c('Not allowed');
	const tC1 = c('Crop one');
	const tX2 = c('three? Not allowed') + 24;
	const tRows = c('They become');
	const ga = geom(oneA);
	const gb = geom(oneB);
	const gc = geom(oneC);
	const go = [0, 1].map((r) => kf(f, [[tRows + r * 14, 0], [tRows + 30 + r * 14, 1]]));
	const crops = [['maize', '2'], ['beans', '1']];
	const cut = kf(f, [[tRows - 4, 0], [tRows + 10, 1]]);
	return (
		<Stage>
			<GateStrip now={0} f={f} />
			<Table {...oneA} rows={[['M001', cut < 0.5 ? 'maize, beans' : '']]} o={appear(f, tVal - 6)} cell={(_, i) => (i === 1 && f > tMB && f < tRows + 20 ? {background: f > tX1 ? '#FBE0DC' : '#FFE9A8', color: f > tX1 ? colors.bad : colors.ink, fontWeight: 800} : {})} />
			<div style={{position: 'absolute', left: 215, top: ga.bottom(1) + 12, fontSize: 40, fontWeight: 800, color: colors.bad, opacity: appear(f, tX1)}}>2 values in 1 box</div>
			<Mark x={ga.right + 66} y={ga.midY(0)} ok={false} s={f > tX1 && f < tRows ? pop(f, fps, tX1) : 0} size={92} />
			<Table {...oneB} rows={[['M001', go[0] > 0.02 ? '' : 'maize', go[1] > 0.02 ? '' : 'beans', '']]} o={appear(f, tNoRep - 6)} head={(i) => (i > 0 && f > tC1 + (i - 1) * 16 ? {background: f > tX2 ? '#F4B9B0' : '#FFE9A8'} : {})} />
			<div style={{position: 'absolute', left: 215, top: gb.bottom(1) + 12, fontSize: 40, fontWeight: 800, color: colors.bad, opacity: appear(f, tX2)}}>The same column, 3 times</div>
			<Mark x={gb.right + 66} y={gb.midY(0)} ok={false} s={f > tX2 && f < tRows ? pop(f, fps, tX2) : 0} size={92} />
			<Table {...oneC} rows={crops.map((r) => ['M001', ...r])} o={appear(f, tRows - 8)} row={(r) => ({opacity: go[r] > 0.97 ? 1 : 0, background: '#E3F3EA'})} />
			{crops.map((r, i) => {
				const p = go[i];
				if (p < 0.02 || p > 0.97) return null;
				return (
					<React.Fragment key={r[0]}>
						<Chip x={interpolate(p, [0, 1], [ga.colX(1) + 70 + i * 160, gc.colX(1) + 70])} y={interpolate(p, [0, 1], [ga.midY(0), gc.midY(i)])} t={r[0]} bg={TINT.crop} fs={40} />
						<Chip x={interpolate(p, [0, 1], [gb.colX(1 + i) + 70, gc.colX(1) + 70])} y={interpolate(p, [0, 1], [gb.midY(0), gc.midY(i)])} t={r[0]} bg={TINT.crop} fs={40} />
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: 1150, top: gc.bottom(2) + 24, width: 540, fontSize: 46, fontWeight: 800, textAlign: 'center', color: colors.good, transform: `scale(${f > tRows + 46 ? pop(f, fps, tRows + 46) : 0})`}}>✓ 1 box, 1 value</div>
		</Stage>
	);
};

/* ---------------- gate 2 ---------------- */

const twoRows = [['M001', '1', 'Amina Okello', '2'], ['M001', '2', 'Amina Okello', '1'], ['M003', '3', 'Grace Mwangi', '0.5']];
const twoFull: TableSpec = {x: 200, y: 40, name: 'member_crops', fs: 40, rowH: 66, cols: fit([{k: 'member_no', key: true}, {k: 'crop_id', key: true}, {k: 'full_name'}, {k: 'acres', num: true}], twoRows, 40, 26)};
const twoMem: TableSpec = {x: 1180, y: 150, name: 'members', fs: 38, rowH: 66, cols: fit([{k: 'member_no', key: true}, {k: 'full_name'}], [['M001', 'Amina Okello']], 38, 24)};
const twoCue = cuesFor(lesson, '4-12/GateTwo');
const GateTwo: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = twoCue(beats, beat);
	const tPair = c('the key is a pair');
	const tAc = c('Acres needs both');
	const tMaize = c('two acres of maize');
	const tBeans = c('one of beans');
	const tStay = c('So acres stays');
	const tHalf = c('needs only half');
	const tName = c("The member's name");
	const tLeave = c('So the name leaves');
	const gone = kf(f, [[tLeave, 0], [tLeave + 34, 1]]);
	const g0 = geom(twoFull);
	const gm = geom(twoMem);
	const nameW = twoFull.cols[2].w;
	const w3 = nameW * (1 - kf(f, [[tLeave + 14, 0], [tLeave + 38, 1]]));
	const spec: TableSpec = {...twoFull, cols: twoFull.cols.map((k, i) => (i === 2 ? {...k, w: w3} : k))};
	const g = geom(spec);
	const mid = (i: number) => g.colX(i) + spec.cols[i].w / 2;
	const red = f > tHalf;
	const arcO = interpolate(f, [tName - 8, tName, tLeave + 30, tLeave + 44], [1, 0.15, 0.15, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const line = (y: number, at: number, col: string, t: React.ReactNode) => <div style={{position: 'absolute', left: 200, top: y, fontSize: 44, fontWeight: 800, color: col, opacity: appear(f, at), whiteSpace: 'nowrap'}}>{t}</div>;
	return (
		<Stage>
			<GateStrip now={1} f={f} />
			<Table
				{...spec}
				rows={twoRows.map((r) => [r[0], r[1], gone > 0.01 ? '' : r[2], r[3]])}
				head={(i) => (i === 2 ? {background: red ? '#F4B9B0' : undefined, color: gone > 0.01 ? 'transparent' : undefined, padding: w3 < 40 ? 0 : '0 0 0 11px', overflow: 'hidden'} : i === 3 && f > tStay ? {background: '#BFE3CD'} : {})}
				cell={(r, i) => {
					if (i === 2) return {background: red ? '#FBE0DC' : undefined, padding: w3 < 40 ? 0 : '0 0 0 11px', overflow: 'hidden'};
					if (i === 3 && f > tAc) return {background: (r === 0 && f > tMaize) || (r === 1 && f > tBeans) ? '#BFE3CD' : '#E3F3EA', fontWeight: 800};
					if (i === 1 && ((r === 0 && f > tMaize) || (r === 1 && f > tBeans)) && f < tStay) return {background: '#FFE9A8'};
					return {};
				}}
			/>
			{/* the pair */}
			<div style={{position: 'absolute', left: spec.x - 8, top: g.top - 8, width: spec.cols[0].w + spec.cols[1].w + 8, height: 66 * 4 + 16, border: '7px solid #C98A1B', borderRadius: 14, boxSizing: 'border-box', zIndex: 20, opacity: appear(f, tPair)}} />
			<div style={{position: 'absolute', left: g0.right + 20, top: g.rowY(0) + 6, fontSize: 36, fontWeight: 800, color: colors.muted, lineHeight: '66px', whiteSpace: 'nowrap', opacity: appear(f, tMaize) * (1 - appear(f, tHalf - 10))}}>← maize</div>
			<div style={{position: 'absolute', left: g0.right + 20, top: g.rowY(1), fontSize: 36, fontWeight: 800, color: colors.muted, lineHeight: '66px', whiteSpace: 'nowrap', opacity: appear(f, tBeans) * (1 - appear(f, tHalf - 10))}}>← beans</div>
			<Arc x1={mid(0)} x2={mid(3) + 18} y={g.bottom(3) + 22} h={-122} p={kf(f, [[tAc, 0], [tAc + 26, 1]])} o={arcO} />
			<Arc x1={mid(1)} x2={mid(3) - 18} y={g.bottom(3) + 22} h={-84} p={kf(f, [[tAc + 12, 0], [tAc + 36, 1]])} o={arcO} />
			{gone < 0.05 ? <Arc x1={mid(0)} x2={mid(2)} y={g.bottom(3) + 22} h={-100} p={kf(f, [[tName, 0], [tName + 30, 1]])} color={red ? colors.bad : '#C98A1B'} /> : null}
			<Mark x={g.right + 8} y={g.top - 20} ok s={f > tStay ? pop(f, fps, tStay) : 0} size={70} />
			{f < tAc ? line(566, tPair, '#A86C08', <>🔑 the key = member_no + crop_id</>) : null}
			{f < tName ? line(566, tAc, colors.good, 'acres needs both halves: it stays') : null}
			{line(566, tHalf, colors.bad, 'full_name needs only member_no: it leaves')}
			{/* its own table */}
			{f > tLeave - 6 ? <Table {...twoMem} rows={[['M001', gone > 0.97 ? 'Amina Okello' : ''], ['M003', gone > 0.97 ? 'Grace Mwangi' : '']]} o={appear(f, tLeave - 6)} head={(i) => (i === 1 ? {background: '#BFE3CD', color: gone > 0.97 ? undefined : 'transparent'} : {})} /> : null}
			{gone > 0.01 && gone < 0.97
				? ['full_name', ...twoRows.map((r) => r[2])].map((v, i) => {
						const to = i === 0 ? gm.top : gm.rowY(i === 3 ? 1 : 0);
						return (
							<div key={i} style={{position: 'absolute', left: interpolate(gone, [0, 1], [g0.colX(2), gm.colX(1)]), top: interpolate(gone, [0, 1], [g0.top + 66 * i, to]) - Math.sin(gone * Math.PI) * 60, width: nameW, height: 66, lineHeight: '64px', background: i ? '#FFF6E6' : TINT.mem, border: '2px solid rgba(90,60,30,0.35)', boxSizing: 'border-box', paddingLeft: 11, fontFamily: mono, fontSize: 39, fontWeight: i ? 600 : 800, whiteSpace: 'pre', zIndex: 35, boxShadow: '0 14px 18px rgba(0,0,0,0.12)'}}>{v}</div>
						);
					})
				: null}
			<Strings z={24} list={[0, 1, 2].map((r) => ({x1: g.right, y1: g.midY(r), x2: twoMem.x, y2: gm.midY(r === 2 ? 1 : 0), p: kf(f, [[tLeave + 38 + r * 4, 0], [tLeave + 56 + r * 4, 1]])}))} />
		</Stage>
	);
};

/* ---------------- gate 3 ---------------- */

const thRows = [
	['M001', 'Amina Okello', 'Riverside', 'North'],
	['M002', 'John Banda', 'Hillside', 'North'],
	['M003', 'Grace Mwangi', 'Valley', 'South'],
	['M004', 'Peter Phiri', 'Riverside', 'North'],
	['M005', 'Mary Achieng', 'Hillside', 'North'],
	['M006', 'Joseph Tembo', 'Valley', 'South'],
];
const VILLAGES = [['Riverside', 'North'], ['Hillside', 'North'], ['Valley', 'South']];
const vOf = (r: number) => VILLAGES.findIndex((v) => v[0] === thRows[r][2]);
const thFull: TableSpec = {x: 200, y: 0, name: 'members', fs: 38, rowH: 56, cols: fit([{k: 'member_no', key: true}, {k: 'full_name'}, {k: 'village'}, {k: 'district'}], thRows, 38, 26)};
const thVil: TableSpec = {x: 1266, y: 110, name: 'villages', fs: 38, rowH: 62, cols: fit([{k: 'village', key: true}, {k: 'district'}], VILLAGES, 38, 26)};
const thCue = cuesFor(lesson, '4-12/GateThree');
const GateThree: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = thCue(beats, beat);
	const tAsk = c('Is district');
	const tNo = c('No. Everyone');
	const tRiv = c('Everyone in');
	const tDep = c('District depends');
	const tMove = c('So it moves');
	const p = kf(f, [[tMove, 0], [tMove + 40, 1]]);
	const wD = thFull.cols[3].w * (1 - kf(f, [[tMove + 14, 0], [tMove + 40, 1]]));
	const spec: TableSpec = {...thFull, cols: thFull.cols.map((k, i) => (i === 3 ? {...k, w: wD} : k))};
	const g0 = geom(thFull);
	const g = geom(spec);
	const gv = geom(thVil);
	const mid = (i: number) => g0.colX(i) + thFull.cols[i].w / 2;
	const riv = f > tRiv && f < tDep;
	const cap = (at: number, until: number, col: string, t: string) => <div style={{position: 'absolute', left: 200, top: 588, fontSize: 44, fontWeight: 800, color: col, whiteSpace: 'nowrap', opacity: appear(f, at) * (1 - appear(f, until, 8))}}>{t}</div>;
	return (
		<Stage>
			<GateStrip now={2} f={f} />
			<Table
				{...spec}
				rows={thRows.map((r) => [r[0], r[1], r[2], p > 0.01 ? '' : r[3]])}
				head={(i) => (i === 3 ? {background: f > tNo ? '#F4B9B0' : f > tAsk ? '#FFE9A8' : undefined, color: p > 0.01 ? 'transparent' : undefined, padding: wD < 40 ? 0 : '0 0 0 11px', overflow: 'hidden'} : i === 2 && f > tDep ? {background: '#BFE3CD'} : {})}
				cell={(r, i) => {
					const pad = i === 3 ? {padding: wD < 40 ? 0 : '0 0 0 11px', overflow: 'hidden' as const} : {};
					if (i >= 2 && riv) return {...pad, background: vOf(r) === 0 ? '#FFD479' : undefined, opacity: vOf(r) === 0 ? 1 : 0.45, fontWeight: 800};
					if (i === 3 && f > tDep) return {...pad, background: '#FBE0DC'};
					if (i === 2 && f > tDep) return {background: '#E3F3EA'};
					return pad;
				}}
			/>
			{f < tDep ? <Arc x1={mid(0)} x2={mid(3)} y={g.bottom(6) + 20} h={-92} p={kf(f, [[tAsk, 0], [tAsk + 34, 1]])} color={f > tNo ? colors.bad : '#C98A1B'} /> : null}
			<Mark x={(mid(0) + mid(3)) / 2} y={g.bottom(6) + 112} ok={false} s={f > tNo && f < tDep ? pop(f, fps, tNo) : 0} size={70} />
			{p < 0.02 ? <Arc x1={mid(2) - 30} x2={mid(3)} y={g.bottom(6) + 20} h={-80} p={kf(f, [[tDep, 0], [tDep + 26, 1]])} /> : null}
			{cap(tNo, tRiv, colors.bad, 'Not a fact about the member')}
			{cap(tRiv, tDep, colors.ink, 'Riverside → always North')}
			{cap(tDep, tMove, colors.good, 'village → district')}
			{cap(tMove + 50, 1e6, colors.good, 'District: written once for each village ✓')}
			{f > tMove - 6 ? <Table {...thVil} rows={VILLAGES.map((v) => [v[0], p > 0.97 ? v[1] : ''])} o={appear(f, tMove - 6)} head={(i) => (i === 1 ? {background: '#BFE3CD', color: p > 0.97 ? undefined : 'transparent'} : {})} /> : null}
			{p > 0.01 && p < 0.97
				? ['district', ...thRows.map((r) => r[3])].map((v, i) => (
						<div key={i} style={{position: 'absolute', left: interpolate(p, [0, 1], [g0.colX(3), gv.colX(1)]), top: interpolate(p, [0, 1], [g0.top + 56 * i, i === 0 ? gv.top : gv.rowY(vOf(i - 1))]) - Math.sin(p * Math.PI) * 40, width: thFull.cols[3].w, height: 58, lineHeight: '56px', background: i ? '#F3ECFA' : TINT.vil, border: '2px solid rgba(90,60,30,0.35)', boxSizing: 'border-box', paddingLeft: 11, fontFamily: mono, fontSize: 38, fontWeight: i ? 600 : 800, whiteSpace: 'pre', zIndex: 35, boxShadow: '0 14px 18px rgba(0,0,0,0.12)'}}>{v}</div>
					))
				: null}
			<Strings z={24} list={thRows.map((_, r) => ({x1: g.right, y1: g.midY(r), x2: thVil.x, y2: gv.midY(vOf(r)), p: kf(f, [[tMove + 42 + r * 3, 0], [tMove + 62 + r * 3, 1]]), color: ['#C0561B', BLUE, '#7A55A8'][vOf(r)]}))} />
		</Stage>
	);
};

/* ---------------- five tables ---------------- */

export const TableCard: React.FC<{x: number; y: number; w: number; name: string; cols: string[]; keys?: string[]; links?: string[]; rows?: string; emoji?: string; s?: number; fs?: number; rowH?: number; about?: string; aboutO?: number; hot?: boolean; z?: number}> = ({x, y, w, name, cols, keys = [], links = [], rows, emoji, s = 1, fs = 33, rowH = 46, about, aboutO = 1, hot, z = 5}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${s})`, zIndex: z}}>
			<div style={{border: `4px solid ${hot ? colors.good : topic.accent}`, borderRadius: 14, overflow: 'hidden', background: 'white', boxShadow: '0 8px 0 rgba(0,0,0,0.07)'}}>
				<div style={{background: hot ? colors.good : topic.accent, color: 'white', height: 56, lineHeight: '52px', padding: '0 12px', fontFamily: mono, fontWeight: 700, fontSize: fs + 2, display: 'flex', justifyContent: 'space-between', whiteSpace: 'nowrap'}}>
					<span>{name}</span>
					<span style={{fontSize: fs}}>{emoji}</span>
				</div>
				{cols.map((k) => (
					<div key={k} style={{height: rowH, lineHeight: `${rowH - 2}px`, padding: '0 12px', fontFamily: mono, fontSize: fs, fontWeight: keys.includes(k) ? 800 : 500, background: keys.includes(k) ? TINT.key : links.includes(k) ? '#FFF3CF' : undefined, borderTop: `1px solid ${colors.line}`, boxSizing: 'border-box', whiteSpace: 'nowrap', display: 'flex', justifyContent: 'space-between'}}>
						<span>{k}</span>
						{keys.includes(k) ? <span style={{fontSize: fs * 0.8}}>🔑</span> : null}
					</div>
				))}
			</div>
			{rows || about ? (
				<div style={{fontSize: 34, fontWeight: 800, marginTop: 10, whiteSpace: 'nowrap'}}>
					{rows ? <span style={{color: BLUE}}>{rows}</span> : null}
					{about ? <span style={{opacity: aboutO}}> · {about}</span> : null}
				</div>
			) : null}
		</div>
	);
};

const fiveCue = cuesFor(lesson, '4-12/FiveTables');
const FIVE = [
	{name: 'villages', x: 4, y: 96, w: 290, e: '🏘️', cols: ['village', 'district'], keys: ['village'], links: [], rows: '3 rows', about: 'a village'},
	{name: 'members', x: 400, y: 4, w: 310, e: '🧑🏾', cols: ['member_no', 'full_name', 'village', 'phone', 'joined'], keys: ['member_no'], links: ['village'], rows: '6 rows', about: 'a member'},
	{name: 'contributions', x: 850, y: 4, w: 370, e: '💵', cols: ['contribution_id', 'member_no', 'paid_on', 'amount', 'method'], keys: ['contribution_id'], links: ['member_no'], rows: '8 rows', about: 'a payment'},
	{name: 'member_crops', x: 850, y: 378, w: 370, e: '🔗', cols: ['member_no', 'crop_id', 'acres'], keys: ['member_no', 'crop_id'], links: [], rows: '11 rows', about: 'who grows what'},
	{name: 'crops', x: 1370, y: 420, w: 320, e: '🌽', cols: ['crop_id', 'crop_name'], keys: ['crop_id'], links: [], rows: '4 rows', about: 'a crop'},
];
const rowOf = (t: number, k: string) => FIVE[t].y + 60 + 46 * (FIVE[t].cols.indexOf(k) + 0.5);
const FiveTables: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = fiveCue(beats, beat);
	const tCome = c('Out of');
	const tEach = c('Each one');
	const tFact = c('Each fact');
	const tStr = c('five tidy', true);
	const links: [number, string, number, string][] = [[0, 'village', 1, 'village'], [1, 'member_no', 2, 'member_no'], [1, 'member_no', 3, 'member_no'], [3, 'crop_id', 4, 'crop_id']];
	const fly = (i: number) => kf(f, [[tCome + i * 11, 0], [tCome + 26 + i * 11, 1]]);
	const settled = kf(f, [[tCome + 72, 0], [tCome + 84, 1]]);
	return (
		<Stage>
			{settled < 1 ? <Arch x={40} y={250} w={330} h={400} label="3NF" tone={colors.good} o={1 - settled} /> : null}
			<Strings z={2} list={links.map(([a, k, b, j], i) => ({x1: FIVE[a].x + FIVE[a].w, y1: rowOf(a, k), x2: FIVE[b].x, y2: rowOf(b, j), p: kf(f, [[tStr + 14 + i * 7, 0], [tStr + 36 + i * 7, 1]]), w: 7}))} />
			{FIVE.map((t, i) => {
				const p = fly(i);
				return p < 0.02 ? null : (
					<div key={t.name} style={{position: 'absolute', left: (1 - p) * (130 - t.x), top: (1 - p) * (380 - t.y), opacity: p}}>
						<TableCard x={t.x} y={t.y} w={t.w} name={t.name} emoji={t.e} cols={t.cols} keys={t.keys} links={t.links} rows={t.rows} about={t.about} aboutO={appear(f, tEach + i * 7)} s={0.4 + 0.6 * p} />
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 1290, top: 60, width: 400, textAlign: 'center', fontSize: 58, fontWeight: 900, color: colors.good, lineHeight: 1.15, transform: `scale(${f > tFact ? pop(f, fps, tFact) : 0})`}}>One fact,<br />one place ✓</div>
			<div style={{position: 'absolute', left: 4, top: 480, width: 640, fontSize: 44, fontWeight: 800, lineHeight: 1.25, opacity: appear(f, tEach) * settled}}>Each table:<br />about one thing</div>
		</Stage>
	);
};

/* ---------------- when copies are fine ---------------- */

const copyCue = cuesFor(lesson, '4-12/CopiesFine');
const CopiesFine: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = copyCue(beats, beat);
	const items = [
		{at: c('a printed report'), t: 'Printed report', s: 'for the meeting', pic: '🖨️'},
		{at: c('a file for'), t: 'File for the bank', s: 'payments.csv', pic: '📄'},
		{at: c('a view made'), t: 'View', s: 'made fresh each time', pic: 'view'},
		{at: c('like the price'), t: 'Price that day', s: 'maize 45: history', pic: '🧾'},
	];
	const tTrue = c('The true copy');
	const pos = (i: number) => ({x: 700 + (i % 2) * 510, y: 8 + Math.floor(i / 2) * 320});
	return (
		<Stage>
			<div style={{position: 'absolute', left: 70, top: 110, transform: `scale(${pop(f, fps, 0) * (f > tTrue ? 1 + 0.05 * Math.abs(Math.sin((f - tTrue) / 9)) : 1)})`}}>
				<DbIcon size={330} color={topic.accent} />
			</div>
			<div style={{position: 'absolute', left: 10, top: 448, width: 450, textAlign: 'center', fontSize: 50, fontWeight: 900, color: f > tTrue ? colors.good : colors.ink, lineHeight: 1.15}}>
				The true copy{f > tTrue ? ' ✓' : ''}
				<div style={{fontSize: 42, fontWeight: 800, color: colors.good, opacity: appear(f, tTrue)}}>one place</div>
			</div>
			<svg width={1700} height={650} style={{position: 'absolute', left: 0, top: 0}}>
				{items.map((it, i) => {
					const q = pos(i);
					const p = kf(f, [[it.at - 10, 0], [it.at + 12, 1]]);
					if (p < 0.01) return null;
					const ty = q.y + 130;
					// right-hand cards are reached through the gap between the rows
					const d = i % 2 === 0 ? `M385 290 C540 290 560 ${ty} ${q.x} ${ty}` : `M385 290 H${q.x - 60} C${q.x - 20} 290 ${q.x + 40} ${i === 1 ? 300 : 280} ${q.x + 90} ${i === 1 ? q.y + 262 : q.y}`;
					return <path key={i} d={d} fill="none" stroke="#C98A1B" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />;
				})}
			</svg>
			{items.map((it, i) => {
				const q = pos(i);
				return (
					<div key={it.t} style={{position: 'absolute', left: q.x, top: q.y, width: 470, height: 262, borderRadius: 26, background: 'white', border: `5px solid ${colors.good}`, boxSizing: 'border-box', textAlign: 'center', transform: `scale(${f > it.at ? pop(f, fps, it.at) : 0})`, zIndex: 5}}>
						<div style={{height: 130, fontSize: 104, lineHeight: '130px'}}>
							{it.pic === 'view' ? (
								<div style={{display: 'inline-block', width: 210, height: 104, marginTop: 14, borderRadius: 12, border: `5px solid ${colors.ink}`, overflow: 'hidden', background: 'white'}}>
									<div style={{height: 22, background: colors.ink}} />
									{[0, 1, 2].map((r) => <div key={r} style={{height: 12, margin: '9px 10px 0', borderRadius: 4, background: r === 0 ? topic.soft : '#CFE1F5', width: `${(82 - r * 14) * appear((f - it.at) % 60, 6 + r * 8, 10)}%`}} />)}
								</div>
							) : it.pic}
						</div>
						<div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.15}}>{it.t}</div>
						<div style={{fontSize: 36, fontWeight: 700, color: colors.muted}}>{it.s}</div>
						<Mark x={436} y={28} ok s={f > it.at ? pop(f, fps, it.at + 12) : 0} size={56} />
					</div>
				);
			})}
		</Stage>
	);
};

/* ---------------- try, answer, quiz ---------------- */

const AcresWaits: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const w = 0.5 + 0.5 * Math.sin(f / 14);
	return (
		<Stage w={1000} h={300}>
			<TableCard x={0} y={110} w={300} name="members" emoji="🧑🏾" cols={['member_no', 'full_name']} keys={['member_no']} fs={36} rowH={52} s={pop(f, fps, 28)} />
			<TableCard x={330} y={110} w={260} name="crops" emoji="🌽" cols={['crop_id', 'crop_name']} keys={['crop_id']} fs={36} rowH={52} s={pop(f, fps, 34)} />
			<TableCard x={620} y={110} w={360} name="member_crops" emoji="🔗" cols={['member_no', 'crop_id']} keys={['member_no', 'crop_id']} fs={36} rowH={52} s={pop(f, fps, 40)} />
			<Chip x={150 + w * 640} y={46} t="acres ?" bg="#FFE9A8" fs={48} />
		</Stage>
	);
};
const acCue = cuesFor(lesson, '4-12/AcresAnswer');
const AcresAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = acCue(beats, beat);
	const tM = c('the member and');
	const tC = c('the crop');
	const tW = c('the whole key');
	const land = kf(f, [[4, 0], [30, 1]]);
	return (
		<Stage>
			<TableCard x={30} y={150} w={400} name="members" emoji="🧑🏾" cols={['member_no', 'full_name']} keys={['member_no']} fs={46} rowH={72} />
			<TableCard x={1290} y={150} w={380} name="crops" emoji="🌽" cols={['crop_id', 'crop_name']} keys={['crop_id']} fs={46} rowH={72} />
			<TableCard x={620} y={90} w={480} name="member_crops" emoji="🔗" cols={['member_no', 'crop_id', land > 0.96 ? 'acres' : ' ']} keys={['member_no', 'crop_id']} fs={50} rowH={84} hot={land > 0.96} />
			{land <= 0.96 ? <Chip x={interpolate(land, [0, 1], [860, 720])} y={interpolate(land, [0, 1], [20, 370])} t="acres" bg="#FFE9A8" fs={50} /> : null}
			<Strings list={[{x1: 430, y1: 250, x2: 620, y2: 192, p: kf(f, [[tM, 0], [tM + 18, 1]]), w: 9}, {x1: 1100, y1: 276, x2: 1290, y2: 250, p: kf(f, [[tC, 0], [tC + 18, 1]]), w: 9}]} />
			<div style={{position: 'absolute', left: 600, top: 142, width: 520, height: 176, border: '9px solid #C98A1B', borderRadius: 18, boxSizing: 'border-box', zIndex: 25, opacity: appear(f, tW - 10)}} />
			<div style={{position: 'absolute', left: 0, right: 0, top: 480, textAlign: 'center', fontSize: 58, fontWeight: 900, color: colors.good, transform: `scale(${f > tW - 10 ? pop(f, fps, tW - 10) : 0})`}}>member + crop = the whole key ✓</div>
		</Stage>
	);
};

const GatesQuiz: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const show = quizReveal(lesson, '4-12/GatesQuiz', beats);
	const done = f > show;
	return (
		<Stage w={1000} h={240}>
			{['1NF', '2NF', '3NF'].map((g, i) => (
				<Arch key={g} x={760 + i * 250} y={14} w={200} h={222} label={g} tone={done ? (i === 2 ? colors.good : '#CFC4B2') : STONE} s={(done && i === 2 ? 1 + 0.03 * Math.sin((f - show) / 6) : 1) * pop(f, fps, 14 + i * 6)} />
			))}
			<Table x={6} y={16} name="members" fs={36} rowH={52} cols={fit([{k: 'member_no', key: true}, {k: 'village'}, {k: 'district'}], [['M001', 'Riverside', 'North']], 36, 26)} rows={[['M001', 'Riverside', 'North'], ['M004', 'Riverside', 'North']]} cell={(_, i) => (i === 2 ? {background: done ? '#FBE0DC' : '#FFE9A8', fontWeight: 800} : {})} />
			{done ? <Mark x={1360} y={176} ok s={pop(f, fps, show)} size={84} /> : null}
		</Stage>
	);
};

export const visuals = {Promise: Promise_, ThreeGates, GateOne, GateTwo, GateThree, FiveTables, CopiesFine, AcresWaits, AcresAnswer, GatesQuiz};
