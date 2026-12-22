import React from 'react';
import {colors, mono} from '../../theme';
import type {Visual} from '../registry';
import {DARK, Emo, G, GOLD, Pill, Stage, Txt, along, popAt} from './7-01';
import type {Pt} from './7-01';
import {Abs, Arrow, BLUE, cueClock, ease, hookCue, lerp} from './6-01';
import {DnsBook, quizReveal} from './7-05';
import {CropPhoto, KeyTag} from './5-01';
import {EnterKey, Term, YELLOW} from './2-08';
import type {TermItem} from './2-08';
import {CHROME, HtmlPage, SiteBrowser} from './8-03';
import type {PageOpts} from './8-03';
import {BOX, Bin, Bubble, ImageCard, SteelBox, Verdict, binDrop, binLid} from './9-01';
import {Ledger, Rope, Slip, Tin, idle, ty} from './9-05';
import {EnvEnvelope, FileIcon} from './9-06';
import lessonJson from '../../lessons/9-07.json';

/* ==================================================================== */
/* 9-07 Compose. Exports:                                                */
/*  <Market x f boxes tins rows/>  ComposeStack: web, db, storage in one  */
/*     network frame (620 x 620), db and storage tied to their tins.      */
/*     boxes / tins = 0..1 per item (0 = not there yet)                   */
/*  <MiniPhoto x y w/>  the maize photo, centred, for use in SVG          */
/* ==================================================================== */

const SVC = [
	{name: 'web', color: BOX.orange, icon: '🧺', what: 'Flask app: the stall', door: 'door 5000', topic: '08'},
	{name: 'db', color: BOX.blue, icon: '📒', what: 'PostgreSQL: the order book', door: '5432, inside only', topic: '04'},
	{name: 'storage', color: BOX.green, icon: '🖼️', what: 'RustFS: the photo store', door: 'doors 9000 and 9001', topic: '05'},
];

export const MiniPhoto: React.FC<{x: number; y: number; w?: number; s?: number; o?: number}> = ({x, y, w = 130, s, o}) => (
	<G x={x} y={y} s={s} o={o}>
		<rect x={-w / 2 - 6} y={-w * 0.36 - 6} width={w + 12} height={w * 0.72 + 12} rx={5} fill="white" stroke={DARK} strokeWidth={3} />
		<foreignObject x={-w / 2} y={-w * 0.36} width={w} height={w * 0.72}><CropPhoto kind="maize" w={w} h={w * 0.72} /></foreignObject>
	</G>
);

const ROWY = [100, 298, 500];
export const Market: React.FC<{x: number; f: number; boxes: number[]; tins: number[]; frame?: number; rows?: number; tinPos?: ({x: number; y: number; s: number; r: number; o: number} | null)[]; glowT?: number; light?: boolean[]}> = ({x, f, boxes, tins, frame = 1, rows = 0, tinPos = [], glowT = 0, light = [true, true, true]}) => (
	<>
		<g opacity={frame}>
			<rect x={x + 4} y={8} width={612} height={610} rx={28} fill="#EAF3F6" stroke="#0F6E8C" strokeWidth={6} strokeDasharray="18 14" />
			<text x={x + 590} y={50} textAnchor="end" dominantBaseline="central" fontSize={38} fontWeight={800} fill="#0F6E8C">network</text>
		</g>
		{[1, 2].map((i) => (boxes[i] > 0.6 && tins[i - 1] > 0.6 ? <Rope key={i} x1={x + 252} y1={ROWY[i] + 30} x2={x + 342} y2={ROWY[i] + 30} sag={16} /> : null))}
		{SVC.map((v, i) => <SteelBox key={v.name} x={x + 134} y={ROWY[i] + 12} w={226} h={140} s={boxes[i]} light={light[i] ? 'run' : 'stop'} f={f + i * 7} color={v.color} name={v.name} size={44} />)}
		{['dbdata', 'photodata'].map((n, i) => {
			const p = tinPos[i] ?? {x: x + 470, y: ROWY[i + 1] + 6, s: 1, r: 0, o: 1};
			return (
				<Tin key={n} x={p.x} y={p.y} s={0.78 * tins[i] * p.s} r={p.r} o={p.o} name={n} size={46} glow={glowT}>
					{rows > 0 ? (i ? <MiniPhoto x={0} y={40} w={124} s={rows} /> : <><Slip x={0} y={12} w={272} text="Amina · 50 kg" size={38} s={rows} /><Slip x={0} y={65} w={272} text="Juma · 20 kg" size={38} s={rows} /></>) : null}
				</Tin>
			);
		})}
	</>
);

/* ---------------- hook ---------------- */

const MarketDay: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const t = [cue('One runs'), cue('One keeps the order'), cue('One keeps the store')];
	const all = cue('All three');
	const reach = cue('and each must');
	const who = [['🧑🏾‍🌾', '🧺', 'stall'], ['👩🏿‍💼', '📒', 'order book'], ['👨🏾‍🔧', '🖼️', 'photos']];
	const link = ease(f, reach, reach + 24);
	return (
		<Stage w={760} h={460}>
			<path d="M30 20 Q380 84 730 20" fill="none" stroke={DARK} strokeWidth={5} />
			{Array.from({length: 11}).map((_, i) => {
				const x = 62 + i * 63;
				const y = 24 + 34 * (1 - ((x - 380) / 350) ** 2);
				return <path key={i} d={`M${x - 20} ${y} h40 l-20 36 Z`} fill={[BOX.orange, GOLD, BOX.green, BOX.teal][i % 4]} transform={`rotate(${Math.sin(f / 9 + i) * 5} ${x} ${y})`} />;
			})}
			<Pill x={380} y={128} size={48} s={popAt(f, 4)}>Market day</Pill>
			<path d="M20 440 H740" stroke="#D8C49C" strokeWidth={12} strokeLinecap="round" />
			{who.map(([p, e, w], i) => {
				const a = ease(f, t[i] - 16, t[i] + 10);
				const x = 130 + i * 250;
				const hop = a < 1 ? Math.abs(Math.sin(f / 4)) * 9 : f > all && f < all + 24 ? Math.sin(((f - all) / 24) * Math.PI) * 20 : 0;
				return (
					<g key={w} opacity={Math.min(1, a * 3)}>
						<Emo x={lerp(-90, x - 26, a)} y={280 - hop} size={140}>{p}</Emo>
						<Emo x={x + 64} y={318} size={74} s={popAt(f, t[i] + 12)}>{e}</Emo>
						<Txt x={x} y={398} size={40} o={ease(f, t[i] + 8, t[i] + 16)}>{w}</Txt>
					</g>
				);
			})}
			{[0, 1].map((i) => <path key={i} d={`M${130 + i * 250} 196 Q${255 + i * 250} 150 ${130 + 250 * (i + 1)} 196`} fill="none" stroke={GOLD} strokeWidth={9} strokeDasharray="4 17" strokeDashoffset={-f} strokeLinecap="round" opacity={link} />)}
		</Stage>
	);
};

/* ---------------- the plan ---------------- */

const PlanSheet: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-07/PlanSheet', 0, beats);
	const one = cue('one plan');
	const all = cue('for all the boxes');
	const file = cue('compose dot');
	const cmd = cue('Then one command');
	const go = cue('starts the whole');
	const roll = ease(f, 8, one + 10);
	const H = lerp(40, 560, roll);
	const items = [ty('docker compose up', cmd, go - 4)];
	const line = (t: string, y: number, a: number, c: string = colors.ink, ind = 0) => <text x={70 + ind} y={y} dominantBaseline="central" fontFamily={mono} fontSize={56} fontWeight={800} fill={c} opacity={ease(f, a, a + 10)}>{t}</text>;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Stage h={640}>
				<rect x={30} y={30} width={660} height={H} fill="#FFFDF5" stroke="#8C5E33" strokeWidth={6} />
				<rect x={10} y={12} width={700} height={38} rx={19} fill="#A5673B" stroke="#7C4A26" strokeWidth={5} />
				<rect x={10} y={12 + H} width={700} height={38} rx={19} fill="#A5673B" stroke="#7C4A26" strokeWidth={5} />
				{roll > 0.9 ? (
					<>
						<Pill x={360} y={112} size={50} s={popAt(f, file)}>📄 compose.yaml</Pill>
						{line('services:', 200, one + 18, colors.muted)}
						{SVC.map((v, i) => (
							<g key={v.name}>
								{line(v.name + ':', 292 + i * 100, all + i * 8, v.color, 66)}
								<Emo x={600} y={290 + i * 100} size={72} s={popAt(f, all + i * 8)}>{v.icon}</Emo>
							</g>
						))}
					</>
				) : null}
				{SVC.map((v, i) => <SteelBox key={v.name} x={950 + i * 285} y={450} w={250} h={170} s={popAt(f, go + i * 7)} light="run" f={f + i * 6} color={v.color} name={v.name} size={48} />)}
				<Txt x={1235} y={300} size={90} o={ease(f, go - 6, go)}>↓</Txt>
			</Stage>
			<Abs x={790} y={70} o={ease(f, cmd - 8, cmd)}><Term w={890} h={160} items={items} f={f} fs={64} lines={1} /></Abs>
			<EnterKey items={items} f={f} x={1500} y={236} size={86} />
		</div>
	);
};

/* ---------------- three boxes and the phonebook ---------------- */

const P0: Pt[] = [[290, 240], [850, 240], [1410, 240]];
const P1: Pt[] = [[260, 130], [1400, 98], [1400, 456]];
const ThreeBoxes: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-07/ThreeBoxes', beat, beats);
	const at = (b: number, p: string) => (beat === b ? cue(p) : beat > b ? -999 : 1e9);
	const m = beat < 3 ? 0 : beat === 3 ? ease(f, 0, 22) : 1;
	const born = [at(0, 'Web is'), at(1, 'D B is'), at(2, 'Storage is')];
	const doorAt = [at(0, 'on door'), at(1, 'the order book'), at(2, 'on door')];
	const con = at(2, 'with its console');
	const need = at(3, 'It does not need');
	const asks = at(3, 'It just asks');
	const book = at(4, 'their own phonebook');
	const q1 = at(4, 'Ask for D B');
	const g1 = at(4, 'get the database');
	const q2 = at(4, 'Ask for storage');
	const g2 = at(4, 'get Rust');
	const how = at(3, 'How does');
	const second = f > q2 - 4 && beat === 4;
	const strike = ease(f, need, need + 12);
	const w: Pt = [440, 130];
	const nodes = P0.map((p, i) => [lerp(p[0], P1[i][0], m), lerp(p[1], P1[i][1], m)] as Pt);
	const d1 = beat === 4 ? ease(f, g1 + 10, g1 + 40) : 0;
	const d2 = beat === 4 ? ease(f, g2 + 10, g2 + 40) : 0;
	const [x1, y1] = along([w, [1212, 98]], d1);
	const [x2, y2] = along([w, [1212, 456]], d2);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Stage h={640}>
				{beat < 3 ? SVC.map((v, i) => (f < born[i] ? <rect key={v.name} x={P0[i][0] - 180} y={P0[i][1] - 90} width={360} height={180} rx={12} fill="none" stroke="#CFC7B4" strokeWidth={5} strokeDasharray="16 14" /> : null)) : null}
				{SVC.map((v, i) => (
					<G key={v.name} x={nodes[i][0]} y={nodes[i][1]} s={popAt(f, born[i])}>
						<SteelBox x={0} y={0} w={360} h={180} light="run" f={f + i * 7} color={v.color} name={v.name} size={58} glow={beat === 4 ? (i === 1 ? ease(f, g1 + 34, g1 + 42) * (1 - ease(f, q2 - 6, q2)) : i === 2 ? ease(f, g2 + 34, g2 + 42) : 0) : 0} />
						<Pill x={-120} y={-92} size={34} o={1 - m} bg="white" ink={v.color} border={v.color}>{'topic ' + v.topic}</Pill>
						<Emo x={0} y={-150} size={92} o={1 - m}>{v.icon}</Emo>
						<Txt x={0} y={126} size={i === 0 && m > 0.5 ? 38 : 38}>{v.what}</Txt>
						<Pill x={0} y={182} size={36} s={i === 2 && f < con ? 0 : popAt(f, doorAt[i])} bg={i === 1 ? '#5B6771' : BLUE}>{i === 1 ? '🔒 ' : '🚪 '}{v.door}</Pill>
						{i === 2 && f < con ? <Pill x={0} y={182} size={36} s={popAt(f, doorAt[2])} bg={BLUE}>🚪 door 9000</Pill> : null}
					</G>
				))}
				{beat < 3 && f > (beat === 2 ? con : 1e9) ? <Txt x={1410} y={492} size={36} o={ease(f, con + 8, con + 18)} color={colors.muted}>9000 programs · 9001 people</Txt> : null}
				{beat === 3 ? (
					<>
						<Bubble x={760} y={150} w={440} h={96} size={50} s={popAt(f, how + 16) * (1 - ease(f, asks - 8, asks))} tail={[-300, 84]} text={f > need - 8 ? '172.18.0.2 ?' : 'Where is it?'} />
						{strike > 0 && f < asks - 8 ? <path d={`M590 150 H${590 + 340 * strike}`} stroke={colors.bad} strokeWidth={12} strokeLinecap="round" /> : null}
						<Bubble x={760} y={150} w={440} h={110} size={62} s={popAt(f, asks)} tail={[-300, 84]} text="“db, please!”" color={BLUE} />
					</>
				) : null}
			</Stage>
			{beat === 4 ? (
				<>
					<Arrow x1={w[0] + 10} y1={115} x2={1204} y2={98} p={ease(f, g1, g1 + 18)} color={BLUE} w={13} />
					<Arrow x1={w[0] + 10} y1={150} x2={1204} y2={446} p={ease(f, g2, g2 + 18)} color={BOX.green} w={13} />
					<Stage h={640}>
						<Pill x={820} y={52} size={46} s={popAt(f, g1 + 6)} bg={BLUE} code>db:5432</Pill>
						<Pill x={960} y={490} size={46} s={popAt(f, g2 + 6)} bg={BOX.green} code>storage:9000</Pill>
						{d1 > 0 && d1 < 1 ? <circle cx={x1} cy={y1} r={24} fill={GOLD} stroke={DARK} strokeWidth={6} /> : null}
						{d2 > 0 && d2 < 1 ? <circle cx={x2} cy={y2} r={24} fill={GOLD} stroke={DARK} strokeWidth={6} /> : null}
					</Stage>
					<DnsBook x={20} y={374} w={730} h={264} open={ease(f, book - 6, book + 20)} rows={[['db', '172.18.0.2'], ['storage', '172.18.0.3']]} litRow={second ? 1 : 0} lit={second ? ease(f, q2, q2 + 6) : ease(f, q1, q1 + 6)} size={42} f={f} />
				</>
			) : null}
		</div>
	);
};

/* ---------------- passwords and the gate ---------------- */

const SafePlan: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-07/SafePlan', beat, beats);
	if (beat === 0) {
		const code = cue('not in the code');
		const img = cue('and not in the image');
		const env = cue('They are in');
		const op = cue('Compose opens');
		const fill = cue('and fills');
		const o = ease(f, op, op + 16);
		const show = ease(f, env - 6, env + 8);
		const Row: React.FC<{t: string; v?: string; i: number}> = ({t, v, i}) => {
			const p = ease(f, fill + i * 12, fill + 18 + i * 12);
			return <div style={{whiteSpace: 'pre', height: 57}}>{t}{v ? <span style={{background: p > 0.9 ? '#BFEBCB' : YELLOW, borderRadius: 8, fontWeight: 800}}>{p > 0.9 ? '••••••••' : '${' + v + '}'}</span> : null}</div>;
		};
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<div style={{position: 'absolute', left: 0, top: 0, width: 1060, height: 600, background: '#FFFDF5', border: '6px solid #8C5E33', borderRadius: 18, boxSizing: 'border-box', overflow: 'hidden'}}>
					<div style={{background: '#A5673B', color: 'white', fontSize: 42, fontWeight: 800, padding: '4px 24px'}}>📄 compose.yaml (parts)</div>
					<div style={{fontFamily: mono, fontSize: 38, padding: '12px 24px', color: colors.ink}}>
						<Row i={0} t="  db:" />
						<Row i={0} t="    image: postgres:16-alpine" />
						<Row i={0} t="    environment:" />
						<Row i={0} t="      POSTGRES_PASSWORD: " v="POSTGRES_PASSWORD" />
						<div style={{height: 14}} />
						<Row i={1} t="  storage:" />
						<Row i={1} t="    image: rustfs/rustfs:1.1.0" />
						<Row i={1} t="    environment:" />
						<Row i={1} t="      RUSTFS_SECRET_KEY: " v="RUSTFS_SECRET_KEY" />
					</div>
				</div>
				<Stage h={640}>
					<g opacity={1 - show}>
						<FileIcon x={1240} y={190} name="app.py" icon="🐍" s={popAt(f, 6) * 1.2} />
						<ImageCard x={1530} y={190} w={270} h={180} name="coop-app" s={popAt(f, 10)} />
						<Verdict x={1310} y={100} ok={false} s={popAt(f, code)} r={46} />
						<Verdict x={1650} y={100} ok={false} s={popAt(f, img)} r={46} />
						<Txt x={1390} y={440} size={50} color={colors.bad} o={ease(f, img + 6, img + 16)}>no passwords in here</Txt>
					</g>
					<EnvEnvelope x={1400} y={330} s={1.35 * popAt(f, env)} open={o} glow={ease(f, op, op + 8) * (1 - ease(f, fill + 40, fill + 50))} />
					<Pill x={1400} y={540} size={46} s={popAt(f, env + 34)} bg="#5B6771">💻 stays on our laptop</Pill>
					{[0, 1].map((i) => {
						const p = ease(f, fill - 12 + i * 12, fill + 16 + i * 12);
						return p > 0 && p < 1 ? <Pill key={i} x={lerp(1400, 780, p)} y={lerp(180, i ? 545 : 268, p) - Math.sin(p * Math.PI) * 60} size={42} bg={GOLD} ink={colors.ink}>🔑 ••••••••</Pill> : null;
					})}
				</Stage>
			</div>
		);
	}
	const no = cue('no door at');
	const only = cue('only web');
	const y = [105, 320, 535];
	const go = ease(f, no - 10, no + 12);
	const back = f > no + 12 && f < no + 36 ? Math.sin(((f - no - 12) / 24) * Math.PI) * -26 : 0;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Stage h={640}>
				<rect x={600} y={8} width={1080} height={624} rx={10} fill="#EAF3E4" />
				<rect x={560} y={4} width={62} height={632} rx={6} fill="#B98A5A" stroke="#8C6A38" strokeWidth={5} />
				{Array.from({length: 13}).map((_, i) => <path key={i} d={`M563 ${50 + i * 48} h56`} stroke="#8C6A38" strokeWidth={4} />)}
				{y.map((yy, i) => (
					<g key={yy}>
						<rect x={530} y={yy - 62} width={124} height={124} rx={12} fill={i === 1 ? '#6E4A28' : '#FFF6D6'} stroke="#5F3D1E" strokeWidth={8} />
						{i === 1 ? <Emo x={592} y={yy} size={78} s={1 + 0.2 * Math.sin(Math.PI * ease(f, no, no + 20))}>🔒</Emo> : <text x={592} y={yy} textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={46} fontWeight={800} fill={BLUE}>{i ? <><tspan x={592} dy={-24}>9000</tspan><tspan x={592} dy={48}>9001</tspan></> : '5000'}</text>}
						<SteelBox x={1230} y={yy} w={440} h={150} light="run" f={f + i * 8} color={SVC[i].color} name={SVC[i].name} size={56} glow={i === 1 ? ease(f, only + 24, only + 32) : 0} />
					</g>
				))}
				<Txt x={250} y={64} size={44}>outside the gate</Txt>
				<Emo x={lerp(130, 440, go) + back} y={330} size={150}>🚶🏾‍♂️</Emo>
				<Verdict x={350} y={220} ok={false} s={popAt(f, no + 16)} r={50} />
				<Txt x={250} y={470} size={46} color={colors.bad} o={ease(f, no + 18, no + 28)}>cannot reach db</Txt>
				<Verdict x={1186} y={213} ok s={popAt(f, only + 20)} r={40} />
			</Stage>
			<Arrow x1={670} y1={105} x2={1000} y2={105} color={BLUE} w={12} />
			<Arrow x1={670} y1={535} x2={1000} y2={535} color={BLUE} w={12} />
			<Arrow x1={1110} y1={180} x2={1110} y2={240} p={ease(f, only, only + 18)} color={colors.good} w={16} />
		</div>
	);
};

/* ---------------- up ---------------- */

const done = (k: string, n: string, w: string) => ({t: <><span style={{color: '#7FD18B'}}> ✓</span> {k} {n.padEnd(23)} <span style={{color: '#9BE8A8'}}>{w}</span></>, c: '#E8EDE9'});
const NET = 'coop-project_default';
const ComposeUp: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-07/ComposeUp', 0, beats);
	const type = cue('docker compose up');
	const build = cue('Docker builds');
	const net = cue('makes the network');
	const vol = cue('and two volumes');
	const st = cue('and starts');
	const end = beats[0].dur;
	const s = [st + 4, st + 4 + (end - st) * 0.28, st + 4 + (end - st) * 0.52];
	const it = ty('docker compose up -d --build', type - 4, build - 8);
	const rows: [number, {t: React.ReactNode; c?: string}][] = [
		[build + 4, {t: ' => [5/5] COPY . .'}],
		[build + 22, {t: ' => => naming to docker.io/library/coop-project-web'}],
		[net + 8, done('Network  ', NET, 'Created')],
		[vol + 6, done('Volume   ', 'coop-project_dbdata', 'Created')],
		[vol + 16, done('Volume   ', 'coop-project_photodata', 'Created')],
		[s[0], done('Container', 'coop-project-db-1', 'Started')],
		[s[1], done('Container', 'coop-project-storage-1', 'Started')],
		[s[2], done('Container', 'coop-project-web-1', 'Started')],
	];
	it.out = rows.filter(([a]) => f >= a).map((r) => r[1]);
	const img = popAt(f, build + 14) * (1 - ease(f, s[2] - 6, s[2] + 6));
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Term w={1050} h={600} items={[it]} f={f} fs={34} lines={10} />
			<Stage h={640}>
				<Market x={1080} f={f} frame={ease(f, net, net + 14)} boxes={[popAt(f, s[2]), popAt(f, s[0]), popAt(f, s[1])]} tins={[popAt(f, vol + 6), popAt(f, vol + 16)]} />
				<ImageCard x={1214} y={112} w={226} h={150} name="web" size={46} s={img} />
				<Pill x={1470} y={118} size={42} s={popAt(f, s[2] + 14)} bg={colors.good}>all running ✓</Pill>
			</Stage>
			<EnterKey items={[it]} f={f} x={830} y={130} size={84} />
		</div>
	);
};

/* ---------------- an order with a photo ---------------- */

const CSS = 'h1 { font-size: 27px; margin: 4px 0; } h2 { font-size: 21px; margin: 4px 0; } p { margin: 8px 0; } input, select, button { font-size: 16px; } td, th { font-size: 17px; padding: 5px 4px; } .hot { background: #FCE9A8; }';
const FORM = (photo: string): PageOpts => ({
	html: `<body><h1>Tumaini Farmers Co-op</h1><h2>Place an order</h2><p><label>Name <input name="name" id="n"></label></p><p><label>Phone <input name="phone" id="t"></label></p><p><label>Product <select name="product" id="p"><option> </option><option>Maize</option><option>Beans</option><option>Tomatoes</option></select></label></p><p><label>Kilograms <input name="kg" id="k" style="width:90px"></label></p><p>Photo (optional) <button type="button">Choose File</button> <span>${photo}</span></p><p><button type="button" id="send">Send order</button></p></body>`,
	css: CSS,
	width: 380,
});
const ORDERS: PageOpts = {
	html: '<body><h1>Tumaini Farmers Co-op</h1><h2>All orders</h2><table border="1"><tr><th>#</th><th>Name</th><th>Phone</th><th>Product</th><th>kg</th><th>Photo</th></tr><tr><td>1</td><td>Amina</td><td>0999000000</td><td>Maize</td><td>50</td><td class="hot"><a href="#">view</a></td></tr></table><p><a href="#">New order</a></p></body>',
	css: CSS,
	width: 380,
};

const OrderFlow: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-07/OrderFlow', beat, beats);
	const at = (b: number, p: string) => (beat === b ? cue(p) : beat > b ? -999 : 1e9);
	const fill = at(0, 'Fill the form');
	const nm = at(0, 'a name');
	const ph = at(0, 'a phone');
	const mz = at(0, 'maize');
	const kg = at(0, 'fifty');
	const pic = at(0, 'and a photo');
	const send = at(0, 'Send');
	const row = at(1, 'The order goes');
	const photo = at(1, 'The photo goes');
	const key = at(2, 'keeps only');
	const lab = at(2, 'its label');
	const url = 'http://localhost:5000';
	const typed = (t: string, a: number, n = 14) => t.slice(0, Math.floor(ease(f, a, a + n) * t.length));
	const W = 640;
	const page = beat === 0;
	const push = page && f > send && f < send + 10;
	const opts: PageOpts = page ? {...FORM(f > pic + 8 ? 'maize.jpg' : 'No file chosen'), values: {'#n': typed('Amina', nm), '#t': typed('0999000000', ph), '#k': typed('50', kg, 8), '#p': f > mz ? 'Maize' : ' '}, extraCss: push ? '#send { background: #1F5FA8; color: white; }' : ''} : ORDERS;
	const DB: Pt = [1140, 110];
	const ST: Pt = [1140, 500];
	const WB: Pt = [830, 305];
	const T1: Pt = [1530, 126];
	const T2: Pt = [1530, 500];
	const p1 = ease(f, row, row + 76);
	const p2 = ease(f, photo, photo + 76);
	const [rx, ry] = along([[600, 330], WB, DB, [T1[0], T1[1] + 30]], p1);
	const [qx, qy] = along([[600, 480], WB, ST, [T2[0], T2[1] + 30]], p2);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Stage h={640}>
				<Rope x1={DB[0] + 126} y1={DB[1] + 34} x2={T1[0] - 160} y2={T1[1] + 18} sag={18} f={f} flow={p1 > 0.6 && p1 < 1 ? 1 : 0} />
				<Rope x1={ST[0] + 126} y1={ST[1] + 34} x2={T2[0] - 160} y2={T2[1] + 34} sag={18} f={f} flow={p2 > 0.6 && p2 < 1 ? 1 : 0} />
			</Stage>
			<Arrow x1={840} y1={228} x2={1000} y2={130} p={beat ? ease(f, row, row + 20) : 0} color={BLUE} w={11} />
			<Arrow x1={840} y1={382} x2={1000} y2={478} p={beat === 2 ? 1 : ease(f, photo, photo + 20)} color={BOX.green} w={11} />
			<Stage h={640}>
				<SteelBox x={WB[0]} y={WB[1]} w={220} h={140} light="run" f={f} color={BOX.orange} name="web" size={48} />
				<SteelBox x={DB[0]} y={DB[1]} w={240} h={150} light="run" f={f + 6} color={BOX.blue} name="db" size={48} />
				<SteelBox x={ST[0]} y={ST[1]} w={240} h={150} light="run" f={f + 12} color={BOX.green} name="storage" size={46} />
				<Tin x={T1[0]} y={T1[1]} s={0.98} name="dbdata" glow={beat === 1 ? ease(f, row + 72, row + 80) * (1 - ease(f, photo - 6, photo)) : 0}>
					{p1 >= 1 ? <><Slip x={0} y={11} w={272} text="Amina · Maize · 50" size={32} />{beat === 2 ? <Slip x={0} y={65} w={272} text="🔑 the key" size={34} s={popAt(f, key)} hot={1} /> : null}</> : null}
				</Tin>
				<Tin x={T2[0]} y={T2[1]} s={0.98} name="photodata" glow={beat === 1 ? ease(f, photo + 72, photo + 80) : 0}>{p2 >= 1 ? <MiniPhoto x={0} y={40} w={136} /> : null}</Tin>
				<Pill x={ST[0]} y={620} size={36} s={popAt(f, beat === 2 ? -99 : at(1, 'the bucket'))} bg={BOX.green}>🪣 produce-photos</Pill>
				{beat === 1 && p1 > 0 && p1 < 1 ? <Slip x={rx} y={ry} w={290} text="Amina · Maize · 50" size={34} /> : null}
				{beat === 1 && p2 > 0 && p2 < 1 ? <MiniPhoto x={qx} y={qy} w={150} /> : null}
				{beat === 2 ? <path d="M1530 246 V280 M1530 350 V376" stroke={GOLD} strokeWidth={12} strokeLinecap="round" opacity={ease(f, lab, lab + 10)} /> : null}
			</Stage>
			<div style={{position: 'absolute', left: 0, top: 0}}>
				<SiteBrowser w={W} h={636} url={page ? url.slice(0, Math.floor(ease(f, 4, fill - 22) * url.length)) : url + '/orders'} tabs={[page && f < fill - 14 ? 'New tab' : 'Tumaini Farmers Co-op']} tabW={400}>
					<div style={{opacity: page ? ease(f, fill - 16, fill - 8) : 1}}><HtmlPage {...opts} scale={(W - 6) / 380} height={636 - CHROME.TOP - 6} /></div>
				</SiteBrowser>
			</div>
			{beat === 2 ? <Abs x={1000} y={280} w={690} s={popAt(f, lab)} z={30} style={{textAlign: 'center'}}><KeyTag text="e4019e87…214c-maize.jpg" size={44} glow={1} /></Abs> : null}
		</div>
	);
};

/* ---------------- down, up, down -v ---------------- */

const REMOVED = [done('Container', 'coop-project-web-1', 'Removed'), done('Container', 'coop-project-db-1', 'Removed'), done('Container', 'coop-project-storage-1', 'Removed')];
const UpDown: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-07/UpDown', beat, beats);
	const X = 1080;
	let items: TermItem[] = [idle];
	let boxes = [1, 1, 1];
	let tinPos: ({x: number; y: number; s: number; r: number; o: number} | null)[] = [];
	let extra: React.ReactNode = null;
	let glowT = 0;
	let frame = 1;
	let list = 0;
	const cut = <T,>(rows: T[], a: number, gap: number) => rows.filter((_, i) => f >= a + i * gap);
	if (beat === 0) {
		const rm = cue('The three boxes');
		const stay = cue('The two volumes');
		const it = ty('docker compose down', cue('docker compose'), rm - 8);
		it.out = cut([...REMOVED, done('Network  ', NET, 'Removed')], rm, 11);
		items = [it];
		boxes = [0, 1, 2].map((i) => 1 - ease(f, rm + i * 11, rm + 14 + i * 11));
		frame = 1 - ease(f, rm + 33, rm + 44);
		glowT = ease(f, stay, stay + 8);
		extra = <><Verdict x={X + 440} y={92} ok s={popAt(f, stay + 4)} r={46} /><Pill x={X + 220} y={92} size={42} s={popAt(f, stay + 4)} bg={colors.good}>data kept</Pill></>;
	} else if (beat === 1) {
		const go = 28;
		const still = cue('and the orders');
		const it = ty('docker compose up -d', 2, go - 4);
		it.out = cut([done('Network  ', NET, 'Created'), done('Container', 'coop-project-db-1', 'Started'), done('Container', 'coop-project-storage-1', 'Started'), done('Container', 'coop-project-web-1', 'Started')], go, 6);
		items = [it];
		boxes = [popAt(f, go + 18), popAt(f, go + 6), popAt(f, go + 12)];
		frame = ease(f, go, go + 10);
		list = popAt(f, still);
	} else {
		const type = cue('docker compose');
		const del = cue('also deletes');
		const gone = cue('Everything is');
		const say = cue('say it');
		const it = ty('docker compose down -v', type, del - 8);
		it.out = cut([...REMOVED, done('Volume   ', 'coop-project_dbdata', 'Removed'), done('Volume   ', 'coop-project_photodata', 'Removed'), done('Network  ', NET, 'Removed')], del, 5);
		items = [it];
		boxes = [0, 1, 2].map((i) => 1 - ease(f, del - 4 + i * 3, del + 6 + i * 3));
		frame = 1 - ease(f, del + 20, del + 30);
		list = 1 - ease(f, del, del + 10);
		const bin: [number, number] = [X + 150, 400];
		const ps = [0, 1].map((i) => ease(f, del + 12 + i * 12, del + 52 + i * 12));
		tinPos = ps.map((p, i) => ({...binDrop(p, [X + 470, ROWY[i + 1] + 6], bin)}));
		extra = (
			<>
				<Bin x={bin[0]} y={bin[1]} s={popAt(f, del + 2) * 1.7} open={Math.max(...ps.map(binLid))} />
				<Emo x={bin[0]} y={bin[1] + 40} size={120} s={popAt(f, gone) * (1 + 0.05 * Math.sin(f / 5))}>⚠️</Emo>
				<Pill x={X + 430} y={400} size={50} s={popAt(f, gone)} bg={colors.bad}>all gone</Pill>
				<Emo x={90} y={556} size={140} s={popAt(f, say - 6)}>🗣️</Emo>
				<Bubble x={625} y={540} w={870} h={110} size={48} s={popAt(f, say)} tail={[-480, 84]} text="“This deletes all orders and photos.”" color={colors.bad} />
			</>
		);
	}
	const flag = beat === 2 && f > cue('dash V') ? <div style={{position: 'absolute', left: 28 + 22 * 36 * 0.557 - 6, top: 68, width: 50, height: 50, border: `5px solid ${colors.bad}`, borderRadius: 10, boxSizing: 'border-box'}} /> : null;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Term w={1050} h={430} items={items} f={f} fs={36} lines={7}>{flag}</Term>
			<Stage h={640}>
				<Market x={X} f={f} boxes={boxes} tins={[1, 1]} frame={frame} rows={1} tinPos={tinPos} glowT={glowT} />
				{extra}
				{list > 0 ? (
					<G x={420} y={540} s={list}>
						<Ledger x={-190} y={0} s={0.98} rows={['Amina 50 kg', 'Juma 20 kg']} title="Orders" />
						<MiniPhoto x={150} y={0} w={210} />
						<Verdict x={330} y={0} ok r={48} />
					</G>
				) : null}
			</Stage>
			<EnterKey items={items} f={f} x={915} y={72} size={58} />
		</div>
	);
};

const QuizTins: Visual = ({beatFrame: f, beats}) => {
	const rv = quizReveal(lessonJson, beats[0].dur);
	const r = ease(f, rv, rv + 10);
	const sh = r * Math.sin(f * 1.1) * 5;
	return (
		<Stage w={1700} h={240}>
			{['dbdata', 'photodata'].map((n, i) => (
				<G key={n} x={600 + i * 500 + (i ? -sh : sh)} y={122} s={0.92} r={sh * 0.6}>
					<Tin x={0} y={0} name={n} glow={0}>{i ? <MiniPhoto x={0} y={40} w={128} o={1 - 0.6 * r} /> : <g opacity={1 - 0.6 * r}><Slip x={0} y={12} w={272} text="Amina · 50 kg" /><Slip x={0} y={65} w={272} text="Juma · 20 kg" /></g>}</Tin>
				</G>
			))}
			<Pill x={850} y={122} size={54} s={popAt(f, rv + 8)} code bg={colors.bad}>-v</Pill>
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {MarketDay, PlanSheet, ThreeBoxes, SafePlan, ComposeUp, OrderFlow, UpDown, QuizTins};
