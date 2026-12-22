import React from 'react';
import {random} from 'remotion';
import {colors, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {cueClock, ease, hookCue, lerp} from './6-01';
import {along, bendPts, DARK, Emo, Envelope, G, GOLD, joinPts, Link, NetBus, NetLaptop, NetPhone, NetRouter, NetServer, Pill, popAt, quizAnswerAt, Stage, tryCue, Txt} from './7-01';
import type {Pt} from './7-01';
import {Check, Letter} from './7-02';
import lessonJson from '../../lessons/7-03.json';

/* 7-03 Packets. The letter that is torn into 8 numbered pieces. */

export const WORDS = ['PLEASE', 'SEND', 'TEN', 'BAGS', 'OF', 'MAIZE', 'ON', 'FRIDAY'];
export const ARRIVE = [1, 3, 2, 5, 4, 8, 7, 6];

/** One torn piece of paper with a word; n shows its number in a corner. */
export const Piece: React.FC<{x: number; y: number; w?: number; word: string; n?: number; s?: number; r?: number; o?: number; seed?: number; numS?: number}> = ({x, y, w = 200, word, n, s, r, o, seed = 1, numS = 1}) => {
	const topic = useTopic();
	const jag = (side: number) => Array.from({length: 7}, (_, i) => `${side * (w / 2 - 4 - random(`${seed}${side}${i}`) * 9)},${side > 0 ? -48 + i * 16 : 48 - i * 16}`).join(' L');
	return (
		<G x={x} y={y} s={s} r={r} o={o}>
			<path d={`M${jag(1)} L${jag(-1)} Z`} fill="#FFFEF6" stroke="#C9BFA6" strokeWidth={3} strokeLinejoin="round" />
			<text textAnchor="middle" dominantBaseline="central" fontSize={42} fontWeight={800} fill={colors.ink} y={2}>{word}</text>
			{n ? (
				<G x={-w / 2 + 12} y={-46} s={numS}>
					<circle r={27} fill={topic.accent} stroke="white" strokeWidth={4} />
					<text textAnchor="middle" dominantBaseline="central" fontSize={36} fontWeight={800} fill="white" y={2}>{n}</text>
				</G>
			) : null}
		</G>
	);
};

/* ---------------- hook: the bed on the matatu ---------------- */

const BedHook: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const tM = cue('But the matatus');
	const tQ = cue('What do you do');
	const tT = cue('You take the bed');
	const tS = cue('and send it');
	const wood = '#8C5E33';
	const wob = f > tM + 24 && f < tQ + 20 ? Math.sin(f / 4) * 2.5 : 0;
	// parts: drawn around (0,0); whole-bed place, laid-out place, roof place
	const parts: {d: React.ReactNode; w: Pt; out: Pt; roof: Pt}[] = [
		{d: <path d="M-18 -90 H18 V90 H-18 Z M-18 -90 Q0 -112 18 -90" fill={wood} stroke={DARK} strokeWidth={5} />, w: [-215, -20], out: [70, 200], roof: [1070, 236]},
		{d: <rect x={-200} y={-15} width={400} height={30} rx={6} fill="#A9743F" stroke={DARK} strokeWidth={5} />, w: [0, 38], out: [380, 330], roof: [1200, 252]},
		{d: <rect x={-195} y={-32} width={390} height={64} rx={24} fill="#5D94BF" stroke={DARK} strokeWidth={5} />, w: [0, -10], out: [380, 210], roof: [1200, 214]},
		{d: <rect x={-48} y={-22} width={96} height={44} rx={18} fill="white" stroke={DARK} strokeWidth={5} />, w: [-130, -62], out: [690, 210], roof: [1200, 170]},
		{d: <path d="M-16 -55 H16 V55 H-16 Z" fill={wood} stroke={DARK} strokeWidth={5} />, w: [215, 15], out: [690, 330], roof: [1330, 236]},
	];
	const jump = ease(f, tM + 8, tM + 26);
	const back = ease(f, tQ, tQ + 16);
	const bx = lerp(lerp(370, 1200, jump), 370, back);
	const by = lerp(lerp(270, 118, jump), 270, back);
	const go = ease(f, tS + 40, tS + 80);
	return (
		<Stage h={460}>
			<Txt x={0} y={14} size={56} anchor="start" o={ease(f, 4, 18)}>Send a whole bed by matatu?</Txt>
			<path d="M860 414 H1700" stroke="#C9B48A" strokeWidth={18} strokeLinecap="round" />
			<g transform={`translate(${go * 150} 0)`}>
				<NetBus x={1200} y={345} s={1.25 * popAt(f, 14)} />
				{parts.map((p, i) => {
					const a = ease(f, tT + i * 5, tT + 20 + i * 5);
					const b = ease(f, tS + i * 6, tS + 18 + i * 6);
					const x = lerp(lerp(bx + p.w[0], p.out[0], a), p.roof[0], b);
					const y = lerp(lerp(by + p.w[1], p.out[1], a), p.roof[1], b) - Math.sin(b * Math.PI) * 70;
					const small = lerp(1, i === 0 ? 0.42 : i === 4 ? 0.62 : i === 3 ? 0.8 : 0.52, b);
					return (
						<G key={i} x={x} y={y} s={popAt(f, 4) * small} r={a > 0 ? 0 : wob}>
							{p.d}
							<G x={0} y={0} s={popAt(f, tT + 18 + i * 5) * lerp(1, 1 / small, b) * lerp(1, 0.75, b)}>
								<circle r={27} fill={GOLD} stroke="white" strokeWidth={4} />
								<text textAnchor="middle" dominantBaseline="central" y={2} fontSize={36} fontWeight={800} fill={colors.ink}>{i + 1}</text>
							</G>
						</G>
					);
				})}
			</g>
			<Txt x={1490} y={120} size={150} color={colors.bad} o={ease(f, tM + 26, tM + 36) * (1 - ease(f, tT, tT + 8))}>?</Txt>
			<Txt x={1490} y={120} size={52} color={colors.good} o={ease(f, tS + 30, tS + 42)}>in pieces ✓</Txt>
		</Stage>
	);
};

/* ---------------- beats 1-2: tear the letter, fill one envelope ---------------- */

const spot = (i: number): Pt => [325 + (i % 4) * 350, 220 + Math.floor(i / 4) * 210];

const TearLetter: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-03/TearLetter', beat, beats);
	if (beat === 0) {
		const tCut = cue('It cuts them');
		const tP = cue('called packets');
		const p = (i: number) => ease(f, tCut + i * 5, tCut + 22 + i * 5);
		const whole = 1 - ease(f, tCut, tCut + 6);
		const icons = ['💬', '📷', '🎬'];
		const ti = [cue('every message'), cue('photo and'), cue('video. It')];
		return (
			<Stage>
				<G x={850} y={330} s={popAt(f, 4)} o={whole}>
					<rect x={-440} y={-150} width={880} height={300} rx={10} fill="#FFFEF6" stroke="#C9BFA6" strokeWidth={4} />
				</G>
				{icons.map((c, i) => (
					<G key={i} x={650 + i * 200} y={70} s={popAt(f, ti[i])}>
						<text fontSize={104} textAnchor="middle" dominantBaseline="central">{c}</text>
					</G>
				))}
				{WORDS.map((w, i) => {
					const q = p(i);
					const [x, y] = spot(i);
					const sx = 850 + ((i % 4) - 1.5) * 206;
					const sy = 280 + Math.floor(i / 4) * 100;
					return q > 0.01 ? (
						<Piece key={i} x={lerp(sx, x, q)} y={lerp(sy, y + 20, q)} s={lerp(1, 1.25, q)} r={Math.sin(q * Math.PI) * (i % 2 ? 9 : -9) + q * (i % 2 ? 2 : -2)} word={w} seed={i} />
					) : (
						<Txt key={i} x={sx} y={sy + 2} size={42} halo="none" o={popAt(f, 8)}>{w}</Txt>
					);
				})}
				<Pill x={850} y={590} size={54} s={popAt(f, tP)}>8 small pieces = 8 packets</Pill>
			</Stage>
		);
	}
	const tTo = cue('The address it goes');
	const tFr = cue('The address it comes');
	const tN = cue('And its number');
	const tB = cue('so the pieces');
	const slip = ease(f, 8, 34);
	const mini = (i: number): Pt => [180 + i * 191, 560];
	return (
		<Stage>
			{WORDS.map((w, i) => (i === 2 ? null : <Piece key={i} x={mini(i)[0]} y={mini(i)[1]} s={0.84} word={w} n={i + 1} numS={popAt(f, tB + i * 4)} seed={i} o={0.9} />))}
			<Piece x={lerp(mini(2)[0], 850, slip)} y={lerp(560, 180, slip) - Math.sin(slip * Math.PI) * 40} s={lerp(0.84, 1.25, slip) * (1 - ease(f, 40, 56))} word="TEN" seed={2} />
			<Letter x={850} y={260} s={1.42 * popAt(f, 34)} w={660} lines={[
				{k: 'TO', v: '203.0.113.5', p: ease(f, tTo, tTo + 22), hot: ease(f, tTo, tTo + 8) * (1 - ease(f, tFr, tFr + 6))},
				{k: 'FROM', v: '192.168.1.10', p: ease(f, tFr, tFr + 22), hot: ease(f, tFr, tFr + 8) * (1 - ease(f, tN, tN + 6))},
				{k: 'PIECE', v: '3 of 8', p: ease(f, tN, tN + 16), hot: ease(f, tN, tN + 8)},
			]} />
			<G x={mini(2)[0]} y={mini(2)[1]} s={0.95 * popAt(f, tB)}>
				<Envelope x={0} y={0} s={1.4} label={3} />
			</G>
			<NetServer x={210} y={235} s={1.0 * popAt(f, tTo + 6)} f={f} />
			<Txt x={210} y={360} o={ease(f, tTo + 6, tTo + 18)}>goes to</Txt>
			<NetPhone x={1500} y={245} s={1.05 * popAt(f, tFr + 6)} />
			<Txt x={1500} y={360} o={ease(f, tFr + 6, tFr + 18)}>comes from</Txt>
		</Stage>
	);
};

/* ---------------- beats 3-5: two roads, order, a lost piece ---------------- */

const SX = (i: number) => 206 + i * 184; // eight places in the tray
const TRAY_Y = 560;
const START: Pt = [250, 250];
const END: Pt = [1450, 250];
const roadA = joinPts([START, [360, 250]], bendPts([360, 250], [1340, 250], 170), [[1340, 250], END]);
const roadB = joinPts([START, [360, 250]], bendPts([360, 250], [1340, 250], -130), [[1340, 250], END]);
const onA = [1, 3, 5, 8];

const Ends: React.FC<{pop?: number; f: number}> = ({pop = 1, f}) => (
	<>
		<NetPhone x={150} y={250} s={1.25 * pop} />
		<Txt x={150} y={382} size={38}>sender</Txt>
		<NetServer x={1555} y={240} s={1.05 * pop} f={f} />
		<Txt x={1555} y={372} size={38}>receiver</Txt>
	</>
);
const City: React.FC<{x: number; y: number; t: string; s?: number}> = ({x, y, t, s = 1}) => (
	<G x={x} y={y} s={s}>
		<text fontSize={92} textAnchor="middle" dominantBaseline="central">🏙️</text>
		<Pill x={0} y={64} size={36} bg="white" ink={colors.ink} border={DARK}>{t}</Pill>
	</G>
);
const Tray: React.FC<{n?: number; f?: number; gap?: number}> = ({n = 8, f = 0, gap = -1}) => {
	const topic = useTopic();
	return (
		<>
			<rect x={96} y={TRAY_Y - 66} width={1508} height={132} rx={26} fill={topic.soft} />
			{Array.from({length: n}).map((_, i) => (
				<rect key={i} x={SX(i) - 80} y={TRAY_Y - 52} width={160} height={104} rx={16} fill="white" opacity={0.7} stroke={i === gap ? colors.bad : topic.accent} strokeWidth={i === gap ? 7 + Math.sin(f / 5) * 2 : 3} strokeDasharray="12 10" />
			))}
		</>
	);
};

const Journey: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-03/Journey', beat, beats);
	const dur = beats[beat].dur;

	if (beat === 0) {
		const land = (k: number) => dur * (0.36 + 0.075 * k); // k-th arrival
		return (
			<Stage>
				<Link pts={roadA} color="#B9B2A3" w={40} p={ease(f, 0, 18)} />
				<Link pts={roadB} color="#B9B2A3" w={40} p={ease(f, 0, 18)} />
				<City x={850} y={6} t="City A" s={popAt(f, 10)} />
				<City x={850} y={266} t="City B" s={popAt(f, 16)} />
				<Ends pop={popAt(f, 2)} f={f} />
				<Tray />
				{ARRIVE.map((n, k) => {
					const slow = n === 6;
					const leave = 14 + (n - 1) * dur * 0.034;
					const t1 = land(k);
					const p = Math.max(0, Math.min(1, (f - leave) / (t1 - leave)));
					const drop = ease(f, t1, t1 + 16);
					if (p <= 0) return null;
					if (p < 1) {
						const pts = onA.includes(n) ? roadA : roadB;
						const [x, y] = along(pts, p);
						return (
							<g key={n}>
								<NetBus x={x} y={y - 16 + (slow ? 14 : 0)} s={0.5} color={slow ? '#F6D9A8' : 'white'} />
								<Envelope x={x - 10} y={y - 62 + (slow ? 14 : 0)} s={0.62} label={n} />
								{slow ? <Txt x={x} y={y + 50} size={36} color={colors.bad}>slow</Txt> : null}
							</g>
						);
					}
					return <Envelope key={n} x={lerp(END[0], SX(k), drop)} y={lerp(END[1], TRAY_Y, drop)} s={lerp(0.62, 1.15, drop)} label={n} />;
				})}
			</Stage>
		);
	}

	if (beat === 1) {
		const tL = cue('by number');
		const tOne = cue('One, two');
		const tW = cue('The message is whole');
		const step = (tW - tOne - 6) / 8;
		return (
			<Stage>
				<Txt x={850} y={34} size={44} o={1 - ease(f, tL, tL + 10)}>they arrived mixed up</Txt>
				<Txt x={850} y={34} size={44} o={ease(f, tL + 8, tL + 20) * (1 - ease(f, tW, tW + 8))}>lay them out by number</Txt>
				<G y={-360}><Tray /></G>
				{ARRIVE.map((n, k) => {
					const m = ease(f, tL - 6 + k * 3, tL + 20 + k * 3);
					const x = lerp(SX(k), SX(n - 1), m);
					const y = 200 - Math.sin(m * Math.PI) * (k === n - 1 ? 0 : k % 2 ? 100 : -100);
					const lit = f > tOne + (n - 1) * step && f < tOne + n * step;
					return (
						<React.Fragment key={n}>
							{lit ? <circle cx={x} cy={y} r={92} fill={GOLD} opacity={0.4} /> : null}
							<Envelope x={x} y={y} s={lit ? 1.35 : 1.15} label={n} />
						</React.Fragment>
					);
				})}
				{WORDS.map((w, i) => {
					const a = tOne + i * step;
					const q = ease(f, a, a + 12);
					return q > 0 ? <Piece key={i} x={SX(i)} y={lerp(230, 390, q)} s={q * 0.95} word={w} w={184} seed={i} /> : null;
				})}
				<G x={850} y={540} s={popAt(f, tW)}>
					<rect x={-690} y={-52} width={1380} height={104} rx={22} fill="#E3F3EA" stroke={colors.good} strokeWidth={6} />
					<text x={-24} textAnchor="middle" dominantBaseline="central" fontSize={46} fontWeight={800} fill={colors.ink}>PLEASE SEND TEN BAGS OF MAIZE ON FRIDAY</text>
					<Check x={632} y={0} s={0.9} />
				</G>
			</Stage>
		);
	}

	// beat 2: piece 6 is lost
	const tSee = cue('The receiver sees');
	const tCount = cue('I have one');
	const tMiss = cue('Piece six is');
	const tAsk = cue('It asks for');
	const tAgain = cue('Only that piece');
	const tNot = cue('not the whole');
	const straight: Pt[] = [[330, 250], END];
	const fallAt = tSee * 0.55;
	const ride = Math.min(1, Math.max(0, (f - 6) / Math.max(1, tSee - 6)));
	const bus = along(straight, ride);
	const fallX = lerp(330, END[0], (fallAt - 6) / Math.max(1, tSee - 6));
	const fall = ease(f, fallAt, fallAt + 22);
	const have = [1, 2, 3, 4, 5, 7, 8];
	const ask = ease(f, tAsk, tAsk + (tAgain - tAsk) * 0.8);
	const again = ease(f, tAgain, tAgain + 34);
	const drop = ease(f, tAgain + 34, tAgain + 48);
	const askP = along(bendPts([1450, 200], [250, 200], 110), ask);
	return (
		<Stage>
			<Link pts={straight} color="#B9B2A3" w={44} />
			<Ends f={f} />
			<Tray f={f} gap={f > tMiss && drop < 1 ? 5 : -1} />
			{have.map((n) => (
				<Envelope key={n} x={SX(n - 1)} y={TRAY_Y} s={1.15 * (f > tCount && f < tMiss && Math.floor((f - tCount) / Math.max(1, (tMiss - tCount) / 7)) === have.indexOf(n) ? 1.2 : 1)} label={n} />
			))}
			{ride < 1 ? (
				<>
					<NetBus x={bus[0]} y={bus[1] - 30} s={0.8} />
					{f < fallAt ? <Envelope x={bus[0]} y={bus[1] - 98} s={0.85} label={6} /> : null}
				</>
			) : null}
			{fall > 0 ? (
				<g opacity={1 - ease(f, tAsk, tAsk + 12)}>
					<Envelope x={fallX - 40 * fall} y={lerp(152, 345, fall)} s={0.9} r={fall * -18} label={6} color="#F1DAD5" />
					<Txt x={fallX + 90} y={345} size={42} color={colors.bad} o={ease(fall, 0.8, 1)} anchor="start">lost!</Txt>
				</g>
			) : null}
			{f > tMiss && drop < 0.9 ? <Txt x={SX(5)} y={TRAY_Y} size={74} color={colors.bad} halo="none" o={ease(f, tMiss, tMiss + 8)}>?</Txt> : null}
			<Pill x={SX(5)} y={450} size={42} s={popAt(f, tMiss)} o={1 - ease(f, tAgain + 24, tAgain + 34)} bg="white" ink={colors.bad} border={colors.bad}>6 is missing!</Pill>
			{ask > 0 && f < tAgain ? (
				<G x={askP[0]} y={askP[1]}>
					<Envelope x={0} y={0} s={0.8} color="#FFF3C4" label="?" />
					<Pill x={0} y={-66} size={38} bg="#FFF3C4" ink={colors.ink} border={GOLD}>PLEASE RESEND PIECE 6</Pill>
				</G>
			) : null}
			{again > 0 ? (
				drop <= 0 ? (
					<G x={along(straight, again)[0]} y={220}>
						<NetBus x={0} y={0} s={0.8} />
						<Envelope x={0} y={-68} s={0.85} label={6} />
					</G>
				) : (
					<Envelope x={lerp(END[0], SX(5), drop)} y={lerp(150, TRAY_Y, drop)} s={1.15} label={6} />
				)
			) : null}
			<Check x={SX(5) + 70} y={TRAY_Y - 52} s={popAt(f, tAgain + 50)} />
			<Pill x={850} y={60} size={46} s={popAt(f, Math.min(tNot, tAgain + 30))} bg="#E3F3EA" ink={colors.good} border={colors.good}>only piece 6 is sent again ✓</Pill>
		</Stage>
	);
};

/* ---------------- beat 6: small pieces share the roads ---------------- */

const FROM: {y: number; c: string; d: 'p' | 'l'}[] = [
	{y: 90, c: '#FCE9A8', d: 'p'},
	{y: 300, c: '#CDEBD2', d: 'l'},
	{y: 510, c: '#F6D3C8', d: 'p'},
];

const ShareRoad: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '7-03/ShareRoad', beat, beats);
	const tS = cue('Small pieces share');
	const tD = cue('They can take');
	const tL = cue('And if one is lost');
	const tO = cue('only that one');
	const M: Pt = [480, 300];
	const F: Pt = [720, 300];
	const J: Pt = [1260, 300];
	const up = bendPts(F, J, 170);
	const down = bendPts(F, J, -170);
	const mid: Pt[] = [F, J];
	const split = ease(f, tD, tD + 14);
	const SPEED = 8;
	const GAP = 9; // frames between envelopes
	const envs: React.ReactNode[] = [];
	const whyBig = f < tS - 12;
	if (!whyBig) {
		for (let i = 0; i < 90; i++) {
			const born = tS - 12 + i * GAP;
			const src = FROM[i % 3];
			const late = i % 2 ? up : down;
			const route = born + 50 > tD ? late : mid;
			const pts = joinPts([[i % 3 === 1 ? 168 : 250, src.y], M, F], route, [[1450, FROM[(i * 2 + 1) % 3].y]]);
			const len = pts.slice(1).reduce((a, q, k) => a + Math.hypot(q[0] - pts[k][0], q[1] - pts[k][1]), 0);
			const p = ((f - born) * SPEED) / len;
			if (p <= 0 || p >= 1) continue;
			const [x, y] = along(pts, p);
			envs.push(<Envelope key={i} x={x} y={y} s={0.62} color={src.c} />);
		}
	}
	// the lost one: falls off the upper road, then one new one is sent
	const lostP: Pt = [990, 130];
	const lf = ease(f, tL + 10, tL + 34);
	const re = ease(f, tO, tO + 46);
	const rePts = joinPts([[250, 300], M, F], up, [[1450, 300]]);
	const block = 1 - ease(f, tS - 8, tS + 4);
	return (
		<Stage>
			{FROM.map((s, i) => <Link key={i} pts={[[250, s.y], M]} color="#B9B2A3" w={34} p={ease(f, 0, 14)} />)}
			{FROM.map((s, i) => <Link key={i} pts={[J, [1450, s.y]]} color="#B9B2A3" w={34} p={ease(f, 0, 14)} />)}
			<Link pts={[M, F]} color="#B9B2A3" w={48} />
			<Link pts={mid} color="#B9B2A3" w={48} o={1 - ease(f, tD + 48, tD + 66)} />
			<Link pts={up} color="#B9B2A3" w={40} p={split} />
			<Link pts={down} color="#B9B2A3" w={40} p={split} />
			{envs}
			{FROM.map((s, i) => (s.d === 'p' ? <NetPhone key={i} x={170} y={s.y} s={0.95 * popAt(f, i * 5)} /> : <NetLaptop key={i} x={150} y={s.y} s={0.95 * popAt(f, i * 5)} />))}
			{FROM.map((s, i) => (i === 1 ? <NetPhone key={i} x={1540} y={s.y} s={0.95 * popAt(f, 8 + i * 5)} /> : <NetLaptop key={i} x={1550} y={s.y} s={0.95 * popAt(f, 8 + i * 5)} />))}
			{block > 0 ? (
				<G x={lerp(760, 900, ease(f, 10, tS))} y={300} o={block}>
					<Envelope x={0} y={0} s={3.6} color="#FFFDF5" />
					<Pill x={0} y={166} size={42} bg="white" ink={colors.bad} border={colors.bad}>one huge message blocks the road</Pill>
				</G>
			) : null}
			{lf > 0 ? (
				<g opacity={1 - ease(f, tO + 20, tO + 34)}>
					<Envelope x={lostP[0]} y={lerp(130, 285, lf)} r={lf * 24} s={0.85} color="#F1DAD5" />
					<Txt x={lostP[0] + 64} y={290} size={40} color={colors.bad} anchor="start" o={ease(lf, 0.8, 1)}>lost</Txt>
				</g>
			) : null}
			{re > 0 && re < 1 ? (
				<G x={along(rePts, re)[0]} y={along(rePts, re)[1]}>
					<circle r={62} fill={GOLD} opacity={0.5} />
					<Envelope x={0} y={0} s={0.9} />
				</G>
			) : null}
			<Pill x={990} y={580} size={44} s={popAt(f, tS + 6)} o={1 - ease(f, tD - 6, tD)}>they share the road</Pill>
			<Pill x={990} y={580} size={44} s={popAt(f, tD)} o={1 - ease(f, tL - 6, tL)}>they take different roads</Pill>
			<Pill x={990} y={580} size={44} s={popAt(f, tO)}>send only the lost one again</Pill>
			<NetRouter x={600} y={196} s={0.8 * popAt(f, 6)} f={f} />
		</Stage>
	);
};

/* ---------------- try and quiz pictures ---------------- */

const TryTear: Visual = ({beatFrame: f, beats}) => {
	const cue = tryCue(lessonJson, beats[0].dur);
	const tT = cue('Tear it');
	const tM = cue('Mix them');
	const tH = cue('Now hide');
	const w = ['MEET', 'ME', 'AT', 'THE', 'SHOP'];
	const mix = [3, 0, 4, 1, 2];
	const t = ease(f, tT, tT + 18);
	const m = ease(f, tM, tM + 26);
	return (
		<Stage w={1080} h={300}>
			{w.map((x, i) => {
				const a = 150 + i * 196;
				const b = 150 + mix[i] * 196;
				const hide = i === 2 ? ease(f, tH, tH + 14) : 0;
				return <Piece key={i} x={lerp(a, b, m)} y={140 + (i % 2 ? 1 : -1) * 16 * t - Math.sin(m * Math.PI) * (i % 2 ? 70 : -50)} w={196 - 14 * t} r={t * (i % 2 ? 4 : -4)} word={x} n={i + 1} numS={popAt(f, tT + 14 + i * 4)} seed={i + 20} o={popAt(f, 10) * (1 - hide * 0.88)} />;
			})}
			<Emo x={150 + mix[2] * 196} y={150} size={120} s={popAt(f, tH + 4)}>🤚🏾</Emo>
		</Stage>
	);
};

const QuizOrder: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const at = quizAnswerAt(lessonJson, beats[0].dur);
	const order = [1, 3, 2, 5, 4];
	return (
		<Stage h={240}>
			<rect x={250} y={16} width={1200} height={200} rx={36} fill={topic.soft} />
			{order.map((n, k) => {
				const m = ease(f, at + k * 4, at + 26 + k * 4);
				const x = (i: number) => 390 + i * 230;
				return <Envelope key={n} x={lerp(x(k), x(n - 1), m)} y={116 - Math.sin(m * Math.PI) * (k === n - 1 ? 0 : k % 2 ? 60 : -60)} s={1.7 * popAt(f, 20 + k * 12)} label={n} />;
			})}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {BedHook, TearLetter, Journey, ShareRoad, TryTear, QuizOrder};
