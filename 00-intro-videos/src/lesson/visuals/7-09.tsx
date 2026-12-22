import React from 'react';
import {colors, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {cueClock, ease, hookCue, lerp} from './6-01';
import {along, DARK, Emo, Envelope, G, GOLD, Link, NetBus, NetLaptop, NetRouter, Pill, popAt, quizAnswerAt, Stage, tryCue, Txt} from './7-01';
import type {Pt} from './7-01';
import {Check, Cross} from './7-02';
import {NetSwitch} from './7-08';
import lessonJson from '../../lessons/7-09.json';

/* 7-09 Network topology: bus, ring, star, tree and mesh, and what a break does. */

const round = (cx: number, cy: number, rx: number, ry: number, n: number, from = -Math.PI / 2): Pt[] =>
	Array.from({length: n}, (_, i) => [cx + rx * Math.cos(from + (i / n) * 2 * Math.PI), cy + ry * Math.sin(from + (i / n) * 2 * Math.PI)] as Pt);
const mid = (a: Pt, b: Pt, t = 0.5): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

/** A laptop that can lose the network: grey screen with a red cross. */
const PC: React.FC<{p: Pt; s?: number; off?: number; ok?: number}> = ({p, s = 0.8, off = 0, ok = 0}) => (
	<>
		<NetLaptop x={p[0]} y={p[1]} s={s} o={1 - 0.45 * off} />
		<Cross x={p[0]} y={p[1] - 12} r={26} s={off} />
		<Check x={p[0] + 62 * s} y={p[1] - 62 * s} s={0.72 * ok} />
	</>
);
/** A cable that can be cut at its middle. */
const Cable: React.FC<{a: Pt; b: Pt; p?: number; cut?: number; at?: number; color?: string; w?: number; glow?: number; f?: number; o?: number}> = ({a, b, p = 1, cut = 0, at = 0.5, color, w = 11, glow = 0, f, o}) =>
	cut > 0.01 ? (
		<>
			<Link pts={[a, mid(a, b, at - 0.09 * cut)]} w={w} color={colors.bad} o={o} />
			<Link pts={[mid(a, b, at + 0.09 * cut), b]} w={w} color={colors.bad} o={o} />
			<Emo x={mid(a, b, at)[0]} y={mid(a, b, at)[1]} size={64} s={cut}>✂️</Emo>
		</>
	) : <Link pts={[a, b]} p={p} w={w} color={color} glow={glow} f={f} o={o} />;

const Side: React.FC<{y: number; e: string; t: string; s: number; tone?: 'good' | 'bad' | 'plain'}> = ({y, e, t, s, tone = 'plain'}) => (
	<G x={1395} y={y} s={s}>
		<rect x={-290} y={-52} width={580} height={104} rx={24} fill={tone === 'good' ? '#E3F3EA' : tone === 'bad' ? '#FBE4E1' : 'white'} stroke={tone === 'good' ? colors.good : tone === 'bad' ? colors.bad : colors.line} strokeWidth={5} />
		<text x={-232} y={2} textAnchor="middle" dominantBaseline="central" fontSize={58}>{e}</text>
		<text x={-184} y={2} dominantBaseline="central" fontSize={42} fontWeight={800} fill={colors.ink}>{t}</text>
	</G>
);

/* ---------------- hook: two towns ---------------- */

const TwoTowns: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = hookCue(lessonJson, beats[0].dur);
	const tA = cue('A tree falls, and nobody');
	const tB = cue('That town has');
	const tB2 = cue('A tree falls, and people');
	const tN = cue('Networks have');
	const go = ease(f, tB2 + 14, tB2 + 70);
	const road = (d: string, o = 1) => (
		<g opacity={o}>
			<path d={d} fill="none" stroke="#8A8F94" strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" />
			<path d={d} fill="none" stroke="white" strokeWidth={5} strokeDasharray="22 20" />
		</g>
	);
	const way: Pt[] = [[960, 230], [1120, 230], [1120, 370], [1450, 370], [1450, 230], [1600, 230]];
	const [bx, by] = along(way, go);
	const oB = ease(f, tB - 6, tB + 10);
	return (
		<Stage h={460}>
			{road('M60 230 H740')}
			<Emo x={60} y={150} size={110}>🏘️</Emo>
			<Emo x={740} y={150} size={110}>🏘️</Emo>
			<NetBus x={lerp(120, 270, ease(f, 10, tA))} y={196} s={0.7} />
			<Emo x={440} y={205} size={150} s={popAt(f, tA)}>🌳</Emo>
			<Cross x={440} y={330} r={38} s={popAt(f, tA + 12)} />
			<Txt x={400} y={36} size={46}>one road</Txt>
			<g opacity={oB}>
				{road('M960 230 H1600')}
				{road('M1120 230 V370 H1450 V230')}
				{road('M1120 230 V95 H1450 V230')}
				<Emo x={950} y={150} size={110}>🏘️</Emo>
				<Emo x={1620} y={150} size={110}>🏘️</Emo>
				<Txt x={1285} y={36} size={46}>many roads</Txt>
				<Emo x={1285} y={205} size={130} s={popAt(f, tB2)}>🌳</Emo>
				<NetBus x={bx} y={by - 34} s={0.6} />
				<Check x={1620} y={330} s={1.1 * popAt(f, tB2 + 70)} />
			</g>
			<Pill x={840} y={438} size={48} s={popAt(f, tN)} bg={topic.accent}>networks have shapes too</Pill>
		</Stage>
	);
};

/* ---------------- OldShapes: bus and ring ---------------- */

const OldShapes: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '7-09/OldShapes', beat, beats);
	if (beat === 0) {
		const tJ = cue('Every computer');
		const tC = cue('It is cheap');
		const tB = cue('But if that');
		const tR = cue('You will rarely');
		const X = [130, 330, 750, 950];
		const cut = popAt(f, tB);
		const off = popAt(f, tB + 18);
		return (
			<Stage>
				<Cable a={[40, 300]} b={[1040, 300]} p={ease(f, tJ + 10, tJ + 40)} cut={cut} at={0.5} w={20} color="#24506E" />
				{[40, 1040].map((x) => <rect key={x} x={x - 12} y={272} width={24} height={56} rx={6} fill={DARK} opacity={ease(f, tJ + 30, tJ + 42)} />)}
				{[...X, 230, 850].map((x, i) => {
					const up = i < 4;
					const y = up ? 140 : 470;
					return (
						<React.Fragment key={x}>
							<Link pts={[[x, 300], [x, up ? y + 50 : y - 50]]} w={11} p={ease(f, tJ + 20 + i * 4, tJ + 34 + i * 4)} />
							<PC p={[x, y]} s={0.85 * popAt(f, 4 + i * 4)} off={off} />
						</React.Fragment>
					);
				})}
				<Side y={120} e="🚌" t="bus = one cable" s={popAt(f, 4)} />
				<Side y={245} e="💰" t="cheap" s={popAt(f, tC)} tone="good" />
				<Side y={370} e="✂️" t="one break: all stop" s={popAt(f, tB + 10)} tone="bad" />
				<Side y={495} e="🕰️" t="old, rarely used" s={popAt(f, tR)} />
			</Stage>
		);
	}
	const tN = cue('Each computer joins');
	const tG = cue('messages go round');
	const tB = cue('In a simple ring');
	const P = round(540, 290, 380, 200, 6);
	const cut = popAt(f, tB + 10);
	const p = ((f - tG) / 90) % 1;
	const q = along([...P, P[0]], Math.max(0, p));
	return (
		<Stage>
			{P.map((a, i) => <Cable key={i} a={a} b={P[(i + 1) % 6]} p={ease(f, tN + i * 6, tN + 18 + i * 6)} cut={i === 1 ? cut : 0} w={14} color="#24506E" />)}
			{P.map((a, i) => <PC key={i} p={a} s={0.85 * popAt(f, 2 + i * 4)} off={popAt(f, tB + 34)} />)}
			{f > tG && f < tB + 10 ? <Envelope x={q[0]} y={q[1] - 14} s={0.8} /> : null}
			<Side y={150} e="⭕" t="ring = a circle" s={popAt(f, 4)} />
			<Side y={285} e="✉️" t="messages go round" s={popAt(f, tG)} />
			<Side y={420} e="✂️" t="one break: all stop" s={popAt(f, tB + 20)} tone="bad" />
		</Stage>
	);
};

/* ---------------- Star ---------------- */

const STAR = round(540, 300, 410, 220, 6, -Math.PI / 2 + Math.PI / 6);
const HUB: Pt = [540, 300];
const Star: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '7-09/Star', beat, beats);
	const tOwn = cue('Every computer');
	const tMost = cue('Most offices');
	const tCut = cue('If one cable');
	const tOnly = cue('only that computer');
	const tKeep = cue('The others keep');
	const tFind = cue('the fault is easy');
	const tSw = cue('But if the switch');
	const tAll = cue('everybody stops');
	const tSpof = cue('One part that');
	const tSpare = cue('So keep');
	const dead = beat === 2 ? popAt(f, tSw + 10) : 0;
	return (
		<Stage>
			{STAR.map((a, i) => <Cable key={i} a={HUB} b={a} p={beat === 0 ? ease(f, tOwn + i * 6, tOwn + 20 + i * 6) : 1} cut={beat === 1 && i === 1 ? popAt(f, tCut) : 0} at={0.52} w={13} color="#24506E" />)}
			<NetSwitch x={HUB[0]} y={HUB[1]} s={0.95 * (beat === 0 ? popAt(f, 6) : 1)} lit={[0, 1, 2, 3, 4, 5]} f={f} dead={dead} />
			<Cross x={HUB[0]} y={HUB[1]} r={44} s={dead} />
			{STAR.map((a, i) => <PC key={i} p={a} s={0.85 * (beat === 0 ? popAt(f, 10 + i * 4) : 1)} off={beat === 1 && i === 1 ? popAt(f, tOnly) : beat === 2 ? popAt(f, tAll + i * 2) : 0} ok={beat === 1 && i !== 1 ? popAt(f, tKeep + i * 3) : 0} />)}
			{beat === 0 ? (
				<>
					<Side y={210} e="⭐" t="star: switch in middle" s={popAt(f, 4)} />
					<Side y={345} e="🏫" t="the usual shape" s={popAt(f, tMost)} tone="good" />
				</>
			) : beat === 1 ? (
				<>
					<Side y={150} e="✂️" t="one cable breaks" s={popAt(f, tCut)} tone="bad" />
					<Side y={285} e="💻" t="1 stops, 5 work" s={popAt(f, tKeep)} tone="good" />
					<Side y={420} e="🔍" t="easy to find" s={popAt(f, tFind)} tone="good" />
				</>
			) : (
				<>
					<Side y={130} e="🔌" t="switch breaks: all stop" s={popAt(f, tAll)} tone="bad" />
					<G x={1395} y={290} s={popAt(f, tSpof)}>
						<rect x={-290} y={-84} width={580} height={168} rx={24} fill="#FFF3C4" stroke={GOLD} strokeWidth={6} />
						<text y={-30} textAnchor="middle" dominantBaseline="central" fontSize={48} fontWeight={800} fill={colors.ink}>single point of failure</text>
						<text y={34} textAnchor="middle" dominantBaseline="central" fontSize={40} fontWeight={700} fill={colors.ink}>one part can stop all</text>
					</G>
					<Side y={450} e="🧰" t="keep a spare switch" s={popAt(f, tSpare)} tone="good" />
				</>
			)}
		</Stage>
	);
};

/* ---------------- Bigger: tree, mesh, count the cables ---------------- */

const Tree: React.FC<{f: number; at?: number; rooms: {n: string; pcs: number}[]; w: number; router?: boolean; t2?: number; off?: number}> = ({f, at = -99, rooms, w, router, t2 = -99, off = 0}) => {
	const top: Pt = [w / 2, router ? 190 : 80];
	const step = w / rooms.length;
	return (
		<>
			{router ? <Link pts={[[w / 2, 50], top]} w={13} p={ease(f, at, at + 14)} /> : null}
			{rooms.map((r, i) => {
				const s: Pt = [step * (i + 0.5), router ? 350 : 280];
				const gap = Math.min(150, (step - 40) / r.pcs);
				const t = t2 + i * 10;
				const kids = Array.from({length: r.pcs}, (_, k) => [s[0] + (k - (r.pcs - 1) / 2) * gap, router ? 525 : 460] as Pt);
				const dead = i === 0 ? off : 0;
				return (
					<React.Fragment key={r.n}>
						<rect x={step * i + 14} y={s[1] - 66} width={step - 28} height={330} rx={30} fill="white" opacity={0.75 * ease(f, t, t + 12)} stroke={colors.line} strokeWidth={4} />
						<Link pts={[top, s]} w={13} color="#24506E" p={ease(f, t, t + 16)} />
						{kids.map((k, j) => <Link key={j} pts={[s, k]} w={10} p={ease(f, t + 10 + j * 3, t + 24 + j * 3)} />)}
						<NetSwitch x={s[0]} y={s[1]} s={0.62 * popAt(f, t + 6)} sockets={5} lit={[0, 1, 2, 3]} f={f} dead={dead} />
						<Cross x={s[0]} y={s[1]} r={28} s={dead} />
						{kids.map((k, j) => <PC key={j} p={k} s={0.6 * popAt(f, t + 14 + j * 3)} off={dead} ok={i > 0 ? off : 0} />)}
						<Txt x={s[0]} y={kids[0][1] + 66} size={36} halo="none" o={ease(f, t + 8, t + 20)}>{r.n}</Txt>
					</React.Fragment>
				);
			})}
			{router ? <NetRouter x={w / 2} y={36} s={0.85 * popAt(f, at)} f={f} wifi={false} /> : null}
			<NetSwitch x={top[0]} y={top[1]} s={0.9 * popAt(f, at)} lit={[0, 1, 2]} f={f} />
			<Txt x={top[0] + 170} y={top[1] - 26} size={36} anchor="start" o={ease(f, at + 4, at + 14)}>main switch</Txt>
		</>
	);
};

const MESH: Pt[] = [[110, 290], [370, 90], [370, 490], [690, 90], [690, 490], [940, 290]];
const MLINKS: [number, number][] = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [1, 4], [3, 4], [3, 5], [4, 5]];
const Bigger: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '7-09/Bigger', beat, beats);
	if (beat === 0) {
		const tMain = cue('One main');
		const tSmall = cue('then a smaller');
		const tGrow = cue('This is how');
		return (
			<Stage>
				<Tree f={f} at={Math.min(tMain, 30)} t2={tSmall} w={1070} rooms={[{n: 'office', pcs: 2}, {n: 'class 1', pcs: 2}, {n: 'class 2', pcs: 2}]} />
				<Side y={170} e="🌳" t="tree = stars joined" s={popAt(f, 4)} />
				<Side y={305} e="🏫" t="one star per room" s={popAt(f, tSmall)} />
				<Side y={440} e="➕" t="new room? add a star" s={popAt(f, tGrow)} tone="good" />
			</Stage>
		);
	}
	if (beat === 1) {
		const tL = cue('Each router');
		const tB = cue('If one link');
		const tO = cue('the message takes');
		const tI = cue('The big routers');
		const first = ease(f, tL + 30, tB - 6);
		const second = ease(f, tO, tO + 60);
		const A = [0, 1, 3, 5];
		const B = [0, 1, 4, 5];
		const use = f > tO - 4 ? B : A;
		const q = along(use.map((i) => MESH[i]), f > tO - 4 ? second : first);
		return (
			<Stage>
				{MLINKS.map(([a, b], i) => {
					const on = f > tO && use.some((n, k) => k > 0 && use[k - 1] === a && n === b);
					return <Cable key={i} a={MESH[a]} b={MESH[b]} p={ease(f, tL + i * 3, tL + 16 + i * 3)} w={on ? 17 : 12} color={on ? colors.good : '#9AA5B1'} cut={a === 1 && b === 3 ? popAt(f, tB) : 0} />;
				})}
				{MESH.map((p, i) => <NetRouter key={i} x={p[0]} y={p[1] - 24} s={0.85 * popAt(f, 4 + i * 4)} f={f} wifi={false} />)}
				{f > tL + 28 && !(f > tB - 2 && f < tO - 4) ? <Envelope x={q[0]} y={q[1] - 30} s={0.85} /> : null}
				<Check x={MESH[5][0] + 92} y={MESH[5][1] - 70} s={popAt(f, tO + 60)} />
				<Side y={130} e="🕸️" t="mesh = many links" s={popAt(f, 4)} />
				<Side y={265} e="✂️" t="one link breaks…" s={popAt(f, tB)} tone="bad" />
				<Side y={400} e="↪️" t="…take another road" s={popAt(f, tO)} tone="good" />
				<Side y={535} e="🌍" t="internet’s big routers" s={popAt(f, tI)} />
			</Stage>
		);
	}
	const tS = cue('Six computers in');
	const tM = cue('Six computers all');
	const H: Pt = [420, 260];
	const S = round(H[0], H[1], 300, 205, 6);
	const M = round(1270, 260, 300, 205, 6);
	const pairs: [number, number][] = [];
	for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) pairs.push([a, b]);
	const nS = Math.max(0, Math.min(6, Math.floor((f - tS) / 6)));
	const nM = Math.max(0, Math.min(15, Math.floor((f - tM) / 5)));
	return (
		<Stage>
			{S.map((p, i) => <Link key={i} pts={[H, p]} w={12} color="#24506E" p={i < nS ? 1 : 0} />)}
			<NetSwitch x={H[0]} y={H[1]} s={0.7 * popAt(f, 4)} lit={S.map((_, i) => i).filter((i) => i < nS)} f={f} />
			{S.map((p, i) => <PC key={i} p={p} s={0.72 * popAt(f, 6 + i * 3)} />)}
			{pairs.map(([a, b], i) => <Link key={i} pts={[M[a], M[b]]} w={9} color="#B8763A" p={i < nM ? 1 : 0} />)}
			{M.map((p, i) => <PC key={i} p={p} s={0.72 * popAt(f, 10 + i * 3)} />)}
			<Pill x={420} y={570} size={52} s={popAt(f, tS)}>star: {nS} cables</Pill>
			<Pill x={1270} y={570} size={52} s={popAt(f, tM)} bg="#B8763A">full mesh: {nM} cables</Pill>
		</Stage>
	);
};

/* ---------------- try, answer, quiz ---------------- */

const TryDraw: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = tryCue(lessonJson, beats[0].dur);
	const room = (x: number, w: number, n: string, pcs: number, at: number) => (
		<G x={x} y={140} s={popAt(f, at)}>
			<rect x={-w / 2} y={-120} width={w} height={240} rx={24} fill="white" stroke={topic.accent} strokeWidth={5} strokeDasharray="14 10" />
			<text y={-82} textAnchor="middle" dominantBaseline="central" fontSize={38} fontWeight={800} fill={topic.accent}>{n}</text>
			{Array.from({length: pcs}).map((_, i) => <NetLaptop key={i} x={(i - (pcs - 1) / 2) * 102} y={6} s={0.43} />)}
			<NetSwitch x={0} y={84} s={0.5} sockets={5} />
		</G>
	);
	return (
		<Stage w={1080} h={300}>
			<NetRouter x={90} y={130} s={0.95 * popAt(f, cue('one router'))} f={f} wifi={false} />
			<Txt x={90} y={230} size={38} o={ease(f, cue('one router'), cue('one router') + 10)}>1 router</Txt>
			{room(375, 340, 'office', 3, cue('The office has'))}
			{room(815, 460, 'classroom', 4, cue('The classroom has'))}
		</Stage>
	);
};

const SchoolAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '7-09/SchoolAnswer', beat, beats);
	const tBoth = cue('Both switches');
	const tTree = cue('Together, a tree');
	const tOff = cue('If the office');
	const tOk = cue('the classroom still');
	return (
		<Stage>
			<Tree f={f} at={6} t2={8} w={1070} router rooms={[{n: 'office', pcs: 3}, {n: 'classroom', pcs: 4}]} off={popAt(f, tOff)} />
			<Side y={130} e="⭐" t="each room = a star" s={popAt(f, 6)} />
			<Side y={260} e="🌳" t={f > tTree ? 'together = a tree' : 'joined by a main switch'} s={popAt(f, tBoth)} />
			<Side y={390} e="🔌" t="office switch breaks" s={popAt(f, tOff)} tone="bad" />
			<Side y={520} e="💻" t="classroom still works" s={popAt(f, tOk)} tone="good" />
		</Stage>
	);
};

const QuizCut: Visual = ({beatFrame: f, beats}) => {
	const at = quizAnswerAt(lessonJson, beats[0].dur);
	const P: Pt[] = [[330, 60], [330, 185], [1150, 60], [1150, 185]];
	const H: Pt = [740, 122];
	const bite = popAt(f, 40);
	return (
		<Stage h={240}>
			{P.map((p, i) => (i === 1 && bite > 0.01 ? (
				<React.Fragment key={i}>
					<Link pts={[H, mid(H, p, 0.42)]} w={11} color={colors.bad} />
					<Link pts={[mid(H, p, 0.62), p]} w={11} color={colors.bad} />
				</React.Fragment>
			) : <Link key={i} pts={[H, p]} w={11} color="#24506E" />))}
			<NetSwitch x={H[0]} y={H[1]} s={0.85} lit={[0, 2, 3]} f={f} />
			{P.map((p, i) => <PC key={i} p={p} s={0.72} off={i === 1 ? popAt(f, at) : 0} ok={i !== 1 ? popAt(f, at + 8 + i * 3) : 0} />)}
			<Emo x={530} y={196} size={92} s={bite}>🐐</Emo>
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {TwoTowns, OldShapes, Star, Bigger, TryDraw, SchoolAnswer, QuizCut};
