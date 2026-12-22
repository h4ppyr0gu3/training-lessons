import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Mark, beatClock, kf} from './1-13';
import {quizReveal, typed} from './3-01';
import {At, BLUE, Bucket, Chip, CropPhoto, DbTable, FlowArrow, KeyTag, PETER_KEY, Phone, PhotoFile, RegisterBook, Sack, Stage, StoredObject, W} from './5-01';
import type {Crop} from './5-01';

/** The photos table of the course (same columns as the lesson plan). */
export const PHOTO_COLS = [
	{name: 'photo_id', w: 184},
	{name: 'member_no', w: 204},
	{name: 'object_key', w: 662},
	{name: 'taken_on', w: 222},
	{name: 'crop', w: 128},
	{name: 'note', w: 280},
];
const ROW1 = ['1', 'M004', PETER_KEY, '2026-12-22', 'maize', 'leaves yellow'];

/** Hook: a thread joins each register line to its sack. */
export const Threads: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[0].dur;
	return (
		<Stage w={760} h={460}>
			<RegisterBook x={0} y={0} title="Register" rowH={96} size={46} cols={[{name: 'Member', w: 170}, {name: 'Label', w: 170}]} rows={[['M001', '40'], ['M002', '41'], ['M004', '42']]} />
			{[0, 1, 2].map((i) => {
				const y = 168 + i * 97;
				const p = kf(f, [[d * (0.12 + i * 0.13), 0], [d * (0.22 + i * 0.13), 1]]);
				return (
					<React.Fragment key={i}>
						<At x={680} y={y - 8} s={pop(f, fps, d * 0.04 + i * 5)}><Sack w={90} label={String(40 + i)} size={34} glow={p} /></At>
						<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 5}} width={10} height={10}>
							<path d={`M290 ${y} C 420 ${y + 60}, 520 ${y - 60}, 634 ${y}`} pathLength={1} strokeDasharray={`${p} 2`} fill="none" stroke="#A63D57" strokeWidth={6} />
							<circle cx={290} cy={y} r={p > 0 ? 9 : 0} fill="#A63D57" />
						</svg>
					</React.Fragment>
				);
			})}
		</Stage>
	);
};

/** The empty photos table: columns light as they are named; a photo is refused, a key fits. */
export const PhotosTable: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, 0);
	const at = [0.33, 0.44, 0.52, 0.57, 0.62, 0.67, 0.73];
	const keyGlow = appear(f, T(0.88));
	const colLit = (j: number) => Math.max(appear(f, T(at[j]), 5) * (1 - appear(f, T(at[j + 1]), 6)), j === 2 ? keyGlow : 0);
	const words = ['photo number', 'member number', 'the key', 'date', 'crop', 'note'];
	let x = 14;
	const tryIn = kf(f, [[T(0.74), 0], [T(0.81), 1], [T(0.86), 1], [T(0.93), 0]]);
	return (
		<Stage>
			<div style={{transform: `scale(${pop(f, fps, 6)})`, transformOrigin: '50% 180px'}}>
				<DbTable x={8} y={80} title="photos" cols={PHOTO_COLS} rows={[]} minRows={2} rowH={70} colLit={colLit} />
			</div>
			{PHOTO_COLS.map((c, j) => {
				const cx = x + c.w / 2;
				x += c.w;
				return <At key={j} x={cx} y={j === 0 ? 14 : 54} s={pop(f, fps, T(at[j]))}><div style={{fontSize: 34, fontWeight: 800, color: topic.accent, whiteSpace: 'nowrap'}}>{words[j]}</div></At>;
			})}
			<At x={330} y={interpolate(tryIn, [0, 1], [486, 380])} s={pop(f, fps, T(0.7))}><PhotoFile w={250} /></At>
			<Mark x={490} y={500} ok={false} size={100} s={pop(f, fps, T(0.82))} />
			<At x={330} y={630} o={appear(f, T(0.82))}><div style={{fontSize: 42, fontWeight: 800, color: colors.bad, whiteSpace: 'nowrap'}}>no photo inside</div></At>
			<At x={1050} y={interpolate(keyGlow, [0, 1], [560, 470])} s={pop(f, fps, T(0.88))}><KeyTag text={PETER_KEY} size={44} glow={1} /></At>
			<FlowArrow a={[730, 425]} b={[730, 345]} p={kf(f, [[T(0.92), 0], [T(0.98), 1]])} />
			<At x={1050} y={565} o={appear(f, T(0.92))}><div style={{fontSize: 42, fontWeight: 800, color: colors.good, whiteSpace: 'nowrap'}}>only its key ✓</div></At>
		</Stage>
	);
};

/*
 * PhotoFlow: phone, members table, bucket and photos table on one stage.
 * props.steps[beat] is one of:
 *   check | key | upload | row    the four steps of saving
 *   show                          row → key → photo on the phone
 *   orphan                        uploaded, but no row
 */
type Step = 'check' | 'key' | 'upload' | 'row' | 'show' | 'orphan';

export const PhotoFlow: Visual = ({beat, beatFrame: f, beats, steps = ['check', 'key', 'upload', 'row']}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	const step = (steps as Step[])[beat];
	const is = (...s: Step[]) => s.includes(step);
	const BX = 1370; // middle of the bucket
	const OBJ: [number, number] = [BX, 195];
	const MID = 660;
	const CELL: [number, number] = [20 + 184 + 204 + 331, 579];

	/* what is where */
	const up = step === 'upload' ? kf(f, [[T(0.28), 0], [T(0.62), 1]]) : step === 'orphan' ? kf(f, [[T(0.06), 0], [T(0.26), 1]]) : is('row', 'show') ? 1 : 0;
	const rowW = step === 'row' ? kf(f, [[T(0.12), 0], [T(0.4), 1]]) : is('show') ? 1 : 0;
	const cellKey = step === 'row' ? appear(f, T(0.62), 4) : is('show') ? 1 : 0;
	const agree = step === 'row' ? appear(f, T(0.72)) : 0;

	const back = step === 'show' ? kf(f, [[T(0.78), 0], [T(0.9), 1]]) : 0;
	const send = step === 'show' ? kf(f, [[T(0.56), 0], [T(0.7), 1]]) : 0;
	const rowLit = step === 'row' ? Math.max(appear(f, T(0.1)) * 0.6, agree) : step === 'show' ? appear(f, T(0.34)) : 0;

	const ask = step === 'check' ? kf(f, [[T(0.18), 0], [T(0.34), 1]]) : 0;
	const bad = step === 'check' ? kf(f, [[T(0.62), 0], [T(0.72), 1]]) : 0;
	const dim = (on: boolean) => (on ? 1 : 0.4);

	const phoneScreen = is('show') ? (
		<div style={{height: '100%', background: '#EFE9DC'}}>
			<div style={{background: BLUE, color: 'white', fontSize: 34, fontWeight: 800, textAlign: 'center', padding: '8px 0'}}>Peter</div>
			{back < 0.98 ? <div style={{margin: 18, height: 190, border: '4px dashed #B5AE9F', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70}}>⏳</div> : <CropPhoto w={207} h={310} />}
		</div>
	) : (
		<CropPhoto w={207} h={357} />
	);
	const tagAt = (p: number, a: [number, number], b: [number, number], lift = 60) => ({x: interpolate(p, [0, 1], [a[0], b[0]]), y: interpolate(p, [0, 1], [a[1], b[1]]) - Math.sin(p * Math.PI) * lift});

	return (
		<Stage>
			<At x={125} y={195}><Phone w={230} h={380}>{phoneScreen}</Phone></At>

			<div style={{opacity: is('check') ? 0.4 : step === 'key' ? 0.4 + 0.6 * appear(f, T(0.5)) : 1}}>
				<Bucket x={1040} y={0} w={660} h={410} name="coop-photos" glow={agree}>
					{null}
				</Bucket>
			</div>
			{up > 0 ? (
				<At {...tagAt(up, [125, 195], OBJ, 120)} s={0.75 + up * 0.25} z={8}>
					<StoredObject w={230} text={up > 0.97 ? PETER_KEY : undefined} two glow={send > 0.95 && back < 1 ? 1 : agree} tone={agree > 0.5 ? 'good' : undefined} />
				</At>
			) : null}

			<DbTable x={10} y={440} title="photos" cols={PHOTO_COLS} minRows={1} rowH={66} o={dim(is('row', 'show', 'orphan'))} rows={rowW > 0 ? [ROW1.map((c, j) => {
				const p = interpolate(rowW, [j / 6, (j + 1) / 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
				return <span key={j} style={{opacity: j === 2 ? cellKey : p}}>{c}</span>;
			})] : []} rowLit={() => rowLit} colLit={(j) => (j === 2 && step === 'show' ? appear(f, T(0.46)) : 0)} />

			{step === 'check' ? (
				<>
					<DbTable x={430} y={6} title="members" cols={[{name: 'member_no', w: 204}, {name: 'full_name', w: 270}]} rowH={66} rows={[['M001', 'Amina Okello'], ['M002', 'John Banda'], ['M003', 'Grace Mwangi'], ['M004', 'Peter Phiri']]} rowLit={(i) => (i === 3 ? appear(f, T(0.36)) : 0)} />
					<At x={interpolate(ask, [0, 1], [130, 335])} y={interpolate(ask, [0, 1], [195, 352])} s={pop(f, fps, T(0.1))} z={12}><Chip size={42} bg={topic.accent} color="white">M004</Chip></At>
					<Mark x={955} y={350} ok size={80} s={pop(f, fps, T(0.46))} />
					<At x={1290} y={305} s={pop(f, fps, T(0.48))} z={12}><Chip size={46} bg="#E3F3EA" color={colors.good}>Yes: Peter Phiri</Chip></At>
					<At x={interpolate(bad, [0, 1], [1130, 1160])} y={110} s={pop(f, fps, T(0.62))} z={12}><Chip size={46} bg="white" color={colors.bad} border={colors.bad}>M999 ?</Chip></At>
					<Mark x={1310} y={110} ok={false} size={90} s={pop(f, fps, T(0.7))} />
					<At x={1500} y={110} s={pop(f, fps, T(0.72))} z={12}><Chip size={50} bg={colors.bad} color="white">STOP</Chip></At>
					<At x={1330} y={210} s={pop(f, fps, T(0.8))} z={12}><Chip size={42} bg="#F8DEDA" color={colors.bad}>no member → no photo</Chip></At>
				</>
			) : null}

			{step === 'key' ? (
				<>
					<At x={MID} y={60} s={pop(f, fps, T(0.14))}><div style={{fontSize: 44, fontWeight: 800, color: topic.accent, whiteSpace: 'nowrap'}}>farmers / member / date - crop</div></At>
					<At x={MID} y={165}><KeyTag text={typed(PETER_KEY, f, T(0.2), T(0.52)).padEnd(33, ' ')} size={34} glow={appear(f, T(0.52))} /></At>
					<FlowArrow a={[MID + 60, 215]} b={[1090, 290]} bend={-50} p={kf(f, [[T(0.56), 0], [T(0.68), 1]])} />
					<At x={MID - 30} y={300} s={pop(f, fps, T(0.56))}><Chip size={42}>used already?</Chip></At>
					<Mark x={BX - 130} y={200} ok size={100} s={pop(f, fps, T(0.78))} />
					<At x={BX + 40} y={200} s={pop(f, fps, T(0.8))} z={12}><Chip size={50} bg="#E3F3EA" color={colors.good}>free</Chip></At>
				</>
			) : null}

			{step === 'upload' && up < 0.97 ? <At {...tagAt(up, [MID, 165], [BX, 330], 0)} z={9} s={1 - up * 0.2}><KeyTag text={PETER_KEY} size={34} /></At> : null}
			{step === 'upload' ? (
				<>
					<FlowArrow a={[270, 330]} b={[1040, 330]} bend={-15} p={kf(f, [[T(0.12), 0], [T(0.3), 1]])} />
					<At x={MID} y={285} s={pop(f, fps, T(0.14))}><Chip size={46} bg={topic.soft}>upload</Chip></At>
					<Mark x={1640} y={90} ok size={96} s={pop(f, fps, T(0.75))} />
				</>
			) : null}

			{step === 'row' ? (
				<>
					{(() => {
						const p = kf(f, [[T(0.42), 0], [T(0.62), 1]]);
						return p > 0 && p < 0.99 ? <At {...tagAt(p, [BX, 340], CELL, 40)} z={12}><KeyTag text={PETER_KEY} size={34} glow={1} /></At> : null;
					})()}
					<FlowArrow a={[1130, 330]} b={[790, 535]} bend={20} p={kf(f, [[T(0.46), 0], [T(0.62), 1]])} o={1} />
					<At x={620} y={150} s={pop(f, fps, T(0.68))}><Chip size={58} bg="#E3F3EA" color={colors.good} border={colors.good}>same key ✓</Chip></At>
					<At x={620} y={262} s={pop(f, fps, T(0.8))}><div style={{fontSize: 44, fontWeight: 800, whiteSpace: 'nowrap'}}>register and store agree</div></At>
				</>
			) : null}

			{step === 'show' ? (
				<>
					<FlowArrow a={[130, 395]} b={[130, 438]} p={kf(f, [[T(0.18), 0], [T(0.3), 1]])} />
					<At x={425} y={418} s={pop(f, fps, T(0.18))} z={12}><Chip size={40} bg={BLUE} color="white">rows of M004?</Chip></At>
					<FlowArrow a={[800, 535]} b={[1120, 330]} bend={-10} p={send} />
					{send > 0 && send < 0.99 ? <At {...tagAt(send, CELL, [BX, 340], 30)} z={14}><KeyTag text={PETER_KEY} size={34} glow={1} /></At> : null}
					<FlowArrow a={[1230, 130]} b={[270, 160]} bend={50} p={back} />
					{back > 0 && back < 0.98 ? <At {...tagAt(back, [BX, 140], [140, 200], 70)} z={15}><PhotoFile w={220} glow={1} /></At> : null}
					{[['row', 0.36], ['key', 0.48], ['photo', 0.92]].map(([t, at], i) => (
						<React.Fragment key={t}>
							{i ? <At x={440 + i * 200 - 102} y={318} o={appear(f, T(at as number))}><div style={{fontSize: 56, fontWeight: 800, color: topic.accent}}>→</div></At> : null}
							<At x={440 + i * 200 + (i === 2 ? 26 : 0)} y={318} s={pop(f, fps, T(at as number))}><Chip size={48} border={topic.accent}>{t}</Chip></At>
						</React.Fragment>
					))}
				</>
			) : null}

			{step === 'orphan' ? (
				<>
					<div style={{position: 'absolute', left: 10, top: 546, width: 1684, height: 66, border: `6px dashed ${colors.bad}`, borderRadius: 14, boxSizing: 'border-box', opacity: appear(f, T(0.36)) * (0.6 + 0.4 * Math.sin(f / 5))}} />
					<At x={850} y={579} s={pop(f, fps, T(0.38))} z={12}><div style={{fontSize: 42, fontWeight: 800, color: colors.bad}}>no row</div></At>
					<At x={1610} y={130} s={pop(f, fps, T(0.5)) * (1 + Math.sin(f / 7) * 0.08)} z={13}><div style={{fontSize: 170, fontWeight: 900, color: colors.bad, lineHeight: 1}}>?</div></At>
					<At x={660} y={95} s={pop(f, fps, T(0.52))}><Chip size={50} bg="#F8DEDA" color={colors.bad} border={colors.bad}>orphan: a sack with no line</Chip></At>
					{['upload', 'write the row'].map((t, i) => (
						<At key={t} x={440 + i * 370} y={250} s={pop(f, fps, T(0.78) + i * 8)}><Chip size={44} bg="#E3F3EA" color={colors.good} border={colors.good}>{t} ✓</Chip></At>
					))}
					<At x={588} y={248} s={pop(f, fps, T(0.78) + 8)}><div style={{fontSize: 56, fontWeight: 800}}>+</div></At>
				</>
			) : null}
		</Stage>
	);
};

const JOHN = 'farmers/M002/2027-01-03-beans.jpg';

/** Try-it picture: row 2 of photos. */
export const RowTwo: Visual = () => (
	<Stage w={1000} h={200}>
		<DbTable x={0} y={10} title="photos" cols={[{name: 'photo_id', w: 184}, {name: 'object_key', w: 662}, {name: 'crop', w: 120}]} rowH={76} rows={[['2', JOHN, '?']]} rowLit={() => 0.6} />
	</Stage>
);

/** The answer is read out of the key: who, crop, date. */
export const ReadKey: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = beatClock(beats, 0);
	const size = 76;
	const cw = size * 0.5625;
	const x0 = (W - JOHN.length * cw) / 2;
	const parts = [
		{from: 8, to: 12, at: 0.02, bg: '#DCEFE3', top: 'M002', big: 'John Banda', x: 330},
		{from: 24, to: 29, at: 0.42, bg: '#FCE9A8', top: 'crop', big: 'beans', x: 1430},
		{from: 13, to: 23, at: 0.6, bg: '#DCE8F6', top: '2027-01-03', big: '3 January 2027', x: 900},
	];
	return (
		<Stage>
			<div style={{position: 'absolute', left: x0 - 40, top: 60, width: JOHN.length * cw + 80, height: 130, background: '#FFFDF5', border: '5px solid #A63D57', borderRadius: 26, boxSizing: 'border-box'}} />
			{parts.map((p) => <div key={p.top} style={{position: 'absolute', left: x0 + p.from * cw - 4, top: 78, width: (p.to - p.from) * cw + 8, height: 94, borderRadius: 12, background: p.bg, opacity: appear(f, T(p.at))}} />)}
			<div style={{position: 'absolute', left: x0, top: 60, lineHeight: '130px', fontFamily: mono, fontWeight: 700, fontSize: size, whiteSpace: 'pre'}}>{JOHN}</div>
			{parts.map((p) => (
				<React.Fragment key={p.top}>
					<FlowArrow a={[x0 + ((p.from + p.to) / 2) * cw, 200]} b={[p.x, 330]} p={kf(f, [[T(p.at + 0.03), 0], [T(p.at + 0.13), 1]])} />
					<At x={p.x} y={435} s={pop(f, fps, T(p.at + 0.1))}>
						<div style={{background: p.bg, borderRadius: 26, padding: '20px 36px', textAlign: 'center', whiteSpace: 'nowrap'}}>
							<div style={{fontSize: 40, fontWeight: 700, color: colors.muted, fontFamily: p.top === 'crop' ? undefined : mono}}>{p.top}</div>
							<div style={{fontSize: 62, fontWeight: 800}}>{p.big}</div>
						</div>
					</At>
				</React.Fragment>
			))}
			<Mark x={W / 2} y={590} ok size={84} s={pop(f, fps, T(0.95))} />
		</Stage>
	);
};

/** Quiz picture: one row, a bucket full of photos. The key picks the right one after the reveal. */
export const WhichPhoto: Visual = ({beatFrame: f, beats, share = 0.7}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(beats[0].dur, share as number);
	const hit = appear(f, r + 14);
	const kinds: Crop[] = ['beans', 'maize', 'yellow', 'cassava', 'tomatoes'];
	return (
		<Stage h={240}>
			<At x={48} y={150} s={pop(f, fps, 24)}><div style={{fontSize: 84, transform: `translateX(${Math.sin(f / 8) * 8}px)`}}>👉🏾</div></At>
			<DbTable x={110} y={24} title="photos" cols={[{name: 'member_no', w: 204}, {name: 'object_key', w: 662}]} rowH={66} rows={[['M004', 'farmers/M004/2026-12-22-beans.jpg']]} rowLit={() => 1} />
			<Bucket x={1090} y={10} w={610} h={225} name="coop-photos" size={34}>
				{kinds.map((k, i) => <At key={k} x={125 + i * 90} y={i % 2 ? 78 : 130} s={(i === 0 ? 1 + 0.35 * hit : 1) * pop(f, fps, 14 + i * 4)} o={i === 0 ? 1 : 1 - 0.65 * hit} z={i === 0 ? 3 : 1}><PhotoFile w={110} kind={k} glow={i === 0 ? hit : 0} /></At>)}
			</Bucket>
			<FlowArrow a={[985, 165]} b={[1155, 145]} p={kf(f, [[r, 0], [r + 16, 1]])} />
		</Stage>
	);
};

export const visuals = {WhichPhoto, Threads, PhotosTable, PhotoFlow, RowTwo, ReadKey};
