import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-02.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {KeyCombo, Mark, kf} from './1-13';
import {HAND, Paper} from './3-01';
import {BLUE, BROWN, DBW, DbTable, DbWindow, HOT, MEMBERS, Note, Outline, PAPER_PEN, SheetMini, SqlPanel, Tag, TypeBadge, clamp, dbGeom, hookCue, quizRevealAt, timeline, typeSql} from './4-01';
import type {Row} from './4-01';

/* Lesson 4.2 "Tables, rows and columns". The table, SQL and window parts come from 4-01. */

/* ---------------- hook: the page becomes a grid ---------------- */

const PageToGrid: Visual = ({beatFrame: f, beats}) => {
	const c = hookCue(lesson)(beats);
	const g = dbGeom({x: 6, y: 36, name: 'members', cols: [{k: 'name', w: 290}, {k: 'village', w: 200}, {k: 'phone', w: 256}], rowH: 84, fs: 40});
	const turn = appear(f, c('A database keeps') + 10, 34);
	const tHead = c('Headings at');
	const tLine = c('One line');
	const rows = MEMBERS.slice(0, 3).map((m) => ({name: m.full_name, village: m.village, phone: m.phone}));
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<div style={{opacity: 1 - turn}}>
				<Paper x={6} y={36} w={746} h={390} line={84} top={54 + 84}>
					{g.cols.map((col) => {
						const b = g.head(col.k);
						return (
							<div key={col.k} style={{position: 'absolute', left: b.x - 6 + 14, top: 54, height: 84, lineHeight: '84px', fontSize: 44, fontWeight: 800, opacity: appear(f, tHead + (col.k === 'name' ? 6 : col.k === 'village' ? 20 : 34))}}>
								{col.k[0].toUpperCase() + col.k.slice(1)}
							</div>
						);
					})}
					{rows.map((r, i) => {
						const p = appear(f, tLine + i * 16, 22);
						return (
							<div key={i} style={{position: 'absolute', left: 0, right: 0, top: 138 + i * 84, height: 84, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}>
								{g.cols.map((col) => (
									<div key={col.k} style={{position: 'absolute', left: g.head(col.k).x - 6 + 14, lineHeight: '84px', color: PAPER_PEN[0], fontWeight: 700, whiteSpace: 'nowrap', fontFamily: col.k === 'phone' ? undefined : HAND, fontStyle: col.k === 'phone' ? 'italic' : undefined, fontSize: col.k === 'phone' ? 38 : 47}}>
										{(r as Row)[col.k]}
									</div>
								))}
							</div>
						);
					})}
				</Paper>
			</div>
			<DbTable g={g} rows={rows} o={turn} nameHot={appear(f, c('It calls it')) * (0.6 + 0.4 * Math.sin(f / 6))} />
		</div>
	);
};

/* ---------------- 1. table, row, column ---------------- */

const NumDot: React.FC<{x: number; y: number; n: number; s: number}> = ({x, y, n, s}) => (
	<div style={{position: 'absolute', left: x - 27, top: y - 27, width: 54, height: 54, borderRadius: 27, background: BLUE, color: 'white', fontSize: 34, fontWeight: 800, lineHeight: '54px', textAlign: 'center', transform: `scale(${s})`, zIndex: 25}}>{n}</div>
);

const TableParts: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-02/TableParts')(props);
	const topic = useTopic();
	const g = dbGeom({x: 6, y: 0, name: 'members', cols: [{k: 'member_no', w: 168}, {k: 'full_name', w: 276}, {k: 'village', w: 178}, {k: 'phone', w: 220}, {k: 'joined', w: 212}], rowH: 60, fs: 35});
	const tT = at(0, 'is one table') - 8;
	const tR = at(0, 'One line');
	const tC = at(0, 'Each heading');
	const tN = at(0, 'eight rows') - 10;
	const t5 = at(0, 'five columns');
	const o1 = on(tT) * (1 - on(tR));
	const o2 = on(tR) * (1 - on(tC));
	const o3 = on(tC) * (1 - on(tN - 14));
	const cards = [
		{a: tT, big: 'Table', small: 'the whole book', now: F >= tT && F < tR},
		{a: tR, big: 'Row', small: 'one member', alt: 'or: record', altAt: at(0, 'called a record'), now: F >= tR && F < tC},
		{a: tC, big: 'Column', small: 'one heading', alt: 'or: field', altAt: at(0, 'called a field'), now: F >= tC && F < tN},
	];
	return (
		<>
			<DbTable g={g} rows={MEMBERS} row={(i) => ({o: on(6 + i * 4), hot: i === 3 ? o2 : 0})} colHot={{village: o3}} />
			<Outline b={g.all(8)} o={o1} />
			<Outline b={g.row(3)} o={o2} />
			<Outline b={g.col('village', 8)} o={o3} />
			{MEMBERS.map((_, i) => <NumDot key={i} x={g.x + g.w + 40} y={g.row(i).cy} n={i + 1} s={pop(F, fps, tN + i * 3)} />)}
			{g.cols.map((c, i) => {
				const b = g.head(c.k);
				return <NumDot key={c.k} x={b.cx} y={g.y + g.nameH + 9 * 60 + 38} n={i + 1} s={pop(F, fps, t5 - 4 + i * 3)} />;
			})}
			{cards.map((c, i) => (
				<Note key={c.big} x={1150} y={8 + i * 158} w={550} h={142} s={pop(F, fps, c.a)} border={c.now ? topic.accent : colors.line} bg={c.now ? topic.soft : 'white'} pad="8px 26px">
					<div style={{display: 'flex', alignItems: 'baseline', gap: 20}}>
						<span style={{fontSize: 58, fontWeight: 800, color: topic.accent}}>{c.big}</span>
						{c.alt ? <span style={{fontSize: 38, fontWeight: 700, color: colors.muted, opacity: on(c.altAt!)}}>{c.alt}</span> : null}
					</div>
					<div style={{fontSize: 40, fontWeight: 700, lineHeight: 1.1}}>{c.small}</div>
				</Note>
			))}
			<div style={{position: 'absolute', left: 1150, top: 500, width: 550, display: 'flex', justifyContent: 'space-between', fontSize: 56, fontWeight: 800, whiteSpace: 'nowrap'}}>
				<div style={{transform: `scale(${pop(F, fps, tN)})`}}><span style={{fontSize: 104, color: BLUE}}>8</span> rows</div>
				<div style={{transform: `scale(${pop(F, fps, t5)})`}}><span style={{fontSize: 104, color: BLUE}}>5</span> columns</div>
			</div>
		</>
	);
};

/* ---------------- 2 + 3. every column gets a type ---------------- */

const COLS5 = [{k: 'member_no', w: 236, type: 'TEXT'}, {k: 'full_name', w: 336, type: 'TEXT'}, {k: 'village', w: 268, type: 'TEXT'}, {k: 'phone', w: 306, type: 'TEXT'}, {k: 'joined', w: 290, type: 'TEXT'}];
const SHEET = [
	['No.', 'Full name', 'Village', 'Phone', 'Joined'],
	['M001', 'Amina Okello', 'Riverside', '0700000101', '2024-01-15'],
	['M002', 'John Banda', 'Hillside', '0700000102', 'last year?'],
	['M003', 'Grace Mwangi', 'Valley', 'ask her son', '2024-02-03'],
	['M004', 'Peter Phiri', '12 goats', '0700000104', '2024-03-10'],
];
const ODD: [number, number][] = [[2, 4], [3, 3], [4, 2]];

const TypeStory: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on, start} = timeline(lesson, '4-02/TypeStory')(props);
	const tAny = at(0, 'type anything');
	const tDb = at(0, 'In a database');
	const tType = at(0, 'has a type');
	const tSign = at(0, 'before the first member');
	const b1 = start(1);
	const slide = on(tDb, 22);
	const g = dbGeom({x: 132, y: 40, name: 'members', cols: COLS5, rowH: 86, fs: 46, badgeH: 66, headH: 80});
	const g2 = dbGeom({x: 132, y: 0, name: 'maize_sales', cols: [{k: 'full_name', w: 336, type: 'TEXT'}, {k: 'village', w: 268, type: 'TEXT'}, {k: 'phone', w: 306, type: 'TEXT'}, {k: 'amount', w: 270, type: 'INTEGER'}, {k: 'kg', w: 256, type: 'REAL'}], rowH: 86, fs: 46, badgeH: 66, headH: 80});
	const rows2: Row[] = [
		{full_name: 'Amina Okello', village: 'Riverside', phone: '0700000101', amount: 500, kg: 37.5},
		{full_name: 'John Banda', village: 'Hillside', phone: '0700000102', amount: 300, kg: 22.5},
		{full_name: 'Grace Mwangi', village: 'Valley', phone: '0700000103', amount: 400, kg: 30.25},
	];
	const tText = at(1, 'are TEXT');
	const tNever = at(1, 'We never');
	const tKeep = at(1, 'text keeps');
	const tInt = at(1, 'Whole numbers');
	const tReal = at(1, 'Numbers with a point');
	const badgeAt: Record<string, number> = {full_name: tText - 26, village: tText - 14, phone: tText, amount: at(1, 'are INTEGER'), kg: at(1, 'are REAL')};
	const drop = (a: number) => ({s: pop(F, fps, a), dy: (1 - on(a, 12)) * -120});
	const first = F < b1;
	return (
		<>
			{first ? (
				<>
					<div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - slide, transform: `translateX(${-slide * 500}px)`}}>
						<SheetMini x={90} y={50} cols={[210, 320, 290, 310, 300]} rowH={84} fs={46} rows={SHEET.map((r, i) => r.map((v, k) => {
							const n = ODD.findIndex(([a, b]) => a === i && b === k);
							return n < 0 ? v : v.slice(0, Math.floor(interpolate(F, [tAny - 8 + n * 16, tAny + 14 + n * 16], [0, v.length], clamp)));
						}))} style={(r, c) => (ODD.some(([a, b], n) => a === r && b === c && F > tAny - 8 + n * 16) ? {background: '#FBE3DF', color: colors.bad} : undefined)} />
						<Tag x={850} y={600} center s={pop(F, fps, at(0, 'in any cell'))} bg={colors.bad} size={50}>Spreadsheet: anything goes</Tag>
					</div>
					<div style={{position: 'absolute', left: 0, top: 0, opacity: slide, transform: `translateX(${(1 - slide) * 500}px)`}}>
						<DbTable
							g={g}
							rows={MEMBERS.slice(0, 1)}
							slots={3}
							row={() => ({o: on(tSign, 18), dx: (1 - on(tSign, 18)) * -160, hot: on(tSign) * 0.6})}
							badge={(k) => drop(tType - 6 + COLS5.findIndex((c) => c.k === k) * 7)}
						/>
						<Tag x={850} y={600} center s={pop(F, fps, at(0, 'chosen before'))} size={50}>1. Types first&nbsp;&nbsp;→&nbsp;&nbsp;2. Rows after</Tag>
					</div>
				</>
			) : (
				<div style={{opacity: on(b1, 14)}}>
					<DbTable
						g={g2}
						rows={rows2}
						badge={(k) => drop(badgeAt[k])}
						colHot={{
							full_name: on(b1 + 6) * (1 - on(tNever)),
							village: on(b1 + 20) * (1 - on(tNever)),
							phone: on(b1 + 34) * (1 - on(tInt)),
							amount: on(tInt) * (1 - on(tReal)),
							kg: on(tReal),
						}}
						cell={(i, k) => {
							if (k === 'phone') {
								const z = on(tKeep) * (1 - on(tInt));
								return {node: <><span style={{display: 'inline-block', color: z > 0.3 ? colors.good : undefined, transform: `scale(${1 + 0.45 * z})`, marginRight: 4 * z}}>0</span>{String(rows2[i].phone).slice(1)}</>};
							}
							if (k === 'amount' && i === 0) return {scale: 1 + 0.25 * on(at(1, 'like five hundred')) * (1 - on(tReal))};
							if (k === 'kg' && i === 0) return {scale: 1 + 0.25 * on(at(1, 'like thirty'))};
							return undefined;
						}}
					/>
					{[
						{x: g2.col('full_name', 0).x, w: 910, a: tText, t: 'TEXT', s: F > tKeep ? 'keeps the first 0' : 'words, and phone numbers'},
						{x: 982, w: 348, a: badgeAt.amount, t: 'INTEGER', s: 'whole numbers'},
						{x: 1348, w: 340, a: badgeAt.kg, t: 'REAL', s: 'has a point'},
					].map((n) => (
						<Note key={n.t} x={n.x - (n.t === 'TEXT' ? 80 : 0)} y={500} w={n.w} h={142} s={pop(F, fps, n.a + 6)} pad="10px 22px">
							<TypeBadge type={n.t} size={42} />
							<div style={{fontSize: 40, fontWeight: 700, whiteSpace: 'nowrap', marginTop: 4}}>{n.s}</div>
						</Note>
					))}
				</div>
			)}
		</>
	);
};

/* ---------------- 4. dates ---------------- */

const DateList: React.FC<{F: number; x: number; title: string; dates: string[]; ok: boolean; sortAt: number; verdictAt: number; showAt: number}> = ({F, x, title, dates, ok, sortAt, verdictAt, showAt}) => {
	const {fps} = useVideoConfig();
	const sorted = [...dates].sort();
	const edge = F > verdictAt ? (ok ? colors.good : colors.bad) : colors.line;
	const p = appear(F, sortAt, 26);
	return (
		<Note x={x} y={10} w={780} h={630} s={pop(F, fps, showAt)} border={edge} pad="20px 34px">
			<div style={{fontSize: 46, fontWeight: 800}}>{title}</div>
			{dates.map((d, i) => {
				const y = interpolate(p, [0, 1], [i, sorted.indexOf(d)]);
				const jan = d.includes('01-20') || d.startsWith('20/01');
				return (
					<div key={d} style={{position: 'absolute', left: 34, top: 112 + y * 124, width: 480, height: 106, boxSizing: 'border-box', borderRadius: 18, background: '#FBF6EA', border: `4px solid ${colors.line}`, fontSize: 66, fontWeight: 800, color: BROWN, lineHeight: '96px', paddingLeft: 26, fontFamily: mono, zIndex: jan ? 2 : 1}}>
						{d}
					</div>
				);
			})}
			{dates.map((d, i) => (
				<div key={i} style={{position: 'absolute', left: 544, top: 112 + sorted.indexOf(d) * 124, lineHeight: '106px', fontSize: 46, fontWeight: 800, color: ok ? colors.good : colors.bad, opacity: appear(F, sortAt + 26 + sorted.indexOf(d) * 6)}}>
					{d.includes('-01-') || d.includes('/01/') ? 'January' : d.includes('-02-') || d.includes('/02/') ? 'February' : 'March'}
				</div>
			))}
			<div style={{position: 'absolute', left: 34, top: 500, fontSize: 46, fontWeight: 800, color: edge, opacity: appear(F, verdictAt), display: 'flex', gap: 14}}>
				<span>{ok ? '✓' : '✗'}</span>
				<span>{ok ? 'Right order' : 'January comes last!'}</span>
			</div>
		</Note>
	);
};

const DateSort: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on, start} = timeline(lesson, '4-02/DateSort')(props);
	const topic = useTopic();
	if (props.beat === 0) {
		const parts = [
			{v: '2026', l: 'year', a: at(0, 'year,'), say: at(0, 'two zero two'), w: 470},
			{v: '03', l: 'month', a: at(0, 'then month'), say: at(0, 'zero three'), w: 280},
			{v: '15', l: 'day', a: at(0, 'then day'), say: at(0, 'one five'), w: 280},
		];
		const dash = [at(0, 'dash, zero'), at(0, 'dash, one')];
		return (
			<>
				<div style={{position: 'absolute', left: 0, width: 1700, top: 14, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26, fontSize: 52, fontWeight: 800}}>
					<span style={{opacity: on(8)}}>No date type in SQLite</span>
					<span style={{opacity: on(at(0, 'So we write')), color: topic.accent}}>→</span>
					<span style={{transform: `scale(${pop(F, fps, at(0, 'dates as text'))})`}}><TypeBadge type="TEXT" size={50} /></span>
				</div>
				<div style={{position: 'absolute', left: 0, width: 1700, top: 150, display: 'flex', justifyContent: 'center', alignItems: 'flex-start'}}>
					{parts.map((p, i) => {
						const said = on(p.say, 8);
						const next = i < 2 ? parts[i + 1].say : 1e6;
						const hot = said * (1 - on(next, 8));
						return (
							<React.Fragment key={p.l}>
								{i ? <div style={{fontSize: 190, lineHeight: '250px', fontWeight: 800, fontFamily: mono, color: BROWN, opacity: on(dash[i - 1], 8)}}>-</div> : null}
								<div style={{width: p.w, textAlign: 'center', transform: `scale(${pop(F, fps, p.a)})`}}>
									<div style={{height: 250, borderRadius: 34, border: `6px solid ${topic.accent}`, background: hot > 0.05 ? HOT : 'white', boxSizing: 'border-box', fontSize: 190, lineHeight: '236px', fontWeight: 800, fontFamily: mono, color: BROWN}}>
										<span style={{opacity: said}}>{p.v}</span>
									</div>
									<div style={{fontSize: 64, fontWeight: 800, color: topic.accent, marginTop: 12}}>{p.l}</div>
								</div>
							</React.Fragment>
						);
					})}
				</div>
				<div style={{position: 'absolute', left: 0, width: 1700, top: 552, textAlign: 'center', fontSize: 64, fontWeight: 800, opacity: on(at(0, 'The fifteenth'))}}>15 March 2026</div>
			</>
		);
	}
	const s = start(1);
	return (
		<>
			<DateList F={F} x={30} title="Year first" dates={['2026-03-15', '2026-01-20', '2026-02-05']} ok sortAt={at(1, 'sorting')} verdictAt={at(1, 'works', true)} showAt={s} />
			<DateList F={F} x={890} title="Day first" dates={['15/03/2026', '20/01/2026', '05/02/2026']} ok={false} sortAt={at(1, 'the day first')} verdictAt={at(1, 'goes wrong') - 4} showAt={s + 6} />
		</>
	);
};

/* ---------------- 5. yes or no ---------------- */

const TapIcon: React.FC<{ok: boolean; s: number}> = ({ok, s}) => (
	<span style={{position: 'relative', display: 'inline-block', width: 110, height: 90, transform: `scale(${s})`, fontSize: 80, lineHeight: '90px', textAlign: 'center'}}>
		<span style={{filter: ok ? undefined : 'grayscale(1)', opacity: ok ? 1 : 0.55}}>🚰</span>
		<Mark x={98} y={20} ok={ok} size={46} />
	</span>
);

const WaterPoints: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-02/WaterPoints')(props);
	const g = dbGeom({x: 6, y: 20, name: 'water_points', cols: [{k: 'name', w: 450, type: 'TEXT'}, {k: 'village', w: 240, type: 'TEXT'}, {k: 'working', w: 250, type: 'INTEGER'}], rowH: 112, fs: 46, headH: 80, badgeH: 62});
	const rows: Row[] = [
		{name: 'Riverside borehole', village: 'Riverside', working: 1},
		{name: 'Hillside tap', village: 'Hillside', working: 0},
		{name: 'Valley well', village: 'Valley', working: 1},
	];
	const tQ = at(0, 'Is the borehole');
	const t1 = at(0, 'We write one');
	const t0 = at(0, 'zero for no');
	return (
		<>
			<DbTable
				g={g}
				rows={rows}
				colHot={{working: on(tQ) * 0.8}}
				cell={(i, k) => (k === 'working' ? {node: <span style={{fontSize: 74, transform: `scale(${pop(F, fps, i === 1 ? t0 : t1 + i * 4)})`, display: 'inline-block'}}>{rows[i].working}</span>} : undefined)}
			/>
			{rows.map((r, i) => (
				<div key={i} style={{position: 'absolute', left: g.x + g.w + 24, top: g.row(i).y + 10}}><TapIcon ok={r.working === 1} s={pop(F, fps, 10 + i * 8)} /></div>
			))}
			<Note x={1130} y={20} w={570} h={180} s={pop(F, fps, tQ)}>
				<div style={{fontSize: 50, fontWeight: 800, lineHeight: 1.25}}>Is the borehole working?</div>
			</Note>
			{[{v: 1, l: 'Yes', a: t1, c: colors.good}, {v: 0, l: 'No', a: t0, c: colors.bad}].map((r, i) => (
				<Note key={r.l} x={1130} y={226 + i * 176} w={570} h={156} s={pop(F, fps, r.a)} border={r.c} pad="0 40px" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
					<span style={{fontSize: 74, fontWeight: 800, color: r.c}}>{r.l}</span>
					<span style={{fontSize: 64, color: colors.muted}}>=</span>
					<span style={{fontSize: 104, fontWeight: 800, color: BLUE}}>{r.v}</span>
				</Note>
			))}
			<div style={{position: 'absolute', left: 6, top: 590, fontSize: 44, fontWeight: 800, color: colors.muted, opacity: on(8)}}>SQLite has no yes/no type.</div>
		</>
	);
};

/* ---------------- 6. CREATE TABLE ---------------- */

export const CREATE_MEMBERS = ['CREATE TABLE members (', '  member_no TEXT PRIMARY KEY,', '  full_name TEXT NOT NULL,', '  village   TEXT,', '  phone     TEXT,', '  joined    TEXT', ');'];

const CreateTable: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-02/CreateTable')(props);
	const tC = at(0, 'CREATE TABLE');
	const tL = at(0, 'One line per');
	const tName = at(0, 'its name');
	const tType = at(0, 'then its type');
	const tSave = at(0, 'Control S');
	const tRun = at(0, 'then its type', true) + 4;
	const seg: [number, number][] = [[tC - 24, tC + 26]];
	const per = Math.max(8, (tName - tL + 4) / 6);
	for (let i = 0; i < 6; i++) seg.push([tL + i * per - 10, tL + (i + 1) * per - 12]);
	const cols = ['member_no', 'full_name', 'village', 'phone', 'joined'];
	const saved = F > tSave + 26;
	const body = DBW.top;
	return (
		<>
			<DbWindow w={1700} h={655} tab="Execute SQL" file="my-coop.db" dirty={F > tRun && !saved} hot={{'Write Changes': on(tSave) * (1 - on(tSave + 60))}}>
				<SqlPanel bare w={1700} h={412} lines={CREATE_MEMBERS} shown={typeSql(F, CREATE_MEMBERS, seg)} fs={40} f={F} marks={[
					{line: 0, text: 'members', p: on(at(0, 'members')) * (1 - on(tL))},
					...cols.map((c, i) => ({line: i + 1, text: c, p: on(tName + i * 2, 6)})),
					...cols.map((_, i) => ({line: i + 1, text: 'TEXT', p: on(tType + i * 2, 6), color: '#BFE3E0'})),
				]} />
				<div style={{position: 'absolute', left: 0, right: 0, top: 414, height: 78, background: '#F3F2F0', borderTop: '3px solid #CFCBC3', fontFamily: mono, fontSize: 36, lineHeight: '66px', paddingLeft: 24, color: colors.good, fontWeight: 700}}>
					<span style={{opacity: on(tRun)}}>Execution finished without errors.</span>
				</div>
			</DbWindow>
			<Tag x={760} y={body + 100} s={pop(F, fps, tName)} bg={HOT} color={colors.ink} size={46}>1. column name</Tag>
			<Tag x={760} y={body + 200} s={pop(F, fps, tType)} bg="#BFE3E0" color={colors.ink} size={46}>2. its type</Tag>
			<Tag x={1150} y={body + 340} s={pop(F, fps, tRun) * (1 - on(tSave - 4, 8))} size={42}>Run: Ctrl + Return</Tag>
			<KeyCombo keys={['Ctrl', 'S']} f={F} at={tSave} hold={400} x={1200} y={body + 170} size={76} />
			<Tag x={1200} y={body + 372} s={pop(F, fps, tSave + 28)} bg={colors.good} size={46}>Saved ✓</Tag>
		</>
	);
};

/* ---------------- try it and its answer ---------------- */

/** Calendar page showing the fifteenth of March (the emoji calendar shows July). */
const CalIcon: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 48 48" style={{verticalAlign: 'middle'}}>
		<rect x={5} y={6} width={38} height={38} rx={5} fill="white" stroke="#8A9199" strokeWidth={2} />
		<path d="M5 11 Q5 6 10 6 H38 Q43 6 43 11 V18 H5 Z" fill={colors.bad} />
		<text x={24} y={15.6} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="white">MAR</text>
		<text x={24} y={39} textAnchor="middle" fontSize={21} fontWeight={800} fill={colors.ink}>15</text>
	</svg>
);

const ASK = [
	{q: 'goats', ex: 12 as string | number, type: 'INTEGER', note: ''},
	{q: 'phone', ex: '0700000101', type: 'TEXT', note: ''},
	{q: 'date of sale', ex: '2026-03-15', type: 'TEXT', note: 'YYYY-MM-DD'},
	{q: 'working?', ex: 1 as string | number, type: 'INTEGER', note: '1 or 0'},
];

const TypeGuess: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const labels = ['number of goats', 'phone number', 'date of a sale', 'borehole working?'];
	const icons = ['🐐', '📱', <CalIcon key="c" size={66} />, '🚰'];
	return (
		<div style={{position: 'relative', width: 1000, height: 300}}>
			{labels.map((l, i) => (
				<div key={l} style={{position: 'absolute', left: (i % 2) * 505, top: Math.floor(i / 2) * 152, width: 490, height: 136, boxSizing: 'border-box', background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 22, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', transform: `scale(${pop(f, fps, 26 + i * 10)})`}}>
					<span style={{fontSize: 62}}>{icons[i]}</span>
					<div>
						<div style={{fontSize: 40, fontWeight: 800, whiteSpace: 'nowrap'}}>{l}</div>
						<div style={{width: 150, height: 44, borderRadius: 12, border: '4px dashed #BFB294', color: '#A8997A', fontSize: 34, fontWeight: 800, textAlign: 'center', lineHeight: '38px', marginTop: 4, background: Math.floor(f / 24) % 4 === i ? HOT : undefined}}>?</div>
					</div>
				</div>
			))}
		</div>
	);
};

const TypeAnswers: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-02/TypeAnswers')(props);
	const t = [at(0, 'Goats'), at(0, 'Phone'), at(0, 'Date'), at(0, 'Borehole')];
	const topic = useTopic();
	return (
		<>
			{ASK.map((a, i) => {
				const now = F >= t[i] && (i === 3 || F < t[i + 1]);
				const drop = on(t[i] + 14, 12);
				return (
					<div key={a.q} style={{position: 'absolute', left: i * 430, top: 40, width: 410, height: 540, boxSizing: 'border-box', background: 'white', border: `6px solid ${now ? topic.accent : colors.line}`, borderRadius: 32, textAlign: 'center', padding: '26px 10px', opacity: on(i * 5)}}>
						<div style={{fontSize: 120, lineHeight: '140px'}}>{['🐐', '📱', <CalIcon key="c" size={126} />, '🚰'][i]}</div>
						<div style={{fontSize: 50, fontWeight: 800, marginTop: 8}}>{a.q}</div>
						<div style={{height: 84, marginTop: 16, transform: `translateY(${(1 - drop) * -70}px)`, opacity: drop}}><TypeBadge type={a.type} size={56} s={pop(F, fps, t[i] + 14)} /></div>
						<div style={{fontSize: 60, fontWeight: 800, marginTop: 14, color: typeof a.ex === 'number' ? BLUE : BROWN, opacity: on(t[i] + 24)}}>{a.ex}</div>
						<div style={{fontSize: 42, fontWeight: 700, color: colors.muted, opacity: on(t[i] + 34)}}>{a.note}</div>
					</div>
				);
			})}
		</>
	);
};

/* ---------------- quiz picture ---------------- */

const PhoneZero: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const r = quizRevealAt(lesson, '4-02/PhoneZero', beats[0].dur);
	const fall = kf(f, [[r + 24, 0], [r + 54, 1]]);
	const card = (x: number, type: string, ok: boolean) => (
		<Note x={x} y={20} w={600} h={200} s={pop(f, fps, r + (ok ? 6 : 0))} border={ok ? colors.good : colors.bad} pad="16px 28px">
			<TypeBadge type={type} size={40} />
			<div style={{fontSize: 80, fontWeight: 800, color: ok ? BROWN : BLUE, lineHeight: '110px'}}>
				<span style={{display: 'inline-block', ...(ok ? {} : {color: colors.bad, transform: `translateY(${fall * 60}px) rotate(${fall * -50}deg)`, opacity: 1 - fall})}}>0</span>700000101
			</div>
			<Mark x={560} y={36} ok={ok} size={70} s={pop(f, fps, r + 40)} />
		</Note>
	);
	const q = 1 - appear(f, r - 8, 8);
	return (
		<>
			<div style={{position: 'absolute', left: 0, top: 10, width: 1500, display: 'flex', alignItems: 'center', gap: 40, opacity: q}}>
				<span style={{fontSize: 170, lineHeight: '200px', transform: `rotate(${Math.sin(f / 9) * 4}deg)`}}>📱</span>
				<span style={{fontSize: 110, fontWeight: 800, color: BROWN}}>0700000101</span>
			</div>
			{card(80, 'INTEGER', false)}
			{card(780, 'TEXT', true)}
		</>
	);
};

export const visuals = {PageToGrid, TableParts, TypeStory, DateSort, WaterPoints, CreateTable, TypeGuess, TypeAnswers, PhoneZero};
