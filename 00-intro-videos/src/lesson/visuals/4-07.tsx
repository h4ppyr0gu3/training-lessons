import React from 'react';
import {useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-07.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, kf} from './1-13';
import {CalcWindow, calcGeom} from './3-13';
import type {CalcOpts, Cells} from './3-13';
import {At, BROWN, Canvas, DbTable, GREEN_SOFT, MEMBERS, PAYS, RED_SOFT, SqlEditor, Tag, Tick, YELLOW, hookCue, quizAnswer, sceneCue, type01} from './4-05';
import type {SqlLine} from './4-05';
import {PaySlip} from './4-06';

/*
 * Lesson 4.7 "Joining tables". The "string" from payment to member card is
 * drawn the same way in every visual (StringLine).
 */

const fly = (a: number, b: number, p: number) => a + (b - a) * p;
const name = (no: string) => MEMBERS.find((m) => m.no === no)!.name;
const STRING = '#D9480F';

const StringLine: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; o?: number; sag?: number}> = ({x1, y1, x2, y2, p = 1, color = STRING, w = 7, o = 1, sag = 0}) =>
	p <= 0 ? null : (
		<g opacity={o}>
			<path d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag} ${x2} ${y2}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={color} strokeWidth={w} fill="none" />
			<circle cx={x1} cy={y1} r={w * 1.3} fill={color} />
			{p >= 0.99 ? <circle cx={x2} cy={y2} r={w * 1.3} fill={color} /> : null}
		</g>
	);
const Lines: React.FC<{h?: number; z?: number; children: React.ReactNode}> = ({h = 640, z, children}) => (
	<svg width={1700} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: z}}>{children}</svg>
);

/* ---------------- hook ---------------- */

const WalkToBook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = hookCue(lesson)(beats);
	const tWho = c('Who is');
	const tWalk = c('You walk');
	const tLook = c('and look');
	const tDb = c('The database');
	const walk = kf(f, [[tWalk, 0], [tLook, 1]]);
	const x = fly(250, 440, walk);
	const step = walk > 0 && walk < 1 ? Math.abs(Math.sin(f / 4)) * 10 : 0;
	const found = appear(f, tLook + 8);
	const zip = kf(f, [[tDb + 6, 0], [tDb + 36, 1]]);
	return (
		<Canvas w={760} h={460}>
			<At x={0} y={30} w={250} h={270} s={pop(f, fps, 4)} style={{background: '#FFFDF3', border: `5px solid ${topic.accent}`, borderRadius: 18, textAlign: 'center', overflow: 'hidden'}}>
				<div style={{background: topic.accent, color: 'white', fontSize: 36, fontWeight: 800, padding: '8px 0'}}>Payments</div>
				<div style={{fontSize: 62, fontWeight: 800, color: BROWN, marginTop: 24, display: 'inline-block', background: f > tWho ? YELLOW : undefined, padding: '0 14px', borderRadius: 12}}>M004</div>
				<div style={{fontSize: 56, fontWeight: 800, color: BLUE, marginTop: 8}}>1000</div>
			</At>
			<At x={510} y={0} w={250} h={330} s={pop(f, fps, 10)} style={{background: 'white', border: '5px solid #27497A', borderLeft: '18px solid #27497A', borderRadius: '8px 18px 18px 8px', overflow: 'hidden'}}>
				<div style={{background: '#3E6FB0', color: 'white', fontSize: 36, fontWeight: 800, padding: '8px 0', textAlign: 'center'}}>Members</div>
				{MEMBERS.slice(1, 5).map((m) => {
					const hit = m.no === 'M004' ? found : 0;
					return <div key={m.no} style={{height: 62, borderBottom: `2px solid ${colors.line}`, fontSize: 38, fontWeight: hit ? 800 : 600, lineHeight: '60px', padding: '0 12px', color: BROWN, background: hit ? '#BFE5CD' : 'white', opacity: found && !hit ? 0.45 : 1}}>{m.no}</div>;
				})}
			</At>
			<At x={x - 60} y={330 - step} w={120} o={f > tWalk - 30 ? 1 - appear(f, tDb) : 0} z={5} style={{fontSize: 110, textAlign: 'center', lineHeight: 1.1, transform: 'scaleX(-1)'}}>🚶🏾</At>
			<At x={90} y={320} w={80} o={appear(f, tWho) * (1 - appear(f, tWalk))} s={pop(f, fps, tWho)} style={{fontSize: 110, fontWeight: 800, color: colors.bad, textAlign: 'center', lineHeight: 1}}>?</At>
			<At x={500} y={346} w={260} o={found} style={{textAlign: 'center'}}><Tag bg={GREEN_SOFT} color={colors.good} border={colors.good} size={38}>Peter Phiri</Tag></At>
			<At x={310} y={330} w={140} o={appear(f, tDb)} s={pop(f, fps, tDb)} style={{fontSize: 110, textAlign: 'center', lineHeight: 1.1}}>💻</At>
			<svg width={760} height={460} style={{position: 'absolute', inset: 0, zIndex: 4}}>
				<StringLine x1={200} y1={138} x2={532} y2={216} p={zip} sag={60} w={9} />
			</svg>
		</Canvas>
	);
};

/* ---------------- beat 1: VLOOKUP trip ---------------- */

const LookupTrip: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = sceneCue(lesson, '4-07/LookupTrip')(beats, beat);
	const tV = c('VLOOKUP took');
	const tTo = c('to the members');
	const tBack = c('and brought');
	const tJ = c('In a database');
	const tJn = c('JOIN');
	const L: CalcOpts = {w: 810, h: 380, cols: [['B', 220], ['D', 150], ['F', 386]], rows: [1, 2, 3, 4, 5], rowH: 56, fs: 36};
	const R: CalcOpts = {w: 700, h: 380, cols: [['A', 212], ['B', 264], ['C', 170]], rows: [1, 2, 3, 4, 5], rowH: 56, fs: 34, bar: false};
	const gl = calcGeom(L);
	const gr = calcGeom(R);
	const back = kf(f, [[tBack, 0], [c('name back'), 1]]);
	const go = kf(f, [[tV + 10, 0], [tTo + 24, 1]]);
	const lc: Cells = {B1: 'member_no', D1: 'amount', F1: 'name'};
	PAYS.slice(0, 4).forEach((p, i) => {
		lc[`B${i + 2}`] = {v: p.no, bg: p.no === 'M004' && f > tV ? YELLOW : undefined};
		lc[`D${i + 2}`] = p.amt;
	});
	lc.F5 = back >= 1 ? {v: 'Peter Phiri', bg: '#BFE5CD', bold: true} : '';
	const rc: Cells = {A1: 'member_no', B1: 'full_name', C1: 'village'};
	const at = appear(f, tTo + 26);
	const row = Math.floor(kf(f, [[tTo + 24, 2], [tTo + 44, 5]]));
	MEMBERS.slice(0, 4).forEach((m, i) => {
		const on = at > 0 && row === i + 2;
		const bg = on ? (row === 5 ? '#BFE5CD' : YELLOW) : undefined;
		rc[`A${i + 2}`] = {v: m.no, bg};
		rc[`B${i + 2}`] = {v: m.name, bg: on && row === 5 ? bg : undefined, bold: on};
		rc[`C${i + 2}`] = m.village;
	});
	const ly = 110;
	const ry = 162;
	const rx = 1000;
	const from = gl.rect('B5');
	const to = gr.rect('A5');
	const nm = gr.rect('B5');
	const fc = gl.rect('F5');
	const form = '=VLOOKUP(B5,Members!A2:E9,2,FALSE)';
	const dbo = appear(f, tJ);
	return (
		<Canvas>
			<At x={0} y={0} w={1700} style={{display: 'flex', justifyContent: 'center', gap: 50, alignItems: 'center'}}>
				<span style={{opacity: 1 - 0.6 * dbo}}><Tag border={colors.good} color={colors.good} size={50} ff={mono}>VLOOKUP</Tag></span>
				<span style={{opacity: dbo, fontSize: 56, fontWeight: 800}}>→</span>
				<span style={{opacity: dbo, transform: `scale(${pop(f, fps, tJn)})`, display: 'inline-block'}}><Tag border="#7B3FA0" color="#7B3FA0" size={50} ff={mono}>JOIN</Tag></span>
			</At>
			<div style={{position: 'absolute', left: 0, top: ly}}><CalcWindow {...L} cells={lc} sel="F5" formula={form.slice(0, Math.round(type01(f, 12, tV + 12) * form.length))} style={{height: 370}} /></div>
			<At x={0} y={ly + 385} w={810} style={{textAlign: 'center', fontSize: 40, fontWeight: 800, color: colors.muted}}>Contributions</At>
			<div style={{position: 'absolute', left: rx, top: ry}}><CalcWindow {...R} cells={rc} style={{height: 318}} /></div>
			<At x={rx} y={ly + 385} w={700} style={{textAlign: 'center', fontSize: 40, fontWeight: 800, color: colors.muted}}>Members</At>
			<Lines z={3}>
				<StringLine x1={from.r + 4} y1={ly + from.cy} x2={rx + to.x} y2={ry + to.cy} p={go} sag={120} o={0.9 - 0.5 * back} />
			</Lines>
			{f > tV + 4 && f < tBack + 4 ? <At x={fly(from.x, rx + to.x, go)} y={fly(ly + from.y, ry + to.y, go) - 8 - Math.sin(go * Math.PI) * 60} z={9}><Tag bg={YELLOW} border="#D98E04" size={40}>M004</Tag></At> : null}
			{back > 0 && back < 1 ? <At x={fly(rx + nm.x, fc.x, back)} y={fly(ry + nm.y, ly + fc.y, back) - 8 + Math.sin(back * Math.PI) * 90} z={9}><Tag bg="#BFE5CD" border={colors.good} color={colors.good} size={40}>Peter Phiri</Tag></At> : null}
			<At x={0} y={565} w={1700} o={dbo} style={{textAlign: 'center', fontSize: 46, fontWeight: 800}}>Same idea: follow the member number, bring back the name.</At>
		</Canvas>
	);
};

/* ---------------- beats 2 and 3: JOIN and the zip ---------------- */

const JoinQuery: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = sceneCue(lesson, '4-07/JoinQuery')(beats, beat);
	if (beat === 0) {
		const tC = c('call it C');
		const tJ = c('JOIN members');
		const tM = c('call it M');
		const tOn = c('ON:');
		const tEq = c('equals');
		const tS = c('That is the string');
		const cy = 310;
		const cr = PAYS.slice(1, 4);
		const mr = MEMBERS.slice(1, 5);
		const pay = appear(f, c('the payment'));
		const card = appear(f, c('on the member card') - 10);
		const rowY = (i: number) => cy + 46 + 60 + 60 * i + 30;
		return (
			<Canvas>
				<SqlEditor x={240} y={0} w={1220} fs={48} f={f} run={tS + 20} lines={[
					{t: 'SELECT m.full_name, c.paid_on, c.amount', p: type01(f, -30, 4)},
					{t: 'FROM contributions AS c', p: type01(f, 4, tC + 14), hl: appear(f, 4) * (1 - appear(f, tJ))},
					{t: 'JOIN members AS m', p: type01(f, tJ, tM + 14), hl: appear(f, tJ) * (1 - appear(f, tOn))},
					{t: 'ON c.member_no = m.member_no;', p: type01(f, tOn, tEq + 30), hl: appear(f, tOn)},
				]} />
				<DbTable x={0} y={cy} title="contributions  =  c" o={appear(f, 6)} rowH={60} fs={38} cols={[{name: 'paid_on', w: 230}, {name: 'amount', w: 170, num: true}, {name: 'member_no', w: 230}]} rows={cr.map((p) => [p.on, p.amt, p.no])} cell={(i, j) => (j === 2 ? {bg: `color-mix(in srgb, ${YELLOW} ${pay * 100}%, transparent)`} : undefined)} />
				<DbTable x={1000} y={cy} title="members  =  m" o={appear(f, tJ)} head="#27497A" rowH={60} fs={38} cols={[{name: 'member_no', w: 230}, {name: 'full_name', w: 270}, {name: 'village', w: 200}]} rows={mr.slice(0, 3).map((m) => [m.no, m.name, m.village])} cell={(i, j) => (j === 0 ? {bg: `color-mix(in srgb, ${YELLOW} ${card * 100}%, transparent)`} : undefined)} />
				<Lines z={4}>
					{[0, 1, 2].map((i) => <StringLine key={i} x1={622} y1={rowY(i)} x2={1008} y2={rowY(i)} p={kf(f, [[tEq + 6 + i * 6, 0], [tEq + 34 + i * 6, 1]])} sag={26 + (f > tS ? 14 * Math.sin((f - tS) / 5) : 0)} />)}
				</Lines>
				<At x={720} y={cy + 44} w={190} o={appear(f, tEq)} s={pop(f, fps, tEq)} style={{textAlign: 'center', fontSize: 90, fontWeight: 800, color: STRING, lineHeight: 0.8}}>=</At>
				<At x={630} y={cy + 270} w={370} o={appear(f, tS)} style={{textAlign: 'center'}}><Tag bg="#FFE8DC" color={STRING} size={42}>follow the string</Tag></At>
			</Canvas>
		);
	}
	// zip
	const tZip = c('zip together');
	const tFif = c('Fifteen rows');
	const tNow = c('Now each');
	const names = [c('Amina Okello'), c('John Banda'), c('Grace Mwangi')];
	const step = (tFif + 6 - tZip) / 15;
	let n = 0;
	PAYS.forEach((_, i) => f > tZip + i * step + 16 && n++);
	const cell = (t: React.ReactNode, w: number, col: string, al: 'left' | 'right' = 'left', bg?: string) => <span style={{width: w, textAlign: al, color: col, fontWeight: 700, background: bg, whiteSpace: 'nowrap'}}>{t}</span>;
	return (
		<Canvas>
			{PAYS.map((p, i) => {
				const col = i < 8 ? 0 : 1;
				const x = col * 870;
				const y = (i % 8) * 78;
				const t = kf(f, [[tZip - 8 + i * step, 0], [tZip + 14 + i * step, 1]]);
				const lit = i < 3 && f > names[i] && f < names[i] + 60;
				const click = Math.max(0, 1 - Math.abs(f - (tZip + 16 + i * step)) / 8);
				const gap = (1 - t) * 60;
				return (
					<React.Fragment key={p.id}>
						<At x={x - gap * 0.4} y={y} w={436} h={68} o={0.35 + 0.65 * t} style={{background: 'white', border: `3px solid ${topic.accent}`, borderRadius: '14px 0 0 14px', display: 'flex', alignItems: 'center', padding: '0 0 0 14px', fontSize: 36}}>
							{cell(p.on, 200, BLUE)}{cell(p.amt, 86, BLUE, 'right')}
							<span style={{marginLeft: 'auto', background: YELLOW, height: '100%', display: 'flex', alignItems: 'center', padding: '0 12px', fontWeight: 800, color: BROWN}}>{p.no}</span>
						</At>
						<At x={x + 436 + gap} y={y} w={394} h={68} o={t} style={{background: lit ? '#BFE5CD' : 'white', border: '3px solid #27497A', borderLeft: `${6 + click * 10}px solid ${STRING}`, borderRadius: '0 14px 14px 0', display: 'flex', alignItems: 'center', gap: 14, fontSize: 36, transform: lit ? 'scale(1.05)' : undefined}}>
							<span style={{background: YELLOW, height: '100%', display: 'flex', alignItems: 'center', padding: '0 10px', fontWeight: 800, color: BROWN, opacity: 1 - appear(f, tNow, 14), width: fly(102, 0, appear(f, tNow, 14)), overflow: 'hidden', boxSizing: 'border-box', paddingLeft: fly(10, 0, appear(f, tNow, 14)), paddingRight: 0, flexShrink: 0}}>{p.no}</span>
							{cell(name(p.no), 260, BROWN)}
						</At>
					</React.Fragment>
				);
			})}
			<At x={870} y={7 * 78} w={830} h={72} style={{textAlign: 'center', fontSize: 56, fontWeight: 800, color: n === 15 ? colors.good : BLUE, lineHeight: '72px'}}>{n} {n === 15 ? 'rows ✓' : 'rows…'}</At>
		</Canvas>
	);
};

/* ---------------- beat 4: villages ---------------- */

const VILLAGES = ['Riverside', 'Hillside', 'Valley'];
const VillageTotals: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = sceneCue(lesson, '4-07/VillageTotals')(beats, beat);
	const tW = c('With JOIN');
	const tT = c('we get the total');
	const tv = [c('Riverside'), c('Hillside'), c('Valley, one')];
	const seen = [0, 0, 0];
	const Q: SqlLine[] = [
		{t: 'SELECT m.village, SUM(c.amount) AS total', p: type01(f, 4, 40)},
		{t: 'FROM members AS m JOIN contributions AS c', p: type01(f, 40, tW + 4)},
		{t: 'ON c.member_no = m.member_no', p: type01(f, tW + 4, tW + 26)},
		{t: 'GROUP BY m.village;', p: type01(f, tW + 26, tT), hl: appear(f, tT - 10)},
	];
	const col = ['#2F7F79', '#7B3FA0', '#C2660C'];
	const tot = [3600, 1900, 1000];
	return (
		<Canvas>
			<SqlEditor x={0} y={0} w={1000} h={222} fs={34} f={f} lines={Q} run={tT} />
			{/* village comes from the members table */}
			<At x={1040} y={0} w={660} h={222} style={{background: 'white', border: '4px solid #27497A', borderRadius: 18, overflow: 'hidden'}}>
				<div style={{background: '#27497A', color: 'white', fontSize: 38, fontWeight: 800, padding: '6px 22px'}}>members</div>
				<div style={{display: 'flex', fontSize: 38, fontWeight: 700, color: BROWN, padding: '12px 22px 0'}}>
					<span style={{width: 130}}>M001</span><span style={{width: 270}}>Amina Okello</span>
					<span style={{background: YELLOW, borderRadius: 10, padding: '0 14px', transform: `scale(${1 + 0.08 * Math.sin(f / 6) * (f < tW ? 1 : 0)})`, color: col[0]}}>Riverside</span>
				</div>
				<div style={{fontSize: 36, fontWeight: 700, color: colors.muted, padding: '10px 22px'}}>the village is only here</div>
			</At>
			{VILLAGES.map((v, k) => {
				const on = appear(f, tT - 14 + k * 5);
				const hit = appear(f, tv[k]);
				return (
					<At key={v} x={k * 572} y={240} w={556} h={390} o={on} style={{border: `6px solid ${col[k]}`, background: f > tv[k] && (k === 2 || f < tv[k + 1]) ? '#FFFDF3' : 'rgba(255,255,255,0.55)', borderRadius: 26}}>
						<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 24px'}}>
							<span style={{fontSize: 46, fontWeight: 800, color: col[k]}}>{v}</span>
							<span style={{fontSize: 68, fontWeight: 800, color: BLUE, opacity: hit, transform: `scale(${pop(f, fps, tv[k])})`, lineHeight: 1.2}}>{tot[k]}</span>
						</div>
					</At>
				);
			})}
			{PAYS.map((p, i) => {
				const m = MEMBERS.find((q) => q.no === p.no)!;
				const k = VILLAGES.indexOf(m.village);
				const s = seen[k]++;
				const t = kf(f, [[tT - 6 + i * 3, 0], [tT + 20 + i * 3, 1]]);
				const x0 = (i % 5) * 342 + 40;
				const y0 = 270 + Math.floor(i / 5) * 110;
				return (
					<At key={p.id} x={fly(x0, k * 572 + 22 + (s % 2) * 262, t)} y={fly(y0, 336 + Math.floor(s / 2) * 71, t)} w={252} h={62} o={appear(f, 6 + i * 2)} z={3} style={{background: 'white', border: `3px solid ${t > 0.5 ? col[k] : colors.line}`, borderRadius: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 16px', fontSize: 38, fontWeight: 700, color: BROWN}}>
						<span>{m.name.split(' ')[0]}</span><span style={{color: BLUE, fontWeight: 800}}>{p.amt}</span>
					</At>
				);
			})}
		</Canvas>
	);
};

/* ---------------- beats 5 and 6: missing member, LEFT JOIN ---------------- */

const MissingMember: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = sceneCue(lesson, '4-07/MissingMember')(beats, beat);
	if (beat === 0) {
		const tS = c('seven');
		const tE = c('We have eight');
		const tSam = c('Samuel');
		const tNo = c('so no string');
		const tOut = c('so JOIN leaves');
		const cnt = Math.max(0, Math.min(7, Math.floor(fly(0, 7.01, type01(f, 16, tS + 4)))));
		return (
			<Canvas>
				{MEMBERS.map((m, i) => {
					const ps = PAYS.filter((p) => p.no === m.no);
					const y = i * 79;
					const lit = i < cnt;
					const sam = i === 7;
					const total = ps.reduce((n, p) => n + p.amt, 0);
					return (
						<React.Fragment key={m.no}>
							<At x={0} y={y} w={490} h={68} s={sam && f > tSam && f < tSam + 20 ? 1.04 : 1} style={{background: lit ? '#BFE5CD' : sam ? '#EFEBE2' : 'white', border: `4px solid ${lit ? colors.good : sam && f > tSam ? colors.bad : colors.line}`, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 20, padding: '0 18px', fontSize: 40, whiteSpace: 'nowrap', fontWeight: 700, color: sam ? '#7C766A' : BROWN}}>
								<span>{m.no}</span><span>{m.name}</span>
							</At>
							{ps.map((p, k) => <PaySlip key={p.id} x={640 + k * 132} y={y + 2} w={118} h={64} fs={36} amt={p.amt} />)}
							{lit ? <At x={1110} y={y} w={280} h={68} o={1} style={{fontSize: 50, fontWeight: 800, color: BLUE, lineHeight: '68px'}}>= {total}</At> : null}
						</React.Fragment>
					);
				})}
				<Lines>
					{MEMBERS.slice(0, 7).map((m, i) => <StringLine key={m.no} x1={492} y1={i * 79 + 34} x2={636} y2={i * 79 + 34} sag={18} w={6} p={kf(f, [[i * 3, 0], [14 + i * 3, 1]])} />)}
				</Lines>
				<At x={500} y={7 * 79} w={560} h={68} o={appear(f, tNo)} s={pop(f, fps, tNo)} style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 44, fontWeight: 800, color: colors.bad}}><Tick ok={false} size={56} /> no payments, no string</At>
				<At x={1340} y={40} w={360} style={{textAlign: 'center'}}>
					<div style={{fontSize: 44, fontWeight: 800, color: '#7B3FA0', fontFamily: mono}}>JOIN list</div>
					<div style={{fontSize: 190, fontWeight: 800, color: BLUE, lineHeight: 1.05}}>{cnt}</div>
				</At>
				<At x={1340} y={320} w={360} o={appear(f, tE)} style={{textAlign: 'center'}}>
					<div style={{fontSize: 44, fontWeight: 800, color: topic.accent}}>members</div>
					<div style={{fontSize: 190, fontWeight: 800, color: BLUE, lineHeight: 1.05}}>8</div>
				</At>
				<At x={1240} y={7 * 79 - 4} w={460} o={appear(f, tOut)} style={{textAlign: 'center'}}><Tag bg={RED_SOFT} color={colors.bad} size={42}>Samuel left out</Tag></At>
			</Canvas>
		);
	}
	const tKeep = c('keeps every');
	const tNull = c('Where there');
	const tN = c('NULL');
	const tIf = c('IFNULL');
	const tZero = c('into zero');
	const tSam = c('Samuel Mensah');
	const tNow = c('Now the');
	const left = kf(f, [[6, 0], [26, 1]]);
	const LJ = 'LEFT JOIN contributions AS c';
	const slide = kf(f, [[tKeep + 4, 0], [tKeep + 32, 1]]);
	const list = ['M005', 'M006', 'M003', 'M007', 'M001', 'M002', 'M004'].map((no) => {
		const ps = PAYS.filter((p) => p.no === no);
		return [name(no), ps.length, ps.reduce((n, p) => n + p.amt, 0)] as (string | number)[];
	});
	const zero = f > tZero;
	const samLit = appear(f, tSam);
	return (
		<Canvas>
			<SqlEditor x={0} y={0} w={870} fs={36} f={f} run={tKeep} lines={[
				{t: 'SELECT m.full_name,'},
				{t: '  COUNT(c.contribution_id) AS payments,'},
				{t: '  IFNULL(SUM(c.amount), 0) AS total', hl: appear(f, tIf) * (1 - appear(f, tSam + 20))},
				{t: 'FROM members AS m'},
				{t: LJ.slice(Math.round((1 - left) * 5)), hl: 1 - appear(f, tNull)},
				{t: '  ON c.member_no = m.member_no'},
				{t: 'GROUP BY m.member_no'},
				{t: 'ORDER BY total;'},
			]} />
			<At x={0} y={455} w={870} o={appear(f, tNull) * (1 - appear(f, tNow - 6))} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, fontSize: 46, fontWeight: 800, height: 130}}>
				<span>no payment:</span>
				<span style={{fontFamily: mono, background: '#E8E4DA', color: '#6B6558', borderRadius: 14, padding: '8px 24px', opacity: appear(f, tN)}}>NULL</span>
				<span style={{opacity: appear(f, tIf), color: '#7B3FA0', fontFamily: mono, fontSize: 40}}>IFNULL →</span>
				<span style={{opacity: appear(f, tZero), color: BLUE, fontSize: 96}}>0</span>
			</At>
			<At x={0} y={455} w={870} o={appear(f, tNow)} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, fontSize: 48, fontWeight: 800, height: 150}}>
				<span style={{fontSize: 110}}>👩🏾‍💼</span><span style={{fontSize: 90, transform: `rotate(${8 * Math.sin(f / 3)}deg)`}}>📞</span><span>Samuel<br /><span style={{color: BLUE, fontSize: 42}}>0700000108</span></span>
			</At>
			<DbTable x={920} y={0} rowH={64} fs={40} cols={[{name: 'full_name', w: 360}, {name: 'payments', w: 210, num: true}, {name: 'total', w: 200, num: true}]} rows={[['Samuel Mensah', 0, 0], ...list]}
				row={(i) => (i === 0 ? {dx: (1 - slide) * 820, o: slide, glow: Math.max(1 - appear(f, tNull), samLit)} : {dy: -(1 - slide) * 64, dim: samLit * 0.6})}
				cell={(i, j) => (i === 0 && j === 2 && !zero ? {v: 'NULL', color: '#6B6558', bg: f > tN ? YELLOW : undefined} : i === 0 && j === 2 && f < tZero + 30 ? {s: pop(f, fps, tZero)} : undefined)} />
			<At x={920} y={586} w={770} o={appear(f, tKeep + 30)} style={{textAlign: 'center', fontSize: 40, fontWeight: 800, color: colors.good}}>8 members, nobody left out</At>
		</Canvas>
	);
};

/* ---------------- try answer: 120 lines ---------------- */

const Tangle: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = sceneCue(lesson, '4-07/Tangle')(beats, beat);
	const tN = c('Nonsense');
	const tOn = c('ON says');
	const n = Math.round(120 * type01(f, 4, tN - 20));
	const good = kf(f, [[tOn, 0], [tOn + 24, 1]]);
	const px = (i: number) => i * 84 + 41;
	const mx = (k: number) => k * 157 + 78;
	return (
		<Canvas>
			<Lines>
				{PAYS.flatMap((p, i) => MEMBERS.map((m, k) => {
					const id = i * 8 + k;
					const right = p.no === m.no;
					if (id >= n) return null;
					return <line key={id} x1={px(i)} y1={90} x2={mx(k)} y2={520} stroke={right && good > 0 ? colors.good : '#C0392B'} strokeWidth={right && good > 0 ? 4 + 4 * good : 3} opacity={right ? 0.55 + 0.45 * good : 0.45 * (1 - good)} />;
				}))}
			</Lines>
			{PAYS.map((p, i) => <PaySlip key={p.id} x={i * 84} y={0} w={80} h={92} fs={29} top={p.no} amt={p.amt} />)}
			{MEMBERS.map((m, k) => <At key={m.no} x={k * 157 + 4} y={518} w={148} h={104} style={{background: 'white', border: '4px solid #27497A', borderRadius: 14, textAlign: 'center', fontSize: 34, fontWeight: 700, color: BROWN, lineHeight: 1.25, paddingTop: 6}}>{m.no}<br /><b>{m.name.split(' ')[0]}</b></At>)}
			<At x={1290} y={30} w={410} style={{textAlign: 'center'}}>
				<div style={{fontSize: 46, fontWeight: 800}}>15 × 8 =</div>
				<div style={{fontSize: 170, fontWeight: 800, color: BLUE, lineHeight: 1.1}}>{n}</div>
				<div style={{fontSize: 46, fontWeight: 800, color: colors.bad, opacity: appear(f, tN)}}>nonsense rows</div>
			</At>
			<At x={1290} y={390} w={410} o={appear(f, tOn)} s={pop(f, fps, tOn)} style={{textAlign: 'center'}}>
				<Tag border={colors.good} bg={GREEN_SOFT} color={colors.good} size={42}>with ON: 15 rows</Tag>
				<div style={{fontSize: 40, fontWeight: 700, marginTop: 16, color: colors.muted}}>the right strings</div>
			</At>
		</Canvas>
	);
};

/* ---------------- quiz picture ---------------- */

const QuizList: Visual = ({beatFrame: f, beats}) => {
	const t = quizAnswer(lesson, beats[0].dur) + 10;
	const r = appear(f, t);
	return (
		<Canvas w={1700} h={240}>
			{MEMBERS.map((m, i) => {
				const tot = PAYS.filter((p) => p.no === m.no).reduce((n, p) => n + p.amt, 0);
				const sam = i === 7;
				return (
					<At key={m.no} x={(i % 4) * 428} y={Math.floor(i / 4) * 116 + 6} w={414} h={102} o={appear(f, 12 + i * 4)} style={{background: sam && r > 0.5 ? '#BFE5CD' : 'white', border: `4px ${sam && r < 0.5 ? 'dashed' : 'solid'} ${sam ? (r > 0.5 ? colors.good : colors.bad) : colors.line}`, borderRadius: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', fontSize: 38, fontWeight: 700, color: BROWN}}>
						<span>{m.name}</span><span style={{color: sam && r < 0.5 ? colors.bad : BLUE, fontWeight: 800}}>{sam && r < 0.5 ? '?' : tot}</span>
					</At>
				);
			})}
		</Canvas>
	);
};

export const visuals = {WalkToBook, LookupTrip, JoinQuery, VillageTotals, MissingMember, Tangle, QuizList};
