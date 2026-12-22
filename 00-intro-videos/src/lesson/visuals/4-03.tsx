import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-03.json';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Mark, kf} from './1-13';
import {BLUE, BROWN, Clerk, DbTable, ErrorBox, GOLD, HOT, KeyIcon, MEMBERS, Note, PAYMENTS, SqlPanel, Strings, TEAL, Tag, clamp, dbGeom, hookCue, quizRevealAt, timeline, typeSql} from './4-01';
import type {Row, StringLine} from './4-01';

/*
 * Lesson 4.3 "Keys and links". TableLink (exported) draws members and
 * contributions side by side with a string from every payment to its member;
 * later lessons (JOIN) can drive it with their own numbers.
 */

/** one string colour per member, M001 to M008 */
export const STRING_COL = ['#C2410C', '#1F6FB8', '#2E8B57', '#8A3FA0', '#B8860B', '#0F8B8D', '#C2185B', '#6B7280'];
const memberIdx = (no: string | number) => Number(String(no).slice(1)) - 1;

/* ---------------- hook ---------------- */

const TwoJohns: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = hookCue(lesson)(beats);
	const tNum = c('But the secretary');
	const tOne = c('There is only');
	const tKey = c('That number is the key');
	const glow = appear(f, tOne);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			{[{no: 'M002', v: 'Hillside'}, {no: 'M009', v: 'Valley'}].map((m, i) => {
				const main = i === 0;
				return (
					<div key={m.no} style={{position: 'absolute', left: i * 390, top: 20, width: 360, height: 420, boxSizing: 'border-box', background: 'white', borderRadius: 28, border: `6px solid ${main && glow > 0.5 ? GOLD : colors.line}`, transform: `scale(${pop(f, fps, 6 + i * 16) * (main ? 1 + 0.03 * glow : 1 - 0.05 * glow)})`, opacity: main ? 1 : 1 - 0.45 * glow, boxShadow: main ? `0 0 0 ${12 * glow}px ${HOT}` : undefined, textAlign: 'center'}}>
						<div style={{fontSize: 130, lineHeight: '150px', marginTop: 12}}>{i ? '👨🏾' : '👨🏿'}</div>
						<div style={{fontSize: 54, fontWeight: 800, color: BROWN}}>John Banda</div>
						<div style={{fontSize: 38, fontWeight: 700, color: colors.muted}}>{m.v}</div>
						<div style={{margin: '14px auto 0', width: 260, height: 92, borderRadius: 18, border: `4px dashed ${topic.accent}`, boxSizing: 'border-box', background: main && glow > 0.05 ? HOT : '#FBF6EA', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>
							<span style={{transform: `scale(${main ? pop(f, fps, tKey) : 0})`, display: main && f > tKey ? 'block' : 'none'}}><KeyIcon size={56} /></span>
							<span style={{fontSize: 60, fontWeight: 800, color: colors.ink, clipPath: `inset(0 ${(1 - appear(f, tNum + 20 + i * 18, 18)) * 100}% 0 0)`}}>{m.no}</span>
						</div>
					</div>
				);
			})}
		</div>
	);
};

/* ---------------- 1. primary key ---------------- */

const PrimaryKey: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-03/PrimaryKey')(props);
	const g = dbGeom({x: 6, y: 0, name: 'members', cols: [{k: 'member_no', w: 214, key: 'pk'}, {k: 'full_name', w: 276}, {k: 'village', w: 178}, {k: 'phone', w: 220}, {k: 'joined', w: 212}], rowH: 58, fs: 35, headFs: 31});
	const tKey = at(0, 'is the primary key');
	const tMain = at(0, 'Primary means');
	const tOne = at(0, 'It names');
	const tRep = at(0, 'and it can never');
	const fresh: Row = {member_no: 'M001', full_name: 'Someone Else', village: 'Valley', phone: '0700000199', joined: '2026-01-01'};
	const hit = tRep + 20;
	const dx = kf(F, [[tRep - 14, 560], [hit, 0], [hit + 16, 0], [hit + 44, 90]]);
	const o = interpolate(F, [tRep - 14, tRep, hit + 24, hit + 44], [0, 1, 1, 0], clamp);
	const bad = on(hit, 5);
	const shake = F > hit && F < hit + 18 ? Math.sin((F - hit) * 1.6) * 8 : 0;
	const one = on(tOne) * (1 - on(tRep - 14));
	return (
		<>
			<DbTable
				g={g}
				rows={[...MEMBERS, fresh]}
				slots={8}
				keyS={pop(F, fps, tKey)}
				colHot={{member_no: on(at(0, 'the column')) * (1 - 0.65 * on(tOne))}}
				row={(i) => (i === 8 ? {slot: 8.25, dx: dx + shake, dy: kf(F, [[hit + 18, 0], [hit + 44, 60]]), rot: kf(F, [[hit + 18, 0], [hit + 44, 3]]), o, tint: '#F6B9B1', hot: bad * 0.8} : {hot: i === 1 ? one : i === 0 ? bad * 0.8 : 0, tint: i === 0 ? '#F6B9B1' : undefined})}
			/>
			<Note x={1160} y={6} w={540} h={170} s={pop(F, fps, tKey)} border={GOLD} pad="0 28px" style={{display: 'flex', alignItems: 'center', gap: 24}}>
				<KeyIcon size={96} />
				<div>
					<div style={{fontSize: 52, fontWeight: 800}}>Primary key</div>
					<div style={{fontSize: 42, fontWeight: 700, color: colors.muted, opacity: on(tMain)}}>primary = main</div>
				</div>
			</Note>
			<Note x={1160} y={196} w={540} h={134} s={pop(F, fps, tOne)} pad="0 28px" style={{display: 'flex', alignItems: 'center'}}>
				<div style={{fontSize: 46, fontWeight: 800, whiteSpace: 'nowrap'}}><span style={{color: BROWN}}>M002</span> → one row</div>
			</Note>
			<Note x={1160} y={350} w={540} h={110} s={pop(F, fps, tRep)} border={colors.bad} pad="0 28px" style={{display: 'flex', alignItems: 'center'}}>
				<div style={{fontSize: 46, fontWeight: 800, color: colors.bad}}>Never two the same</div>
			</Note>
			<ErrorBox x={1160} y={482} w={540} s={pop(F, fps, hit + 2)} text="UNIQUE constraint failed: members.member_no" size={36} />
		</>
	);
};

/* ---------------- 2-4. two tables and the strings ---------------- */

const GM = dbGeom({x: 6, y: 6, name: 'members', cols: [{k: 'member_no', w: 210, key: 'pk'}, {k: 'full_name', w: 266}, {k: 'village', w: 174}, {k: 'phone', w: 214}], rowH: 56, fs: 34, headFs: 30});
const GC = dbGeom({x: 1208, y: 0, name: 'contributions', cols: [{k: 'member_no', w: 192, key: 'fk'}, {k: 'paid_on', w: 176}, {k: 'amount', w: 122}], rowH: 37, fs: 31, headFs: 27, headH: 46, nameH: 46});

/**
 * members (left) and contributions (right). All functions get a row index and
 * return 0..1: string(i) how far string i is tied, dim(i) opacity of payment i
 * and its string, hotM / hotC glow of a row, count(i) a blue number for member i.
 */
export const TableLink: React.FC<{
	string?: (i: number) => number;
	dim?: (i: number) => number;
	dimM?: (i: number) => number;
	glow?: (i: number) => number;
	hotM?: (i: number) => number;
	hotC?: (i: number) => number;
	colHotM?: Record<string, number>;
	colHotC?: Record<string, number>;
	contributionsO?: number;
	keyC?: number;
	count?: (i: number) => {n: number; s: number} | undefined;
	children?: React.ReactNode;
}> = ({string = () => 1, dim = () => 1, dimM = () => 1, glow = () => 0, hotM, hotC, colHotM, colHotC, contributionsO = 1, keyC = 1, count, children}) => {
	const lines: StringLine[] = PAYMENTS.map((p, i) => {
		const m = memberIdx(p.member_no);
		const a = GC.cell(i, 'member_no');
		const b = GM.row(m);
		return {from: [a.x - 4, a.cy], to: [b.x + b.w + 6, b.cy], p: string(i), color: STRING_COL[m], o: dim(i), glow: glow(i), w: 5 + 3 * glow(i)};
	});
	return (
		<>
			<DbTable g={GM} rows={MEMBERS} row={(i) => ({hot: hotM?.(i) ?? 0, o: dimM(i)})} colHot={colHotM} />
			<div style={{opacity: contributionsO, transform: `translateX(${(1 - contributionsO) * 200}px)`}}>
				<DbTable g={GC} rows={PAYMENTS} row={(i) => ({hot: hotC?.(i) ?? 0, o: 0.25 + 0.75 * dim(i)})} colHot={colHotC} keyS={keyC} />
			</div>
			<Strings lines={lines} />
			{MEMBERS.map((_, i) => {
				const c = count?.(i);
				if (!c || c.s < 0.01) return null;
				const b = GM.row(i);
				return (
					<div key={i} style={{position: 'absolute', left: b.x + b.w + 40, top: b.cy - 46, width: 92, height: 92, borderRadius: 46, background: 'white', border: `6px solid ${BLUE}`, boxSizing: 'border-box', color: BLUE, fontSize: 60, lineHeight: '78px', fontWeight: 800, textAlign: 'center', transform: `scale(${c.s})`, zIndex: 25}}>{c.n}</div>
				);
			})}
			{children}
		</>
	);
};

const FollowStrings: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on, start} = timeline(lesson, '4-03/FollowStrings')(props);
	const topic = useTopic();
	// beat 0: only the number
	const tNot = at(0, 'Each payment does not');
	const tOnly = at(0, 'It writes only');
	const t4 = at(0, 'like M');
	const tOnce = at(0, 'Each fact');
	// beat 1: the strings
	const tPoint = at(1, 'points to');
	const tFk = at(1, 'That is a foreign');
	const tTie = at(1, 'Think of a string');
	// beat 2: count
	const b2 = start(2);
	const t3 = at(2, 'Three go');
	const t0 = at(2, 'None go');
	const tEach = at(2, 'Each payment has');
	const tMany = at(2, 'One member');
	const order = [3, 0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
	const tieLen = Math.max(4, (b2 - tTie - 20) / 14);
	const string = (i: number) => {
		const k = order.indexOf(i);
		return k === 0 ? on(tPoint - 10, 26) : on(tTie + (k - 1) * tieLen, 14);
	};
	const amina = (i: number) => PAYMENTS[i].member_no === 'M001';
	const focus = on(t3 - 6) * (1 - on(tEach)) + on(tMany);
	const all4 = (i: number) => (PAYMENTS[i].member_no === 'M004' ? on(t4) * (1 - on(tOnce)) : 0);
	const pulse = 0.6 + 0.4 * Math.sin(F / 5);
	const eachWave = (i: number) => (F > tEach && F < tMany ? Math.max(0, 1 - Math.abs((F - tEach) / Math.max(20, tMany - tEach) * 15 - i) / 1.5) : 0);
	return (
		<TableLink
			contributionsO={on(at(0, 'the contributions') - 14, 18)}
			keyC={pop(F, fps, tFk)}
			string={string}
			dim={(i) => (amina(i) ? 1 : 1 - 0.85 * focus)}
			glow={(i) => (amina(i) ? focus * pulse : eachWave(i))}
			hotM={(i) => (i === 3 ? on(tOnce) * (1 - on(start(1) + 200)) : i === 0 ? focus : i === 7 ? on(t0) * (1 - on(tEach)) * 0.6 : 0)}
			hotC={(i) => Math.max(all4(i), i === 3 ? on(start(1)) * (1 - on(tTie)) : 0, amina(i) ? focus : eachWave(i))}
			colHotM={{full_name: on(tNot) * (1 - on(tOnly)), village: on(tNot + 12) * (1 - on(tOnly)), phone: on(tNot + 24) * (1 - on(tOnly))}}
			colHotC={{member_no: on(tOnly) * (1 - on(t4)) + on(tFk) * (1 - on(tTie)) * 0.9}}
			count={(i) => (i === 0 ? {n: 3, s: pop(F, fps, t3 + 8)} : i === 7 ? {n: 0, s: pop(F, fps, t0 + 8)} : undefined)}
		>
			<Tag x={6} y={618} s={pop(F, fps, tNot) * (1 - on(start(1), 8))} size={44}>{F < tOnce ? 'These stay in members' : 'Each fact is written once'}</Tag>
			<div style={{position: 'absolute', left: 6, top: 582, display: 'flex', alignItems: 'center', gap: 16, opacity: on(tFk) * (1 - on(b2, 8)), fontSize: 44, fontWeight: 800, background: 'white', border: `5px solid ${TEAL}`, borderRadius: 18, padding: '4px 22px'}}>
				<KeyIcon size={52} color={TEAL} />Foreign key = a key from another table
			</div>
			<Tag x={6} y={618} s={pop(F, fps, tMany)} size={48} bg={topic.accent}>One member → many payments</Tag>
		</TableLink>
	);
};

/** After the try-it: Peter's two strings. */
const PeterStrings: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, on} = timeline(lesson, '4-03/PeterStrings')(props);
	const peter = (i: number) => PAYMENTS[i].member_no === 'M004';
	const nth = (i: number) => (i === 3 ? 0 : 1);
	return (
		<TableLink
			string={(i) => (peter(i) ? on(2 + nth(i) * 10, 14) : 1)}
			dim={(i) => (peter(i) ? 1 : 0.15)}
			glow={(i) => (peter(i) ? on(10 + nth(i) * 10) : 0)}
			hotM={(i) => (i === 3 ? on(0) : 0)}
			hotC={(i) => (peter(i) ? on(2 + nth(i) * 10) : 0)}
			count={(i) => (i === 3 ? {n: 2, s: pop(F, fps, 18)} : undefined)}
		>
			<Tag x={6} y={618} s={pop(F, fps, 34)} size={48} bg={colors.good}>Peter paid twice ✓</Tag>
		</TableLink>
	);
};

/* ---------------- 5. the clerk checks the string ---------------- */

const REF_LINE = ['member_no TEXT NOT NULL REFERENCES members(member_no)'];

const ClerkString: Visual = (props) => {
	const {fps} = useVideoConfig();
	const {F, at, on} = timeline(lesson, '4-03/ClerkString')(props);
	const topic = useTopic();
	const tRef = at(0, 'REFERENCES');
	const tClerk = at(0, 'Now the clerk');
	const tPay = at(0, 'A payment for');
	const tNo = at(0, 'There is no such');
	const tOut = at(0, 'Refused');
	const cards = MEMBERS.map((m, i) => ({no: String(m.member_no), name: String(m.full_name), x: 1180, y: 122 + i * 53}));
	const seek0 = tPay + 16;
	const span = Math.max(40, tNo + 22 - seek0);
	const pos = interpolate(F, [seek0, seek0 + span], [0, 7.99], clamp);
	const idx = Math.floor(pos);
	const target = cards[idx];
	const seeking = F > seek0 && F < tOut;
	const fall = kf(F, [[tOut + 4, 0], [tOut + 34, 1]]);
	const reach = on(seek0, 12) * (1 - on(tOut, 8));
	const slipX = 40 + (1 - on(tPay - 6, 16)) * -300;
	return (
		<>
			<SqlPanel x={4} y={0} w={1692} h={100} lines={REF_LINE} shown={typeSql(F, REF_LINE, [[8, tRef + 60]])} fs={50} f={F < tClerk ? F : undefined} marks={[{line: 0, text: 'REFERENCES members(member_no)', p: on(tRef + 62) * 0.8}]} />
			<div style={{opacity: on(tClerk, 14), transform: `translateY(${(1 - on(tClerk, 14)) * 40}px)`, position: 'relative', zIndex: 14}}>
				<Clerk x={470} y={190} size={1.1} />
			</div>
			{cards.map((c, i) => {
				const hot = seeking && idx === i;
				return (
					<div key={c.no} style={{position: 'absolute', left: c.x, top: c.y, width: 516, height: 49, boxSizing: 'border-box', background: hot ? HOT : 'white', border: `4px solid ${hot ? topic.accent : colors.line}`, borderRadius: 12, display: 'flex', alignItems: 'center', gap: 26, padding: '0 20px', whiteSpace: 'nowrap', transform: `scale(${pop(F, fps, 16 + i * 4)})`}}>
						<span style={{fontSize: 36, fontWeight: 800}}>{c.no}</span>
						<span style={{fontSize: 36, fontWeight: 700, color: BROWN}}>{c.name}</span>
					</div>
				);
			})}
			{reach > 0.01 ? <Strings lines={[{from: [slipX + 330, 420], to: [target.x - 6, target.y + 24], p: reach, color: colors.bad, w: 7, sag: 30}]} /> : null}
			<div style={{position: 'absolute', left: slipX, top: 300, width: 330, height: 240, boxSizing: 'border-box', background: 'white', border: `5px solid ${F > tOut ? colors.bad : topic.accent}`, borderRadius: 20, padding: '14px 24px', opacity: on(tPay - 6) * (1 - 0.35 * fall), transform: `translateY(${fall * 60}px) rotate(${fall * -9}deg)`}}>
				<div style={{fontSize: 34, fontWeight: 700, color: colors.muted}}>Payment</div>
				<div style={{fontSize: 74, lineHeight: '90px', fontWeight: 800, color: colors.bad}}>M099</div>
				<div style={{fontSize: 50, fontWeight: 800, color: BLUE}}>500</div>
				<Mark x={312} y={12} ok={false} size={90} s={pop(F, fps, tOut)} />
			</div>
			<Tag x={1180} y={594} s={pop(F, fps, tNo + 10) * (1 - on(tOut, 6))} bg={colors.bad} size={46}>No M099 here</Tag>
			<ErrorBox x={800} y={558} w={896} s={pop(F, fps, tOut + 4)} text="FOREIGN KEY constraint failed" size={46} />
		</>
	);
};

/* ---------------- try it ---------------- */

const PayGrid: Visual = ({beatFrame: f}) => (
	<div style={{position: 'relative', width: 1000, height: 300}}>
		{PAYMENTS.map((p, i) => (
			<div key={i} style={{position: 'absolute', left: Math.floor(i / 5) * 336, top: (i % 5) * 60, width: 322, height: 54, boxSizing: 'border-box', background: 'white', border: `3px solid ${colors.line}`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', opacity: appear(f, 20 + i * 4), fontSize: 38, fontWeight: 800}}>
				<span style={{color: BROWN}}>{p.member_no}</span>
				<span style={{color: BLUE}}>{p.amount}</span>
			</div>
		))}
	</div>
);

/* ---------------- quiz picture: three strings, one row ---------------- */

const OneRow: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const r = quizRevealAt(lesson, '4-03/OneRow', beats[0].dur);
	const topic = useTopic();
	const pays = PAYMENTS.filter((p) => p.member_no === 'M001');
	const s = pop(f, fps, r);
	return (
		<div style={{position: 'relative', width: 1500, height: 240}}>
			<div style={{position: 'absolute', left: 6, top: 6, fontSize: 38, fontWeight: 800, color: 'white', background: topic.accent, borderRadius: 12, padding: '2px 20px'}}>members</div>
			<div style={{position: 'absolute', left: 6, top: 78, width: 560, height: 96, boxSizing: 'border-box', border: `5px dashed ${colors.line}`, borderRadius: 18, textAlign: 'center', fontSize: 60, fontWeight: 800, color: colors.muted, lineHeight: '84px', opacity: 1 - appear(f, r, 6)}}>?</div>
			<div style={{position: 'absolute', left: 6, top: 78, width: 560, height: 96, boxSizing: 'border-box', border: `5px solid ${colors.good}`, background: 'white', borderRadius: 18, display: 'flex', alignItems: 'center', gap: 24, padding: '0 24px', fontSize: 46, fontWeight: 800, whiteSpace: 'nowrap', color: BROWN, transform: `scale(${s})`, opacity: Math.min(1, s * 2)}}>
				<KeyIcon size={48} />M001<span>Amina Okello</span>
			</div>
			<Strings w={1500} h={240} lines={pays.map((_, i) => ({from: [990, 38 + i * 80], to: [574, 126], p: appear(f, r + 16 + i * 14, 18), color: STRING_COL[0], w: 8, sag: 0}))} />
			{pays.map((p, i) => (
				<div key={i} style={{position: 'absolute', left: 1000, top: 4 + i * 80, width: 480, height: 68, boxSizing: 'border-box', background: 'white', border: `4px solid ${topic.accent}`, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', fontSize: 40, fontWeight: 800, opacity: appear(f, 24 + i * 8), color: BROWN}}>
					<span>M001</span><span>{p.paid_on}</span><span style={{color: BLUE}}>{p.amount}</span>
				</div>
			))}
		</div>
	);
};

export const visuals = {TwoJohns, PrimaryKey, FollowStrings, PeterStrings, ClerkString, PayGrid, OneRow};
