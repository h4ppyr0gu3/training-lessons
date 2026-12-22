import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-04.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {KeyCombo, kf} from './1-13';
import {BLUE, BROWN, DBW, DbTable, DbWindow, HOT, MEMBERS, Note, PAYMENTS, SqlPanel, SqlText, Tag, clamp, dbGeom, hookCue, timeline, typeSql} from './4-01';
import type {Row} from './4-01';

/* Lesson 4.4 "Asking questions with SELECT". Table, SQL and window parts come from 4-01. */

const pick = (rows: Row[], keys: string[]) => rows.map((r) => Object.fromEntries(keys.map((k) => [k, r[k]])) as Row);

/* ---------------- hook: the secretary's card box ---------------- */

const SecretaryBox: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = hookCue(lesson)(beats);
	const tAsk = c('show me everyone');
	const tLook = c('She looks');
	const tThree = c('hands you three') - 6;
	const cardX = (i: number) => 330 + i * 44;
	const look = interpolate(f, [tLook, tThree], [-0.5, 7.5], clamp);
	const out = [0, 3, 6];
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{position: 'absolute', left: 0, top: 130, fontSize: 220, lineHeight: '250px'}}>👩🏾‍💼</div>
			<div style={{position: 'absolute', left: 0, top: 0, background: topic.accent, color: 'white', fontSize: 42, fontWeight: 800, borderRadius: '24px 24px 24px 0', padding: '10px 26px', whiteSpace: 'nowrap', transform: `scale(${pop(f, fps, tAsk)})`, transformOrigin: 'left bottom', opacity: 1 - appear(f, tThree, 8)}}>Riverside, please</div>
			{MEMBERS.map((m, i) => {
				const k = out.indexOf(i);
				const lift = Math.max(0, 1 - Math.abs(look - i)) * 36;
				const go = k >= 0 ? pop(f, fps, tThree + k * 9) : 0;
				const x = interpolate(Math.min(1, go), [0, 1], [cardX(i), 250 + k * 6]);
				const y = interpolate(go, [0, 1], [214 - lift, 0 + k * 76]);
				return (
					<div key={i} style={{position: 'absolute', left: x, top: y, width: interpolate(Math.min(1, go), [0, 1], [104, 500]), height: 130, boxSizing: 'border-box', background: lift > 12 && f > tLook && go < 0.1 ? HOT : 'white', border: `4px solid ${topic.accent}`, borderRadius: 14, fontWeight: 800, color: BROWN, zIndex: go > 0.05 ? 10 + k : 1, padding: '6px 16px', whiteSpace: 'nowrap', overflow: 'hidden', fontSize: go > 0.4 ? 42 : 30}}>
						{go > 0.4 ? <>{m.full_name} <span style={{color: colors.muted, fontSize: 32}}>{m.village}</span></> : String(m.member_no)}
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 306, top: 278, width: 454, height: 110, background: '#A87646', border: '6px solid #8C5E33', borderRadius: 14, boxSizing: 'border-box', color: 'white', fontSize: 44, fontWeight: 800, textAlign: 'center', lineHeight: '94px', zIndex: 5}}>Member cards</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 384, height: 70, background: '#8C5E33', borderRadius: 12, zIndex: 6}} />
		</div>
	);
};

/* ---------------- 1 + 2. SELECT, FROM, WHERE ---------------- */

const Q1 = ['SELECT full_name, phone', 'FROM members', "WHERE village = 'Riverside';"];
const river = (i: number) => MEMBERS[i].village === 'Riverside';

const QueryBuild: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on, start} = timeline(lesson, '4-04/QueryBuild')(props);
	const topic = useTopic();
	const g = dbGeom({x: 706, y: 14, name: 'members', cols: [{k: 'member_no', w: 168}, {k: 'full_name', w: 256}, {k: 'village', w: 172}, {k: 'phone', w: 202}, {k: 'joined', w: 192}], rowH: 64, fs: 33, headFs: 28});
	const tSel = at(0, 'SELECT');
	const tShow = at(0, 'It means');
	const tCols = at(0, 'Then the columns');
	const tFrom = at(0, 'Then FROM');
	const w0 = start(1);
	const tScan = at(1, 'Only the rows');
	const tScanEnd = at(1, 'come back');
	const tIf = at(1, 'Like the if');
	const tQ = at(1, 'Riverside is text');
	// line 1 is typed in two goes: SELECT, then the columns
	const l1 = F < tCols ? Math.floor(interpolate(F, [tSel - 6, tSel + 14], [0, 6], clamp)) : Math.floor(interpolate(F, [tCols + 6, at(0, 'and phone', true)], [6, Q1[0].length], clamp));
	const rest = typeSql(F, Q1, [[0, 1], [tFrom, tFrom + 30], [w0 + 4, at(1, 'equals Riverside', true)]]);
	const shown = [l1, rest[1], rest[2]];
	const pos = interpolate(F, [tScan, tScanEnd], [0, 7.99], clamp);
	const scanning = F > tScan && F < tScanEnd + 4;
	const passed = (i: number) => (F > tScan ? clampN((pos - i) * 3) : 0);
	const colsHot = on(tCols + 20) * (1 - on(tScan - 10)) + on(tScanEnd + 6) * 0;
	const mean = [
		{w: 'SELECT', t: 'show me', a: tShow},
		{w: 'FROM', t: 'from this table', a: at(0, 'from the members') - 6},
		{w: 'WHERE', t: 'only these rows', a: tScan},
	];
	return (
		<>
			<SqlPanel x={4} y={14} w={680} h={246} title="Your question" lines={Q1} shown={shown} fs={38.5} f={F} marks={[
				{line: 0, text: 'full_name, phone', p: on(tCols + 20) * (1 - on(w0))},
				{line: 1, text: 'members', p: on(tFrom + 30) * (1 - on(w0))},
				{line: 2, text: "'Riverside'", p: on(tQ)},
			]} />
			<DbTable
				g={g}
				rows={MEMBERS}
				nameHot={on(tFrom + 30) * (1 - on(w0))}
				colHot={{full_name: on(at(0, 'full name')) * colsHot, phone: on(at(0, 'and phone')) * colsHot, village: on(w0 + 10) * (1 - on(tScan)) * 0.8}}
				row={(i) => ({hot: river(i) ? passed(i) : 0, o: river(i) ? 1 : 1 - 0.78 * passed(i)})}
				scan={scanning ? Math.min(7, pos) : undefined}
			/>
			{mean.map((m, i) => (
				<Note key={m.w} x={4} y={306 + i * 90} w={680} h={78} s={pop(F, fps, m.a)} border={colors.line} pad="0 22px" style={{display: 'flex', alignItems: 'center', gap: 20}}>
					<span style={{fontFamily: mono, fontWeight: 700, fontSize: 46, color: '#7A2A8C', width: 160}}>{m.w}</span>
					<span style={{fontSize: 44, fontWeight: 800}}>= {m.t}</span>
				</Note>
			))}
			<Tag x={4} y={616} s={pop(F, fps, tIf) * (1 - on(tQ - 4, 6))} size={42}>Like the “if” in Python</Tag>
			<Tag x={4} y={616} s={pop(F, fps, tQ + 4)} size={42} bg={topic.accent}>Text goes in ' single quotes '</Tag>
		</>
	);
};
const clampN = (v: number) => Math.max(0, Math.min(1, v));

/* ---------------- 3. run it ---------------- */

const RunIt: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-04/RunIt')(props);
	const tKeys = at(0, 'press Control');
	const tAns = at(0, 'The answer');
	const names = [at(0, 'Amina'), at(0, 'Peter'), at(0, 'and Esther')];
	const run = Math.min(tAns, tKeys + 44);
	const g = dbGeom({x: 26, y: 226, cols: [{k: 'full_name', w: 350}, {k: 'phone', w: 320}], rowH: 62, headH: 60, fs: 42});
	const rows = pick(MEMBERS.filter((_, i) => river(i)), ['full_name', 'phone']);
	return (
		<>
			<DbWindow w={1700} h={655} tab="Execute SQL" hot={{'Execute SQL': on(at(0, 'Execute SQL')) * (1 - on(tKeys))}}>
				<SqlPanel bare w={1700} h={208} lines={Q1} shown={typeSql(F, Q1, [[4, 24], [24, 36], [36, 62]])} fs={44} f={F < run ? F : undefined} />
				<div style={{position: 'absolute', left: 0, right: 0, top: 208, bottom: 0, background: '#F3F2F0', borderTop: '3px solid #CFCBC3'}} />
				<div style={{opacity: on(run, 8)}}>
					<DbTable g={g} rows={rows} row={(i) => ({hot: on(names[i], 8) * (1 - (i < 2 ? on(names[i + 1], 8) : 0)) * 0.9})} />
				</div>
				<div style={{position: 'absolute', left: 760, top: 400, fontFamily: mono, fontSize: 38, fontWeight: 700, color: colors.good, opacity: on(run + 6)}}>Result: 3 rows returned</div>
			</DbWindow>
			<KeyCombo keys={['Ctrl', 'Return']} f={F} at={tKeys} hold={500} x={1080} y={DBW.top + 30} size={72} />
			<Tag x={760} y={DBW.top + 300} s={pop(F, fps, tAns)} size={52} bg={colors.good}>3 members from Riverside</Tag>
		</>
	);
};

/* ---------------- 4. compare numbers and dates ---------------- */

const CompareRows: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-04/CompareRows')(props);
	const g = dbGeom({x: 782, y: 0, name: 'contributions', cols: [{k: 'contribution_id', w: 248}, {k: 'member_no', w: 156}, {k: 'paid_on', w: 170}, {k: 'amount', w: 118}, {k: 'method', w: 222}], rowH: 37, fs: 30.5, headFs: 27, headH: 46, nameH: 46});
	const tAmt = at(0, 'Amount bigger');
	const t8 = at(0, 'gives eight');
	const tDate = at(0, 'Dates written');
	const tPaid = at(0, 'paid on from');
	const t4 = at(0, 'gives four');
	const WA = 'WHERE amount >= 500;';
	const WD = "WHERE paid_on >= '2026-06-01';";
	const second = F > tDate;
	const lines = ['SELECT *', 'FROM contributions', second ? WD : WA];
	const seg: [number, number][] = second ? [[-9, -8], [-9, -8], [tDate + 6, Math.max(tDate + 40, tPaid)]] : [[4, 20], [20, 40], [tAmt, t8 - 24]];
	const scanA = interpolate(F, [t8 - 26, t8 + 6], [0, 15], clamp);
	const scanD = interpolate(F, [t4 - 40, t4 + 2], [0, 15], clamp);
	const okA = (i: number) => (PAYMENTS[i].amount as number) >= 500;
	const okD = (i: number) => String(PAYMENTS[i].paid_on) >= '2026-06-01';
	const nA = PAYMENTS.filter((_, i) => okA(i)).length;
	const nD = PAYMENTS.filter((_, i) => okD(i)).length;
	const pass = (i: number) => clampN((second ? scanD : scanA) - i);
	const ok = second ? okD : okA;
	const reset = on(tDate, 10);
	const signs: [string, string][] = [['=', 'the same'], ['>', 'bigger'], ['<', 'smaller'], ['>=', 'bigger or equal'], ['AND', 'both true'], ['OR', 'one is enough'], ['BETWEEN', 'from … to … (both included)']];
	return (
		<>
			<SqlPanel x={4} y={6} w={756} h={262} title="Your question" lines={lines} shown={typeSql(F, lines, seg)} fs={41} f={F} marks={[{line: 2, text: second ? 'paid_on' : 'amount', p: second ? on(tPaid) : on(t8 - 24)}]} />
			<DbTable
				g={g}
				rows={PAYMENTS}
				colHot={{amount: on(tAmt) * (1 - reset) * 0.5, paid_on: reset * 0.5}}
				row={(i) => ({hot: ok(i) ? pass(i) : 0, o: ok(i) ? 1 : 1 - 0.75 * pass(i)})}
			/>
			<div style={{position: 'absolute', left: 4, top: 290, width: 756, height: 130, display: 'flex', alignItems: 'center', gap: 24, fontSize: 56, fontWeight: 800}}>
				{!second ? (
					<div style={{transform: `scale(${pop(F, fps, t8 + 6)})`, transformOrigin: 'left center'}}><span style={{color: BLUE, fontSize: 120, lineHeight: '130px'}}>{nA}</span> payments of 500+</div>
				) : (
					<div style={{transform: `scale(${pop(F, fps, t4 + 4)})`, transformOrigin: 'left center'}}><span style={{color: BLUE, fontSize: 120, lineHeight: '130px'}}>{nD}</span> from 1 June on</div>
				)}
			</div>
			{signs.map(([s, t], i) => {
				const hot = s === '>=' ? on(at(0, 'bigger than')) : 0;
				return (
					<div key={s} style={{position: 'absolute', left: 4 + (i % 2) * 382, top: 422 + Math.floor(i / 2) * 58, width: i === 6 ? 756 : 374, height: 52, boxSizing: 'border-box', background: hot > 0.4 ? HOT : 'white', border: `4px solid ${colors.line}`, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 16, padding: '0 14px', whiteSpace: 'nowrap', transform: `scale(${pop(F, fps, 6 + i * 5)})`}}>
						<span style={{fontFamily: mono, fontSize: 40, fontWeight: 700, color: '#7A2A8C', width: i === 6 ? 180 : 72}}>{s}</span>
						<span style={{fontSize: 34, fontWeight: 700}}>{t}</span>
					</div>
				);
			})}
		</>
	);
};

/* ---------------- 5. ORDER BY and LIMIT ---------------- */

const Q5 = ['SELECT full_name, joined', 'FROM members', 'ORDER BY joined DESC', 'LIMIT 3;'];
/** the order SQLite gives for joined DESC (checked) */
const NEWEST = [7, 6, 5, 3, 4, 2, 0, 1];

const SortCut: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-04/SortCut')(props);
	const g = dbGeom({x: 830, y: 6, name: 'members', cols: [{k: 'full_name', w: 440}, {k: 'joined', w: 350}], rowH: 66, headH: 60, fs: 42});
	const tDesc = at(0, 'DESC');
	const tLim = at(0, 'LIMIT three');
	const tCut = at(0, 'only the first');
	const tNames = at(0, 'The three newest');
	const names = [at(0, 'Samuel'), at(0, 'Esther'), at(0, 'and Joseph')];
	const sortAt = at(0, 'biggest first');
	const cut = on(tCut, 16);
	const lines4 = typeSql(F, Q5, [[-99, -98], [-99, -98], [4, tDesc + 16], [tLim, tLim + 24]]);
	const cutY = g.row(3).y;
	return (
		<>
			<SqlPanel x={4} y={6} w={720} h={326} title="Your question" lines={Q5} shown={lines4} fs={46} f={F} marks={[
				{line: 2, text: 'DESC', p: on(tDesc) * (1 - on(tLim))},
				{line: 3, text: 'LIMIT 3', p: on(tCut)},
			]} />
			<DbTable
				g={g}
				rows={MEMBERS}
				colHot={{joined: on(8) * (1 - on(tLim)) * 0.8}}
				row={(i) => {
					const to = NEWEST.indexOf(i);
					const p = kf(F, [[sortAt + to * 3, 0], [sortAt + 36 + to * 3, 1]]);
					return {slot: i + (to - i) * p, o: to < 3 ? 1 : 1 - 0.82 * cut, hot: to < 3 ? Math.max(on(names[to], 8), 0.45 * cut) : 0, z: p > 0 && p < 1 ? 5 + (8 - to) : undefined};
				}}
			/>
			{/* the cut */}
			<div style={{position: 'absolute', left: g.x - 40, top: cutY - 4, width: (g.w + 80) * cut, height: 8, background: `repeating-linear-gradient(90deg, ${colors.bad} 0 26px, transparent 26px 44px)`, zIndex: 20}} />
			<div style={{position: 'absolute', left: g.x - 60 + (g.w + 60) * cut, top: cutY - 46, fontSize: 80, lineHeight: '92px', opacity: on(tCut, 5), zIndex: 21, transform: 'scaleX(-1)'}}>✂️</div>
			<div style={{position: 'absolute', left: 740, top: g.row(0).y - 4, width: 76, textAlign: 'center', fontSize: 34, fontWeight: 800, color: colors.muted, opacity: on(sortAt + 30)}}>new</div>
			<div style={{position: 'absolute', left: 740, top: g.row(7).y + 10, width: 76, textAlign: 'center', fontSize: 34, fontWeight: 800, color: colors.muted, opacity: on(sortAt + 30)}}>old</div>
			<div style={{position: 'absolute', left: 772, top: g.row(1).y, width: 10, height: 66 * 6 - 10, background: colors.line, borderRadius: 5, opacity: on(sortAt + 30)}} />
			<Note x={4} y={368} w={700} h={84} s={pop(F, fps, tDesc)} border={colors.line} pad="0 22px" style={{display: 'flex', alignItems: 'center', gap: 18}}>
				<span style={{fontFamily: mono, fontWeight: 700, fontSize: 46, color: '#7A2A8C'}}>DESC</span>
				<span style={{fontSize: 42, fontWeight: 800}}>= newest first</span>
			</Note>
			<Note x={4} y={466} w={700} h={84} s={pop(F, fps, tCut)} border={colors.line} pad="0 22px" style={{display: 'flex', alignItems: 'center', gap: 18}}>
				<span style={{fontFamily: mono, fontWeight: 700, fontSize: 46, color: '#7A2A8C'}}>LIMIT 3</span>
				<span style={{fontSize: 42, fontWeight: 800}}>= only 3 lines</span>
			</Note>
			<Tag x={4} y={600} s={pop(F, fps, tNames)} bg={colors.good} size={48}>The 3 newest members</Tag>
		</>
	);
};

/* ---------------- 6. the fixed order ---------------- */

const WORDS = [
	{w: 'SELECT', m: 'show me', q: 'SELECT full_name', say: 'Show me'},
	{w: 'FROM', m: 'from', q: ' FROM members', say: 'from,'},
	{w: 'WHERE', m: 'only where', q: " WHERE village = 'Riverside'", say: 'only where'},
	{w: 'ORDER BY', m: 'sorted by', q: ' ORDER BY joined', say: 'sorted by'},
	{w: 'LIMIT', m: 'only the first', q: ' LIMIT 2;', say: 'only the first'},
];
const JUMBLE: [number, number, number][] = [[1010, 40, 8], [120, 330, -7], [1330, 300, 6], [420, 60, -5], [760, 330, 9]];

const WordOrder: Visual = (props) => {
	const {F, at, on} = timeline(lesson, '4-04/WordOrder')(props);
	const {fps} = useVideoConfig();
	const topic = useTopic();
	return (
		<>
			{WORDS.map((w, i) => (
				<div key={i} style={{position: 'absolute', left: i * 342, top: 130, width: 318, height: 210, boxSizing: 'border-box', border: `5px dashed ${colors.line}`, borderRadius: 26, fontSize: 90, fontWeight: 800, color: '#E0D6C2', textAlign: 'center', lineHeight: '200px'}}>{i + 1}</div>
			))}
			{WORDS.map((w, i) => {
				const a = at(0, w.say) - 8;
				const p = Math.min(1.04, pop(F, fps, a));
				const [jx, jy, jr] = JUMBLE[i];
				const now = F >= a && (i === 4 || F < at(0, WORDS[i + 1].say) - 8);
				return (
					<div key={w.w} style={{position: 'absolute', left: interpolate(p, [0, 1], [jx, i * 342]), top: interpolate(p, [0, 1], [jy, 130]), width: 318, height: 210, boxSizing: 'border-box', background: now ? HOT : 'white', border: `6px solid ${topic.accent}`, borderRadius: 26, textAlign: 'center', transform: `rotate(${jr * (1 - p) + (F < a ? Math.sin(F / 9 + i) * 2 : 0)}deg)`, zIndex: 3 + i, boxShadow: `0 10px 0 ${topic.soft}`}}>
						<div style={{fontFamily: mono, fontWeight: 700, fontSize: 58, lineHeight: '120px', color: '#7A2A8C', whiteSpace: 'nowrap'}}>{w.w}</div>
						<div style={{fontSize: 44, fontWeight: 800, opacity: on(a + 6)}}>{w.m}</div>
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 0, width: 1688, top: 562, height: 94, boxSizing: 'border-box', background: 'white', borderRadius: 18, boxShadow: `0 0 0 4px ${topic.accent}`, fontFamily: mono, fontSize: 35, lineHeight: '94px', textAlign: 'center', whiteSpace: 'pre', opacity: on(at(0, 'Show me') - 10)}}>
				{WORDS.map((w) => <span key={w.w} style={{opacity: on(at(0, w.say))}}><SqlText t={w.q} /></span>)}
			</div>
		</>
	);
};

/* ---------------- answer to the try-it ---------------- */

const QH = ['SELECT full_name', 'FROM members', "WHERE village = 'Hillside';"];

const HillsideAnswer: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-04/HillsideAnswer')(props);
	const g = dbGeom({x: 850, y: 6, name: 'members', cols: [{k: 'full_name', w: 440}, {k: 'village', w: 380}], rowH: 66, headH: 60, fs: 42});
	const hill = MEMBERS.map((m, i) => ({m, i})).filter((x) => x.m.village === 'Hillside').map((x) => x.i);
	const tNames = [at(0, 'John Banda'), at(0, 'Mary'), at(0, 'and Samuel')];
	const tRun = tNames[0] - 16;
	return (
		<>
			<SqlPanel x={4} y={6} w={780} h={276} title="Answer" lines={QH} shown={typeSql(F, QH, [[at(0, 'SELECT') - 4, at(0, 'FROM') - 4], [at(0, 'FROM'), at(0, 'WHERE') - 4], [at(0, 'WHERE'), at(0, 'Hillside', true)]])} fs={45} f={F} />
			<DbTable
				g={g}
				rows={MEMBERS}
				colHot={{full_name: on(at(0, 'full name')) * (1 - on(at(0, 'WHERE'))) * 0.8, village: on(at(0, 'village')) * (1 - on(tRun)) * 0.8}}
				row={(i) => ({hot: hill.includes(i) ? on(tRun, 10) : 0, o: hill.includes(i) ? 1 : 1 - 0.8 * on(tRun, 10)})}
			/>
			<div style={{position: 'absolute', left: 4, top: 316, fontSize: 46, fontWeight: 800, color: colors.muted, opacity: on(tRun)}}>Result</div>
			{hill.map((i, k) => (
				<div key={i} style={{position: 'absolute', left: 4, top: 382 + k * 84, width: 780, height: 74, boxSizing: 'border-box', background: 'white', border: `5px solid ${colors.good}`, borderRadius: 16, fontSize: 48, fontWeight: 800, color: BROWN, lineHeight: '62px', paddingLeft: 26, transform: `scale(${pop(F, fps, tNames[k])})`, opacity: on(tNames[k], 5)}}>
					{MEMBERS[i].full_name}
				</div>
			))}
		</>
	);
};

export const visuals = {SecretaryBox, QueryBuild, RunIt, CompareRows, SortCut, WordOrder, HillsideAnswer};
