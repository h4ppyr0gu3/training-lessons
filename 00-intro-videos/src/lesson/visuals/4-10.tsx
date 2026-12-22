import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-10.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Mark, kf} from './1-13';
import {MONO_W, Slip, Stage, Stamp, Table, cuesFor, fit, geom, quizReveal, scatter} from './4-09';
import type {TableSpec} from './4-09';

/*
 * Lesson 4.10 "Why duplication hurts".
 * Crumble (exported): a table row whose letters break loose and fall away.
 */

/* ---------------- hook ---------------- */

const hookCue = cuesFor(lesson, '4-10/TwoJohns');
const TwoJohns: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = hookCue(beats);
	const tTwo = c('two numbers');
	const tWhich = c('Which one');
	const tAsk = c('You must ask');
	const tBook = c('A book');
	const row = (y: number, num: string, at: number) => (
		<div style={{position: 'absolute', left: 24, right: 24, top: y, height: 104, borderRadius: 18, background: f > tWhich ? '#FBE0DC' : '#F1ECE1', transform: `scale(${pop(f, fps, at)})`, display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 12}}>
			<div style={{fontSize: 62}}>👨🏿</div>
			<div>
				<div style={{fontSize: 38, fontWeight: 800, lineHeight: 1.1}}>John</div>
				<div style={{fontFamily: mono, fontSize: 36, fontWeight: 700, color: f > tWhich ? colors.bad : BLUE, lineHeight: 1.1}}>{num}</div>
			</div>
		</div>
	);
	const b = appear(f, tBook);
	return (
		<Stage w={760} h={460}>
			<div style={{position: 'absolute', left: 60, top: 0, width: 400, height: 450, borderRadius: 40, background: '#2C3430', transform: `scale(${pop(f, fps, 0)})`}}>
				<div style={{position: 'absolute', inset: 16, borderRadius: 26, background: 'white', overflow: 'hidden'}}>
					<div style={{fontSize: 34, fontWeight: 800, color: colors.muted, padding: '16px 24px'}}>Contacts</div>
					{row(84, '0700000102', 14)}
					{row(206, '0700000120', tTwo)}
				</div>
			</div>
			<div style={{position: 'absolute', left: 500, top: 60, fontSize: 200, fontWeight: 900, color: colors.bad, lineHeight: 1, opacity: 1 - b, transform: `scale(${pop(f, fps, tWhich) * (1 + 0.05 * Math.sin(f / 8))})`}}>?</div>
			<div style={{position: 'absolute', left: 490, top: 270, fontSize: 130, lineHeight: 1, opacity: appear(f, tAsk) * (1 - b)}}>🗣️</div>
			<div style={{position: 'absolute', left: 500, top: 90, fontSize: 190, lineHeight: 1, transform: `scale(${pop(f, fps, tBook)})`}}>📒</div>
			<div style={{position: 'absolute', left: 480, top: 300, width: 260, textAlign: 'center', fontSize: 38, fontWeight: 800, color: colors.bad, opacity: appear(f, tBook + 16), lineHeight: 1.15}}>the same problem</div>
		</Stage>
	);
};

/* ---------------- the long sheet ---------------- */

// three years of payments: John on every second row, 50 rows in all
const OTHERS = [
	['M001', 'Amina Okello', 'Riverside', '0700000101', '500'],
	['M003', 'Grace Mwangi', 'Valley', '0700000103', '300'],
	['M004', 'Peter Phiri', 'Riverside', '0700000104', '500'],
	['M005', 'Mary Achieng', 'Hillside', '0700000105', '200'],
];
const JOHN = ['M002', 'John Banda', 'Hillside', '0700000102', '500'];
const day = (i: number) => new Date(Date.UTC(2024, 0, 20) + Math.floor(i * 10.6) * 86400000).toISOString().slice(0, 10);
const LEDGER = Array.from({length: 100}, (_, i) => {
	const m = i % 2 === 1 ? JOHN : OTHERS[(i / 2) % 4];
	return [day(i), m[4], m[0], m[1], m[2], m[3]];
});
const longSpec: TableSpec = {
	x: 6,
	y: 4,
	name: 'one big sheet',
	fs: 34,
	rowH: 50,
	cols: fit([
		{k: 'paid_on'},
		{k: 'amount', num: true},
		{k: 'member_no'},
		{k: 'full_name'},
		{k: 'village'},
		{k: 'phone'},
	], LEDGER, 34),
};
const longCue = cuesFor(lesson, '4-10/LongSheet');
const LongSheet: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = longCue(beats, beat);
	const tPay = c('Every row');
	const tCopy = c('But each row');
	const tJohn = c('John has paid');
	const tEnd = c('fifty rows');
	const VIS = 11;
	const pos = kf(f, [[tPay, 0], [tJohn, 9], [tEnd, 100 - VIS]]);
	const first = Math.floor(pos);
	const off = (pos - first) * 50;
	const list = LEDGER.slice(first, first + VIS + 1);
	const g = geom(longSpec);
	const john = appear(f, tJohn);
	const n = f < tJohn ? 0 : LEDGER.slice(0, Math.min(100, Math.round(pos) + VIS)).filter((r) => r[2] === 'M002').length;
	return (
		<Stage>
			<Table {...longSpec} rows={[]} z={3} head={(i) => (i < 2 && f > tPay ? {background: '#CFE1F5'} : i >= 2 && f > tCopy ? {background: '#F8D9A8'} : {})} />
			<div style={{position: 'absolute', left: longSpec.x - 3, top: g.rowY(0), width: g.w + 6, height: VIS * 50, overflow: 'hidden', background: 'white', border: `3px solid ${topic.accent}`, boxSizing: 'border-box', borderRadius: '0 0 10px 10px'}}>
				{list.map((r, k) => {
					const isJ = r[2] === 'M002';
					return (
						<div key={first + k} style={{position: 'absolute', left: 0, top: k * 50 - off, display: 'flex', height: 50, borderBottom: `1px solid ${colors.line}`, boxSizing: 'border-box', opacity: isJ ? 1 : 1 - 0.65 * john}}>
							{r.map((v, i) => (
								<div key={i} style={{width: longSpec.cols[i].w, boxSizing: 'border-box', paddingLeft: 11, fontFamily: mono, fontSize: 34, whiteSpace: 'pre', lineHeight: '49px', fontWeight: isJ && i === 5 && john ? 800 : 500, color: i === 1 ? BLUE : isJ && i === 5 && f > tJohn ? colors.bad : colors.ink, background: i < 2 ? `rgba(207,225,245,${0.6 * appear(f, tPay)})` : `rgba(248,217,168,${(isJ ? 0.75 : 0.4) * appear(f, tCopy)})`}}>
									{v}
								</div>
							))}
						</div>
					);
				})}
			</div>
			<div style={{position: 'absolute', left: 1262, top: 60, width: 438, textAlign: 'center', opacity: appear(f, tPay) * (1 - john)}}>
				<div style={{fontSize: 130, lineHeight: 1.1}}>💵</div>
				<div style={{fontSize: 46, whiteSpace: "nowrap", fontWeight: 800, background: "#CFE1F5", borderRadius: 20, padding: "8px 0"}}>1 row = 1 payment</div>
				<div style={{marginTop: 40, fontSize: 46, fontWeight: 800, background: '#F8D9A8', borderRadius: 20, padding: '14px 10px', lineHeight: 1.2, opacity: appear(f, tCopy + 10), transform: `scale(${pop(f, fps, tCopy + 10)})`}}>+ the member's details, copied again and again</div>
			</div>
			<div style={{position: 'absolute', left: 1262, top: 60, width: 438, textAlign: 'center', opacity: john}}>
				<div style={{fontSize: 130, lineHeight: 1.1}}>👨🏿</div>
				<div style={{fontSize: 46, fontWeight: 800}}>John's phone</div>
				<div style={{fontSize: 210, fontWeight: 800, color: BLUE, lineHeight: 1.05, transform: `scale(${1 + (f > tEnd ? 0.06 * Math.abs(Math.sin((f - tEnd) / 7)) : 0)})`}}>{n}</div>
				<div style={{fontSize: 46, fontWeight: 800}}>times in one sheet</div>
			</div>
		</Stage>
	);
};

/* ---------------- update ---------------- */

const OLD = '0700000102';
const NEW = '0700000120';
const JROWS = LEDGER.filter((r) => r[2] === 'M002');
const upSpec: TableSpec = {x: 6, y: 4, fs: 36, rowH: 58, cols: [{k: 'row', w: 90, num: true}, {k: 'paid_on', w: 222}, {k: 'full_name', w: 222}, {k: 'phone', w: 224}]};
const upCue = cuesFor(lesson, '4-10/UpdateProblem');
const UpdateProblem: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = upCue(beats, beat);
	const tCh = c('The clerk changes');
	const t49 = c('Forty-nine rows', true);
	const tMiss = c('She misses');
	const tTwo = c('two different');
	const tTruth = c('Two truths');
	const tName = c('update problem');
	const done = Math.floor(kf(f, [[tCh, 0], [t49, 49]]));
	const VIS = 9;
	const pos = Math.max(0, Math.min(50 - VIS, kf(f, [[tCh, -4], [t49, 45]])));
	const first = Math.floor(pos);
	const off = (pos - first) * 58;
	const g = geom(upSpec);
	return (
		<Stage>
			<Table {...upSpec} rows={[]} z={3} />
			<div style={{position: 'absolute', left: 3, top: g.rowY(0), width: g.w + 6, height: VIS * 58, overflow: 'hidden', background: 'white', border: `3px solid ${topic.accent}`, boxSizing: 'border-box', borderRadius: '0 0 10px 10px'}}>
				{JROWS.slice(first, first + VIS + 1).map((r, k) => {
					const i = first + k;
					const ch = i < done;
					const missed = i === 49 && f > tMiss;
					const editing = i === done && f > tCh && f < t49;
					return (
						<div key={i} style={{position: 'absolute', left: 0, top: k * 58 - off, display: 'flex', height: 58, borderBottom: `1px solid ${colors.line}`, boxSizing: 'border-box', fontFamily: mono, fontSize: 36, lineHeight: '57px', whiteSpace: 'pre'}}>
							<div style={{width: 90, paddingLeft: 11, boxSizing: 'border-box', color: BLUE, fontWeight: 700}}>{i + 1}</div>
							<div style={{width: 222, paddingLeft: 11, boxSizing: 'border-box'}}>{r[0]}</div>
							<div style={{width: 222, paddingLeft: 11, boxSizing: 'border-box'}}>{r[3]}</div>
							<div style={{width: 224, paddingLeft: 11, boxSizing: 'border-box', fontWeight: 800, color: missed ? 'white' : ch ? (f > tTwo ? colors.bad : colors.good) : colors.ink, background: missed ? colors.bad : ch ? (f > tTwo ? '#FBE0DC' : '#E3F3EA') : editing ? '#FFE9A8' : undefined}}>{ch ? NEW : OLD}</div>
						</div>
					);
				})}
			</div>
			<div style={{position: 'absolute', left: 830, top: 0, width: 850, display: 'flex', alignItems: 'center', gap: 24, fontSize: 48, fontWeight: 800}}>
				<span style={{fontSize: 84, lineHeight: 1}}>{f < tCh ? '📱' : '✍🏾'}</span>
				{f < tCh ? (
					<span>New phone: <span style={{fontFamily: mono, color: BLUE}}>{NEW}</span></span>
				) : (
					<span><span style={{color: BLUE, fontSize: 84}}>{done}</span> changed{f > tMiss ? <span style={{color: colors.bad}}>, <span style={{fontSize: 84}}>1</span> missed</span> : null}</span>
				)}
			</div>
			{Array.from({length: 50}, (_, i) => {
				const ch = i < done;
				const missed = i === 49 && f > tMiss;
				const s = missed ? 1 + 0.12 * Math.sin(f / 5) : 1;
				return (
					<div key={i} style={{position: 'absolute', left: 836 + (i % 10) * 85, top: 116 + Math.floor(i / 10) * 62, width: 77, height: 54, borderRadius: 10, background: missed ? colors.bad : ch ? '#BFE3CD' : '#EDE4D3', textAlign: 'center', lineHeight: '54px', fontSize: 34, fontWeight: 800, color: missed ? 'white' : ch ? colors.good : '#A79F8D', transform: `scale(${s})`}}>
						{missed ? '✗' : ch ? '✓' : i + 1}
					</div>
				);
			})}
			{[NEW, OLD].map((n, i) => (
				<div key={n} style={{position: 'absolute', left: 836 + i * 480, top: 452, width: 370, height: 170, borderRadius: 24, border: `6px solid ${colors.bad}`, background: 'white', textAlign: 'center', boxSizing: 'border-box', transform: `scale(${f > tTwo ? pop(f, fps, tTwo + i * 10) : 0})`}}>
					<div style={{fontSize: 38, fontWeight: 800, marginTop: 14, color: colors.muted}}>{i === 0 ? 'rows 1 to 49 say' : 'row 50 says'}</div>
					<div style={{fontFamily: mono, fontSize: 58, fontWeight: 800, color: colors.bad}}>{n}</div>
				</div>
			))}
			<div style={{position: 'absolute', left: 1206, top: 476, width: 110, textAlign: 'center', fontSize: 110, fontWeight: 900, lineHeight: 1, color: colors.bad, transform: `scale(${f > tTruth ? pop(f, fps, tTruth) : 0})`}}>≠</div>
			<Stamp x={374} y={310} f={f} at={tName - 8} text="UPDATE PROBLEM" size={64} rot={-10} />
		</Stage>
	);
};

/* ---------------- insert ---------------- */

const insRows = [
	['M001', 'Amina Okello', '0700000101', '2026-02-10', '500', 'cash'],
	['M005', 'Mary Achieng', '0700000105', '2026-02-20', '200', 'cash'],
	['M002', 'John Banda', '0700000102', '2026-03-08', '500', 'mobile money'],
	['M006', 'Joseph Tembo', '0700000106', '2026-03-15', '400', 'mobile money'],
	['M008', 'Samuel Mensah', '0700000108', '???', '???', '???'],
];
const insSpec: TableSpec = {
	x: 340,
	y: 224,
	fs: 32,
	rowH: 60,
	cols: fit([
		{k: 'member_no'},
		{k: 'full_name'},
		{k: 'phone'},
		{k: 'paid_on'},
		{k: 'amount', num: true},
		{k: 'method'},
	], insRows, 32),
};
const insCue = cuesFor(lesson, '4-10/InsertProblem');
const InsertProblem: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = insCue(beats, beat);
	const tNot = c('He has not');
	const tWhere = c('Where do');
	const tEvery = c('Every row');
	const tFake = c('We would');
	const tName = c('insert problem');
	const go = kf(f, [[tWhere, 0], [tWhere + 26, 1], [tEvery + 6, 1], [tEvery + 26, 0]]);
	const hover = go > 0.9 ? Math.sin(f / 5) * 14 : 0;
	const fake = appear(f, tFake + 8);
	const g = geom(insSpec);
	return (
		<Stage>
			<div style={{position: 'absolute', left: interpolate(go, [0, 1], [120, 760]), top: interpolate(go, [0, 1], [0, 150]) + hover, width: 470, zIndex: 20, transform: `scale(${pop(f, fps, 2)}) rotate(${go * 4}deg)`}}>
				<Slip x={0} y={0} w={500} fs={36} title="🧑🏾 New member today" labelW={170} rows={[{k: 'full_name', v: 'Samuel Mensah'}, {k: 'phone', v: '0700000108'}]} />
			</div>
			<div style={{position: 'absolute', left: 700, top: 34, fontSize: 52, fontWeight: 800, color: colors.bad, opacity: appear(f, tNot) * (1 - appear(f, tWhere, 8))}}>No payment yet</div>
			<div style={{position: 'absolute', left: 700, top: 20, fontSize: 52, fontWeight: 800, lineHeight: 1.2, opacity: appear(f, tEvery + 14)}}>
				<span style={{color: colors.bad}}>✗</span> No place for a member<br />who has not paid
			</div>
			<Table {...insSpec} rows={insRows} row={(r) => (r === 4 ? {opacity: fake, background: `rgba(192,57,43,${0.16 + 0.12 * Math.sin(f / 5)})`} : {})} cell={(r, i) => (r === 4 && i > 2 ? {color: colors.bad, fontWeight: 800} : {})} />
			{insRows.map((_, r) => {
				const isF = r === 4;
				const hot = f > tEvery ? 1 + 0.08 * Math.max(0, Math.sin((f - tEvery - r * 5) / 5)) * (f < tFake ? 1 : 0) : 1;
				return (
					<div key={r} style={{position: 'absolute', left: 20, top: g.rowY(r) + 5, width: 300, height: 50, borderRadius: 14, lineHeight: '48px', textAlign: 'center', fontSize: 36, fontWeight: 800, background: isF ? '#FBE0DC' : '#CFE1F5', color: isF ? colors.bad : colors.ink, border: isF ? `3px solid ${colors.bad}` : undefined, boxSizing: 'border-box', transform: `scale(${hot})`, opacity: isF ? fake : appear(f, 8 + r * 4)}}>
						{isF ? 'fake payment!' : '💵 payment'}
					</div>
				);
			})}
			<Stamp x={1290} y={290} f={f} at={tName - 8} text="INSERT PROBLEM" size={70} rot={-8} />
		</Stage>
	);
};

/* ---------------- delete ---------------- */

/** A row of cells whose letters break loose and fall. p: 0 whole, 1 gone. */
export const Crumble: React.FC<{x: number; y: number; cells: {v: string; w: number}[]; fs: number; h: number; p: number; fall?: number; bg?: string}> = ({x, y, cells, fs, h, p, fall = 330, bg = '#FBE0DC'}) => {
	let left = 0;
	return (
		<div style={{position: 'absolute', left: x, top: y, zIndex: 25}}>
			{cells.map((cell, ci) => {
				const cx = left;
				left += cell.w;
				const d = Math.max(0, Math.min(1, p * 1.6 - (ci / cells.length) * 0.6));
				return (
					<React.Fragment key={ci}>
						<div style={{position: 'absolute', left: cx, top: 0, width: cell.w, height: h, background: bg, opacity: 1 - Math.min(1, d * 3)}} />
						{[...cell.v].map((ch, i) => {
							const sx = scatter(`${ci}-${i}x`, 60);
							const sp = 0.6 + Math.abs(scatter(`${ci}-${i}s`, 0.6));
							return (
								<span key={i} style={{position: 'absolute', left: cx + 11 + i * fs * MONO_W + sx * d, top: d * d * fall * sp, lineHeight: `${h}px`, fontFamily: mono, fontSize: fs, fontWeight: 700, color: colors.bad, opacity: 1 - Math.max(0, d - 0.55) / 0.45, transform: `rotate(${scatter(`${ci}-${i}r`, 200) * d}deg)`}}>
									{ch}
								</span>
							);
						})}
					</React.Fragment>
				);
			})}
		</div>
	);
};

const delRows = [
	['M001', 'Amina Okello', '0700000101', 'maize', '2', 'beans', '1', '2026-02-10', '500', 'cash'],
	['M005', 'Mary Achieng', '0700000105', 'beans', '1.5', '', '', '2026-02-20', '200', 'cash'],
	['M002', 'John Banda', '0700000102', 'maize', '3', '', '', '2026-03-08', '500', 'mobile money'],
	['M006', 'Joseph Tembo', '0700000106', 'cassava', '2', 'maize', '1', '2026-03-15', '400', 'mobile money'],
];
const delSpec: TableSpec = {
	x: 6,
	y: 0,
	name: 'one big sheet',
	fs: 31,
	rowH: 58,
	cols: fit([
		{k: 'member_no'},
		{k: 'full_name'},
		{k: 'phone'},
		{k: 'crop1'},
		{k: 'acres1', num: true},
		{k: 'crop2'},
		{k: 'acres2', num: true},
		{k: 'paid_on'},
		{k: 'amount', num: true},
		{k: 'method'},
	], delRows, 31),
};
const delCue = cuesFor(lesson, '4-10/DeleteProblem');
const DeleteProblem: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = delCue(beats, beat);
	const t400 = c('four hundred');
	const tMis = c('by mistake');
	const tDel = c('deletes it');
	const tWhere = c('Where is');
	const tGone = c('Gone');
	const tName = c('delete problem');
	const p = kf(f, [[tDel + 8, 0], [tDel + 58, 1]]);
	const g = geom(delSpec);
	const typedQ = 'M006'.slice(0, Math.max(0, Math.floor((f - tWhere) / 4)));
	const lost = [
		{e: '🧑🏾', t: 'his name', at: c('His name')},
		{e: '📱', t: 'his phone', at: c('his phone')},
		{e: '🌽', t: 'his crops', at: c('his crops')},
	];
	return (
		<Stage>
			<Table
				{...delSpec}
				rows={delRows}
				row={(r) => (r === 3 ? {background: '#FFE9A8', visibility: f > tDel ? 'hidden' : undefined} : {})}
				cell={(r, i) => (r === 3 && i === 8 && f > t400 ? {background: f > tMis ? colors.bad : '#CFE1F5', color: f > tMis ? 'white' : BLUE, fontWeight: 800} : {})}
			/>
			{f > tDel ? <Crumble x={delSpec.x} y={g.rowY(3)} fs={31} h={57} p={p} cells={delRows[3].map((v, i) => ({v, w: delSpec.cols[i].w}))} /> : null}
			<div style={{position: 'absolute', left: 1180, top: 376, fontSize: 44, fontWeight: 800, color: colors.bad, opacity: appear(f, tMis) * (1 - appear(f, tDel)), whiteSpace: 'nowrap'}}>↑ typed by mistake</div>
			<div style={{position: 'absolute', left: 6, top: 390, width: 620, opacity: appear(f, tWhere)}}>
				<div style={{height: 84, borderRadius: 42, border: `5px solid ${topic.accent}`, background: 'white', display: 'flex', alignItems: 'center', gap: 20, paddingLeft: 28, fontFamily: mono, fontSize: 50, fontWeight: 700}}>
					<span style={{fontSize: 46}}>🔍</span>
					{typedQ}
				</div>
				<div style={{marginTop: 18, fontSize: 60, fontWeight: 800, color: colors.bad, textAlign: 'center', transform: `scale(${f > tGone ? pop(f, fps, tGone) : 0})`}}>0 rows. Gone!</div>
			</div>
			{lost.map((l, i) => (
				<div key={l.t} style={{position: 'absolute', left: 700 + i * 330, top: 384, width: 300, height: 176, borderRadius: 24, border: `5px dashed ${colors.bad}`, background: 'white', boxSizing: 'border-box', textAlign: 'center', transform: `scale(${f > l.at ? pop(f, fps, l.at) : 0})`}}>
					<div style={{fontSize: 84, lineHeight: 1.2, opacity: 0.4}}>{l.e}</div>
					<div style={{fontSize: 42, fontWeight: 800, color: colors.bad, textDecoration: 'line-through'}}>{l.t}</div>
				</div>
			))}
			<Stamp x={1190} y={300} f={f} at={tName - 8} text="DELETE PROBLEM" size={74} rot={-7} />
		</Stage>
	);
};

/* ---------------- one cause ---------------- */

const factCue = cuesFor(lesson, '4-10/OneFact');
const OneFact: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = factCue(beats, beat);
	const groups = [
		{t: 'a payment', bg: '#CFE1F5', cells: ['2026-01-12', '500'], w: 420, at: c('a payment')},
		{t: 'a member', bg: '#F8D9A8', cells: ['John Banda', '0700000102'], w: 560, at: c('a member')},
		{t: 'a village', bg: '#E2D3F0', cells: ['Hillside'], w: 280, at: c('a village')},
		{t: 'crops', bg: '#CDEBD8', cells: ['maize', '3'], w: 320, at: c('crops.')},
	];
	const tFix = c('one fact, one place');
	const tPhone = c("John's phone");
	const tCard = c('his member card');
	const split = kf(f, [[tFix - 10, 0], [tFix + 16, 1]]);
	let left = 30;
	return (
		<Stage>
			{groups.map((g, i) => {
				const x = left;
				left += g.w;
				const on = appear(f, g.at);
				return (
					<div key={g.t} style={{position: 'absolute', left: x + (i - 1.5) * 18 * split, top: 6, width: g.w, transform: `scale(${pop(f, fps, 2)})`}}>
						<div style={{height: 82, background: on > 0 ? g.bg : 'white', border: `4px solid ${split > 0.5 ? topic.accent : '#B9AE98'}`, borderRadius: split > 0.5 ? 16 : 0, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', fontFamily: mono, fontSize: 40, fontWeight: 700}}>
							{g.cells.map((v) => <span key={v}>{v}</span>)}
						</div>
						<div style={{textAlign: 'center', fontSize: 42, fontWeight: 800, marginTop: 8, opacity: on, transform: `translateY(${(1 - on) * 16}px)`}}>{g.t}</div>
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', fontSize: 46, fontWeight: 800, color: colors.bad, opacity: appear(f, groups[3].at + 8) * (1 - split)}}>4 different things in 1 row</div>
			<Stamp x={1370} y={230} f={f} at={tFix} text="One fact, one place" size={70} color={colors.good} rot={-3} />
			{Array.from({length: 50}, (_, i) => {
				const cx = 30 + (i % 10) * 98;
				const cy = 322 + Math.floor(i / 10) * 64;
				const q = kf(f, [[tPhone + 4 + i * 0.7, 0], [tPhone + 30 + i * 0.7, 1]]);
				return (
					<React.Fragment key={i}>
						<div style={{position: 'absolute', left: cx, top: cy, width: 90, height: 56, borderRadius: 10, background: 'white', border: `3px solid ${topic.accent}`, boxSizing: 'border-box', textAlign: 'center', lineHeight: '48px', fontFamily: mono, fontSize: 34, fontWeight: 700, color: colors.ink, opacity: appear(f, tFix + 8)}}>{q > 0.2 ? 'M002' : ''}</div>
						<div style={{position: 'absolute', left: interpolate(q, [0, 1], [cx + 22, 1375]), top: interpolate(q, [0, 1], [cy + 2, 490]) - Math.sin(q * Math.PI) * 60, fontSize: 40, lineHeight: '52px', zIndex: 15, opacity: q > 0.96 ? 0 : appear(f, tFix + 8)}}>📱</div>
					</React.Fragment>
				);
			})}
			<div style={{position: 'absolute', left: 30, top: 270, width: 980, textAlign: 'center', fontSize: 38, fontWeight: 800, color: colors.muted, opacity: appear(f, tFix + 12)}}>John's 50 payment rows</div>
			<div style={{position: 'absolute', left: 1090, top: 320, transform: `scale(${f > tFix ? pop(f, fps, tFix + 14) : 0})`}}>
				<Slip x={0} y={0} w={580} fs={44} labelW={210} title="👨🏿 Member card M002" rows={[{k: 'full_name', v: 'John Banda'}, {k: 'phone', v: f > tPhone + 30 ? '0700000102' : ' ', good: f > tPhone + 30}]} />
			</div>
			<Mark x={1660} y={330} ok s={f > tCard ? pop(f, fps, tCard) : 0} size={90} />
		</Stage>
	);
};

/* ---------------- market book ---------------- */

const mkRows = [
	['2026-03-02', 'maize', '45', 'Ruth', '0700000140'],
	['2026-03-04', 'beans', '130', 'Ruth', '0700000140'],
	['2026-03-09', 'maize', '50', 'Moses', '0700000151'],
	['2026-03-16', 'maize', '50', 'Ruth', '0700000140'],
];
const MarketBook: Visual = ({beatFrame: f}) => (
	<Stage w={1000} h={300}>
		<Table x={6} y={10} fs={34} rowH={54} cols={fit([{k: 'sold_on'}, {k: 'item'}, {k: 'price_kg', num: true}, {k: 'buyer'}, {k: 'buyer_phone'}], mkRows, 34)} rows={mkRows} row={(r) => ({opacity: appear(f, 30 + r * 10)})} />
	</Stage>
);
const mkSpec: TableSpec = {x: 100, y: 20, name: 'market book', fs: 46, rowH: 78, cols: [{k: 'sold_on', w: 300}, {k: 'item', w: 210}, {k: 'price_kg', w: 260, num: true}, {k: 'buyer', w: 210}, {k: 'buyer_phone', w: 330}]};
const mkCue = cuesFor(lesson, '4-10/MarketAnswer');
const MarketAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = mkCue(beats, beat);
	const tRep = c("buyer's phone");
	const tMiss = c('Miss one row');
	const tDis = c('the book disagrees');
	const tPrice = c('The price');
	const tHist = c('is history');
	const g = geom(mkSpec);
	const ruth = [0, 1, 3];
	const rows = mkRows.map((r, i) => r.map((v, k) => (k === 4 && r[3] === 'Ruth' && i < 3 && f > tMiss + 6 + i * 10 ? '0700000163' : v)));
	return (
		<Stage>
			<Table
				{...mkSpec}
				rows={rows}
				s={1}
				cell={(r, i) => {
					if (i === 4 && ruth.includes(r) && f > tRep) {
						if (f > tDis) return r === 3 ? {background: colors.bad, color: 'white', fontWeight: 800} : {background: '#FBE0DC', color: colors.bad, fontWeight: 800};
						return f > tMiss + 6 + r * 10 && r < 3 ? {background: '#E3F3EA', fontWeight: 800} : {background: '#FFE9A8', fontWeight: 800};
					}
					if (i === 2 && f > tPrice) return {background: '#E3F3EA', fontWeight: 800};
					return {};
				}}
			/>
			<div style={{position: 'absolute', left: 1060, top: g.bottom(4) + 26, width: 560, whiteSpace: 'nowrap', textAlign: 'center', fontSize: 50, fontWeight: 800, color: colors.bad, transform: `scale(${f > tDis ? pop(f, fps, tDis) : 0})`}}>Ruth: 2 numbers ✗</div>
			<div style={{position: 'absolute', left: 400, top: g.bottom(4) + 26, width: 660, textAlign: 'center', fontSize: 50, fontWeight: 800, color: colors.good, transform: `scale(${f > tHist ? pop(f, fps, tHist) : 0})`}}>Price that day: history ✓</div>
		</Stage>
	);
};

/* ---------------- quiz ---------------- */

const qRow = ['M006', 'Joseph Tembo', '0700000106', 'cassava', '400', 'mobile money'];
const qSpec: TableSpec = {x: 6, y: 10, fs: 40, rowH: 70, cols: fit([{k: 'member_no'}, {k: 'full_name'}, {k: 'phone'}, {k: 'crop1'}, {k: 'amount', num: true}, {k: 'method'}], [qRow], 40)};
const JosephRow: Visual = ({beatFrame: f, beats}) => {
	const show = quizReveal(lesson, '4-10/JosephRow', beats);
	const p = kf(f, [[show, 0], [show + 45, 1]]);
	const g = geom(qSpec);
	return (
		<Stage w={1000} h={240}>
			<Table {...qSpec} rows={[qRow]} row={() => ({visibility: f > show ? 'hidden' : undefined, background: '#FFE9A8'})} />
			{f > show ? <Crumble x={qSpec.x} y={g.rowY(0)} fs={40} h={69} p={p} fall={120} cells={qRow.map((v, i) => ({v, w: qSpec.cols[i].w}))} /> : null}
		</Stage>
	);
};

export const visuals = {TwoJohns, LongSheet, UpdateProblem, InsertProblem, DeleteProblem, OneFact, MarketBook, MarketAnswer, JosephRow};
