import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import lesson from '../../lessons/3-15.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Btn, Cursor, Dialog, Mark, Menu, Ripple, TitleBar, UI, glide, kf, measure, menuRowY} from './1-13';
import {BROWN, CalcWindow, DlgRow, Panel, TAB_COLORS, calcGeom, flash, makeCue, makeHookCue, typed} from './3-13';
import type {Cells, TabSpec} from './3-13';

/*
 * Lesson 3.15 "When a spreadsheet isn't enough".
 * CsvMelt: the Members table melts into plain lines with commas.
 * DbIcon and CsvEditor (exported) are handy for the database topic.
 */

export const MEMBERS: string[][] = [
	['member_no', 'full_name', 'village', 'phone', 'joined'],
	['M001', 'Amina Okello', 'Riverside', '0700000101', '2024-01-15'],
	['M002', 'John Banda', 'Hillside', '0700000102', '2024-01-15'],
	['M003', 'Grace Mwangi', 'Valley', '0700000103', '2024-02-03'],
	['M004', 'Peter Phiri', 'Riverside', '0700000104', '2024-03-10'],
	['M005', 'Mary Achieng', 'Hillside', '0700000105', '2024-03-10'],
	['M006', 'Joseph Tembo', 'Valley', '0700000106', '2024-05-21'],
	['M007', 'Esther Njeri', 'Riverside', '0700000107', '2024-06-02'],
	['M008', 'Samuel Mensah', 'Hillside', '0700000108', '2024-08-19'],
];
const memberCells = (): Cells => {
	const c: Cells = {};
	MEMBERS.forEach((row, r) => row.forEach((v, i) => (c[`${'ABCDE'[i]}${r + 1}`] = v)));
	return c;
};
const TABS: TabSpec[] = [
	{name: 'Members', color: TAB_COLORS.green},
	{name: 'Contributions', color: TAB_COLORS.orange},
	{name: 'Report', color: TAB_COLORS.blue},
];

export const DbIcon: React.FC<{size: number; color: string}> = ({size, color}) => (
	<svg width={size} height={size} viewBox="0 0 100 100">
		<path d="M12 20 V80 C12 98 88 98 88 80 V20 Z" fill={color} />
		<ellipse cx={50} cy={20} rx={38} ry={13} fill="white" stroke={color} strokeWidth={5} />
		<path d="M12 42 C12 58 88 58 88 42 M12 62 C12 78 88 78 88 62" fill="none" stroke="white" strokeWidth={5} />
	</svg>
);

/* ---------------- hook ---------------- */

const Book: React.FC<{x: number; y: number; s: number; label?: string}> = ({x, y, s, label}) => (
	<div style={{position: 'absolute', left: x, top: y, width: 220, height: 270, transform: `scale(${s})`, borderRadius: '8px 18px 18px 8px', background: '#3E6FB0', borderLeft: '22px solid #27497A', boxShadow: '0 12px 22px rgba(0,0,0,0.25)', boxSizing: 'border-box'}}>
		<div style={{margin: '40px 18px 0 14px', background: '#FFFDF3', borderRadius: 6, textAlign: 'center', padding: '14px 4px', fontSize: 30, fontWeight: 800, color: BROWN, lineHeight: 1.15}}>{label}</div>
	</div>
);

const OneBook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = makeHookCue(lesson)(beats);
	const tMany = c('But what');
	const tWrites = c('writes in it');
	const tThree = c('in three');
	const split = kf(f, [[tThree, 0], [tThree + 24, 1]]);
	const hands = [
		{x: 20, y: 300, r: 30, e: '✍🏾'},
		{x: 310, y: 360, r: 0, e: '✍🏿'},
		{x: 600, y: 290, r: -30, e: '✍🏽'},
	];
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			{[-1, 1, 0].map((d) => (
				<Book key={d} x={270 + d * 250 * split} y={40 + Math.abs(d) * 10 * split} s={pop(f, fps, 2) * (1 - 0.06 * split)} label={split > 0.5 ? `copy ${d + 2}` : 'Co-op register'} />
			))}
			<div style={{position: 'absolute', left: 430 + Math.sin(f / 5) * 12, top: 190, fontSize: 130, opacity: 1 - appear(f, tMany)}}>✍🏾</div>
			{hands.map((h, i) => {
				const a = appear(f, tMany + 6 + i * 10, 20);
				return (
					<div key={i} style={{position: 'absolute', left: interpolate(split, [0, 1], [150 + i * 170, 70 + i * 250]) + Math.sin(f / 4 + i * 2) * (f > tWrites ? 10 : 3), top: 250 + (1 - a) * 200, fontSize: 120, opacity: a, transform: `rotate(${(1 - split) * h.r * 0.5}deg)`}}>
						{h.e}
					</div>
				);
			})}
		</div>
	);
};

/* ---------------- three copies ---------------- */

const copyCue = makeCue(lesson, '3-15/ThreeCopies');

const ThreeCopies: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = copyCue(beats, beat);
	const tAdd = c('Each adds');
	const tMeet = c('At the meeting');
	const tDiff = c('the totals are');
	const tWhich = c('Which one');
	const tNobody = c('Nobody knows');
	const people = [
		{e: '👩🏾', t: 'Chairperson', d: 'laptop', at: c('The chairperson'), add: 500},
		{e: '👨🏿', t: 'Treasurer', d: 'USB stick', at: c('The treasurer'), add: 300},
		{e: '🧑🏾', t: 'Secretary', d: 'phone', at: c('The secretary'), add: 1000},
	];
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{people.map((p, i) => {
				const a = pop(f, fps, p.at);
				const addAt = tAdd + 6 + i * 12;
				const total = 6500 + (f > addAt + 14 ? p.add : 0);
				const x = 10 + i * 575;
				const hot = f > tDiff;
				const screen = (
					<div style={{textAlign: 'center', width: '100%'}}>
						<div style={{fontSize: 27, fontWeight: 700, color: colors.muted}}>coop-ledger.ods</div>
						<div style={{fontSize: 34, fontWeight: 800}}>Total</div>
						<div style={{fontSize: 82, lineHeight: 1.05, fontWeight: 800, color: hot ? colors.bad : BLUE, transform: `scale(${hot ? 1 + 0.05 * Math.sin((f - tDiff) / 5) : 1})`}}>{total}</div>
					</div>
				);
				return (
					<div key={p.t} style={{position: 'absolute', left: x, top: 0, width: 530, height: 540, opacity: Math.min(1, a), transform: `translateY(${(1 - a) * 60}px)`}}>
						<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, height: 130}}>
							<span style={{fontSize: 105}}>{p.e}</span>
							<div>
								<div style={{fontSize: 42, fontWeight: 800}}>{p.t}</div>
								<div style={{fontSize: 34, fontWeight: 700, color: colors.muted}}>{p.d}</div>
							</div>
						</div>
						{i === 0 ? (
							<>
								<div style={{position: 'absolute', left: 70, top: 160, width: 390, height: 260, borderRadius: 18, border: '14px solid #39413D', background: 'white', boxSizing: 'border-box', display: 'flex', alignItems: 'center'}}>{screen}</div>
								<div style={{position: 'absolute', left: 25, top: 420, width: 480, height: 28, borderRadius: '6px 6px 22px 22px', background: '#8D9591'}} />
							</>
						) : i === 1 ? (
							<>
								<div style={{position: 'absolute', left: 30, top: 170, width: 370, height: 260, borderRadius: 34, background: '#2F6FB5', padding: 18, boxSizing: 'border-box'}}>
									<div style={{background: 'white', height: '100%', borderRadius: 18, display: 'flex', alignItems: 'center'}}>{screen}</div>
								</div>
								<div style={{position: 'absolute', left: 400, top: 230, width: 100, height: 140, background: '#C9CFCC', border: '6px solid #8D9591', boxSizing: 'border-box'}}>
									<div style={{position: 'absolute', left: 34, top: 24, width: 26, height: 26, background: '#5F6864'}} />
									<div style={{position: 'absolute', left: 34, top: 78, width: 26, height: 26, background: '#5F6864'}} />
								</div>
							</>
						) : (
							<div style={{position: 'absolute', left: 125, top: 140, width: 280, height: 330, borderRadius: 36, border: '14px solid #22292A', background: 'white', boxSizing: 'border-box', display: 'flex', alignItems: 'center'}}>{screen}</div>
						)}
						{/* the payment dropping in */}
						{f > addAt - 4 ? (
							<div style={{position: 'absolute', right: 6, top: interpolate(appear(f, addAt, 16), [0, 1], [90, 150]), background: colors.good, color: 'white', borderRadius: 16, padding: '6px 18px', fontSize: 42, fontWeight: 800, opacity: appear(f, addAt - 4, 8), zIndex: 5}}>+{p.add}</div>
						) : null}
						<div style={{position: 'absolute', left: 0, right: 0, top: 446, textAlign: 'center', fontSize: 96, lineHeight: 1, fontWeight: 900, color: colors.bad, transform: `scale(${pop(f, fps, tWhich + i * 5)})`, textShadow: '0 0 12px white, 0 0 12px white', zIndex: 6}}>?</div>
					</div>
				);
			})}
			{/* links between the copies break at the meeting */}
			{[0, 1].map((i) => (
				<div key={i} style={{position: 'absolute', left: 536 + i * 575, top: 270, fontSize: 90, fontWeight: 900, color: colors.bad, transform: `scale(${pop(f, fps, tMeet + 8 + i * 8)})`, zIndex: 8}}>≠</div>
			))}
			<div style={{position: 'absolute', left: 350, top: 552, width: 1000, height: 82, lineHeight: '82px', textAlign: 'center', borderRadius: 22, background: colors.bad, color: 'white', fontSize: 48, fontWeight: 800, transform: `scale(${pop(f, fps, tNobody)})`}}>Which is right? Nobody knows</div>
		</div>
	);
};

/* ---------------- no rules, no links ---------------- */

const rulesCue = makeCue(lesson, '3-15/NoRules');

const NoRules: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = rulesCue(beats, beat);
	if (beat === 0) {
		const tNew = c('as a new member');
		const tIn = c('JOHN BANDA');
		const tTwice = c('Now John');
		const tNoStop = c('The spreadsheet does not');
		const cells = memberCells();
		const slide = 1 - spring({frame: f - tIn, fps, config: {damping: 16}});
		const red = appear(f, tTwice);
		const bg = (r: number) => (r === 3 || r === 10 ? `rgba(230,90,80,${0.32 * red})` : undefined);
		const nine = ['M009', 'JOHN BANDA', 'Hillside'];
		'ABC'.split('').forEach((k, i) => {
			cells[`${k}3`] = {v: MEMBERS[2][i], bg: bg(3)};
			cells[`${k}10`] = f > tIn ? {v: nine[i], bg: bg(10), dx: -slide * 700, o: 1} : undefined;
		});
		const opts = {w: 1010, h: 626, cols: [['A', 220], ['B', 380], ['C', 300]] as [string, number][], rows: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], rowH: 48, tabs: TABS};
		const g = calcGeom(opts);
		const a = g.rect('C3');
		const b = g.rect('C10');
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<CalcWindow {...opts} fs={34} cells={cells} active={0} sel={f > tIn ? 'B10' : 'B9'} formula={f > tIn ? 'JOHN BANDA' : 'Samuel Mensah'} />
				<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0, opacity: red}}>
					<path d={`M ${a.r + 10} ${a.cy} H 1080 V ${b.cy} H ${b.r + 10} M 1080 ${(a.cy + b.cy) / 2} H 1130`} fill="none" stroke={colors.bad} strokeWidth={8} strokeLinecap="round" />
				</svg>
				<Panel x={1130} y={150} w={560} h={230} border={colors.bad} o={red} s={0.9 + 0.1 * pop(f, fps, tTwice)}>
					<div style={{textAlign: 'center', paddingTop: 26}}>
						<div style={{fontSize: 90, lineHeight: 1}}>👨🏿 = 👨🏿</div>
						<div style={{fontSize: 44, fontWeight: 800, marginTop: 18}}>one John, two rows</div>
					</div>
				</Panel>
				<div style={{position: 'absolute', left: 1130, top: 30, width: 560, textAlign: 'center', fontSize: 40, fontWeight: 800, color: topic.accent, opacity: appear(f, tNew)}}>+ new member: M009</div>
				<div style={{position: 'absolute', left: 1130, top: 420, width: 560, textAlign: 'center', fontSize: 44, lineHeight: '88px', fontWeight: 800, color: 'white', background: colors.bad, borderRadius: 20, transform: `scale(${pop(f, fps, tNoStop)})`}}>no warning, no stop</div>
			</div>
		);
	}
	const tIf = c('And if');
	const tDel = c("Samuel's row");
	const tStay = c('his payments');
	const tOwner = c('with no owner');
	const tDb = c('A database');
	const tRules = c('with rules');
	const p1 = 1 - appear(f, tIf - 8, 10);
	const p2 = appear(f, tIf) * (1 - appear(f, tDb - 8, 10));
	const p3 = appear(f, tDb);
	const tear = kf(f, [[tDel + 6, 0], [tDel + 40, 1]]);
	const orphan = appear(f, tStay);
	const conts = [
		['14', 'M005', '200', 'Mary Achieng'],
		['15', 'M002', '500', 'John Banda'],
		['16', 'M008', '300', 'Samuel Mensah'],
	];
	const Table: React.FC<{x: number; w: number; title: string; color: string; children: React.ReactNode}> = ({x, w, title, color, children}) => (
		<div style={{position: 'absolute', left: x, top: 50, width: w}}>
			<div style={{background: color, color: 'white', fontSize: 40, fontWeight: 800, padding: '10px 26px', borderRadius: '18px 18px 0 0'}}>{title}</div>
			<div style={{background: 'white', border: `5px solid ${color}`, borderTop: 'none', height: 320, boxSizing: 'border-box', borderRadius: '0 0 18px 18px'}}>{children}</div>
		</div>
	);
	const row = (cellsIn: [string, number, string][], style: React.CSSProperties = {}) => (
		<div style={{display: 'flex', height: 92, alignItems: 'center', borderBottom: '2px solid #E4DCCB', fontSize: 38, fontWeight: 800, padding: '0 20px', boxSizing: 'border-box', whiteSpace: 'nowrap', ...style}}>
			{cellsIn.map(([t, w, col], i) => (
				<div key={i} style={{width: w, color: col}}>{t}</div>
			))}
		</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{p1 > 0 ? (
				<div style={{opacity: p1}}>
					<div style={{position: 'absolute', left: 480, top: 190, width: 640, height: 130, border: '7px solid #1B7F79', borderRadius: 10, background: '#FBE0DC', boxSizing: 'border-box'}} />
					<div style={{position: 'absolute', left: 1120, top: 190, width: 96, height: 130, border: '3px solid #8A8577', background: '#F0EEEC', fontSize: 50, lineHeight: '124px', textAlign: 'center', boxSizing: 'border-box'}}>▼</div>
					<div style={{position: 'absolute', left: 520, top: 206 - (1 - appear(f, 14, 22)) * 200, fontSize: 76, fontWeight: 800, color: colors.bad}}>mahindi</div>
					<Mark x={1300} y={255} ok={false} s={pop(f, fps, 38)} />
					<div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontSize: 52, fontWeight: 800, opacity: appear(f, 30)}}>pasted over the drop-down</div>
				</div>
			) : null}
			{p2 > 0 ? (
				<div style={{opacity: p2}}>
					<Table x={0} w={700} title="Members" color="#3B8C57">
						{row([['M006', 170, BROWN], ['Joseph Tembo', 380, BROWN]])}
						{row([['M007', 170, BROWN], ['Esther Njeri', 380, BROWN]])}
						<div style={{height: 92, background: tear > 0 ? '#F1ECE1' : 'white', position: 'relative'}}>
							<div style={{position: 'absolute', left: 0, right: 0, top: 0, background: '#FFF7E8', transform: `translate(${tear * 60}px, ${tear * 190}px) rotate(${tear * -9}deg)`, boxShadow: tear > 0 ? '0 10px 20px rgba(0,0,0,0.3)' : 'none', zIndex: 5}}>{row([['M008', 170, BROWN], ['Samuel Mensah', 380, BROWN]])}</div>
						</div>
					</Table>
					<Table x={780} w={920} title="Contributions" color="#C97A1C">
						{conts.map((r, i) => {
							const last = i === 2;
							const g = last && orphan > 0.4;
							return (
								<React.Fragment key={r[0]}>
									{row([[r[0], 90, g ? '#8E8E8E' : BLUE], [r[1], 170, g ? '#8E8E8E' : BROWN], [r[2], 150, g ? '#8E8E8E' : BLUE], [last && tear > 0.5 ? '#N/A' : r[3], 380, last && tear > 0.5 ? colors.bad : BROWN]], {background: last ? `rgba(150,150,150,${0.3 * orphan})` : 'white'})}
								</React.Fragment>
							);
						})}
					</Table>
					<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0, zIndex: 6}}>
						<path d={tear > 0.25 ? 'M 700 356 h 22 l -8 14 M 776 356 h -20 l 8 -14' : 'M 700 356 H 776'} stroke={tear > 0.25 ? colors.bad : colors.good} strokeWidth={9} fill="none" strokeLinecap="round" />
					</svg>
					<div style={{position: 'absolute', left: 960, top: 460, width: 640, textAlign: 'center', fontSize: 50, lineHeight: '92px', fontWeight: 800, background: colors.bad, color: 'white', borderRadius: 20, transform: `scale(${pop(f, fps, tOwner)})`}}>300 paid: by whom?</div>
				</div>
			) : null}
			{p3 > 0 ? (
				<div style={{opacity: p3}}>
					<div style={{position: 'absolute', left: 700, top: 100, transform: `scale(${pop(f, fps, tDb)})`}}>
						<DbIcon size={300} color={topic.accent} />
					</div>
					<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}>
						{['M 330 160 L 690 220', 'M 330 400 L 690 300', 'M 1370 160 L 1010 220'].map((d, i) => (
							<path key={d} d={d} stroke={topic.accent} strokeWidth={9} strokeDasharray="22 14" strokeDashoffset={-f * 1.6 * (i === 2 ? 1 : 1)} opacity={appear(f, tDb + 10 + i * 6)} />
						))}
					</svg>
					{[['👩🏾', 200, 80], ['👨🏿', 200, 330], ['🧑🏾', 1380, 80]].map(([e, x, y], i) => (
						<div key={i} style={{position: 'absolute', left: x as number, top: y as number, fontSize: 130, transform: `scale(${pop(f, fps, tDb + 6 + i * 6)})`}}>{e}</div>
					))}
					<div style={{position: 'absolute', left: 1110, top: 330, transform: `scale(${pop(f, fps, tRules)})`, background: 'white', border: `5px solid ${colors.good}`, borderRadius: 22, padding: '16px 30px', fontSize: 46, fontWeight: 800, color: colors.good}}>rules ✓ &nbsp; links ✓</div>
					<div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontSize: 58, fontWeight: 800, color: topic.accent}}>One shared copy</div>
				</div>
			) : null}
		</div>
	);
};

/* ---------------- csv melt ---------------- */

const meltCue = makeCue(lesson, '3-15/CsvMelt');
const FS = 34;

const CsvMelt: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = meltCue(beats, beat);
	const tCsv = c('The bridge');
	const tPlain = c('plain text');
	const tLine = c('one line');
	const tComma = c('commas');
	const tNo = c('No colours');
	const tNoF = c('no formulas');
	const tOne = c('only one tab');
	const colX = [18, 217, 492, 691, 909];
	const CH = measure('MMMMMMMMMM', FS, mono, 700) / 10;
	const GH = 56;
	const facts: [string, number, boolean][] = [
		['plain text', tPlain, true],
		['one line per row', tLine, true],
		['commas between', tComma, true],
		['no colours', tNo, false],
		['no formulas', tNoF, false],
		['only one tab', tOne, false],
	];
	const m = kf(f, [[tPlain, 0], [tPlain + 26, 1]]);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1130, height: 628, background: 'white', borderRadius: 14, boxShadow: '0 14px 30px rgba(0,0,0,0.18)', overflow: 'hidden'}}>
				<TitleBar title={m > 0.5 ? 'members.csv' : 'coop-ledger.ods: Members'} w={1130} />
				{/* grid colours fade away */}
				{MEMBERS.map((_, r) => (
					<div key={r} style={{position: 'absolute', left: 0, top: 48 + r * GH, width: 1130, height: GH, boxSizing: 'border-box', borderBottom: '2px solid #D5D0C8', background: r === 0 ? '#BFE3CC' : r % 2 ? '#F2FAF5' : 'white', opacity: 1 - m}} />
				))}
				{colX.slice(1).map((x) => (
					<div key={x} style={{position: 'absolute', left: x - 14, top: 48, width: 2, height: GH * 9, background: '#D5D0C8', opacity: 1 - m}} />
				))}
				{MEMBERS.map((row, r) => {
					let off = 0;
					const p = kf(f, [[tPlain + r * 4, 0], [tPlain + 26 + r * 4, 1]]);
					const lit = f > tLine && Math.floor((f - tLine) / 5) === r;
					return (
						<React.Fragment key={r}>
							{lit ? <div style={{position: 'absolute', left: 10, top: 50 + r * GH, width: 960, height: GH - 4, background: '#FCE9A8', borderRadius: 8}} /> : null}
							{row.map((v, i) => {
								const tx = 22 + off * CH;
								off += v.length + 1;
								const x = interpolate(p, [0, 1], [colX[i], tx]);
								const comma = i < 4 ? appear(f, tPlain + 24 + r * 4) : 0;
								const cs = 1 + 0.9 * flash(f, tComma, 44);
								return (
									<div key={i} style={{position: 'absolute', left: x, top: 48 + r * GH, height: GH, lineHeight: `${GH}px`, fontFamily: mono, fontSize: FS, fontWeight: 700, whiteSpace: 'pre', color: p > 0.5 ? colors.ink : r === 0 ? colors.ink : i === 4 ? BLUE : BROWN}}>
										{v}
										{comma > 0 ? <span style={{display: 'inline-block', color: colors.bad, opacity: comma, transform: `scale(${cs})`, transformOrigin: '50% 80%'}}>,</span> : null}
									</div>
								);
							})}
						</React.Fragment>
					);
				})}
				<div style={{position: 'absolute', left: 14, bottom: 6, display: 'flex', gap: 8}}>
					{TABS.map((t, i) => (
						<div key={t.name} style={{fontSize: 30, fontWeight: 700, fontFamily: UI, padding: '8px 22px', borderBottom: `6px solid ${t.color}`, background: i ? '#EEE9E0' : 'white', transform: i ? `translateY(${kf(f, [[tOne, 0], [tOne + 20, 1]]) * 90}px)` : undefined, opacity: i ? 1 : 1 - m * 0}}>{t.name}</div>
					))}
				</div>
			</div>
			{/* the bridge */}
			<div style={{position: 'absolute', left: 1170, top: 0, width: 530, height: 170, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
				<div style={{fontSize: 110}}>📗</div>
				<div style={{flex: 1, position: 'relative', height: 120}}>
					<svg width="100%" height={120} viewBox="0 0 250 120" preserveAspectRatio="none" style={{opacity: appear(f, tCsv)}}>
						<path d="M0 80 H250" stroke={BROWN} strokeWidth={12} />
						<path d="M20 116 V80 M125 116 V80 M230 116 V80 M10 78 Q 125 10 240 78" stroke={BROWN} strokeWidth={7} fill="none" />
					</svg>
					<div style={{position: 'absolute', left: interpolate(appear(f, tCsv + 10, 60), [0, 1], [0, 150]), top: 20, background: topic.accent, color: 'white', fontSize: 34, fontWeight: 800, padding: '6px 14px', borderRadius: 12, opacity: appear(f, tCsv + 6)}}>CSV</div>
				</div>
				<DbIcon size={120} color={topic.accent} />
			</div>
			{facts.map(([t, at, ok], i) => (
				<div key={t} style={{position: 'absolute', left: 1180, top: 190 + i * 74, height: 64, display: 'flex', alignItems: 'center', gap: 18, fontSize: 44, fontWeight: 800, opacity: appear(f, at), transform: `translateX(${(1 - appear(f, at)) * 40}px)`}}>
					<span style={{width: 56, height: 56, borderRadius: 28, background: ok ? colors.good : '#8A8577', color: 'white', textAlign: 'center', lineHeight: '56px', fontSize: 36}}>{ok ? '✓' : '–'}</span>
					{t}
				</div>
			))}
		</div>
	);
};

/* ---------------- save as csv ---------------- */

const saveCue = makeCue(lesson, '3-15/SaveCsv');

const SaveCsv: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = saveCue(beats, beat);
	const tTab = c('Click the tab');
	const tFile = c('File');
	const tSave = c('Save As');
	const tType = c('Text CSV');
	const tUtf = c('Choose U');
	const tCom = c('a comma');
	const tTick = c('and tick');
	const tOnly = c('Only this');
	const tabs: TabSpec[] = [...TABS, {name: 'members_csv', color: TAB_COLORS.grey, glow: Math.max(flash(f, tTab + 14, 40), flash(f, tOnly, 80))}];
	const opts = {w: 1700, h: 610, title: 'coop-ledger.ods — LibreOffice Calc', menu: true, cols: [['A', 190], ['B', 260], ['C', 190], ['D', 220], ['E', 190]] as [string, number][], rows: [1, 2, 3, 4, 5, 6, 7, 8, 9].slice(0, 8), rowH: 46, tabs};
	const g = calcGeom(opts);
	const cells = memberCells();
	const onReport = f < tTab + 18;
	const report: Cells = {A1: 'member_no', B1: 'Total paid', A2: 'M001', B2: 1500, A3: 'M002', B3: 1500, A4: 'M003', B4: 600, A5: 'M004', B5: 1500, A6: 'M005', B6: 400, A7: 'M006', B7: 400, A8: 'M007', B8: 600};
	const items = ['New ›', 'Open...', '-', 'Save', 'Save As...', 'Export As ›', '-', 'Print...'];
	const mx = g.menuX.File - 10;
	const my = g.menuY + 42;
	const menuOn = f > tFile + 6 && f < tSave + 16;
	const dlg1 = f > tSave + 14 && f < tUtf - 4;
	const dlg2 = f >= tUtf - 4;
	const s2 = spring({frame: f - tUtf + 4, fps, config: {damping: 16}});
	const t4 = g.tabs[3];
	const DX = 870;
	const cur = glide(f, [
		[2, 900, 420],
		[tTab + 14, t4.cx, t4.cy + 4],
		[tTab + 22, t4.cx, t4.cy + 4],
		[tFile + 4, g.menuX.File + 24, g.menuY + 24],
		[tSave + 4, mx + 90, my + menuRowY(items, 4)],
		[tSave + 16, mx + 90, my + menuRowY(items, 4)],
		[tType + 10, DX + 470, 300],
		[tTick - 10, DX + 470, 330],
		[tTick + 6, DX + 50, 390],
		[tOnly, DX + 50, 390],
		[tOnly + 16, DX + 660, 466],
	]);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<CalcWindow {...opts} cells={onReport ? report : cells} active={onReport ? 2 : 3} sel="A1" formula="member_no" menuHot={menuOn ? 'File' : undefined}>
				{TABS.map((t, i) => (
					<div key={t.name} style={{position: 'absolute', left: g.tabs[i].x, top: g.tabY, width: g.tabs[i].w, height: g.tabH, background: 'rgba(228,225,220,0.75)', opacity: appear(f, tOnly), zIndex: 12}} />
				))}
			</CalcWindow>
			{menuOn ? <Menu x={mx} y={my} items={items} active={f > tSave - 6 ? 4 : -1} w={300} /> : null}
			{dlg1 ? (
				<Dialog x={DX} y={110} w={760} h={280} title="Save As" opacity={appear(f, tSave + 14, 8)}>
					<DlgRow y={26} label="Name:" value="members" w={500} />
					<DlgRow y={108} label="Type:" value={f > tType ? 'Text CSV (.csv)' : 'ODF Spreadsheet (.ods)'} select w={500} hot={flash(f, tType)} />
					<div style={{position: 'absolute', right: 26, bottom: 18}}><Btn label="Save" primary /></div>
				</Dialog>
			) : null}
			{dlg2 ? (
				<Dialog x={DX} y={96} w={780} h={400} title="Export Text File" scale={0.9 + 0.1 * s2} opacity={Math.min(1, s2)}>
					<DlgRow y={26} label="Character set:" labelW={250} value="Unicode (UTF-8)" select w={450} hot={flash(f, tUtf + 6, 44)} />
					<DlgRow y={104} label="Field delimiter:" labelW={250} value="," select w={160} mono hot={flash(f, tCom, 44)} />
					<DlgRow y={182} label="String delimiter:" labelW={250} value={'"'} select w={160} mono />
					<DlgRow y={262} label="Save cell content as shown" check={pop(f, fps, tTick + 6)} hot={flash(f, tTick + 4, 50)} />
					<div style={{position: 'absolute', right: 26, bottom: 16}}><Btn label="OK" primary hot={flash(f, tOnly + 10, 30)} /></div>
				</Dialog>
			) : null}
			<div style={{position: 'absolute', left: DX, top: 536, width: 780, height: 90, lineHeight: '90px', borderRadius: 20, background: colors.good, color: 'white', textAlign: 'center', fontSize: 40, fontWeight: 800, transform: `scale(${pop(f, fps, tOnly + 4)})`, zIndex: 46}}>saved: members.csv = 1 tab</div>
			<Cursor x={cur.x} y={cur.y} />
			<Ripple x={cur.x} y={cur.y} f={f} at={[tTab + 15, tFile + 5, tSave + 6, tTick + 6, tOnly + 18]} />
		</div>
	);
};

/* ---------------- look inside ---------------- */

const lookCue = makeCue(lesson, '3-15/LookInside');

const LookInside: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = lookCue(beats, beat);
	const tZero = c('Check that');
	const tZeroHot = c('keeps its zero');
	const tDate = c('and the dates');
	const tClose = c('Close it');
	const tOds = c('Your dot');
	const away = appear(f, tOds - 6, 14);
	const hl = (on: number, t: string) => <span style={{background: `rgba(120,205,150,${0.75 * on})`, borderRadius: 6, color: on > 0.5 ? '#14623A' : undefined, boxShadow: on > 0.5 ? '0 0 0 2px #2E8B57' : 'none'}}>{t}</span>;
	const zero = appear(f, tZeroHot);
	const date = appear(f, tDate);
	const tick = (t: string, at: number, y: number) => (
		<div style={{position: 'absolute', left: 1180, top: y, width: 520, height: 110, background: 'white', borderRadius: 22, border: `5px solid ${colors.good}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', fontSize: 40, fontWeight: 800, transform: `scale(${pop(f, fps, at)})`}}>
			<span style={{color: colors.good, fontSize: 56}}>✓</span>
			{t}
		</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1130, height: 590, background: 'white', borderRadius: 14, boxShadow: '0 16px 36px rgba(0,0,0,0.2)', overflow: 'hidden', opacity: 1 - 0.65 * away, transform: `scale(${1 - 0.25 * away}) `, transformOrigin: '0% 50%'}}>
				<TitleBar title="members.csv: Text Editor" w={1130} />
				{MEMBERS.map((r, i) => (
					<div key={i} style={{display: 'flex', height: 59, lineHeight: '59px', opacity: appear(f, 4 + i * 4, 8)}}>
						<div style={{width: 62, flexShrink: 0, textAlign: 'right', paddingRight: 18, color: '#A29B8C', fontSize: 32, fontWeight: 700, boxSizing: 'border-box'}}>{i + 1}</div>
						<div style={{fontFamily: mono, fontSize: 36, fontWeight: 700, whiteSpace: 'pre'}}>
							{i === 0 ? r.join(',') : <>{r[0]},{r[1]},{r[2]},{hl(zero, r[3][0])}{r[3].slice(1)},{hl(date, r[4])}</>}
						</div>
					</div>
				))}
			</div>
			{f > tClose ? <Cursor x={kf(f, [[tClose, 900], [tClose + 16, 1105]])} y={kf(f, [[tClose, 300], [tClose + 16, 22]])} opacity={1 - away} /> : null}
			<Ripple x={1105} y={22} f={f} at={tClose + 17} />
			<div style={{opacity: 1 - away}}>
				<div style={{position: 'absolute', left: 1180, top: 6, fontSize: 40, fontWeight: 800, color: topic.accent, opacity: appear(f, tZero)}}>🔍 Check:</div>
				{tick('phone starts with 0', tZeroHot, 80)}
				{tick('year-month-day', tDate + 6, 216)}
				<div style={{position: 'absolute', left: 1180, top: 370, width: 520, height: 110, background: '#D98E04', color: 'white', borderRadius: 22, textAlign: 'center', lineHeight: '110px', fontSize: 42, fontWeight: 800, transform: `scale(${pop(f, fps, tClose)})`}}>Close. Don't save.</div>
			</div>
			<div style={{position: 'absolute', left: 1000, top: 60, width: 680, height: 460, background: 'white', border: `7px solid ${topic.accent}`, borderRadius: 34, boxSizing: 'border-box', textAlign: 'center', transform: `scale(${pop(f, fps, tOds)})`, zIndex: 10}}>
				<div style={{fontSize: 190, lineHeight: 1.2, marginTop: 14}}>📗</div>
				<div style={{fontSize: 56, fontWeight: 800}}>coop-ledger.ods</div>
				<div style={{fontSize: 48, fontWeight: 800, color: topic.accent, marginTop: 8}}>the master book ⭐</div>
			</div>
		</div>
	);
};

export const visuals = {OneBook, ThreeCopies, NoRules, CsvMelt, SaveCsv, LookInside};
