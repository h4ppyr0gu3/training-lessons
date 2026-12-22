import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Mark, beatClock, kf} from './1-13';
import {Term} from './2-08';
import type {TermItem} from './2-08';
import {quizReveal} from './3-01';
import {At, BLUE, Bucket, Chip, FlowArrow, KeyTag, PETER_KEY, Phone, PhotoFile, Sack, Stage, StoredObject} from './5-01';
import type {Crop} from './5-01';
import {CBtn, Laptop, Mouse, Panel, Shop, Switch} from './5-04';

/*
 * Exports for other lessons:
 *   UsbStick    drawn USB stick
 *   StoreBox    a labelled box of photos (first store / backup), n photos, gone 0..1
 *   CopySyncRow command, first store, arrow, backup; empty / wiped 0..1
 */

const KINDS: Crop[] = ['yellow', 'beans', 'tomatoes'];

export const UsbStick: React.FC<{w?: number; children?: React.ReactNode}> = ({w = 300, children}) => (
	<div style={{position: 'relative', width: w, height: w * 0.44}}>
		<svg width={w} height={w * 0.44} viewBox="0 0 300 132" style={{position: 'absolute'}}>
			<rect x={216} y={30} width={76} height={72} fill="#C9CED1" stroke="#7F888D" strokeWidth={5} />
			<rect x={244} y={44} width={26} height={14} fill="#6A7277" />
			<rect x={244} y={74} width={26} height={14} fill="#6A7277" />
			<rect x={6} y={8} width={214} height={116} rx={24} fill="#A63D57" stroke="#6E2438" strokeWidth={5} />
		</svg>
		<At x={w * 0.38} y={w * 0.22}>{children ?? <div style={{color: 'white', fontWeight: 900, fontSize: w * 0.2}}>USB</div>}</At>
	</div>
);

/** Hook: seed in two villages; one store burns. */
export const TwoVillages: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[0].dur;
	const t = (p: number) => 20 + p * (d - 65);
	const burn = kf(f, [[t(0.42), 0], [t(0.55), 1]]);
	const safe = appear(f, t(0.6));
	const store = (x: number, label: string, k: number) => (
		<>
			<At x={x} y={210} s={pop(f, fps, 4 + k * 12) * (k ? 1 + 0.06 * safe : 1)}>
				<div style={{filter: k ? undefined : `brightness(${1 - 0.55 * burn}) grayscale(${0.6 * burn})`}}><Shop w={270} open={1} glow={k ? safe : 0} /></div>
			</At>
			<At x={x} y={420} s={pop(f, fps, 10 + k * 12)}><Chip size={40}>{label}</Chip></At>
		</>
	);
	return (
		<Stage w={760} h={460}>
			{store(165, 'our village', 0)}
			{store(590, 'another village', 1)}
			<At x={interpolate(kf(f, [[t(0.14), 0], [t(0.34), 1]]), [0, 1], [230, 520])} y={330 - Math.sin(kf(f, [[t(0.14), 0], [t(0.34), 1]]) * Math.PI) * 190} s={pop(f, fps, t(0.1))} z={8}><Sack w={100} label="🌱" size={40} /></At>
			{[0, 1, 2, 3].map((i) => <At key={i} x={62 + i * 70} y={(i % 2 ? 150 : 250) - 4 * Math.sin(f / 4 + i)} s={burn * (1 + 0.12 * Math.sin(f / 3 + i * 2))} z={9}><div style={{fontSize: 130}}>🔥</div></At>)}
			<Mark x={690} y={90} ok size={92} s={pop(f, fps, t(0.62))} />
		</Stage>
	);
};

/** Beats: 0 without and with versioning, 1 get the old one back, 2 the "removed" note. */
export const Versions: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	const NAME = '2026-12-22-maize.jpg';
	if (beat === 0) {
		const drop = kf(f, [[T(0.06), 0], [T(0.18), 1]]);
		const gone = kf(f, [[T(0.32), 0], [T(0.42), 1]]);
		const sw = kf(f, [[T(0.5), 0], [T(0.55), 1]]);
		const drop2 = kf(f, [[T(0.62), 0], [T(0.7), 1]]);
		const back = kf(f, [[T(0.7), 0], [T(0.82), 1]]);
		const right = appear(f, T(0.43));
		return (
			<Stage>
				<At x={400} y={34} s={pop(f, fps, T(0.22))} z={30}><Chip size={44} bg="#F8DEDA" color={colors.bad}>no versioning</Chip></At>
				<Bucket x={0} y={70} w={800} h={560} name="coop-photos">
					<At x={400} y={225 + gone * 120} o={1 - gone} s={1 - 0.3 * gone} r={gone * -14}><StoredObject kind="maize" w={300} text={PETER_KEY} /></At>
					<At x={400} y={245 - (1 - drop) * 440} o={drop > 0 ? 1 : 0} z={4}><StoredObject kind="yellow" w={300} text={PETER_KEY} /></At>
					<At x={150} y={150} s={pop(f, fps, 6) * (1 - appear(f, T(0.36)))}><Chip size={40}>old</Chip></At>
					<At x={640} y={150} s={pop(f, fps, T(0.14))}><Chip size={40} bg={BLUE} color="white">new</Chip></At>
					<At x={146} y={290} s={pop(f, fps, T(0.36))} z={6}><Chip size={34} bg="#F8DEDA" color={colors.bad}>old: gone</Chip></At>
					<Mark x={146} y={195} ok={false} size={92} s={pop(f, fps, T(0.38))} />
				</Bucket>
				<div style={{position: 'absolute', inset: 0, opacity: 0.2 + 0.8 * right}}>
					<At x={1300} y={34} z={30}>
						<div style={{display: 'flex', alignItems: 'center', gap: 20, background: 'white', border: `4px solid ${sw > 0.5 ? colors.good : '#C6CBD2'}`, borderRadius: 18, padding: '6px 26px', fontSize: 42, fontWeight: 800, whiteSpace: 'nowrap', transform: `scale(${1 + 0.12 * Math.sin(sw * Math.PI)})`}}>Create Bucket: Version <Switch on={sw} /></div>
					</At>
					<Bucket x={900} y={70} w={800} h={560} name="coop-photos-v" glow={sw * (1 - appear(f, T(0.62)))}>
						<At x={interpolate(back, [0, 1], [400, 205])} y={interpolate(back, [0, 1], [225, 180])} s={interpolate(back, [0, 1], [1, 0.8])} o={right}><StoredObject kind="maize" w={300} text={back > 0.3 ? undefined : PETER_KEY} /></At>
						<At x={400} y={(drop2 < 1 ? 225 : 225 + 45 * back) - (1 - drop2) * 440} o={drop2 > 0 ? 1 : 0} z={4}><StoredObject kind="yellow" w={300} text={PETER_KEY} /></At>
						<At x={655} y={190} s={pop(f, fps, T(0.7))}><Chip size={40} bg={BLUE} color="white">new</Chip></At>
						<At x={215} y={72} s={pop(f, fps, T(0.88))} z={7}><Chip size={40} bg="#E3F3EA" border={colors.good}>older version ✓</Chip></At>
					</Bucket>
				</div>
			</Stage>
		);
	}
	if (beat === 1) {
		const ov = pop(f, fps, T(0.34));
		const got = pop(f, fps, T(0.76));
		const line = (y: number, kind: Crop, id: string, cur: boolean) => (
			<div style={{position: 'absolute', left: 30, right: 30, top: y, height: 150, boxSizing: 'border-box', border: '3px solid #E1E4E8', borderRadius: 16, background: !cur && f > T(0.52) ? '#FCEFB8' : 'white', display: 'flex', alignItems: 'center', gap: 26, padding: '0 22px'}}>
				<PhotoFile w={130} kind={kind} />
				<div>
					<div style={{fontSize: 34, color: colors.muted, fontWeight: 700}}>VersionID</div>
					<div style={{fontFamily: mono, fontWeight: 700, fontSize: 38}}>{id}</div>
				</div>
				{cur ? <Chip size={34} bg="#E3F3EA" color={colors.good}>Current</Chip> : null}
				<div style={{marginLeft: 'auto'}}><CBtn size={36} ghost={cur} hot={!cur && f > T(0.5) ? 1 : 0}>Download</CBtn></div>
			</div>
		);
		return (
			<Stage>
				<Panel x={0} y={30} w={640} h={580} title="Object Details" s={1} close={false}>
					<div style={{position: 'absolute', left: 0, right: 0, top: 96, display: 'flex', justifyContent: 'center'}}><PhotoFile w={350} /></div>
					<div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: mono, fontWeight: 700, fontSize: 40, color: BLUE}}>{NAME}</div>
					<div style={{position: 'absolute', left: 0, right: 0, top: 468, display: 'flex', justifyContent: 'center'}}><CBtn size={44} hot={f < T(0.4) ? 1 : 0}>Versions</CBtn></div>
				</Panel>
				<Panel x={690} y={30} w={1010} h={450} title="Object Versions" s={ov}>
					<div style={{position: 'absolute', left: 600, top: 24, fontSize: 38, fontWeight: 800, color: BLUE}}>Versions: 2</div>
					{line(96, 'yellow', '7c1e…', true)}
					{line(264, 'maize', '4a90…', false)}
				</Panel>
				<At x={1110} y={545} s={got} z={30}>
					<div style={{display: 'flex', alignItems: 'center', gap: 26, background: '#E3F3EA', border: `5px solid ${colors.good}`, borderRadius: 22, padding: '10px 30px', fontSize: 50, fontWeight: 800, whiteSpace: 'nowrap'}}><PhotoFile kind="maize" w={140} /> The old photo is back ✓</div>
				</At>
				<Mouse f={f} o={1 - appear(f, T(0.86))} pts={[[0, 420, 300], [T(0.22), 330, 545], [T(0.36), 330, 545], [T(0.6), 1560, 370]]} clicks={[[T(0.27), 330, 545], [T(0.64), 1560, 370]]} />
			</Stage>
		);
	}
	const fall = pop(f, fps, T(0.4));
	const still = pop(f, fps, T(0.7));
	const push = kf(f, [[T(0.68), 0], [T(0.8), 1]]);
	return (
		<Stage>
			<Bucket x={150} y={20} w={1400} h={610} name="coop-photos-v" size={46}>
				<At x={interpolate(push, [0, 1], [610, 330])} y={interpolate(push, [0, 1], [215, 260])} o={1}><PhotoFile kind="maize" w={330} /></At>
				<At x={interpolate(push, [0, 1], [680, 1060])} y={260} z={3}><PhotoFile kind="yellow" w={330} /></At>
				<At x={700} y={475} z={4}><KeyTag text={PETER_KEY} size={44} /></At>
				<At x={700} y={260 - (1 - fall) * 460} o={Math.min(1, fall * 2)} r={-5 + (1 - fall) * 20} s={1 - 0.18 * push} z={8}>
					<div style={{width: 430, height: 270, boxSizing: 'border-box', background: '#FFFBEF', border: `7px solid ${colors.bad}`, borderRadius: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 0 rgba(0,0,0,0.14)'}}>
						<div style={{fontSize: 46, fontWeight: 700, color: colors.muted}}>📝 note</div>
						<div style={{fontSize: 86, fontWeight: 900, color: colors.bad, lineHeight: 1.1}}>removed</div>
					</div>
				</At>
				<At x={330} y={98} s={still} z={9}><Chip size={42} bg="#E3F3EA" border={colors.good}>still there ✓</Chip></At>
				<At x={1060} y={98} s={still} z={9}><Chip size={42} bg="#E3F3EA" border={colors.good}>still there ✓</Chip></At>
			</Bucket>
			<At x={1590} y={90} s={pop(f, fps, T(0.18)) * (1 - appear(f, T(0.62)))} z={20}><div style={{background: colors.bad, color: 'white', borderRadius: 16, fontSize: 48, fontWeight: 800, padding: '8px 26px', border: `4px solid ${topic.soft}`}}>🗑️ Delete</div></At>
		</Stage>
	);
};

export const StoreBox: React.FC<{title: string; w?: number; n?: number; gone?: number; got?: (i: number) => number; border?: string}> = ({title, w = 430, n = 3, gone = 0, got, border = '#A63D57'}) => (
	<div style={{width: w, height: w * 0.5, boxSizing: 'border-box', background: 'white', border: `5px solid ${border}`, borderRadius: 22, position: 'relative'}}>
		<div style={{position: 'absolute', left: 0, right: 0, top: 6, textAlign: 'center', fontSize: 38, fontWeight: 800, whiteSpace: 'nowrap'}}>{title}</div>
		{Array.from({length: n}).map((_, i) => (
			<At key={i} x={w * (0.19 + i * 0.31)} y={w * 0.32 + gone * 60} s={(got?.(i) ?? 1) * (1 - gone)} r={gone * 40 * (i - 1)}><PhotoFile kind={KINDS[i % 3]} w={w * 0.27} /></At>
		))}
		{gone > 0.95 ? <At x={w / 2} y={w * 0.32}><div style={{fontSize: 48, fontWeight: 800, color: colors.bad}}>empty</div></At> : null}
	</div>
);

/** The laptop breaks, so rclone copies the bucket to a USB stick and checks it. */
export const Backup: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = beatClock(beats, 0);
	const crack = kf(f, [[T(0.1), 0], [T(0.15), 1]]) * (1 - appear(f, T(0.2)));
	const usb = pop(f, fps, T(0.36));
	const all: TermItem[] = [
		{p: 'PS> ', cmd: 'rclone copy coop:coop-photos E:\\backup\\coop-photos', at: T(0.24), cpf: (T(0.4) - T(0.24)) / 52, enterAt: T(0.42)},
		{p: 'PS> ', cmd: 'rclone check coop:coop-photos E:\\backup\\coop-photos', at: T(0.62), cpf: (T(0.7) - T(0.62)) / 53, enterAt: T(0.71), out: [{t: <span style={{background: '#FCE9A8', color: '#1E2420', padding: '0 8px'}}>0 differences found</span>}]},
		{p: 'PS> ', cmd: '', at: Infinity},
	];
	const items = f < T(0.59) ? all.slice(0, 1) : all; // the prompt returns when the copy is done
	const fly = (i: number) => kf(f, [[T(0.43) + i * 12, 0], [T(0.53) + i * 12, 1]]);
	const same = pop(f, fps, T(0.735));
	const shake = crack > 0 ? Math.sin(f * 2) * 7 * crack : 0;
	return (
		<Stage>
			<At x={330 + shake} y={165} s={pop(f, fps, 2)} r={crack * -5}>
				<Laptop w={500} h={320} bg="#F6DCE2">
					<div style={{textAlign: 'center', fontFamily: mono, fontWeight: 700, fontSize: 40, marginTop: 12}}>coop-photos</div>
					{KINDS.map((k, i) => <At key={k} x={68 + i * 124} y={150}><PhotoFile kind={k} w={112} /></At>)}
					{crack > 0.02 ? (
						<svg width="100%" height="100%" viewBox="0 0 400 270" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0, background: `rgba(31,36,32,${0.6 * crack})`}}>
							<path d="M200 130 L90 10 M200 130 L330 0 M200 130 L400 180 M200 130 L240 270 M200 130 L60 240 M200 130 L0 110 M150 76 L262 72 L300 156 L216 208 L122 190 Z" fill="none" stroke="white" strokeWidth={6} opacity={crack} />
						</svg>
					) : null}
				</Laptop>
			</At>
			{crack > 0.3 ? <Mark x={560} y={60} ok={false} size={110} s={crack} /> : null}
			<At x={1140} y={150} s={pop(f, fps, T(0.1)) * (1 - appear(f, T(0.21), 8))}><Chip size={50} bg="#F8DEDA" color={colors.bad}>laptop breaks = all versions lost</Chip></At>
			<At x={1320} y={150} s={usb}>
				<UsbStick w={660}>
					<div style={{position: 'relative', width: 420, height: 200}}>
						<div style={{textAlign: 'center', fontSize: 42, fontWeight: 800, color: 'white', whiteSpace: 'nowrap'}}>USB stick: backup</div>
						{KINDS.map((k, i) => <div key={k} style={{position: 'absolute', left: 6 + i * 140, top: 70, width: 128, height: 104, borderRadius: 12, border: '4px dashed rgba(255,255,255,0.6)', boxSizing: 'border-box'}} />)}
						{KINDS.map((k, i) => (fly(i) >= 1 ? <At key={k} x={70 + i * 140} y={122}><PhotoFile kind={k} w={124} /></At> : null))}
					</div>
				</UsbStick>
			</At>
			<FlowArrow a={[600, 150]} b={[960, 150]} p={kf(f, [[T(0.42), 0], [T(0.5), 1]])} />
			{KINDS.map((k, i) => {
				const p = fly(i);
				return p > 0 && p < 1 ? <At key={k} x={interpolate(p, [0, 1], [195 + i * 124, 1110 + i * 140])} y={170 - Math.sin(p * Math.PI) * 120} z={25}><PhotoFile kind={k} w={118} /></At> : null;
			})}
			<Mark x={780} y={150} ok size={130} s={same} />
			<At x={780} y={256} s={same} z={26}><Chip size={36} border={colors.good} color={colors.good}>checked: the same</Chip></At>
			<Term y={345} w={1700} h={290} items={items} f={f} fs={41} lines={4}>
				<At x={1500} y={27}><div style={{color: '#E2B93B', fontFamily: mono, fontSize: 34, whiteSpace: 'nowrap'}}>Windows PowerShell</div></At>
				<At x={1240} y={226} s={pop(f, fps, T(0.82))}><Chip size={46} bg="#FCE9A8">not checked = only a hope</Chip></At>
			</Term>
		</Stage>
	);
};

/** 3 copies, 2 kinds of storage, 1 in another place. */
export const ThreeTwoOne: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, 0);
	const col = (i: number, n: number, atNum: number, at: number, words: string, pic: React.ReactNode) => (
		<At x={280 + i * 570} y={320} s={pop(f, fps, T(atNum))}>
			<div style={{position: 'relative', width: 540, height: 610, boxSizing: 'border-box', background: 'white', borderRadius: 34, border: `6px solid ${f > T(at) ? topic.accent : colors.line}`}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 6, textAlign: 'center', fontSize: 230, lineHeight: 1.1, fontWeight: 900, color: BLUE}}>{n}</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 262, height: 220, transform: `scale(${pop(f, fps, T(at))})`}}>{pic}</div>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 30, textAlign: 'center', fontSize: 54, fontWeight: 800, whiteSpace: 'nowrap', opacity: appear(f, T(at))}}>{words}</div>
			</div>
		</At>
	);
	return (
		<Stage>
			{col(0, 3, 0.05, 0.25, 'copies', <>{[0, 1, 2].map((i) => <At key={i} x={104 + i * 160} y={110} s={pop(f, fps, T(0.25) + i * 6)}><PhotoFile w={150} /></At>)}</>)}
			{col(1, 2, 0.12, 0.42, 'kinds of storage', <>
				<At x={150} y={110} s={pop(f, fps, T(0.44))}><Laptop w={240} h={170} bg="#DCE8F6"><At x={86} y={62}><PhotoFile w={92} /></At></Laptop></At>
				<At x={400} y={110} s={pop(f, fps, T(0.54))}><UsbStick w={225} /></At>
			</>)}
			{col(2, 1, 0.18, 0.72, 'in another place', <>
				<At x={120} y={125} o={0.45}><Shop w={150} /></At>
				<FlowArrow a={[200, 120]} b={[300, 120]} bend={24} p={kf(f, [[T(0.76), 0], [T(0.86), 1]])} />
				<At x={400} y={105} s={pop(f, fps, T(0.82))}><Shop w={200} open={1} glow={1} /></At>
			</>)}
		</Stage>
	);
};

/** One command with its two stores. empty / wiped / moved: 0..1. */
export const CopySyncRow: React.FC<{y: number; word: 'copy' | 'sync'; empty: number; wiped: number; s?: number; mark: number; tone: string}> = ({y, word, empty, wiped, s = 1, mark, tone}) => (
	<At x={850} y={y} s={s}>
		<div style={{position: 'relative', width: 1700, height: 296, boxSizing: 'border-box', background: 'white', border: `6px solid ${tone}`, borderRadius: 30}}>
			<div style={{position: 'absolute', left: 36, top: 92, background: '#1E2420', borderRadius: 16, padding: '12px 26px', fontFamily: mono, fontSize: 56, fontWeight: 700, color: '#E8EDE9', whiteSpace: 'nowrap'}}>rclone <span style={{color: '#FCE9A8'}}>{word}</span></div>
			<At x={690} y={142}><StoreBox title="first store" gone={empty} w={450} border="#C6CBD2" /></At>
			<div style={{position: 'absolute', left: 935, top: 92, fontSize: 90, fontWeight: 900, lineHeight: 1.1, color: tone}}>→</div>
			<At x={1275} y={142}><StoreBox title="backup" gone={wiped} w={450} border={wiped > 0.9 ? colors.bad : '#A63D57'} /></At>
			<Mark x={1600} y={142} ok={word === 'copy'} size={110} s={mark} />
		</div>
	</At>
);

/** copy keeps the backup; sync can empty it. */
export const CopySync: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = beatClock(beats, 0);
	const empty = kf(f, [[T(0.62), 0], [T(0.72), 1]]);
	const wiped = kf(f, [[T(0.82), 0], [T(0.92), 1]]);
	const warn = pop(f, fps, T(0.32)) * (1 - appear(f, T(0.56), 8));
	return (
		<Stage>
			<CopySyncRow y={152} word="copy" empty={empty} wiped={0} s={pop(f, fps, 2)} mark={pop(f, fps, T(0.06))} tone={colors.good} />
			<CopySyncRow y={484} word="sync" empty={empty} wiped={wiped} s={pop(f, fps, T(0.14))} mark={pop(f, fps, T(0.88))} tone={f > T(0.3) ? colors.bad : '#C6CBD2'} />
			<At x={1275} y={484} s={warn} z={20}><Chip size={40} bg={colors.bad} color="white">⚠️ can delete files here</Chip></At>
			<At x={225} y={582} s={pop(f, fps, T(0.88))} z={20}><Chip size={42} bg="#F8DEDA" color={colors.bad}>backup lost</Chip></At>
			<At x={225} y={250} s={pop(f, fps, T(0.78))} z={20}><Chip size={42} bg="#E3F3EA" color={colors.good}>backup safe</Chip></At>
		</Stage>
	);
};

/** Quiz picture: what each command does to the backup when the store is empty. */
export const CopySyncQuiz: Visual = ({beatFrame: f, beats, share = 0.55}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(beats[0].dur, share as number);
	const side = (x: number, sync: boolean) => (
		<React.Fragment key={x}>
			<At x={x - 215} y={118} s={pop(f, fps, 14)}><StoreBox title="first store" w={360} gone={1} border="#C6CBD2" /></At>
			<FlowArrow a={[x - 25, 118]} b={[x + 45, 118]} p={appear(f, 26)} />
			<At x={x + 235} y={118} s={pop(f, fps, 20)}><StoreBox title="backup" w={360} gone={sync ? kf(f, [[r + 60, 0], [r + 85, 1]]) : 0} border={f > r + 20 ? (sync ? colors.bad : colors.good) : '#A63D57'} /></At>
		</React.Fragment>
	);
	return (
		<Stage h={240}>
			{side(418, false)}
			{side(1281, true)}
		</Stage>
	);
};

/** Beats: 0 keys that never clash, 1 no names, ask first, delete on request. */
export const SafeKeys: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	if (beat === 0) {
		const TINT = {m: '#DCEFE3', d: '#DCE8F6', c: '#FCE9A8', n: topic.accent};
		const on = (at: number, bg: string) => (f > T(at) ? bg : 'transparent');
		const key = (extra: boolean) => (
			<div style={{background: '#FFFDF5', border: `6px solid ${colors.good}`, borderRadius: '50px 18px 18px 50px', padding: '10px 26px 10px 40px', fontFamily: mono, fontWeight: 700, fontSize: 58, lineHeight: 1.25, whiteSpace: 'pre'}}>
				farmers/<span style={{background: on(0.26, TINT.m)}}>M004</span>/<span style={{background: on(0.43, TINT.d)}}>2026-12-22</span>-<span style={{background: on(0.56, TINT.c)}}>maize</span>
				{extra ? <span style={{display: 'inline-block', background: TINT.n, color: 'white', borderRadius: 8, transform: `scale(${pop(f, fps, T(0.7))})`}}>-2</span> : null}.jpg
			</div>
		);
		return (
			<Stage>
				<At x={165} y={170} s={pop(f, fps, 2)}><PhotoFile w={280} /></At>
				<At x={960} y={170} s={pop(f, fps, 6)}>{key(false)}</At>
				<At x={690} y={302} s={pop(f, fps, T(0.26))}><Chip size={44} bg={TINT.m}>member</Chip></At>
				<At x={960} y={302} s={pop(f, fps, T(0.43))}><Chip size={44} bg={TINT.d}>date</Chip></At>
				<At x={1240} y={302} s={pop(f, fps, T(0.56))}><Chip size={44} bg={TINT.c}>crop</Chip></At>
				<At x={165} y={475} s={pop(f, fps, T(0.66))}><PhotoFile w={280} kind="maize" /></At>
				<At x={950} y={455} s={pop(f, fps, T(0.66))}>{key(true)}</At>
				<At x={1000} y={582} s={pop(f, fps, T(0.78))}><Chip size={44} bg={topic.soft} color={topic.accent}>second photo, same day → <span style={{fontFamily: mono}}>-2</span></Chip></At>
				<Mark x={1600} y={170} ok size={100} s={pop(f, fps, T(0.62))} />
				<Mark x={1632} y={455} ok size={100} s={pop(f, fps, T(0.86))} />
			</Stage>
		);
	}
	const strike = kf(f, [[T(0.24), 0], [T(0.36), 1]]);
	const ask = pop(f, fps, T(0.42));
	const del = pop(f, fps, T(0.77));
	const gone = kf(f, [[T(0.86), 0], [T(0.98), 1]]);
	const card = (x: number, s: number, words: string, pic: React.ReactNode) => (
		<At x={x} y={425} s={s}>
			<div style={{position: 'relative', width: 820, height: 410, boxSizing: 'border-box', background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 30}}>
				{pic}
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontSize: 52, fontWeight: 800}}>{words}</div>
			</div>
		</At>
	);
	return (
		<Stage>
			<At x={790} y={95} s={pop(f, fps, 2)}>
				<div style={{position: 'relative', background: '#FDF1EF', border: `6px solid ${colors.bad}`, borderRadius: '50px 18px 18px 50px', padding: '10px 30px 10px 44px', fontFamily: mono, fontWeight: 700, fontSize: 66, whiteSpace: 'pre'}}>
					farmers/<span style={{background: '#F3B3AB'}}>peter-phiri</span>-<span style={{background: f > T(0.16) ? '#F3B3AB' : undefined}}>0999000000</span>.jpg
					<div style={{position: 'absolute', left: 30, top: '50%', height: 9, borderRadius: 5, width: `${strike * 94}%`, background: colors.bad}} />
				</div>
			</At>
			<Mark x={1610} y={95} ok={false} size={120} s={pop(f, fps, T(0.3))} />
			{card(415, ask, 'Ask first', <>
				<At x={150} y={190}><div style={{fontSize: 170}}>🧑🏾</div></At>
				<At x={290} y={215}><div style={{fontSize: 90}}>📷</div></At>
				<At x={385} y={66} s={pop(f, fps, T(0.48))}><Chip size={42} bg={topic.soft}>May I?</Chip></At>
				<At x={620} y={190}><div style={{fontSize: 170}}>👩🏿</div></At>
				<At x={520} y={270} s={pop(f, fps, T(0.62))} z={5}><Chip size={44} bg={colors.good} color="white">Yes ✓</Chip></At>
			</>)}
			{card(1285, del, 'Delete when they ask', <>
				<At x={180} y={190}><div style={{fontSize: 170}}>👩🏿</div></At>
				<At x={330} y={62} s={pop(f, fps, T(0.8))}><Chip size={40} bg={topic.soft}>Please delete it</Chip></At>
				<At x={interpolate(gone, [0, 1], [430, 650])} y={200 - Math.sin(gone * Math.PI) * 60} s={1 - gone * 0.85} o={1 - gone * 0.9}><PhotoFile w={190} /></At>
				<At x={660} y={200}><div style={{fontSize: 150}}>🗑️</div></At>
			</>)}
		</Stage>
	);
};

/** Try picture: photos on the phone, and an empty second place. */
export const SecondCopy: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = (p: number) => 15 + p * Math.max(60, beats[0].dur - 50 - 12 * 30);
	const lost = appear(f, t(0.55)) * (1 - appear(f, t(0.8)));
	return (
		<Stage w={1000} h={300}>
			<At x={130} y={150} s={pop(f, fps, 8)} o={1 - 0.75 * lost} r={lost * -14}>
				<Phone w={170} h={290}>
					<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: 8, background: '#EFE9DC', height: '100%', boxSizing: 'border-box', alignContent: 'start'}}>
						{(['yellow', 'beans', 'tomatoes', 'maize', 'cassava', 'beans'] as Crop[]).map((k, i) => <div key={i} style={{transform: `scale(${pop(f, fps, t(0.1) + i * 4)})`}}><PhotoFile w={66} kind={k} /></div>)}
					</div>
				</Phone>
			</At>
			<At x={130} y={150} s={lost} z={9}><div style={{fontSize: 150, fontWeight: 900, color: colors.bad, lineHeight: 1}}>✗</div></At>
			<FlowArrow a={[260, 150]} b={[480, 150]} p={kf(f, [[t(0.3), 0], [t(0.4), 1]])} />
			<At x={740} y={150} s={pop(f, fps, t(0.34))}>
				<div style={{width: 460, height: 270, boxSizing: 'border-box', border: `7px dashed ${topic.accent}`, borderRadius: 30, background: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
					<div style={{fontSize: 150, lineHeight: 1, fontWeight: 900, color: topic.accent, transform: `scale(${1 + 0.07 * Math.sin(f / 8)})`}}>?</div>
					<div style={{fontSize: 44, fontWeight: 800}}>second place</div>
				</div>
			</At>
		</Stage>
	);
};

export const visuals = {TwoVillages, Versions, Backup, ThreeTwoOne, CopySync, CopySyncQuiz, SafeKeys, SecondCopy};
